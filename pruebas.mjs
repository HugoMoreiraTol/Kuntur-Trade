// Run with "node pruebas.mjs". Only built-in Node.js modules are used.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';

const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const math = html.match(/<script id="freight-math">([\s\S]*?)<\/script>/);
assert.ok(math, 'The calculator must include the freight-math script.');
const {billableRT, calculateQuote} = runInNewContext(
  math[1] + '\n({billableRT, calculateQuote})', {}, {timeout: 1000}
);

test('Weight sets the billable quantity when it yields more RT', () => {
  assert.equal(billableRT(1, 750, 500), 1.5);
});
test('Volume sets the billable quantity when it yields more RT', () => {
  assert.equal(billableRT(1, 750, 1000), 1);
});
test('Fractional cubic meters remain billable without rounding up', () => {
  assert.equal(billableRT(2.6, 452, 500), 2.6);
});

// Expected amounts in cents, computed independently of the calculator.
const cases = [
  {volume: 1, weight: 750, a: 12000, b: 10000},
  {volume: 1, weight: 500, a: 8000, b: 10000},
  {volume: 1, weight: 625, a: 10000, b: 10000},
  {volume: 2.6, weight: 452, a: 20800, b: 26000},
  {volume: 1, weight: 1600, a: 25600, b: 16000}
];
for (const {volume, weight, a, b} of cases) {
  const shipment = volume + ' m³ and ' + weight + ' kg';
  test('Quote A for ' + shipment, () => {
    assert.equal(calculateQuote(volume, weight, 500, 80).cents, a);
  });
  test('Quote B for ' + shipment, () => {
    assert.equal(calculateQuote(volume, weight, 1000, 100).cents, b);
  });
}
test('A zero rate produces zero base freight', () => {
  assert.equal(calculateQuote(1, 500, 1000, 0).cents, 0);
});
test('A half cent rounds up in the displayed total', () => {
  assert.equal(calculateQuote(1.005, 200, 500, 1).cents, 101);
});
