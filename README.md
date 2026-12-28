# bybit-testnet-demo-typescript

Bybit V5 Testnet and Demo Trading examples in TypeScript, built on [`bybit-api`](https://github.com/sieblyio/bybit-api) 4.10.2, the Siebly Bybit API SDK for JavaScript and TypeScript.

Companion code for the AlgoTradingDaisy video "Bybit V5 Testnet & Demo Trading in TypeScript: SDK Tutorial".

## Which flag selects which environment

| Environment | Flags on `RestClientV5` and `WebsocketClient` | REST host |
| --- | --- | --- |
| Bybit Testnet | `testnet: true`, `demoTrading: false` | `https://api-testnet.bybit.com` |
| Bybit Demo Trading | `testnet: false`, `demoTrading: true` | `https://api-demo.bybit.com` |
| Production | both flags `false` or omitted | `https://api.bybit.com` |

Bybit Testnet is a separate sandbox with its own account, its own API keys and its own order books. Bybit Demo Trading is a demo account created from your mainnet login, and its private calls use simulated funds. In `bybit-api` 4.10.2, demo REST and private streams go to the demo hosts, while public WebSocket topics stay on the mainnet public streams. Do not set `testnet: true` and `demoTrading: true` together: that combination can send REST and private streams to demo but public streams to testnet. Demo trading does not support the WebSocket Trade API, so send demo orders over REST.

See the [Siebly guide to Bybit testing environments](https://docs.siebly.com/bybit/guides/testing-environments.html) and the [Bybit testnet and demo trading walkthrough](https://blog.siebly.io/bybit-testnet-demo-trading-nodejs-typescript/).

## Setup

```bash
git clone https://github.com/harbourlark/bybit-testnet-demo-typescript.git
cd bybit-testnet-demo-typescript
npm install
npm run typecheck
cp .env.example .env
```

Public calls (`getServerTime`, `getInstrumentsInfo`, `getOrderbook`, public streams) run without keys. The order example places, queries and cancels a resting post-only limit order only when the matching keys are set. Without keys it runs as a dry run and prints the exact `submitOrder` payload built from the live order book and the instrument filters.

## Examples

| Script | Command | What it does |
| --- | --- | --- |
| `src/01-quickstart.ts` | `npm run quickstart` | Server time on Bybit Testnet and Demo Trading |
| `src/02-clients-setup.ts` | `npm run clients` | `RestClientV5` and `WebsocketClient` for testnet and demo side by side |
| `src/03-market-data.ts` | `npm run market` | BTCUSDT linear instrument filters and order book on both environments |
| `src/04-order-lifecycle.ts` | `npm run order` | Post-only BTCUSDT limit order, query and cancel, or a dry run payload (`BYBIT_ENV=demo` for demo) |
| `src/05-websocket-streams.ts` | `npm run streams` | Public BTCUSDT linear order book streams on testnet and demo |
| `src/06-env-switch.ts` | `npm run env` | Pick the environment with `BYBIT_ENV=testnet`, `demo` or `mainnet` |

## Using test environments

Test environments are for checking request formats, credentials, order handling and reconnects. Testnet liquidity, prices and fills can differ from production, and balances may be reset, so they are not a reliable place to judge a strategy.

## Links

- [bybit-api on GitHub](https://github.com/sieblyio/bybit-api)
- [Bybit SDK getting started](https://docs.siebly.com/bybit/getting-started.html)
- [Bybit JavaScript SDK](https://siebly.com/sdk/bybit/javascript)
- [Bybit SDK tutorial](https://siebly.io/sdk/bybit/javascript/tutorial)

## Licence

MIT
