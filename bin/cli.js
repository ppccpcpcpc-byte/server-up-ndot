#!/usr/bin/env node
const { parseArgs, c, log, pkgVersion } = require("../lib/utils");

const HELP = `
${c.bold("server-up-ndot")} v${pkgVersion()} — Node.js(Fastify) 서버 생성기 / 라이브러리 자동 설치

사용법: server-up-ndot <명령> [옵션]

명령:
  create <이름>     새 서버 프로젝트 생성
      --template basic|api   템플릿 선택 (기본 basic)
      --port <번호>          .env 의 PORT 지정
      --git                  git init 실행
      --no-install           npm install 건너뛰기
  dev               서버 실행 (app.js 가 있는 폴더에서)
      --watch                파일 변경 시 자동 재시작
      --port <번호>          포트 지정
      --file <파일>          시작 파일 (기본 app.js)
  start             production 모드로 실행
  add <패키지...>   라이브러리 설치 (add @auth, add --list 로 preset 확인)
  route <이름>      routes/<이름>.js 생성  [--methods get,post]
  doctor            환경 진단
  build             이 도구를 로컬에 npm link
  notice            보안 공지 보기
  help, -h          도움말
  version, -v       버전
`;

async function main() {
  const { _, flags } = parseArgs(process.argv.slice(2));
  const cmd = _[0];

  if (flags.v || flags.version || cmd === "version") return console.log(pkgVersion()), 0;
  if (!cmd || flags.h || flags.help || cmd === "help") return console.log(HELP), 0;

  switch (cmd) {
    case "create": return require("../lib/create")(_[1], flags);
    case "dev": return require("../lib/dev")(flags);
    case "start": return require("../lib/dev")(flags, { production: true });
    case "add": return require("../lib/add")(_.slice(1), flags);
    case "route": return require("../lib/route")(_[1], flags);
    case "doctor": return require("../lib/doctor")();
    case "build": return require("../lib/build")();
    case "notice": return require("../lib/notice")();
    default:
      log.err(`알 수 없는 명령: ${cmd}`);
      console.log(HELP);
      return 1;
  }
}

Promise.resolve(main()).then((code) => {
  // dev/start 는 자식 프로세스가 끝날 때까지 살아 있어야 함 (undefined 반환)
  if (typeof code === "number") process.exitCode = code;
});
