# AGENTS.md

Guidance for AI agents working in this repository.

## Project status

**SISTEMA DE INVENTARIO Y CADUCIDAD** (inventory and expiry tracking) is named in `README.md`, but the repository currently contains **no application source**, dependency manifests, Docker/Compose files, CI workflows, or documented run/test commands. Treat it as a **greenfield stub** until implementation lands on `main`.

## Cursor Cloud specific instructions

### Services

| Service | Required for E2E | Notes |
|---------|------------------|-------|
| Application (API/web) | — | Not present in repo |
| Database | — | Not referenced |
| Other (Redis, queues, etc.) | — | Not referenced |

There is nothing to start with `docker compose up`, `npm run dev`, or similar until those files exist.

### VM toolchain (verified on Cloud Agent VMs)

- **Node.js** via nvm (v22.x) with **npm**, **pnpm**, and **yarn**
- **Python** 3.12
- **Git** 2.43+
- **Docker** is not installed on the default Cloud Agent VM; prefer native Node/Python workflows or install Docker only if the project later requires it and the agent has permission to do so.

### Lint / test / build / run

No commands are defined in this repository yet. When code is added, document the canonical commands here and in `README.md` (for example `pnpm install`, `pnpm lint`, `pnpm test`, `pnpm dev`).

### Update script behavior

The VM startup update script is intentionally minimal (`true`) because there are no lockfiles or package manifests to refresh. **After** adding `package.json`, `requirements.txt`, `pyproject.toml`, or similar, change the update script to the appropriate install command (for example `pnpm install --frozen-lockfile`) via the environment setup flow.

### Gotchas

- Do not assume a stack (React, Django, etc.) from the repo name alone; read manifests once they exist.
- Pushing application code is out of scope for environment-only tasks unless explicitly requested.
- Until an app exists, “hello world” E2E checks are limited to repo/VM sanity (git clean, README present, toolchain versions).
