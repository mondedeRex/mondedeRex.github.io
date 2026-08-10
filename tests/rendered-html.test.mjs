import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("exports the academic portfolio as static HTML", async () => {
  const html = await readFile(new URL("../dist/client/index.html", import.meta.url), "utf8");
  assert.match(html, /AI Researcher/);
  assert.match(html, /Selected papers/);
  assert.match(html, /Open to collaboration/);
  assert.match(html, /og\.jpg/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});
