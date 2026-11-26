const test = require('node:test');
const assert = require('node:assert/strict');
const calc = require('../src/lib/calc');

const close = (actual, expected) =>
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    `${actual} is not close to ${expected}`,
  );

test('circle area and perimeter', () => {
  const result = calc.circle(2);
  close(result.area, 4 * Math.PI);
  close(result.perimeter, 4 * Math.PI);
  assert.equal(calc.circle(0), null);
  assert.equal(calc.circle(-3), null);
});

test('rectangle area and perimeter', () => {
  assert.deepEqual(calc.rectangle(4, 5), { area: 20, perimeter: 18 });
  assert.equal(calc.rectangle(0, 5), null);
});

test('triangle uses Heron formula and rejects impossible sides', () => {
  const result = calc.triangle(3, 4, 5);
  close(result.area, 6);
  close(result.perimeter, 12);
  assert.equal(calc.triangle(1, 2, 3), null);
  assert.equal(calc.triangle(1, 2, 0), null);
});

test('temperature conversions', () => {
  assert.equal(calc.convertTemperature(0, 'C2F'), 32);
  assert.equal(calc.convertTemperature(100, 'C2F'), 212);
  close(calc.convertTemperature(32, 'F2C'), 0);
  assert.equal(calc.convertTemperature(-40, 'F2C'), -40);
  assert.equal(calc.convertTemperature(12, 'nope'), null);
  assert.equal(calc.convertTemperature(NaN, 'C2F'), null);
});

test('BMI and its categories', () => {
  close(calc.bmi(70, 175), 70 / (1.75 * 1.75));
  assert.equal(calc.bmi(0, 175), null);
  assert.equal(calc.bmiCategory(18.4), 'Bajo peso');
  assert.equal(calc.bmiCategory(18.5), 'Peso normal');
  assert.equal(calc.bmiCategory(24.9), 'Peso normal');
  assert.equal(calc.bmiCategory(25), 'Sobrepeso');
  assert.equal(calc.bmiCategory(29.9), 'Sobrepeso');
  assert.equal(calc.bmiCategory(30), 'Obesidad');
});

test('multiplication table has ten rows', () => {
  const rows = calc.multiplicationTable(7);
  assert.equal(rows.length, 10);
  assert.deepEqual(rows[0], { multiplier: 1, product: 7 });
  assert.deepEqual(rows[9], { multiplier: 10, product: 70 });
  assert.equal(calc.multiplicationTable(NaN), null);
});

test('primes up to a limit', () => {
  assert.deepEqual(calc.primesUpTo(30), [
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29,
  ]);
  assert.deepEqual(calc.primesUpTo(2), [2]);
  assert.deepEqual(calc.primesUpTo(1), []);
  assert.equal(calc.primesUpTo(10.5), null);
});

test('compound interest compounds each period', () => {
  const result = calc.compoundInterest(1000, 5, 2, 12);
  assert.equal(result.rows.length, 24);
  close(result.finalAmount, 1000 * (1 + 0.05 / 12) ** 24);
  close(result.totalInterest, result.finalAmount - 1000);
  close(result.rows[0].interest, (1000 * 0.05) / 12);
  close(result.rows[23].balance, result.finalAmount);
});

test('compound interest handles zero rate and rejects bad input', () => {
  const flat = calc.compoundInterest(500, 0, 1, 4);
  assert.equal(flat.rows.length, 4);
  assert.equal(flat.finalAmount, 500);
  assert.equal(flat.totalInterest, 0);
  assert.equal(calc.compoundInterest(-1, 5, 1, 12), null);
  assert.equal(calc.compoundInterest(1000, 5, 0, 12), null);
  assert.equal(calc.compoundInterest(1000, 5, 1, 0), null);
});

test('currency conversion is cross-rate based', () => {
  close(calc.convertCurrency(100, 'USD', 'EUR'), 92);
  close(calc.convertCurrency(100, 'EUR', 'USD'), 100 / 0.92);
  close(calc.convertCurrency(100, 'USD', 'MXN'), 1705);
  assert.equal(calc.convertCurrency(100, 'USD', 'XYZ'), null);
  assert.equal(calc.convertCurrency(-5, 'USD', 'EUR'), null);
  close(calc.exchangeRate('USD', 'MXN'), 17.05);
});

test('number parsing and formatting', () => {
  assert.equal(calc.parseNumber(' 12,5 '), 12.5);
  assert.equal(calc.parseNumber('1.234,5'), 1234.5);
  assert.ok(Number.isNaN(calc.parseNumber('')));
  assert.ok(Number.isNaN(calc.parseNumber(12)));
  assert.equal(calc.formatNumber(1234.567, 2), '1234,57');
  assert.equal(calc.formatNumber(NaN), '—');
  assert.equal(calc.formatMoney(1234.5), '1234,50');
  assert.equal(calc.formatMoney(NaN), '—');
});
