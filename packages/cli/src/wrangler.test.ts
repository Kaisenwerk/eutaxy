import { describe, expect, test } from "vitest";
import { consumerRetries } from "./wrangler.ts";

describe("consumerRetries", () => {
  test("is each consumer's max_retries by queue, zero among them; one that sets none is left out", () => {
    const consumers = [
      { queue: "jobs", max_retries: 0 },
      { queue: "mail", max_retries: 5 },
      { queue: "log" },
    ];
    expect(consumerRetries({ queues: { consumers } })).toEqual({ jobs: 0, mail: 5 });
  });

  test("is empty without consumers", () => {
    expect(consumerRetries({})).toEqual({});
    expect(consumerRetries({ queues: { producers: [{ binding: "Q", queue: "q" }] } })).toEqual({});
  });

  test.each([2.5, -1, "3", null])("refuses max_retries %j, naming the queue", (limit) => {
    expect(() =>
      consumerRetries({ queues: { consumers: [{ queue: "jobs", max_retries: limit }] } }),
    ).toThrow(
      `the consumer of queue "jobs" has max_retries ${JSON.stringify(limit)}, which must be`,
    );
  });
});
