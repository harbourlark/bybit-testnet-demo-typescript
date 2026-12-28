import { RestClientV5, type OrderParamsV5 } from 'bybit-api';
import { hasKeys, roundDown } from './round.js';

const env = process.env.BYBIT_ENV === 'demo' ? 'demo' : 'testnet';
const prefix = env === 'demo' ? 'BYBIT_DEMO' : 'BYBIT_TESTNET';
const live = hasKeys(`${prefix}_API_KEY`, `${prefix}_API_SECRET`);
const symbol = 'BTCUSDT';

const client = new RestClientV5({
  key: process.env[`${prefix}_API_KEY`],
  secret: process.env[`${prefix}_API_SECRET`],
  testnet: env === 'testnet',
  demoTrading: env === 'demo',
});

const info = await client.getInstrumentsInfo({ category: 'linear', symbol });
const instrument = info.result.list[0];
if (!instrument || !('priceFilter' in instrument)) {
  throw new Error(`No linear instrument for ${symbol}`);
}
const book = await client.getOrderbook({
  category: 'linear',
  symbol,
  limit: 5,
});
const bestBid = Number(book.result.b[0]?.[0]);

// Resting post-only buy limit 10% below the best bid, so it does not fill
const price = roundDown(bestBid * 0.9, instrument.priceFilter.tickSize);
const { qtyStep, minOrderQty, minNotionalValue } = instrument.lotSizeFilter;
const minNotional = Number(minNotionalValue ?? '5');
const rawQty = Math.max(
  Number(minOrderQty),
  (minNotional * 1.1) / Number(price) + Number(qtyStep),
);
const qty = roundDown(rawQty, qtyStep);

const order: OrderParamsV5 = {
  category: 'linear',
  symbol,
  side: 'Buy',
  orderType: 'Limit',
  qty,
  price,
  timeInForce: 'PostOnly',
};

console.log(`BYBIT_ENV = ${env}`);
console.log(`${env} BTCUSDT best bid: ${book.result.b[0]?.[0]}`);
console.log(
  `tickSize: ${instrument.priceFilter.tickSize}` +
    ` qtyStep: ${qtyStep} minNotional: ${minNotional}`,
);

if (!live) {
  console.log(`No ${prefix} keys set, dry run. Payload for submitOrder:`);
  console.log(JSON.stringify(order, null, 2));
  console.log('Then cancelOrder with { category, symbol, orderId }.');
} else {
  if (env === 'demo') {
    const funds = await client.requestDemoTradingFunds({
      adjustType: 0,
      utaDemoApplyMoney: [{ coin: 'USDT', amountStr: '10000' }],
    });
    console.log('demo funds', funds.retCode, funds.retMsg);
  }
  const placed = await client.submitOrder(order);
  if (placed.retCode !== 0) {
    throw new Error(`submitOrder: ${placed.retCode} ${placed.retMsg}`);
  }
  const open = await client.getActiveOrders({
    category: 'linear',
    symbol,
    orderId: placed.result.orderId,
  });
  const cancelled = await client.cancelOrder({
    category: 'linear',
    symbol,
    orderId: placed.result.orderId,
  });
  console.log({
    orderId: placed.result.orderId,
    queriedStatus: open.result.list[0]?.orderStatus,
    cancel: cancelled.retMsg,
  });
}
