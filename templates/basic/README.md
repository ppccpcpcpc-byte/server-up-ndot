# my-server

`server-up-ndot` 으로 만든 Fastify 서버.

```bash
npm install
npm run dev     # 자동 재시작
npm start
npm test
```

## 기본 라우트
| 경로 | 설명 |
|---|---|
| `GET /` | `.env` 의 MSG_ROOT |
| `GET /health` | 상태 확인 (uptime, 메모리) |
| `GET /time` | 서버 시간 |
| `GET /html` | `.env` 의 HTML_FILE (RESPONSE=ok 일 때) |
| `POST /api` | 받은 body 를 그대로 반환 |

`routes/` 폴더의 `.js` 파일은 자동으로 등록됩니다.
`npx server-up-ndot route hello` 로 새 라우트를 만들 수 있어요.

## 환경 변수 (.env)
PORT, HOST, MSG_ROOT, HTML_FILE, RESPONSE, CORS_ORIGIN, RATE_LIMIT, LOG_LEVEL
