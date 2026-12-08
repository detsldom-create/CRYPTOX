# CryptoX

CryptoX is an exchange project being built incrementally, starting with a
TypeScript monorepo and independently runnable web and API applications. It is
not a live exchange and does not custody funds or provide trading services.

## Requirements

- Node.js 22 or newer
- pnpm 12 or newer

## Start locally

```sh
pnpm install
pnpm dev
```

The web app is available at [http://localhost:3000](http://localhost:3000).
The NestJS API listens on port 3001 and serves its OpenAPI documentation at
[http://localhost:3001/docs](http://localhost:3001/docs).

The web app checks the API's `/api/v1/health` endpoint and reports its actual
availability. No market data, accounts, or balances are simulated. Set
`API_PORT` or `API_BASE_URL` to override the local defaults; see
`.env.example`.

## Checks

```sh
pnpm build
pnpm test
```

## Current scope

The first increment establishes the web/API workspace, API health endpoint,
OpenAPI docs, and a health-aware web landing page. Authentication, persistence,
wallets, deposits, withdrawals, and trading are not implemented. Future work
must preserve that boundary and never present test or placeholder values as
real funds or market activity.

See [docs/architecture/README.md](docs/architecture/README.md) for the initial
architecture and staged development boundaries.

## Project page

The public project page is deployed with GitHub Pages:
<https://detsldom-create.github.io/CRYPTOX/>

## Screenshots

![CryptoX desktop page](docs/screenshots/cryptox-desktop.png)

![CryptoX mobile page](docs/screenshots/cryptox-mobile.png)
