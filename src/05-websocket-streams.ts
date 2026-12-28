import { WebsocketClient } from 'bybit-api';

// Hide the SDK connection logs so the stream output stays readable
const quietLogger = { trace: () => {}, info: () => {}, error: console.error };

// Testnet public linear stream: testnet order books
const testnetWs = new WebsocketClient(
  { testnet: true, demoTrading: false },
  quietLogger,
);
// Demo public linear stream: bybit-api routes public topics to mainnet
const demoWs = new WebsocketClient(
  { testnet: false, demoTrading: true },
  quietLogger,
);

const counts = { testnet: 0, demo: 0 };
const best = {
  testnet: { bid: '', ask: '' },
  demo: { bid: '', ask: '' },
};

function track(name: 'testnet' | 'demo', ws: WebsocketClient): void {
  ws.on('update', (event) => {
    if (event.topic !== 'orderbook.50.BTCUSDT') return;
    // Delta updates only carry the changed side, so keep the latest of each
    const bid = event.data?.b?.[0]?.[0];
    if (bid) best[name].bid = bid;
    const ask = event.data?.a?.[0]?.[0];
    if (ask) best[name].ask = ask;
    if (!best[name].bid || !best[name].ask) return;
    counts[name] += 1;
    if (counts[name] <= 3) {
      const label = name === 'testnet' ? 'Testnet' : 'Demo   ';
      console.log(
        `${label} orderbook BTCUSDT best bid/ask:`,
        best[name].bid,
        best[name].ask,
      );
    }
  });
  ws.on('exception', (err) => console.error(`${name} WS error:`, err));
}

track('testnet', testnetWs);
track('demo', demoWs);
testnetWs.subscribeV5('orderbook.50.BTCUSDT', 'linear');
demoWs.subscribeV5('orderbook.50.BTCUSDT', 'linear');

// Close both connections once each stream has printed, or after 15 seconds
const started = Date.now();
const timer = setInterval(() => {
  const done = counts.testnet >= 3 && counts.demo >= 3;
  if (!done && Date.now() - started < 15000) return;
  clearInterval(timer);
  testnetWs.closeAll();
  demoWs.closeAll();
  console.log(
    `Received ${counts.testnet} testnet` +
      ` and ${counts.demo} demo order book updates.`,
  );
  process.exit(0);
}, 500);
