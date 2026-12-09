const fs = require("fs");
const path = require("path");
const { log, isPortFree } = require("./utils");

/** doctor: 환경 진단 */
module.exports = async function doctor() {
  let bad = 0;
  const check = (ok, good, fail, warnOnly) => {
    if (ok) log.ok(good);
    else (warnOnly ? log.warn : log.err)(fail), warnOnly || bad++;
  };
  const major = +process.versions.node.split(".")[0];
  check(major >= 20, `Node ${process.versions.node}`, `Node ${process.versions.node} — 20 이상 필요 (Fastify 5)`);
  const cwd = process.cwd();
  check(fs.existsSync(path.join(cwd, "app.js")), "app.js 있음", "app.js 없음 (프로젝트 루트에서 실행)");
  check(fs.existsSync(path.join(cwd, "node_modules")), "node_modules 있음", "node_modules 없음 → npm install", true);
  const envFile = path.join(cwd, ".env");
  check(fs.existsSync(envFile), ".env 있음", ".env 없음 (기본값 사용)", true);
  let port = 3000;
  if (fs.existsSync(envFile)) {
    const m = fs.readFileSync(envFile, "utf8").match(/^PORT=(\d+)/m);
    if (m) port = +m[1];
  }
  check(await isPortFree(port), `포트 ${port} 사용 가능`, `포트 ${port} 사용 중 (서버가 자동으로 다음 포트를 찾음)`, true);
  console.log(bad ? `\n문제 ${bad}개` : "\n이상 없음");
  return bad ? 1 : 0;
};
