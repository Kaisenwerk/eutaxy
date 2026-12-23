/**
 * `eutaxy check <scenario.sim.ts>`: run a scenario inside workerd through
 * the user's Vitest and the Cloudflare plugin, print the verdict as text or
 * JSON, and on a violation write a regression test next to the scenario.
 */

import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, relative, resolve } from "node:path";
import {
  canonicalJson,
  type JsonValue,
  type ScenarioVerdict,
  type SpecVerdict,
  type Violated,
} from "@eutaxy/core";
import { aggregate, type EngineReport, type Prover } from "@eutaxy/prover";
import { renderSpecs, renderText } from "@eutaxy/report";
import {
  bindingCarries,
  type CalleeConfig,
  calleeSteps,
  describeCallee,
  envSteps,
  isolateBindings,
  isolateOf,
  type LoadedScenario,
  loadScenario,
  mainModuleSource,
  mentionsCallee,
  miniflareOptionsSource,
  readCalleeConfig,
  readCallerResources,
} from "./callees.ts";
import {
  type ConsoleWrite,
  checkTestSource,
  consoleFile,
  metaKey,
  vitestConfigSource,
} from "./generate.ts";
import { globKey } from "./keys.ts";
import {
  type CloudflareRegressionOptions,
  cloudflareRegressionTest,
  cloudflareUnsupportedTest,
} from "./regression.ts";
import {
  findSpecModules,
  type SpecModule,
  specFiles,
  specKey,
  TypescriptNeeded,
  typescriptMissing,
  typescriptNeeded,
} from "./specs.ts";
import { strayErrors, strayNote, unhandledErrorsFile, vitestFailure } from "./vitest-failure.ts";
import type { CheckTransport } from "./workerd.ts";
import { consumerRetries, readWranglerConfig } from "./wrangler.ts";

export interface CheckOptions {
  readonly scenario: string;
  readonly cwd: string;
  readonly wrangler?: string;
  readonly seed?: string;
  readonly maxRuns?: number;
  /** Replaces the scenario's time budget. */
  readonly budgetMs?: number;
  /** Run every schedule within the bounds once instead of drawing them from the seed. */
  readonly exhaustive?: boolean;
  /** Engines to run the PROVEN rung with, by name, on the scenario's spec modules. */
  readonly provers?: readonly string[];
  readonly json: boolean;
  /**
   * Where to write the regression test on a violation, or the test replaying the run that met
   * something outside the model on an UNSUPPORTED verdict; default `<name>.regression.test.ts`
   * beside the scenario.
   */
  readonly out?: string;
  readonly noRegression: boolean;
  /** Emit a regression test that asserts the violation (for corpora) rather than one that expects it fixed. */
  readonly expectViolation: boolean;
  /** Keep the generated `.eutaxy/` files for inspection. */
  readonly keep: boolean;
  /** Show what was written to the console in the isolate during the check (the Workers', a callee's included), on stderr. */
  readonly console?: boolean;
  readonly stdout: (text: string) => void;
  readonly stderr: (text: string) => void;
}

export const exitCodes = { BOUNDED: 0, VIOLATED: 1, UNSUPPORTED: 2, error: 3 } as const;

/** The engines `--prover` can name. */
export const proverNames = ["lean", "smt"] as const;

/**
 * An engine, loaded when it is first named: the engines read through the TypeScript compiler,
 * which a project that proves nothing need not have installed.
 */
export async function loadProver(name: (typeof proverNames)[number]): Promise<Prover> {
  try {
    return name === "lean"
      ? (await import("@eutaxy/prover-lean")).leanProver
      : (await import("@eutaxy/prover-smt")).smtProver;
  } catch (err) {
    if (typescriptMissing(err)) throw new Error(`the ${name} engine needs ${typescriptNeeded}`);
    throw err;
  }
}

/** The engines named, or the error naming the first unknown one, or why one could not be loaded. */
export async function enginesNamed(
  names: readonly string[],
): Promise<{ readonly engines: Prover[] } | { readonly error: string }> {
  const known = (name: string): name is (typeof proverNames)[number] =>
    (proverNames as readonly string[]).includes(name);
  // Every name is checked before any engine is loaded.
  for (const name of names)
    if (!known(name)) return { error: `unknown prover ${name}; known: ${proverNames.join(", ")}` };
  const engines: Prover[] = [];
  try {
    for (const name of names) if (known(name)) engines.push(await loadProver(name));
  } catch (err) {
    return { error: err instanceof Error ? err.message : String(err) };
  }
  return { engines };
}

