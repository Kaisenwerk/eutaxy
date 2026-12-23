/**
 * Differential check: the same fault-free scenario run once through Eutaxy's
 * proxies and once against the raw bindings, with the queue model (or the
 * HTTP caller's retry policy) applied on the raw side itself. Any difference in the per-attempt decisions or in
 * the final D1, R2 and Durable Object state is a bug in the proxies or the platform model, not in
 * the Worker. The raw side shares Eutaxy's *reading* of Cloudflare's queue
 * semantics (core's redelivery rule among it) and the engine's raw loop; what
 * it does not share is any proxy code.
 */

import {
  type EventRef,
  getPath,
  invocationOf,
  type JsonValue,
  type RunHooks,
  type ScenarioSpec,
  toJson,
} from "@eutaxy/core";
import {
  compareSides,
  effectLatencyMs,
  proxiedSide,
  type RawAttempt,
  type RawContext,
  rawRun,
  type VirtualClock,
} from "@eutaxy/engine";
import { executionContext } from "./background.ts";
import {
  type Binding,
  d1Binding,
  durableObjectBinding,
  ownedSetups,
  r2Binding,
} from "./bindings.ts";
import { isD1 } from "./d1.ts";
import type { DurableObjectTestHelpers } from "./durable-objects.ts";
import { requestFor } from "./http.ts";
import { isDurableObjectNamespace } from "./object-access.ts";
import {
  type CloudflarePlatformOptions,
  createCloudflarePlatform,
  defaultMaxRetries,
} from "./platform.ts";
import { cloneJson } from "./queues.ts";
import { isR2 } from "./r2.ts";
import { callMethod, describeError, entrypointClass } from "./rpc.ts";
import {
  type CronDrive,
  type Drive,
  driveEvents,
  type HttpDrive,
  type HttpRequestSpec,
  type QueueDrive,
  type RpcCallSpec,
  type RpcDrive,
} from "./scenario.ts";
import type { TickData } from "./scheduled.ts";
import type { WorkerHandler } from "./worker.ts";

/** A type, not an interface, so it is JSON data the comparison takes as it is. */
export type AttemptRecord = {
  readonly event: string;
  readonly attempt: number;
  readonly status: "completed" | "errored";
  /** Queue drive: the acknowledgement that took effect. Cron drive: `no_retry` when the handler asked for none. */
  readonly decision: "ack" | "retry" | "no_retry" | null;
  /** HTTP drive: the response status the caller saw (500 for an uncaught exception). */
  readonly response?: number;
  /** RPC drive: the answer the caller saw, `{ ok: true, value }` or `{ ok: false, error }`. */
  readonly result?: JsonValue;
};

export interface Side {
  readonly attempts: readonly AttemptRecord[];
  readonly state: {
    readonly [binding: string]: { readonly [table: string]: readonly JsonValue[] };
  };
}

/** What `runDifferential` found: each side's attempts and end state, and where they differ. */
export interface DifferentialResult {
  /** True only when both sides agree and the proxied run touched nothing unmodelled. */
  readonly equal: boolean;
  readonly eutaxy: Side;
  readonly raw: Side;
  readonly differences: readonly string[];
  /** What the proxied run could not control; non-empty means the comparison proves nothing. */
  readonly unsupported: readonly string[];
}

/**
 * The raw side's only wrapper: counts D1 calls in flight (so the settle loop
 * knows real I/O is pending) and advances the clock as the proxies do. It
 * records nothing and injects nothing.
 */
