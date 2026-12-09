const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const cli = path.join(__dirname, "../bin/cli.js");
const run = (args, cwd) => spawnSync(process.execPath, [cli, ...args], { cwd, encoding: "utf8" });

test("version / help", () => {
  assert.match(run(["-v"]).stdout, /^\d+\.\d+\.\d+/);
  assert.match(run(["help"]).stdout, /create <이름>/);
  assert.strictEqual(run(["nope"]).status, 1);
});

test("create rejects bad names and unknown templates", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sun-"));
  assert.strictEqual(run(["create", "../evil", "--no-install"], tmp).status, 1);
  assert.strictEqual(run(["create", "ok", "--template", "zzz", "--no-install"], tmp).status, 1);
});

test("create + route generate files", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sun-"));
  const r = run(["create", "demo", "--template", "api", "--port", "4100", "--no-install"], tmp);
  assert.strictEqual(r.status, 0, r.stderr);
  const dir = path.join(tmp, "demo");
  for (const f of ["app.js", ".env", ".gitignore", ".env.example", "routes/users.js", "test/users.test.js"]) assert.ok(fs.existsSync(path.join(dir, f)), f);
  assert.match(fs.readFileSync(path.join(dir, ".env"), "utf8"), /^PORT=4100$/m);
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).name, "demo");
  assert.strictEqual(run(["route", "hello", "--methods", "get,post"], dir).status, 0);
  assert.ok(fs.existsSync(path.join(dir, "routes/hello.js")));
  assert.strictEqual(run(["route", "hello"], dir).status, 1);
});

test("add rejects unsafe package names", () => {
  assert.strictEqual(run(["add", "x;rm -rf /"], os.tmpdir()).status, 1);
});