/**
 * The PROVEN rung, on the Node side: each engine on each observed spec
 * module's source, the outcomes folded into the simulator's verdicts.
 * An engine that is not installed proves nothing and says so.
 */
export async function proveSpecs(
  dir: string,
  observed: readonly { readonly module: string; readonly functions: readonly string[] }[],
  specs: readonly SpecVerdict[],
  engines: readonly Prover[],
  /** The spec modules under `dir`, when the caller has read them already. */
  given?: readonly SpecModule[],
  /** Told each engine's report on each module, for what the verdicts do not carry: the open goals. */
  onReport?: (module: SpecModule, report: EngineReport) => void,
): Promise<readonly SpecVerdict[]> {
  const modules = given ?? (await findSpecModules(dir));
  let out = specs;
  for (const m of observed) {
    // Verdicts carry the module as a normalized key ("./domain.ts"); the observed path is as the scenario wrote it.
    const key = specKey(m.module);
    const found = modules.find((s) => s.key === key);
    const withSpecs = m.functions.filter((f) =>
      specs.some((v) => v.module === key && v.function === f),
    );
    if (!found || withSpecs.length === 0) continue;
    const source = readFileSync(found.path, "utf8");
    const reports: EngineReport[] = [];
    for (const engine of engines) {
      const report: EngineReport = {
        engine: engine.name,
        proofs: await engine.prove({
          source,
          specs: found.specs,
          functions: withSpecs,
          modulePath: found.path,
          specPath: found.specPath,
        }),
      };
      reports.push(report);
      onReport?.(found, report);
    }
    out = aggregate(key, out, reports);
  }
  return out;
}

function findWrangler(dir: string, explicit: string | undefined, cwd: string): string | null {
  if (explicit) return resolve(cwd, explicit);
  for (const name of ["wrangler.jsonc", "wrangler.json", "wrangler.toml"]) {
    const p = join(dir, name);
    if (existsSync(p)) return p;
  }
  return null;
}

function vitestBin(from: string): string {
  const req = createRequire(join(from, "package.json"));
  return join(dirname(req.resolve("vitest/package.json")), "vitest.mjs");
}

