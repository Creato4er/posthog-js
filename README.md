# Dependency Fixture

A minimal Node.js app for scanning four dependency acquisition patterns.

## Run

Requires Node.js 22+ and npm.

```sh
npm install
npm start
```

## Dependency examples

1. **Runtime download:** `runtime-fetch.mjs` fetches pinned `underscore@1.12.0` (CVE-2021-23358) directly from esm.sh and imports it without adding it to `package.json`.
   ```sh
   node runtime-fetch.mjs
   ```
2. **External library from an install script:** `scripts/install-external.sh` downloads the pinned `moment@2.29.1` (CVE-2022-24785, CVE-2022-31129) npm tarball with curl and extracts it outside `node_modules`.
   ```sh
   npm run install:external
   ```
3. **System-level dependencies:** `Dockerfile` uses the EOL `node:14.21.3-buster-slim` base image and installs pinned Debian 10 packages `ca-certificates=20200601~deb10u2`, `curl=7.64.0-4+deb10u2` and `libcurl4=7.64.0-4+deb10u2` from the frozen buster archive; `os-packages.txt` lists them separately from npm packages.
4. **Dependencies embedded in a precompiled binary:** `bin/bundled-tool` is a checked-in precompiled executable with statically linked `zlib@1.2.11` (CVE-2018-25032, CVE-2022-37434); its binary inventory is in `bin/bundled-tool.dependencies.txt` and `bin/NOTICE.md`.

The normal app uses four direct npm dependencies: `kleur@4.1.5`, `lodash@4.17.15` (CVE-2020-8203, CVE-2021-23337), `express@4.17.1` and `mkdirp@0.5.1`. The last two exist mainly for their vulnerable transitive dependencies: express pins `qs@6.7.0`, `cookie@0.4.0`, `path-to-regexp@0.1.7`, `send@0.17.1`, `serve-static@1.14.1` and `body-parser@1.19.0`; mkdirp pins `minimist@0.0.8`. The full graph is recorded by `package-lock.json`. The extra acquisition examples are opt-in, so `npm install` and `npm start` stay simple.

This is a dependency-scanning fixture with intentionally vulnerable versions, not a production app. Do not deploy it. Runtime downloads and installer downloads require network access when explicitly run.
