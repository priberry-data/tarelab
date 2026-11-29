// Every pinned version in the repo must equal package.json, so a release can't ship a README,
// listing or site that points at an older tarelab.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const { version } = JSON.parse(read("package.json"));

test("every tarelab@x.y.z pin equals package.json", () => {
  const files = ["README.md", "smithery.yaml", "site/index.html", "site/llms.txt", "site/guides/claude-code-cost/index.html"];
  let seen = 0;
  for (const f of files) {
    let text = read(f);
    // Deep links such as Cursor's carry the MCP config base64-encoded.
    for (const m of text.matchAll(/config=([A-Za-z0-9+/]+=*)/g)) text += "\n" + Buffer.from(m[1], "base64").toString("utf8");
    for (const m of text.matchAll(/tarelab(?:@|%40)(\d+\.\d+\.\d+)/g)) {
      seen++;
      assert.equal(m[1], version, `${f} pins tarelab@${m[1]}, package.json is ${version}`);
    }
  }
  assert.ok(seen >= 3, "expected pins in the README, smithery.yaml and the site");
});

test("manifest versions equal package.json", () => {
  const server = JSON.parse(read("server.json"));
  assert.equal(server.version, version, "server.json version");
  for (const p of server.packages) assert.equal(p.version, version, "server.json package version");
  assert.equal(JSON.parse(read("gemini-extension.json")).version, version, "gemini-extension.json");
  assert.equal(JSON.parse(read(".claude-plugin/plugin.json")).version, version, ".claude-plugin/plugin.json");
});

test("the site shows the current version", () => {
  const html = read("site/index.html");
  assert.match(html, new RegExp(`class="dim ver"> ${version.replace(/\./g, "\\.")}<`), "site header version");
  assert.match(html, new RegExp(`tare scale v${version.replace(/\./g, "\\.")} `), "site boot line version");
  assert.match(read("site/llms.txt"), new RegExp(`Status: v${version.replace(/\./g, "\\.")},`), "llms.txt status");
  assert.match(read("site/term-data.js"), new RegExp(`"version":"${version.replace(/\./g, "\\.")}"`), "term-data.js (run site/build-term.mjs)");
});