function runVitest(
  bin: string,
  configPath: string,
  cwd: string,
): Promise<{ code: number; output: string }> {
  return new Promise((resolveRun) => {
    const child = spawn(process.execPath, [bin, "run", "--config", configPath], {
      cwd,
      env: { ...process.env, CI: "1", FORCE_COLOR: "0" },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let output = "";
    child.stdout.on("data", (d: Buffer) => {
      output += d.toString();
    });
    child.stderr.on("data", (d: Buffer) => {
      output += d.toString();
    });
    child.on("close", (code) => resolveRun({ code: code ?? 1, output }));
  });
}

/** A colour or style escape, which a console in the isolate adds to an object it prints whatever the terminal. */
const styleEscape = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, "g");

/**
 * What was written to the console in the isolate during the check, for `--console`: the Workers'
 * writes, a callee's included, and the scenario file's own, every run of the check (it runs the
 * scenario many times, so a line a handler writes once appears once per run), without colour
 * escapes. As Vitest reported it: the writes to one stream are in the order written, but it hands
 * over what went to stdout before what went to stderr within one stretch of synchronous code, so a
 * `console.error` can follow a `console.log` that was written after it.
 */
export function consoleOutput(file: string): string {
  const writes = existsSync(file)
    ? readFileSync(file, "utf8")
        .split("\n")
        .filter((line) => line !== "")
        .map((line) => JSON.parse(line) as ConsoleWrite)
    : [];
  if (writes.length === 0) return "Nothing was written to the console during the check.\n";
  const text = writes
    .map((w) => w.content)
    .join("")
    .replace(styleEscape, "");
  return `Console output during the check, every run, as Vitest reported it:\n${text}${text.endsWith("\n") ? "" : "\n"}`;
}

/** The transport the generated test left in its task meta, via Vitest's JSON reporter. */
function readTransport(reportPath: string): CheckTransport | null {
  if (!existsSync(reportPath)) return null;
  const report = JSON.parse(readFileSync(reportPath, "utf8")) as {
    testResults?: { assertionResults?: { meta?: Record<string, unknown> }[] }[];
  };
  for (const file of report.testResults ?? []) {
    for (const t of file.assertionResults ?? []) {
      const m = t.meta?.[metaKey];
      if (m) return m as CheckTransport;
    }
  }
  return null;
}

/**
 * Whether a regression test for a scenario with these setup steps is given the Cloudflare test
 * helpers: real objects are reset and snapshotted through them, and a scripted namespace is watched
 * through them for an object that ran after all.
 */
export function needsObjectHelpers(setup: readonly { readonly kind: string }[]): boolean {
  return setup.some((s) => s.kind === "durable_object" || s.kind === "scripted_object");
}

function toPosix(p: string): string {
  const s = p.split("\\").join("/");
  return s.startsWith(".") ? s : `./${s}`;
}

export async function runCheck(o: CheckOptions): Promise<number> {
  const scenarioPath = resolve(o.cwd, o.scenario);
  if (!existsSync(scenarioPath)) {
    o.stderr(`scenario not found: ${scenarioPath}\n`);
    return exitCodes.error;
  }
  // The engines named, before anything runs: a name that is none, or an engine that cannot be loaded
  // (it reads through the TypeScript compiler), is told now and not after the whole check.
  let engines: Prover[] = [];
  if (o.provers && o.provers.length > 0) {
    const named = await enginesNamed(o.provers);
    if ("error" in named) {
      o.stderr(`${named.error}\n`);
      return exitCodes.error;
    }
    engines = named.engines;
  }
  const dir = dirname(scenarioPath);
  const name = basename(scenarioPath)
    .replace(/\.sim\.ts$/, "")
    .replace(/\.ts$/, "");
  // One run's files carry a stamp of their own, so two checks of one scenario running at once (a CLI run
  // beside the MCP server's, say) never share a test, a config or Vitest's report file; specs.ts is the
  // same for every run of the directory and is shared.
  const stamp = `${process.pid}-${randomBytes(3).toString("hex")}`;
  const workDir = join(dir, ".eutaxy");
  const testPath = join(workDir, `${name}.${stamp}.check.test.ts`);
  const configPath = join(workDir, `vitest.config.${stamp}.mts`);
  const mainPath = join(workDir, `main.${stamp}.ts`);
  // The scenario module is imported in Node, in a process of its own, for the Worker it names (its entry
  // is the isolate's main module, so the Durable Object and Workflow classes that run are the entry's, not
  // those of the wrangler config's `main`) and for its callees, whose configs are read here, before Vitest
  // starts, since the isolate must hold their resources.
  let callees: CalleeConfig[] = [];
  let loaded: LoadedScenario | undefined;
  try {
    loaded = await loadScenario(scenarioPath);
  } catch (err) {
    if (mentionsCallee(readFileSync(scenarioPath, "utf8"))) {
      o.stderr(`could not read the scenario's callees: ${String(err)}\n`);
      return exitCodes.error;
    }
    o.stderr(
      `could not read the scenario in Node, so the isolate's main module is the wrangler config's: ${String(err).split("\n")[0]}\n`,
    );
  }
  // The wrangler config: --wrangler, else the one the scenario names, else one beside the scenario.
  const named = o.wrangler === undefined ? loaded?.worker.config : undefined;
  const wrangler = named !== undefined ? resolve(dir, named) : findWrangler(dir, o.wrangler, o.cwd);
  if (!wrangler || !existsSync(wrangler)) {
    o.stderr(
      named !== undefined
        ? `the scenario's wrangler config was not found: ${wrangler}; pass --wrangler <path>\n`
        : `no wrangler config found next to the scenario; pass --wrangler <path>\n`,
    );
    return exitCodes.error;
  }
  // How often the config has a queue's message redelivered. One that cannot be read (TOML) leaves the
  // default, which a check that drives a queue then says.
  let queueRetries: Record<string, number> = {};
  let configUnread: string | undefined;
  let config: Record<string, unknown> = {};
  try {
    config = readWranglerConfig(wrangler);
  } catch (err) {
    configUnread = err instanceof Error ? err.message : String(err);
  }
  try {
    queueRetries = consumerRetries(config);
  } catch (err) {
    o.stderr(`${basename(wrangler)}: ${err instanceof Error ? err.message : String(err)}\n`);
    return exitCodes.error;
  }
  try {
    callees = calleeSteps(loaded?.setup ?? []).map((step) => readCalleeConfig(step, dir));
  } catch (err) {
    o.stderr(`could not read the scenario's callees: ${String(err)}\n`);
    return exitCodes.error;
  }
  // Shared resources, from the caller's config (readable as JSON or JSONC) and the callees'.
  const callerResources = readCallerResources(wrangler);
  // A callee step that names the scenario's own Worker (the Worker it called calls it in turn): its
  // module is the caller's and its resources are in the isolate already, under their own names.
  const isSelf = (c: CalleeConfig): boolean =>
    callerResources?.name !== undefined && c.name === callerResources.name;
  const allCallees = callees;
  callees = allCallees.filter((c) => !isSelf(c));
  for (const c of callees)
    if (c.notAdded.length > 0)
      o.stderr(
        `callee ${describeCallee(c, dir)}: not added to the test's isolate: ${c.notAdded.join(", ")}\n`,
      );
  const isolate = isolateOf(callees, callees.length > 0 ? callerResources : undefined);
  // The caller's service bindings, replaced in the isolate: the platform answers each one.
  const callerServices = (callerResources?.services ?? []).map((s) => s.binding).filter((b) => b);
  // The vars and secrets the scenario gives a value: in the isolate's env, the Worker's and the callees'.
  const env = envSteps(loaded?.setup ?? []);
  for (const reason of isolate.notAdded) o.stderr(`not added to the test's isolate: ${reason}\n`);
  mkdirSync(workDir, { recursive: true });
  try {
    const sqlImports: { key: string; importPath: string }[] = [];
    /** Whether a path the scenario names lies outside its directory, where the test's globs do not reach. */
    const outside = (file: string): boolean => relative(dir, resolve(dir, file)).startsWith("..");
    if (loaded) {
      // A schema outside the scenario's directory (a callee's, or a shared one) is imported by name.
      for (const step of loaded.setup) {
        if (step.kind !== "d1") continue;
        const file = String(step["schemaFile"]);
        if (!outside(file)) continue;
        sqlImports.push({
          key: globKey(file),
          importPath: toPosix(relative(workDir, resolve(dir, file))),
        });
      }
    }
    writeFileSync(
      testPath,
      checkTestSource({
        seed: o.seed ?? name,
        ...(o.maxRuns === undefined ? {} : { maxRuns: o.maxRuns }),
        ...(o.budgetMs === undefined ? {} : { budgetMs: o.budgetMs }),
        ...(o.exhaustive ? { exhaustive: true } : {}),
        scenarioImport: `../${basename(scenarioPath)}`,
        // So is a Worker entry outside it, as a scenario kept apart from the Workers it checks has.
        ...(loaded && outside(loaded.worker.entry)
          ? { workerImport: toPosix(relative(workDir, resolve(dir, loaded.worker.entry))) }
          : {}),
        ...(allCallees.length === 0
          ? {}
          : {
              callees: allCallees.map((c) => ({
                binding: c.binding,
                name: c.name,
                importPath: toPosix(relative(workDir, c.entry)),
                ...bindingCarries(callerResources, c.binding, callees),
                ...(isSelf(c) ? { self: true } : {}),
              })),
            }),
        ...(sqlImports.length === 0 ? {} : { sqlImports }),
        ...(Object.keys(isolate.aliases).length === 0 ? {} : { aliases: isolate.aliases }),
        queueRetries,
      }),
    );
    // Read through the TypeScript compiler, which is loaded only once a spec file is found: a
    // directory with none is checked without it.
    let specModules: SpecModule[];
    try {
      specModules = await findSpecModules(dir);
    } catch (err) {
      if (!(err instanceof TypescriptNeeded)) throw err;
      o.stderr(`the scenario's directory holds spec files (*.props.ts): ${err.message}\n`);
      return exitCodes.error;
    }
    for (const f of specFiles(specModules, workDir)) {
      mkdirSync(dirname(join(workDir, f.name)), { recursive: true });
      writeFileSync(join(workDir, f.name), f.source);
    }
    const reportPath = join(workDir, `vitest-report.${stamp}.json`);
    rmSync(reportPath, { force: true }); // never read a report left by an earlier --keep run
    if (callees.length > 0 && loaded) {
      // The caller's module as the scenario names it, whatever the wrangler config's format.
      const callerEntry = resolve(dir, loaded.worker.entry);
      writeFileSync(mainPath, mainModuleSource(workDir, callerEntry, callees, isolate));
      writeFileSync(
        configPath,
        vitestConfigSource(
          wrangler,
          testPath,
          reportPath,
          {
            main: mainPath,
            miniflare: miniflareOptionsSource(callees, isolate, callerServices, env),
          },
          o.console === true,
        ),
      );
    } else
      writeFileSync(
        configPath,
        vitestConfigSource(
          wrangler,
          testPath,
          reportPath,
          loaded
            ? {
                main: resolve(dir, loaded.worker.entry),
                ...(callerServices.length > 0 || Object.keys(env).length > 0
                  ? { miniflare: miniflareOptionsSource([], undefined, callerServices, env) }
                  : {}),
              }
            : undefined,
          o.console === true,
        ),
      );
    rmSync(consoleFile(reportPath), { force: true }); // never show what an earlier --keep run wrote
    const { code, output } = await runVitest(vitestBin(dir), configPath, dir);
    // Before anything the check goes on to say, an error of its own included: what the Workers wrote
    // is often why.
    if (o.console === true) o.stderr(consoleOutput(consoleFile(reportPath)));
    const left = (path: string) => (existsSync(path) ? readFileSync(path, "utf8") : undefined);
    const ran = { report: left(reportPath), unhandled: left(unhandledErrorsFile(reportPath)) };
    // Vitest fails a run on an error nothing handled; Cloudflare's runtime only logs one, so when
    // those are the run's only fault the verdict its passed test left stands, told beside them.
    const stray = code === 0 ? undefined : strayErrors(ran);
    const transport = code === 0 || stray !== undefined ? readTransport(reportPath) : null;
    if (!transport) {
      const why = vitestFailure(ran);
      o.stderr(
        `eutaxy check could not read a verdict from Vitest (exit ${code}):\n${why}Vitest's output:\n${output}\n`,
      );
      return exitCodes.error;
    }
    // Told first, so the errors are seen whatever the check goes on to say, an error of its own included.
    if (stray !== undefined) o.stderr(strayNote(stray));
    if (configUnread !== undefined && transport.drive?.kind === "queue")
      o.stderr(
        `the queue consumer's max_retries was not read, so a message is redelivered up to Cloudflare's default: ${configUnread}\n`,
      );
    if (transport.specErrors && transport.specErrors.length > 0) {
      for (const e of transport.specErrors)
        o.stderr(`${e.module}${e.line > 0 ? `:${e.line}` : ""}: ${e.message}\n`);
      return exitCodes.error;
    }
    const report = transport.report as { verdict: ScenarioVerdict; specs?: readonly SpecVerdict[] };
    const verdict = report.verdict;
    let specs = report.specs ?? [];
    if (engines.length > 0)
      specs = await proveSpecs(dir, transport.observed ?? [], specs, engines, specModules);
    // The regression test's path goes into the JSON report too (an optional field of schema 1), so a
    // caller that reads the report knows where the replay is without parsing the text.
    // A violation gets a test that replays it; so does a run that met something outside the model,
    // which replays by its faults' calls. Other UNSUPPORTED causes do not replay from one run.
    const replayable =
      verdict.kind === "VIOLATED" ||
      (verdict.kind === "UNSUPPORTED" &&
        verdict.cause === "unsupported_api" &&
        verdict.replay !== undefined);
    const regressionPath =
      replayable && !o.noRegression
        ? o.out
          ? resolve(o.cwd, o.out)
          : join(dir, `${name}.regression.test.ts`)
        : undefined;
    const printed = {
      ...(transport.report as object),
      ...(o.provers && o.provers.length > 0 ? { specs } : {}),
      ...(regressionPath === undefined
        ? {}
        : { regressionTest: toPosix(relative(o.cwd, regressionPath) || regressionPath) }),
      ...(stray === undefined ? {} : { unhandledErrors: stray }),
    };
    if (o.json) o.stdout(`${canonicalJson(printed as JsonValue)}\n`);
    else o.stdout(`${renderText(verdict)}\n${specs.length > 0 ? `\n${renderSpecs(specs)}\n` : ""}`);

    if (regressionPath !== undefined) {
      const outPath = regressionPath;
      const outDir = dirname(outPath);
      const schemaPaths: Record<string, string[]> = {};
      for (const step of transport.setup) {
        if (step.kind === "d1") {
          const binding = String(step["binding"]);
          const path = toPosix(relative(outDir, resolve(dir, String(step["schemaFile"]))));
          schemaPaths[binding] = [...(schemaPaths[binding] ?? []), path];
        }
      }
      const calleePaths: Record<
        string,
        {
          name: string;
          path: string;
          entrypoint?: string;
          props?: Readonly<Record<string, unknown>>;
        }
      > = {};
      for (const step of transport.setup) {
        if (step.kind !== "callee") continue;
        const binding = String(step["binding"]);
        const carried = transport.callees?.[binding];
        if (carried === undefined) continue;
        calleePaths[binding] = {
          ...carried,
          path: toPosix(relative(outDir, resolve(dir, String(step["entry"])))),
        };
      }
      const testOptions: CloudflareRegressionOptions = {
        scenarioPath: toPosix(relative(outDir, scenarioPath)),
        workerPath: toPosix(relative(outDir, resolve(dir, transport.worker.entry))),
        schemaPaths,
        ...(Object.keys(calleePaths).length === 0
          ? {}
          : {
              callees: calleePaths,
              calleeBindings: isolateBindings(callees).filter((b) => !(b in isolate.aliases)),
              ...(transport.aliases === undefined ? {} : { aliases: transport.aliases }),
            }),
        ...(Object.keys(env).length === 0 ? {} : { envBindings: Object.keys(env) }),
        ...(o.budgetMs === undefined ? {} : { budgetMs: o.budgetMs }),
        ...(transport.maxRetries === undefined ? {} : { maxRetries: transport.maxRetries }),
        ...(needsObjectHelpers(transport.setup) ? { durableObjects: true } : {}),
        ...(transport.setup.some((s) => s.kind === "workflow") ||
        (transport.drive?.kind === "rpc" && transport.drive["entrypoint"] !== undefined)
          ? { exports: true }
          : {}),
        ...(o.expectViolation ? { expect: "violates" as const } : {}),
        ...((transport.observed ?? []).length > 0
          ? {
              specModules: (transport.observed ?? []).map((m) => ({
                path: toPosix(relative(outDir, resolve(dir, m.module))),
                functions: m.functions,
              })),
            }
          : {}),
      };
      const source =
        verdict.kind === "UNSUPPORTED"
          ? cloudflareUnsupportedTest(verdict, testOptions)
          : cloudflareRegressionTest(verdict as Violated, testOptions);
      mkdirSync(outDir, { recursive: true });
      writeFileSync(outPath, source);
      if (!o.json)
        o.stdout(
          `\n${verdict.kind === "UNSUPPORTED" ? "Test replaying the run" : "Regression test"} written to ${relative(o.cwd, outPath) || outPath}\n`,
        );
    }
    // A refuted spec fails the check like a violation does; so does a conflict between engines.
    if (
      verdict.kind !== "VIOLATED" &&
      specs.some((v) => v.kind === "REFUTED" || v.kind === "CONFLICT")
    )
      return exitCodes.VIOLATED;
    return exitCodes[verdict.kind];
  } finally {
    if (!o.keep) cleanUp(workDir, stamp);
  }
}

/**
 * Remove this run's files; the shared ones and the directory go only when
 * no other run's files are left there (another check may still be using
 * them).
 */
function cleanUp(workDir: string, stamp: string): void {
  if (!existsSync(workDir)) return;
  for (const f of readdirSync(workDir))
    if (f.includes(`.${stamp}.`)) rmSync(join(workDir, f), { force: true });
  const others = readdirSync(workDir).some((f) =>
    /\.check\.test\.ts$|^vitest\.config\..*\.mts$|^vitest-report\./.test(f),
  );
  if (!others) rmSync(workDir, { recursive: true, force: true });
}
