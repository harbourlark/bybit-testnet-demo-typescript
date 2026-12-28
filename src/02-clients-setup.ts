import { RestClientV5, WebsocketClient } from 'bybit-api';

// 1. Bybit Testnet: separate sandbox, own account and keys
export const testnetRest = new RestClientV5({
  key: process.env.BYBIT_TESTNET_API_KEY,
  secret: process.env.BYBIT_TESTNET_API_SECRET,
  testnet: true,
  demoTrading: false,
});

// 2. Bybit Demo Trading: demo account from your mainnet login
export const demoRest = new RestClientV5({
  key: process.env.BYBIT_DEMO_API_KEY,
  secret: process.env.BYBIT_DEMO_API_SECRET,
  testnet: false,
  demoTrading: true,
});

// WebsocketClient takes the same flags
export const testnetWs = new WebsocketClient({
  key: process.env.BYBIT_TESTNET_API_KEY,
  secret: process.env.BYBIT_TESTNET_API_SECRET,
  testnet: true,
  demoTrading: false,
});
export const demoWs = new WebsocketClient({
  key: process.env.BYBIT_DEMO_API_KEY,
  secret: process.env.BYBIT_DEMO_API_SECRET,
  testnet: false,
  demoTrading: true,
});

const [testnetTime, demoTime] = await Promise.all([
  testnetRest.getServerTime(),
  demoRest.getServerTime(),
]);

console.log({
  testnet: testnetTime.retCode === 0 ? 'OK' : testnetTime.retMsg,
  demo: demoTime.retCode === 0 ? 'OK' : demoTime.retMsg,
});
