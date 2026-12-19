import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const scriptPath = join(here, "ast-grep-scan.mjs");
const astGrepDir = join(here, "..", "..", "ast-grep");

function makeFixture({ withSgconfig = true } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "ast-grep-scan-test-"));
  if (withSgconfig) {
    cpSync(astGrepDir, join(dir, ".claude", "ast-grep"), { recursive: true });
  }
  return dir;
}

function writeSource(dir, name, content) {
  const path = join(dir, name);
  writeFileSync(path, content);
  return path;
}

function runHook(projectDir, filePath) {
  return execFileSync("node", [scriptPath], {
    cwd: projectDir,
    env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir },
    input: JSON.stringify({ tool_input: { file_path: filePath } }),
    encoding: "utf8",
  });
}

test("skips a non-.ts file silently", () => {
  const dir = makeFixture();
  const file = writeSource(dir, "notes.md", "// looks like a comment but isn't TS");
  const out = runHook(dir, file);
  assert.equal(out, "");
  rmSync(dir, { recursive: true, force: true });
});

test("skips a .ts file silently when sgconfig.yml is missing", () => {
  const dir = makeFixture({ withSgconfig: false });
  const file = writeSource(dir, "sample.ts", "// a comment\nexport const x = 1;\n");
  const out = runHook(dir, file);
  assert.equal(out, "");
  rmSync(dir, { recursive: true, force: true });
});

test("passes a clean .ts file with no comments", () => {
  const dir = makeFixture();
  const file = writeSource(dir, "clean.ts", "export const x = 1;\n");
  const out = runHook(dir, file);
  assert.equal(out, "");
  rmSync(dir, { recursive: true, force: true });
});

test("flags a .ts file containing a comment, in the same turn", () => {
  const dir = makeFixture();
  const file = writeSource(dir, "sample.ts", "// a line comment\nexport const x = 1;\n");
  assert.throws(() => runHook(dir, file), (error) => {
    assert.equal(error.status, 2);
    assert.match(error.stderr, /no-comments/);
    return true;
  });
  rmSync(dir, { recursive: true, force: true });
});
