export function convertTemperature(celsius, unit = 'C') {
  if (!Number.isFinite(celsius)) throw new TypeError('Temperature must be finite');
  if (unit === 'F') return celsius * 9 / 5 + 32;
  if (unit === 'C') return celsius;
  throw new RangeError('Unsupported temperature unit');
}

export function formatTemperature(celsius, unit = 'C') {
  return `${Math.round(convertTemperature(celsius, unit))} °${unit}`;
}
