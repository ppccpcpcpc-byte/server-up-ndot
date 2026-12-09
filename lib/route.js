const fs = require("fs");
const path = require("path");
const { log, validName } = require("./utils");

/** route <name> [--methods get,post] : routes/<name>.js 생성 (app.js 가 자동으로 불러옴) */
module.exports = function route(name, flags = {}) {
  if (!name || !validName(name)) return log.err("사용법: server-up-ndot route <이름> [--methods get,post]"), 1;
  const dir = path.join(process.cwd(), "routes");
  if (!fs.existsSync(dir)) return log.err("routes/ 폴더가 없습니다. 프로젝트 루트에서 실행하세요."), 1;
  const file = path.join(dir, `${name}.js`);
  if (fs.existsSync(file)) return log.err(`이미 있음: routes/${name}.js`), 1;

  const allowed = ["get", "post", "put", "patch", "delete"];
  const methods = (typeof flags.methods === "string" ? flags.methods : "get").split(",").map((m) => m.trim().toLowerCase());
  if (!methods.every((m) => allowed.includes(m))) return log.err(`methods 는 ${allowed.join(",")} 중에서`), 1;

  const body = methods
    .map((m) => `  fastify.${m}("/${name}", async (request, reply) => {\n    return { route: "${name}", method: "${m.toUpperCase()}"${["get", "delete"].includes(m) ? "" : ", body: request.body"} };\n  });`)
    .join("\n\n");
  fs.writeFileSync(file, `module.exports = async function (fastify) {\n${body}\n};\n`);
  log.ok(`routes/${name}.js 생성 → /${name}`);
  return 0;
};