function countingD1(real: D1Database, io: { n: number }, clock: VirtualClock): D1Database {
  const realOf = new WeakMap<object, D1PreparedStatement>();
  const track = async <T>(p: Promise<T>): Promise<T> => {
    io.n++;
    try {
      return await p;
    } finally {
      io.n--;
      clock.advance(effectLatencyMs);
    }
  };
  const wrapStatement = (s: D1PreparedStatement): D1PreparedStatement => {
    const proxy = new Proxy(s, {
      get(t, prop, r) {
        const v = Reflect.get(t, prop, r) as unknown;
        if (prop === "bind") return (...a: unknown[]) => wrapStatement(t.bind(...a));
        if (prop === "run" || prop === "all" || prop === "first" || prop === "raw") {
          return (...a: unknown[]) =>
            track((v as (...x: unknown[]) => Promise<unknown>).apply(t, a));
        }
        return typeof v === "function" ? (v as (...x: unknown[]) => unknown).bind(t) : v;
      },
    });
    realOf.set(proxy, s);
    return proxy;
  };
  return new Proxy(real, {
    get(t, prop, r) {
      const v = Reflect.get(t, prop, r) as unknown;
      if (prop === "prepare") return (sql: string) => wrapStatement(t.prepare(sql));
      if (prop === "batch") {
        return (stmts: D1PreparedStatement[]) =>
          track(t.batch(stmts.map((s) => realOf.get(s) ?? s)));
      }
      if (prop === "exec") return (sql: string) => track(t.exec(sql));
      return typeof v === "function" ? (v as (...x: unknown[]) => unknown).bind(t) : v;
    },
  });
}

/**
 * The same for an R2 bucket: each call advances the clock as its proxied
 * effect does, and reading a body it gave counts as I/O in flight but does
 * not advance the clock (the proxy reads it inside the get). Reads through
 * the body's own stream are not counted: wrapping it would lose the known
 * length a copy's put needs, and Miniflare answers them within the settle
 * loop's real tick (checked with an 8 MB body).
 */
function countingR2(real: R2Bucket, io: { n: number }, clock: VirtualClock): R2Bucket {
  const track = async <T>(p: Promise<T>, advance: boolean): Promise<T> => {
    io.n++;
    try {
      return await p;
    } finally {
      io.n--;
      if (advance) clock.advance(effectLatencyMs);
    }
  };
  const reads = ["arrayBuffer", "bytes", "text", "json", "blob"];
  const counted = (o: unknown): unknown => {
    if (o === null || typeof o !== "object" || !("body" in o)) return o;
    return new Proxy(o, {
      get(t, prop) {
        // The object's own getters (body, etag) need the object itself as receiver.
        const v = Reflect.get(t, prop) as unknown;
        if (typeof prop === "string" && reads.includes(prop) && typeof v === "function")
          return (...a: unknown[]) =>
            track((v as (...x: unknown[]) => Promise<unknown>).apply(t, a), false);
        return typeof v === "function" ? (v as (...x: unknown[]) => unknown).bind(t) : v;
      },
    });
  };
  return new Proxy(real, {
    get(t, prop, r) {
      const v = Reflect.get(t, prop, r) as unknown;
      if (
        prop === "put" ||
        prop === "delete" ||
        prop === "get" ||
        prop === "head" ||
        prop === "list"
      )
        return async (...a: unknown[]) =>
          counted(await track((v as (...x: unknown[]) => Promise<unknown>).apply(t, a), true));
      return typeof v === "function" ? (v as (...x: unknown[]) => unknown).bind(t) : v;
    },
  });
}

/**
 * The bindings whose state the two sides compare: those a store holds and
 * the real binding resets and reads back (D1, R2, and Durable Objects when
 * the test helpers are given: the raw side reads every seeded object's
 * storage, since no proxy saw which were reached). Workflows have no raw
 * side.
 */
function storedBindings(options: CloudflarePlatformOptions): readonly Binding[] {
  const helpers = options.durableObjects;
  const env = options.env as Record<string, unknown>;
  return [
    d1Binding(options.schemas),
    r2Binding(),
    ...(helpers
      ? [
          durableObjectBinding({
            // Reset and snapshot never reach the proxy context; the raw side has no run to give it.
            ctx: { hooks: undefined as unknown as RunHooks, currentInvocation: () => "raw" },
            helpers: helpers as DurableObjectTestHelpers,
            real: (name) => env[name],
            snapshotAll: true,
          }),
        ]
      : []),
  ];
}

/**
 * A Durable Object namespace whose stub calls count as I/O in flight: the
 * call crosses workerd, which the settle loop cannot otherwise see, and
 * advances the clock as the proxied call does. It records nothing.
 */
