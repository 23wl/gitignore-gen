import { test } from "node:test";
import assert from "node:assert/strict";
import { generate } from "../src/index.js";

test("generate includes node template", () => {
  const out = generate(["node"]);
  assert.match(out, /node_modules\//);
});

test("generate combines stacks", () => {
  const out = generate(["node", "python"]);
  assert.match(out, /node_modules\//);
  assert.match(out, /__pycache__\//);
});

test("generate falls back to general", () => {
  const out = generate(["unknown"]);
  assert.match(out, /\.DS_Store/);
});
