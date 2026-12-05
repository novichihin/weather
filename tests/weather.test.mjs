import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convertTemperature } from '../src/temperature.js';
import { readPreferences } from '../src/preferences.js';
import { formatUpdatedAt } from '../src/updated-at.js';

test('temperature conversion includes freezing point and negative values', () => {
  assert.equal(convertTemperature(0, 'F'), 32);
  assert.equal(convertTemperature(-40, 'F'), -40);
  assert.throws(() => convertTemperature(NaN), TypeError);
});
test('preferences recover from malformed storage', () => {
  assert.equal(readPreferences({getItem:()=>'{broken'}).unit, 'C');
});
test('updated-at caption uses local time and pads hours and minutes', () => {
  assert.equal(formatUpdatedAt(new Date(2026, 11, 4, 9, 5)), 'Обновлено в 09:05');
  assert.equal(formatUpdatedAt(new Date(2026, 11, 4, 23, 59)), 'Обновлено в 23:59');
  assert.throws(() => formatUpdatedAt(new Date('not-a-date')), TypeError);
});
