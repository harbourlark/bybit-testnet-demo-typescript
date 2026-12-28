import { RestClientV5 } from 'bybit-api';

// Pick one environment per client. Never enable both flags.
const testnet = new RestClientV5({ testnet: true });
const demo = new RestClientV5({ demoTrading: true });

const [testnetTime, demoTime] = await Promise.all([
  testnet.getServerTime(),
  demo.getServerTime(),
]);

console.log('testnet', testnetTime.retCode, testnetTime.retMsg);
console.log('demo', demoTime.retCode, demoTime.retMsg);
console.log(
  'testnet server time:',
  new Date(Number(testnetTime.result.timeSecond) * 1000).toISOString(),
);
console.log(
  'demo server time:   ',
  new Date(Number(demoTime.result.timeSecond) * 1000).toISOString(),
);
