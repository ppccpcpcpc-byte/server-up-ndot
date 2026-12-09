const { test } = require("node:test");
const assert = require("node:assert");
const { build } = require("../app");

test("GET / returns message", async () => {
  const app = await build({ logLevel: "silent", msg: "hi" });
  const res = await app.inject("/");
  assert.strictEqual(res.statusCode, 200);
  assert.strictEqual(res.body, "hi");
  await app.close();
});

test("GET /health", async () => {
  const app = await build({ logLevel: "silent" });
  const res = await app.inject("/health");
  assert.strictEqual(res.json().status, "ok");
  await app.close();
});

test("POST /api echoes body", async () => {
  const app = await build({ logLevel: "silent" });
  const res = await app.inject({ method: "POST", url: "/api", payload: { a: 1 } });
  assert.deepStrictEqual(res.json(), { received: { a: 1 } });
  await app.close();
});

test("/html blocked when RESPONSE=blocked", async () => {
  const app = await build({ logLevel: "silent", response: "blocked" });
  assert.strictEqual((await app.inject("/html")).statusCode, 403);
  await app.close();
});

test("unknown path is 404", async () => {
  const app = await build({ logLevel: "silent" });
  assert.strictEqual((await app.inject("/nope")).statusCode, 404);
  await app.close();
});
