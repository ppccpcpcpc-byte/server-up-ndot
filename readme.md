#!!warn!!
## Npm account recovery process. It's only in GIT, I will recover quickly.

[PL welcome!](https://github.com/ppccpcpcpc-byte/server-up-ndot)

# server-up-ndot

Simple server generator and auto library install for Node.js.

## Compatibility
- arm64
  - aarc64
    - termux
- amd64
  - x86
    - x86_64
  - linux
  - windows

## github
### github:
`https://github.com/ppccpcpcpc-byte/server-up-ndot`

## Install

server library install:
```bash
npm install server-up-ndot
```

## Usage

note:plz your computer turn on(else do.)
do:
```node
if (!computer.turn.on) {
computer.turn.on = True
on()
}
else if (EOFerror) {
console.log("....If EOF occurs during booting, my heart is also at its end.")
} else {
console.log("TURN ON THE COMPUTER PLEASSSSSSSE!")
}
```

Create a new server project:

```bash
npx server-up-ndot create myserver
npx server-up-ndot create myserver --template api --port 4000 --git
```

Run the server (**run it from where app.js is located**):

```bash
npx server-up-ndot dev --watch     # auto restart on change
npx server-up-ndot start           # production mode
```

### Commands
| command | description |
|---|---|
| `create <name>` | new project. `--template basic\|api`, `--port`, `--git`, `--no-install` |
| `dev` | run app.js. `--watch`, `--port`, `--file` |
| `start` | run in production mode |
| `add <pkg...>` | install libraries. presets: `add @auth`, `add @db`, `add --list` |
| `route <name>` | generate `routes/<name>.js` (`--methods get,post`) |
| `doctor` | check Node version, app.js, .env, port |
| `build` | local `npm link` |
| `notice` | show the security notice |
| `help` / `version` | |

### Template features
- Fastify 5 + helmet + CORS + rate limit + static files (`/public/`)
- `routes/*.js` auto-loaded, `/health`, `/time`, `/html`, `POST /api`
- automatic free-port search, graceful shutdown
- `.env` / `.env.example`, Dockerfile, `node --test` tests
- `api` template: in-memory `/users` CRUD with JSON-schema validation

## Patch Notes

## 2.1.x

### 2.1.0
- new commands: `start`, `add`, `route`, `doctor`, `notice`, `help`, `version`
- `create`: `--template`, `--port`, `--git`, `--no-install`, project name validation, auto `npm install`
- `dev`: `--watch`, `--port`, `--file`, signal forwarding
- `build`: no longer re-clones the repo, now runs `npm link` locally
- template rewritten for Fastify 5 (it was still Express/`@fastify/static` missing), fixed broken `.env` quote
- template: helmet, rate limit, static files, route autoload, `/health`, Dockerfile, tests, `api` template
- security: **removed the `installze` script** (it piped a script downloaded from a raw IP into `sh`)
- security: removed ~40 unused `"*"` dependencies; the CLI itself now has zero dependencies
- security notice is no longer printed on every `create`/`dev` (use `notice`)

## 2.x.x

### 2.0.1
- fix build bug
  - add a ci

### 2.0.0
- server framework:express -> Fastify 

## 1.3.x

### 1.3.8
- add a cve code(e,g:cve-xxxx-xxxxx)

### 1.3.7
- There was a problem with the environment :( rollbacked.

### 1.3.5
- sicu report updated

### 1.3.4
- sicu news updated

### 1.3.3
- Just joke readme(lmaoooooooooo)

### 1.3.2
- Typo correction

### 1.3.1
- add a PR(github)

### 1.3.0
- add a local build(usage:)
```bash
npx server-up-ndot build
```

## 1.2.x

### 1.2.5
- Specify OS and compatibility

### 1.2.4
- new github button

### 1.2.3
- open code whit github
  - on this url->[github](https://github.com/ppccpcpcpc-byte/server-up-ndot)

### 1.2.2
- new command `dev`
### 1.2.1
- new folder "public"

### 1.2.0
- This is now official release!
- bug patch

### 1.2.0-beta.3(pre-release)
- the new .env details!
  - html path
  - msg for /
- Final release comming soon!

### 1.2.0-beta.1(pre-release)
- Final release coming soon!

### 1.2.0-alpha.3
- Added a .env

### 1.2.0-alpha.1
- Prevent port overlap(alhpa)

## 1.1.x

### 1.1.8
- typo correction

### 1.1.7
- edit readme.md

### 1.1.6
- **real** edit `README.md` (*￣∇￣)ノ

### 1.1.5
- Edit `README.md`
- New sample code

### 1.1.4
- Fix security issues
  - deleted package `node-fetch`
  - deleted package `formdata-polyfill`
  - deleted package `fetch-blob`

### 1.1.3
- Fix security issues
  - deleted package `koa`

### 1.1.2
- Fix security issues
  - deleted package `body-parser`
- Fix license
