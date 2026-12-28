import {
  RestClientV5,
  WebsocketClient,
  type RestClientOptions,
} from 'bybit-api';

export type BybitEnv = 'testnet' | 'demo' | 'mainnet';

function readEnv(): BybitEnv {
  const value = process.env.BYBIT_ENV ?? 'testnet';
  if (value === 'testnet' || value === 'demo' || value === 'mainnet') {
    return value;
  }
  throw new Error(`Unknown BYBIT_ENV: ${value}`);
}

export const bybitEnv: BybitEnv = readEnv();

// Each environment has its own key pair. Never fall back to mainnet keys.
const prefix = {
  testnet: 'BYBIT_TESTNET',
  demo: 'BYBIT_DEMO',
  mainnet: 'BYBIT_MAINNET',
}[bybitEnv];

const options: RestClientOptions = {
  key: process.env[`${prefix}_API_KEY`] || undefined,
  secret: process.env[`${prefix}_API_SECRET`] || undefined,
  testnet: bybitEnv === 'testnet',
  demoTrading: bybitEnv === 'demo',
};

export const rest = new RestClientV5(options);
export const ws = new WebsocketClient(options);

const time = await rest.getServerTime();
console.log('BYBIT_ENV =', bybitEnv);
console.log(
  'flags: testnet =',
  options.testnet,
  ', demoTrading =',
  options.demoTrading,
);
console.log('server time:', time.retCode, time.retMsg);
