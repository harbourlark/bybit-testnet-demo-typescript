// Floor a value to a Bybit instrument step (tickSize or qtyStep) and keep its decimal places.
export function roundDown(value: number, step: string): string {
  const stepNum = Number(step);
  const decimals = step.includes('.')
    ? (step.replace(/0+$/, '').split('.')[1] ?? '').length
    : 0;
  const floored = Math.floor(value / stepNum + 1e-9) * stepNum;
  return floored.toFixed(decimals);
}

export function hasKeys(...names: string[]): boolean {
  return names.every((name) => Boolean(process.env[name]));
}
