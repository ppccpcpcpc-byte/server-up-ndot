const { test } = require("node:test");
const assert = require("node:assert");
const { build } = require("../app");

test("users CRUD", async () => {
  const app = await build({ logLevel: "silent" });
  const created = await app.inject({ method: "POST", url: "/users", payload: { name: "mussac" } });
  assert.strictEqual(created.statusCode, 201);
  const id = created.json().id;
  assert.strictEqual((await app.inject(`/users/${id}`)).json().name, "mussac");
  assert.strictEqual((await app.inject({ method: "POST", url: "/users", payload: {} })).statusCode, 400);
  assert.strictEqual((await app.inject({ method: "DELETE", url: `/users/${id}` })).statusCode, 204);
  assert.strictEqual((await app.inject(`/users/${id}`)).statusCode, 404);
  await app.close();
});
