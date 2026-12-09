const fs = require("fs");
const path = require("path");
const net = require("net");

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const wrap = (code) => (s) => (useColor ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const c = { red: wrap(31), green: wrap(32), yellow: wrap(33), cyan: wrap(36), dim: wrap(2), bold: wrap(1) };

const log = {
  info: (m) => console.log(c.cyan("i"), m),
  ok: (m) => console.log(c.green("✔"), m),
  warn: (m) => console.log(c.yellow("!"), m),
  err: (m) => console.error(c.red("✖"), m),
};

/** --key value / --key=value / --flag / -k 파서 */
function parseArgs(argv) {
  const flags = {};
  const _ = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      if (v !== undefined) flags[k] = v;
      else if (argv[i + 1] && !argv[i + 1].startsWith("-")) flags[k] = argv[++i];
      else flags[k] = true;
    } else if (a.startsWith("-") && a.length === 2) {
      flags[a.slice(1)] = true;
    } else _.push(a);
  }
  return { _, flags };
}

function copyFolder(src, dest, rename = {}) {
  fs.mkdirSync(dest, { recursive: true });
  for (const file of fs.readdirSync(src)) {
    const s = path.join(src, file);
    const d = path.join(dest, rename[file] || file);
    if (fs.statSync(s).isDirectory()) copyFolder(s, d, rename);
    else fs.copyFileSync(s, d);
  }
}

function isPortFree(port) {
  return new Promise((resolve) => {
    const s = net.createServer();
    s.once("error", () => resolve(false));
    s.once("listening", () => s.close(() => resolve(true)));
    s.listen(port);
  });
}

/** 프로젝트 이름 검사 (npm 패키지 이름 규칙 + 경로 탈출 방지) */
function validName(name) {
  return /^[a-z0-9][a-z0-9._-]*$/i.test(name) && !name.includes("..");
}

const pkgVersion = () => require("../package.json").version;

module.exports = { c, log, parseArgs, copyFolder, isPortFree, validName, pkgVersion };
