const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { log } = require("./utils");

/** dev: app.js 실행. --watch 로 파일 변경 시 자동 재시작, --port, --file 지원 */
function dev(flags = {}, { production = false } = {}) {
  const file = typeof flags.file === "string" ? flags.file : "app.js";
  if (!fs.existsSync(path.join(process.cwd(), file))) {
    log.err(`${file} 이(가) 없습니다. app.js 가 있는 폴더에서 실행하세요.`);
    return 1;
  }
  const args = [];
  if (flags.watch && !production) args.push("--watch");
  args.push(file);

  const env = { ...process.env };
  if (flags.port && /^\d+$/.test(String(flags.port))) env.PORT = String(flags.port);
  if (production) env.NODE_ENV = "production";
  else env.NODE_ENV = env.NODE_ENV || "development";

  const child = spawn(process.execPath, args, { stdio: "inherit", env });
  const forward = (sig) => () => child.kill(sig);
  process.on("SIGINT", forward("SIGINT"));
  process.on("SIGTERM", forward("SIGTERM"));
  child.on("exit", (code) => process.exit(code ?? 0));
  log.info(`${production ? "start" : "dev"}: node ${args.join(" ")}${flags.watch ? " (watch)" : ""}`);
}
module.exports = dev;
