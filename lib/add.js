const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { log } = require("./utils");

// 자주 쓰는 라이브러리 묶음 (preset)
const PRESETS = {
  db: ["mongoose"],
  sql: ["pg", "mysql2"],
  cache: ["ioredis"],
  auth: ["jsonwebtoken", "@fastify/cookie", "@fastify/jwt"],
  upload: ["@fastify/multipart"],
  ws: ["@fastify/websocket"],
  utils: ["dayjs", "lodash", "uuid", "zod"],
  mail: ["nodemailer"],
  image: ["sharp"],
  compress: ["@fastify/compress"],
};
const SAFE = /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*(@[\w.^~<>=*-]+)?$/i;

/** add <lib...> | add @preset  — 현재 프로젝트에 라이브러리 자동 설치 */
module.exports = function add(names, flags = {}) {
  if (flags.list || names.length === 0) {
    console.log("사용법: server-up-ndot add <패키지...>  또는  add @<preset>\n\npreset:");
    for (const [k, v] of Object.entries(PRESETS)) console.log(`  @${k.padEnd(9)} ${v.join(" ")}`);
    return 0;
  }
  if (!fs.existsSync(path.join(process.cwd(), "package.json"))) return log.err("package.json 이 없는 폴더입니다."), 1;

  const pkgs = [];
  for (const n of names) {
    if (n.startsWith("@") && PRESETS[n.slice(1)]) pkgs.push(...PRESETS[n.slice(1)]);
    else if (SAFE.test(n)) pkgs.push(n);
    else return log.err(`허용되지 않는 패키지 이름: ${n}`), 1;
  }
  const uniq = [...new Set(pkgs)];
  log.info(`설치: ${uniq.join(" ")}`);
  const args = ["install", ...uniq, ...(flags.dev ? ["--save-dev"] : [])];
  const r = spawnSync("npm", args, { stdio: "inherit", shell: false });
  r.status === 0 ? log.ok("설치 완료") : log.err("설치 실패");
  return r.status || 0;
};
