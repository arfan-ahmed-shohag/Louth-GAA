# Louth-GAA

Clickable design mockup for the Louth GAA website, built with Next.js, Tailwind CSS and TypeScript.
All content sits in files under `data/`. There is no database, CMS or login, and no environment variables are needed.

## Run with Docker

```bash
docker compose up --build
```

Open http://localhost:3000. If that port is taken, set `PORT`, for example `PORT=8080 docker compose up --build`.

## Run without Docker

Needs Node.js 24 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

## Checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

`CLAUDE.md` explains the project rules, where things are, where the content came from, and what is left to settle before launch.