function countingNamespace(
  real: DurableObjectNamespace,
  io: { n: number },
  clock: VirtualClock,
): DurableObjectNamespace {
  const track = async <T>(p: Promise<T>): Promise<T> => {
    io.n++;
    try {
      return await p;
    } finally {
      io.n--;
      clock.advance(effectLatencyMs);
    }
  };
  const countingStub = (stub: DurableObjectStub): DurableObjectStub =>
    new Proxy(stub, {
      get(t, prop, r) {
        const v = Reflect.get(t, prop, r) as unknown;
        if (prop === "then" || prop === "id" || prop === "name" || typeof prop !== "string")
          return v;
        if (typeof v !== "function") return v;
        // An RPC member is callable (a method) and awaitable (a property): both cross workerd, so both
        // count. Reflect.apply, not method.apply: the member is a proxy, `.apply` would be a call.
        return new Proxy(v as (...x: unknown[]) => unknown, {
          apply: (member, _self, a: unknown[]) =>
            track(Promise.resolve(Reflect.apply(member, t, a))),
          get(member, key, receiver) {
            if (key === "then") {
              const read = track(Promise.resolve(member as unknown as Promise<unknown>));
              return read.then.bind(read);
            }
            return Reflect.get(member, key, receiver);
          },
        });
      },
    });
  return new Proxy(real, {
    get(t, prop, r) {
      const v = Reflect.get(t, prop, r) as unknown;
      if (prop === "get")
        return (...a: Parameters<DurableObjectNamespace["get"]>) => countingStub(t.get(...a));
      if (prop === "getByName") return (name: string) => countingStub(t.getByName(name));
      return typeof v === "function" ? (v as (...x: unknown[]) => unknown).bind(t) : v;
    },
  });
}

async function snapshotAll(
  spec: ScenarioSpec,
  options: CloudflarePlatformOptions,
  stored: readonly Binding[],
): Promise<Side["state"]> {
  const env = options.env as Record<string, unknown>;
  const out: Record<string, { readonly [table: string]: readonly JsonValue[] }> = {};
  for (const [binding, setup] of ownedSetups(spec.setup, stored)) {
    // A D1 or R2 snapshot reports nothing; if one ever did, the comparison could not stand.
    const tables = await binding.snapshot(setup, env[setup.binding], (reason) => {
      throw new Error(`snapshot of ${setup.binding}: ${reason}`);
    });
    if (tables) out[setup.binding] = tables;
  }
  return out;
}

/** The Eutaxy side, keeping each delivery's status and the decision it made. */
async function eutaxySide(
  spec: ScenarioSpec,
  options: CloudflarePlatformOptions,
  stored: readonly Binding[],
): Promise<Side & { readonly unsupported: readonly string[] }> {
  const { attempts, unsupported } = await proxiedSide(
    spec,
    createCloudflarePlatform(options),
    (event, result, entries): AttemptRecord => {
      const invocation = invocationOf(event);
      const mine = entries.filter((e) => e.invocation === invocation);
      const decision = mine.some((e) => e.kind === "result" && e.op === "no_retry")
        ? "no_retry"
        : (mine.find(
            (e) =>
              e.kind === "result" &&
              (e.op === "ack" || e.op === "retry") &&
              getPath(e.payload, "result.effective") === true,
          )?.op as "ack" | "retry" | undefined);
      const response = mine.find((e) => e.kind === "result" && e.op === "response");
      const answer = (): Partial<AttemptRecord> => {
        if (!response) return {};
        if (spec.drive.kind === "rpc")
          return { result: getPath(response.payload, "result") ?? null };
        return { response: getPath(response.payload, "result.status") as number };
      };
      return {
        event: event.id,
        attempt: event.attempt,
        status: result.status === "completed" ? "completed" : "errored",
        decision: decision ?? null,
        ...answer(),
      };
    },
  );
  return { attempts, state: await snapshotAll(spec, options, stored), unsupported };
}

/** Each binding's tables under `<binding>.<table>`, as the comparison names them. */
function flatten(state: Side["state"]): { readonly [name: string]: readonly JsonValue[] } {
  const out: Record<string, readonly JsonValue[]> = {};
  for (const [binding, tables] of Object.entries(state))
    for (const [table, rows] of Object.entries(tables)) out[`${binding}.${table}`] = rows;
  return out;
}

