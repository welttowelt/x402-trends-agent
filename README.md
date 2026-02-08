# x402-trends-agent

Minimal trends aggregator agent with paid endpoints via x402 middleware.

## What it does

- Exposes a free root endpoint (`/`)
- Exposes paid endpoints:
  - `/trends/hn`
  - `/trends/crypto`
- Uses `@lucid-agents/core` + `@lucid-agents/x402`

## Quickstart

```bash
npm install
npm run dev
```

Server runs on `PORT` (default `3000`).

## Environment

Copy and edit:

```bash
cp .env.example .env
```

Required for real usage:

- `WALLET_PRIVATE_KEY` for agent wallet auth

Optional:

- `PORT` (default: `3000`)

## Notes

Current trend data is mocked in `src/index.ts` and can be replaced with live upstream integrations.
