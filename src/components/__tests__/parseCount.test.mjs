import { test } from "node:test";
import assert from "node:assert";
import { parseCount } from "../parseCount.ts";

test("parses prefix number and suffix", () => {
  assert.deepEqual(parseCount("5+"), { n: 5, suffix: "+" });
  assert.deepEqual(parseCount("20+"), { n: 20, suffix: "+" });
  assert.deepEqual(parseCount("4"), { n: 4, suffix: "" });
});