/** The real bindings with each call counted as I/O in flight and the clock advanced as the proxies do. */
function countingEnv(env: Record<string, unknown>, ctx: RawContext): Record<string, unknown> {
  const counting = new Map<string, D1Database | R2Bucket | DurableObjectNamespace>();
  return new Proxy(env, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver) as unknown;
      if (
        typeof prop !== "string" ||
        !(isD1(value) || isR2(value) || isDurableObjectNamespace(value))
      )
        return value;
      let c = counting.get(prop);
      if (!c) {
        c = isD1(value)
          ? countingD1(value, ctx.io, ctx.clock)
          : isR2(value)
            ? countingR2(value, ctx.io, ctx.clock)
            : countingNamespace(value, ctx.io, ctx.clock);
        counting.set(prop, c);
      }
      return c;
    },
  });
}

/** One raw attempt of a drive's event: the handler called directly with the real bindings and a plain message or Request object. */
type RawAttemptOf = (event: EventRef) => Promise<RawAttempt<AttemptRecord>>;

function rawCall(
  ctx: RawContext,
  drive: RpcDrive,
  options: CloudflarePlatformOptions,
  env: object,
): RawAttemptOf {
  const cls = entrypointClass(options.handler, options.exports, drive.entrypoint);
  if (typeof cls !== "function") throw new Error("the Worker has no WorkerEntrypoint class");
  return async (event) => {
    const call = event.data as unknown as RpcCallSpec;
    const background: Promise<unknown>[] = [];
    const ran = await ctx.call(async () =>
      toJson(await callMethod(cls, call, executionContext(background), env)),
    );
    await ctx.settle(Promise.all(background));
    const result: JsonValue =
      ran.status === "completed"
        ? { ok: true, value: ran.value }
        : { ok: false, error: describeError(ran.error) };
    return {
      record: {
        event: event.id,
        attempt: event.attempt,
        status: ran.status,
        decision: null,
        result,
      },
      handled: ran.status === "completed",
    };
  };
}

function rawTick(
  ctx: RawContext,
  _drive: CronDrive,
  handlers: WorkerHandler,
  env: object,
): RawAttemptOf {
  const handler = handlers.scheduled;
  if (!handler) throw new Error("the Worker has no scheduled() handler");
  return async (event) => {
    const tick = event.data as unknown as TickData;
    const background: Promise<unknown>[] = [];
    const failures: unknown[] = [];
    let noRetry = false;
    const controller: ScheduledController = {
      scheduledTime: tick.scheduledTime,
      cron: tick.cron,
      noRetry: () => {
        noRetry = true;
      },
    };
    const ran = await ctx.call(() =>
      handler.call(handlers, controller, env, executionContext(background, failures)),
    );
    await ctx.settle(Promise.all(background));
    // A failed waitUntil is the invocation's status, as for the proxied side.
    const status = ran.status === "completed" && failures.length === 0 ? "completed" : "errored";
    return {
      record: {
        event: event.id,
        attempt: event.attempt,
        status,
        decision: noRetry ? "no_retry" : null,
      },
      handled: status === "completed" || noRetry,
    };
  };
}

function rawRequest(
  ctx: RawContext,
  drive: HttpDrive,
  handlers: WorkerHandler,
  env: object,
): RawAttemptOf {
  const handler = handlers.fetch;
  if (!handler) throw new Error("the Worker has no fetch() handler");
  return async (event) => {
    const req = event.data as unknown as HttpRequestSpec;
    const background: Promise<unknown>[] = [];
    const ran = await ctx.call(async () => {
      const r = await handler.call(handlers, requestFor(req), env, executionContext(background));
      await r.clone().text();
      return r.status;
    });
    await ctx.settle(Promise.all(background));
    const response = ran.status === "completed" ? ran.value : 500;
    const accepted = drive.retryOn === "5xx" ? response < 500 : response >= 200 && response < 300;
    return {
      record: {
        event: event.id,
        attempt: event.attempt,
        status: ran.status,
        decision: null,
        response,
      },
      handled: accepted,
    };
  };
}

