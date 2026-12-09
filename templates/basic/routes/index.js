const path = require("path");
const fs = require("fs");

module.exports = async function (fastify, opts) {
  const { config } = fastify;

  fastify.get("/", async () => config.msg);

  fastify.get("/health", async () => ({
    status: "ok",
    uptime: Math.round(process.uptime()),
    memoryMB: Math.round(process.memoryUsage().rss / 1048576),
    node: process.version,
  }));

  fastify.get("/time", async () => ({ iso: new Date().toISOString(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone }));

  fastify.get("/html", async (request, reply) => {
    if (!["ok", "on"].includes(config.response)) {
      return reply.code(403).send("not at all!");
    }
    // 프로젝트 폴더 밖 경로 차단
    const file = path.resolve(config.root, config.html);
    if (!file.startsWith(config.root + path.sep) || !fs.existsSync(file)) {
      return reply.code(404).send("no html");
    }
    return reply.type("text/html").send(fs.readFileSync(file));
  });

  fastify.post("/api", async (request) => ({ received: request.body }));
};
