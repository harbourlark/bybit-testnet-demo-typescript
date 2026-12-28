import { RestClientV5 } from 'bybit-api';

const testnet = new RestClientV5({ testnet: true });
const demo = new RestClientV5({ demoTrading: true });
const symbol = 'BTCUSDT';

for (const [name, client] of [
  ['Testnet', testnet],
  ['Demo   ', demo],
] as const) {
  const info = await client.getInstrumentsInfo({
    category: 'linear',
    symbol,
  });
  const instrument = info.result.list[0];
  if (!instrument || !('priceFilter' in instrument)) {
    throw new Error(`No linear instrument for ${symbol}`);
  }
  const book = await client.getOrderbook({
    category: 'linear',
    symbol,
    limit: 5,
  });
  console.log(
    `${name} BTCUSDT tickSize: ${instrument.priceFilter.tickSize}` +
      ` qtyStep: ${instrument.lotSizeFilter.qtyStep}` +
      ` minNotional: ${instrument.lotSizeFilter.minNotionalValue}`,
  );
  console.log(
    `${name} BTCUSDT best bid/ask:`,
    book.result.b[0]?.[0],
    book.result.a[0]?.[0],
  );
}
