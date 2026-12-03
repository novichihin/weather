import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convertTemperature } from '../src/temperature.js';
import { readPreferences } from '../src/preferences.js';

test('temperature conversion includes freezing point and negative values', () => {
  assert.equal(convertTemperature(0, 'F'), 32);
  assert.equal(convertTemperature(-40, 'F'), -40);
  assert.throws(() => convertTemperature(NaN), TypeError);
});
test('preferences recover from malformed storage', () => {
  assert.equal(readPreferences({getItem:()=>'{broken'}).unit, 'C');
});
