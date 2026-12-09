const { spawnSync } = require("child_process");
const path = require("path");
const { log } = require("./utils");

/** build: 이 패키지를 로컬에서 `npm link` (기존엔 저장소를 다시 clone 했음) */
function build() {
  const root = path.join(__dirname, "..");
  log.info(`local build: npm link (${root})`);
  const r = spawnSync("npm", ["link"], { cwd: root, stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) return log.err("build 실패"), 1;
  log.ok("build 완료 — 이제 어디서나 `server-up-ndot` 사용 가능");
  return 0;
}
module.exports = build;
