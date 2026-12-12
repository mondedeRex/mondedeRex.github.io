import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../dist/client/", import.meta.url);
const html = await readFile(new URL("index.html", root), "utf8");
const page = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");

test("exports the profile and metadata without template text", () => {
  assert.match(page, /<title>Yuhan Fu \(符宇涵\) — Tsinghua University<\/title>/);
  assert.match(page, /Multi-agent systems and language models/);
  assert.match(page, /property="og:image" content="https:\/\/mondederex.github.io\/og.jpg/);
  assert.doesNotMatch(html, /economics|ADD PHOTO|\[YOUR |codex-preview|react-loading-skeleton|href="#"|\/cv.pdf/i);
});

test("both papers have public links, contribution notes and citations", () => {
  const articles = page.match(/<article\b[^>]*>[\s\S]*?<\/article>/g);
  assert.equal(articles.length, 2);
  for (const [id, title, equal] of [
    ["2607.27686", "Evaluating and Pricing Advertisements in AI-Generated Responses", "Zimeng Huang"],
    ["2607.25590", "PILA: Plug-and-Play Insertion for LLM-native Advertising", "Zhaowei Zhang"],
  ]) {
    const paper = articles.find(item => item.includes(title));
    assert.ok(paper);
    assert.ok(paper.includes('href="https://arxiv.org/abs/' + id + '"'));
    assert.ok(paper.includes('href="https://arxiv.org/pdf/' + id + '"'));
    assert.ok(paper.includes("eprint = {" + id + "}"));
    assert.ok(paper.includes(equal + "<sup>*</sup>"));
    assert.ok(paper.includes("<strong>Yuhan Fu</strong><sup>*</sup>"));
    assert.equal(paper.match(/<sup>/g).length, 2);
  }
});

test("navigation targets and local assets exist", async () => {
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(page.includes('id="' + id + '"'), id);
  }
  for (const [, file] of page.matchAll(/(?:src|href)="\/([^"?]+)"/g)) {
    await access(new URL(file, root));
  }
  for (const name of ["orbits.svg", "favicon.svg", "og.jpg"]) await access(new URL(name, root));
});
