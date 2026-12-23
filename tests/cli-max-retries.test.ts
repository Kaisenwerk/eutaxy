/** End to end: `eutaxy check` redelivers a message as often as the consumer's `max_retries` in the wrangler config says. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { eutaxyAsync, type Ran, root } from "./eutaxy-command.ts";

const config = {
  name: "cli-test-retries",
  main: "worker.ts",
  compatibility_date: "2026-10-01",
  d1_databases: [{ binding: "DB", database_name: "jobs", database_id: "local" }],
};

/** Records each delivery, then fails it: a message is delivered as often as the limits allow. */
const worker = `interface Env { readonly DB: D1Database }
export default {
  async queue(batch: MessageBatch, env: Env): Promise<void> {
    for (const m of batch.messages)
      await env.DB.prepare("INSERT INTO deliveries (attempt) VALUES (?)").bind(m.attempts).run();
    throw new Error("every delivery fails");
  },
};
`;

/** Holds while no delivery is numbered above `most`; the scenario's own bound leaves room for ten redeliveries. */
const scenario = (
  most: number,
  file: string,
) => `import { d1Rows, d1Schema, defineScenario, everyRow, queue } from "eutaxy/cloudflare";
export default defineScenario({
  name: "retries",
  worker: { entry: "./worker.ts", config: "./${file}" },
  setup: [d1Schema("DB", "./schema.sql")],
  drive: queue("jobs", [{ body: {} }]),
  externals: [],
  invariants: [everyRow("within-the-limit", d1Rows("DB", "deliveries"), [{ column: "attempt", op: "lte", value: ${most} }])],
  bounds: { maxFaultsPerRun: 0, maxRedeliveries: 10, budgetMs: 2000 },
});
`;

/** Check that no delivery is numbered above `most`, under this wrangler config; the regression test it wrote, too. */
async function check(
  name: string,
  most: number,
  wrangler: string,
  file = "wrangler.jsonc",
): Promise<Ran & { readonly regression: string }> {
  const dir = join(root, "examples", "payments-queue", `cli-test-${name}-${process.pid}`);
  mkdirSync(dir, { recursive: true });
  try {
    writeFileSync(join(dir, file), wrangler);
    writeFileSync(join(dir, "worker.ts"), worker);
    writeFileSync(join(dir, "schema.sql"), "CREATE TABLE deliveries (attempt INTEGER NOT NULL);\n");
    writeFileSync(join(dir, "retries.sim.ts"), scenario(most, file));
    const r = await eutaxyAsync([
      "check",
      join(dir, "retries.sim.ts"),
      "--seed",
      "cli",
      "--max-runs",
      "2",
    ]);
    const written = join(dir, "retries.regression.test.ts");
    return { ...r, regression: r.status === 1 ? readFileSync(written, "utf8") : "" };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const consuming = (...consumers: object[]) => JSON.stringify({ ...config, queues: { consumers } });

describe.concurrent("a consumer's max_retries", () => {
  test("above the default: the later deliveries are checked, and the regression test replays them", async () => {
    const r = await check(
      "retries-5",
      4,
      consuming({ queue: "other", max_retries: 0 }, { queue: "jobs", max_retries: 5 }),
    );
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(1);
    expect(r.regression).toContain("maxRetries: 5");
  }, 180_000);

  test("below the default: no delivery the platform would not make is checked", async () => {
    const r = await check("retries-0", 1, consuming({ queue: "jobs", max_retries: 0 }));
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
  }, 180_000);

  test("not set: Cloudflare's default, three", async () => {
    const [holds, fails] = await Promise.all([
      check("retries-unset", 4, consuming({ queue: "jobs" })),
      check("retries-unset-fails", 3, consuming({ queue: "jobs" })),
    ]);
    expect(holds.status, `${holds.stdout}\n${holds.stderr}`).toBe(0);
    expect(fails.status, `${fails.stdout}\n${fails.stderr}`).toBe(1);
    expect(fails.regression).not.toContain("maxRetries");
  }, 180_000);

  test("not a whole number: refused, naming the queue", async () => {
    const r = await check("retries-half", 4, consuming({ queue: "jobs", max_retries: 2.5 }));
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(3);
    expect(r.stderr).toContain(
      'wrangler.jsonc: the consumer of queue "jobs" has max_retries 2.5, which must be a non-negative integer',
    );
  }, 180_000);

  test("in a TOML config, which is not read: the check says the default was used", async () => {
    const toml = `name = "cli-test-retries"
main = "worker.ts"
compatibility_date = "2026-10-01"
[[d1_databases]]
binding = "DB"
database_name = "jobs"
database_id = "local"
[[queues.consumers]]
queue = "jobs"
max_retries = 5
`;
    const r = await check("retries-toml", 4, toml, "wrangler.toml");
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
    expect(r.stderr).toContain("max_retries was not read");
  }, 180_000);
});
