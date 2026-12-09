const path = require("path");
const fs = require("fs");
const net = require("net");
require("dotenv").config();

const config = {
  root: __dirname,
  port: Number(process.env.PORT) || 3000,
  host: process.env.HOST || "0.0.0.0",
  msg: process.env.MSG_ROOT || "segfaultandsegmentationfault",
  html: process.env.HTML_FILE || "./public/nonehtml.html",
  response: process.env.RESPONSE || "ok",
  corsOrigin: process.env.CORS_ORIGIN || "*",
  rateLimit: Number(process.env.RATE_LIMIT) || 100,
  logLevel: process.env.LOG_LEVEL || "info",
};

/** 서버 인스턴스 생성 (테스트에서 listen 없이 inject 로 사용 가능) */
async function build(overrides = {}) {
  const cfg = { ...config, ...overrides };
  const fastify = require("fastify")({ logger: cfg.logLevel === "silent" ? false : { level: cfg.logLevel } });
  fastify.decorate("config", cfg);

  await fastify.register(require("@fastify/helmet"), { contentSecurityPolicy: false });
  await fastify.register(require("@fastify/cors"), {
    origin: cfg.corsOrigin === "*" ? true : cfg.corsOrigin.split(",").map((s) => s.trim()),
  });
  await fastify.register(require("@fastify/rate-limit"), { max: cfg.rateLimit, timeWindow: "1 minute" });
  await fastify.register(require("@fastify/static"), { root: path.join(__dirname, "public"), prefix: "/public/" });

  // routes/ 폴더의 모든 .js 를 자동 등록
  const routesDir = path.join(__dirname, "routes");
  for (const file of fs.readdirSync(routesDir).filter((f) => f.endsWith(".js")).sort()) {
    await fastify.register(require(path.join(routesDir, file)));
  }

  fastify.setNotFoundHandler((request, reply) => {
    reply.code(404).send({ error: "Not Found", path: request.url });
  });

  return fastify;
}

function checkPort(port) {
  return new Promise((resolve) => {
    const s = net.createServer();
    s.once("error", () => resolve(false));
    s.once("listening", () => s.close(() => resolve(true)));
    s.listen(port);
  });
}

async function findPort(start) {
  let port = start;
  while (!(await checkPort(port)) && port < start + 100) {
    console.log(`⚠️ Port ${port} in use, trying ${port + 1}`);
    port++;
  }
  return port;
}

async function start() {
  const fastify = await build();
  const port = await findPort(config.port);
  try {
    await fastify.listen({ port, host: config.host });
    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }

  // Ctrl+C / 종료 시 연결을 정리하고 닫기
  const shutdown = async (sig) => {
    console.log(`\n${sig} received, closing...`);
    await fastify.close();
    process.exit(0);
  };
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

if (require.main === module) start();

module.exports = { build, config };
