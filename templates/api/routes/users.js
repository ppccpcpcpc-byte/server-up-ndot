// 메모리 기반 users CRUD 예제 (JSON Schema 검증 포함). DB 연결 시 교체하세요.
const users = new Map();
let nextId = 1;

const body = {
  type: "object",
  required: ["name"],
  additionalProperties: false,
  properties: { name: { type: "string", minLength: 1, maxLength: 50 }, email: { type: "string", maxLength: 100 } },
};
const params = { type: "object", properties: { id: { type: "integer" } } };

module.exports = async function (fastify) {
  fastify.get("/users", async () => [...users.values()]);

  fastify.get("/users/:id", { schema: { params } }, async (req, reply) => {
    const u = users.get(req.params.id);
    return u || reply.code(404).send({ error: "user not found" });
  });

  fastify.post("/users", { schema: { body } }, async (req, reply) => {
    const u = { id: nextId++, ...req.body };
    users.set(u.id, u);
    return reply.code(201).send(u);
  });

  fastify.put("/users/:id", { schema: { params, body } }, async (req, reply) => {
    if (!users.has(req.params.id)) return reply.code(404).send({ error: "user not found" });
    const u = { id: req.params.id, ...req.body };
    users.set(u.id, u);
    return u;
  });

  fastify.delete("/users/:id", { schema: { params } }, async (req, reply) => {
    return users.delete(req.params.id) ? reply.code(204).send() : reply.code(404).send({ error: "user not found" });
  });
};
