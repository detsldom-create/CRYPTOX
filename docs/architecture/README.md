# Initial architecture

CryptoX starts as a pnpm TypeScript monorepo with two deployable applications:

- `apps/web`: Next.js App Router frontend.
- `apps/api`: NestJS modular API with a versioned REST prefix and OpenAPI docs.

The API owns business rules and future persistence integrations; the web app
does not treat local placeholder data as exchange data. The initial API health
route checks only that the process can respond. It is not a readiness check for
databases, wallets, or trading.

## Development boundaries

The initial increment intentionally contains no accounts, financial ledger,
wallet keys, deposits, withdrawals, prices, or order matching. Those features
must be introduced in separately reviewed stages, with ledger and custody
threat modeling before any value-bearing flow is implemented. Test adapters
must be clearly isolated from production integrations.

PostgreSQL, Redis, a matching engine, administration, and deployment
infrastructure are not provisioned yet. Add them when a concrete module
requires them, rather than introducing unused services into the first
increment.
