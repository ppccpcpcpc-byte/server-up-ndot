const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { log, c, copyFolder, validName } = require("./utils");

// npm 은 .gitignore 를 배포에서 제외하므로 이름을 바꿔 저장해 둔다
const RENAME = { gitignore: ".gitignore", "env.example": ".env.example" };
const TEMPLATES = ["basic", "api"];

module.exports = function create(name = "server-app", flags = {}) {
  if (!validName(name)) return log.err(`잘못된 프로젝트 이름: "${name}" (영문/숫자/._- 만 가능)`), 1;

  const tpl = flags.template === true || !flags.template ? "basic" : flags.template;
  if (!TEMPLATES.includes(tpl)) return log.err(`없는 템플릿: ${tpl} (사용 가능: ${TEMPLATES.join(", ")})`), 1;

  const projectPath = path.join(process.cwd(), name);
  if (fs.existsSync(projectPath)) return log.err("Folder already exists"), 1;

  const base = path.join(__dirname, "../templates/basic");
  copyFolder(base, projectPath, RENAME);
  if (tpl !== "basic") {
    // 템플릿 위에 덮어쓰기
    copyFolder(path.join(__dirname, "../templates", tpl), projectPath, RENAME);
  }

  // package.json 이름 반영
  const pj = path.join(projectPath, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pj, "utf8"));
  pkg.name = name.toLowerCase();
  fs.writeFileSync(pj, JSON.stringify(pkg, null, 2) + "\n");

  // .env 포트/메시지 반영
  const envPath = path.join(projectPath, ".env");
  let env = fs.readFileSync(envPath, "utf8");
  if (flags.port && /^\d+$/.test(String(flags.port))) env = env.replace(/^PORT=.*$/m, `PORT=${flags.port}`);
  fs.writeFileSync(envPath, env);

  log.ok(`Server created: ${c.bold(name)} (template: ${tpl})`);

  if (flags.git) {
    const r = spawnSync("git", ["init", "-q"], { cwd: projectPath });
    r.status === 0 ? log.ok("git init 완료") : log.warn("git init 실패 (git 설치 확인)");
  }

  if (!flags["no-install"]) {
    log.info("의존성 설치 중... (건너뛰려면 --no-install)");
    const r = spawnSync("npm", ["install", "--no-audit", "--no-fund"], {
      cwd: projectPath,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    r.status === 0 ? log.ok("설치 완료") : log.warn("npm install 실패 — 직접 실행해 주세요");
  }

  console.log(`\n다음 단계:\n  cd ${name}\n  ${flags["no-install"] ? "npm install\n  " : ""}npx server-up-ndot dev --watch\n`);
  return 0;
};