function rawMessage(
  ctx: RawContext,
  drive: QueueDrive,
  handlers: WorkerHandler,
  env: object,
): RawAttemptOf {
  const handler = handlers.queue;
  if (!handler) throw new Error("the Worker has no queue() handler");
  return async (event) => {
    let decision: "ack" | "retry" | null = null;
    const background: Promise<unknown>[] = [];
    const message: Message<unknown> = {
      id: event.id,
      timestamp: new Date(),
      body: cloneJson(event.data),
      attempts: event.attempt,
      ack: () => {
        decision ??= "ack";
      },
      retry: () => {
        decision ??= "retry";
      },
    };
    const batch: MessageBatch<unknown> = {
      queue: drive.queue,
      messages: [message],
      metadata: { metrics: { backlogCount: 0, backlogBytes: 0 } },
      ackAll: () => message.ack(),
      retryAll: () => message.retry(),
    };
    const ran = await ctx.call(() =>
      handler.call(handlers, batch, env, executionContext(background)),
    );
    if (ran.status === "completed") decision ??= "ack";
    await ctx.settle(Promise.all(background));
    return {
      record: { event: event.id, attempt: event.attempt, status: ran.status, decision },
      handled: decision === "ack",
    };
  };
}

/** The raw side: the engine's raw loop, each attempt calling the handler directly with the real bindings. */
async function rawSide(
  spec: ScenarioSpec,
  options: CloudflarePlatformOptions,
  stored: readonly Binding[],
): Promise<Side> {
  const env = options.env as Record<string, unknown>;
  const drive = spec.drive as Drive;
  if (drive.kind === "websocket")
    throw new Error(
      "runDifferential has no raw side for a websocket drive: its messages are delivered inside the object",
    );
  // The same resets as the proxied side's, which ran first on the same env and so already holds.
  for (const [binding, setup] of ownedSetups(spec.setup, stored))
    await binding.reset(setup, env[setup.binding]);
  // The queue, http and cron drives need the handler object; an entrypoint class has none of the handlers.
  const handlers: WorkerHandler = typeof options.handler === "function" ? {} : options.handler;
  const attempts = await rawRun<AttemptRecord>(spec, {
    events: driveEvents(drive),
    limit: drive.kind === "queue" ? (options.maxRetries ?? defaultMaxRetries) : drive.retries,
    install: (ctx) => {
      const counted = countingEnv(env, ctx);
      switch (drive.kind) {
        case "rpc":
          return { attempt: rawCall(ctx, drive, options, counted) };
        case "cron":
          return { attempt: rawTick(ctx, drive, handlers, counted) };
        case "http":
          return { attempt: rawRequest(ctx, drive, handlers, counted) };
        case "queue":
          return { attempt: rawMessage(ctx, drive, handlers, counted) };
      }
    },
  });
  return { attempts, state: await snapshotAll(spec, options, stored) };
}

/** Run both sides and compare. The Eutaxy side runs first; both start from the schema. */
export async function runDifferential(
  spec: ScenarioSpec,
  options: CloudflarePlatformOptions,
): Promise<DifferentialResult> {
  if (
    (spec.drive.kind === "http" || spec.drive.kind === "rpc") &&
    ("delaysMs" in spec.drive || "deadlineMs" in spec.drive)
  ) {
    throw new Error("runDifferential does not model the caller's delaysMs or deadlineMs yet");
  }
  // The raw side calls the real bindings; a callee's real code is Eutaxy's model, with no runtime side.
  if (spec.setup.some((s) => s.kind === "callee"))
    throw new Error(
      "runDifferential keeps to the binding proxies: a scenario with a callee() has no raw side; script the service for the differential entry",
    );
  // A scripted namespace's objects are never run; the raw side would run the real ones.
  if (spec.setup.some((s) => s.kind === "scripted_object"))
    throw new Error(
      "runDifferential keeps to the binding proxies: a scenario with a scriptedObject() has no raw side",
    );
  const stored = storedBindings(options);
  const { unsupported, ...eutaxy } = await eutaxySide(spec, options, stored);
  const raw = await rawSide(spec, options, stored);
  const differences = compareSides(
    { attempts: eutaxy.attempts, state: flatten(eutaxy.state) },
    { attempts: raw.attempts, state: flatten(raw.state) },
    unsupported,
  );
  return { equal: differences.length === 0, eutaxy, raw, differences, unsupported };
}
