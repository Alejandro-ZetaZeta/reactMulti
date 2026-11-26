'use strict';

// Tasas indicativas con el USD como base. Funcionan sin conexión.
const LOCALE = 'es-ES';

const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  MXN: 17.05,
  JPY: 147.2,
};

function isPositive(value) {
  return Number.isFinite(value) && value > 0;
}

function circle(radius) {
  if (!isPositive(radius)) return null;
  return {
    area: Math.PI * radius * radius,
    perimeter: 2 * Math.PI * radius,
  };
}

function rectangle(width, height) {
  if (!isPositive(width) || !isPositive(height)) return null;
  return {
    area: width * height,
    perimeter: 2 * (width + height),
  };
}

function triangle(a, b, c) {
  if (!isPositive(a) || !isPositive(b) || !isPositive(c)) return null;
  if (a + b <= c || a + c <= b || b + c <= a) return null;
  const s = (a + b + c) / 2;
  return {
    area: Math.sqrt(s * (s - a) * (s - b) * (s - c)),
    perimeter: a + b + c,
  };
}

function convertTemperature(value, mode) {
  if (!Number.isFinite(value)) return null;
  if (mode === 'C2F') return (value * 9) / 5 + 32;
  if (mode === 'F2C') return ((value - 32) * 5) / 9;
  return null;
}

function bmi(weightKg, heightCm) {
  if (!isPositive(weightKg) || !isPositive(heightCm)) return null;
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

function bmiCategory(value) {
  if (!Number.isFinite(value)) return null;
  if (value < 18.5) return 'Bajo peso';
  if (value < 25) return 'Peso normal';
  if (value < 30) return 'Sobrepeso';
  return 'Obesidad';
}

function multiplicationTable(number) {
  if (!Number.isFinite(number)) return null;
  const rows = [];
  for (let i = 1; i <= 10; i += 1) {
    rows.push({ multiplier: i, product: number * i });
  }
  return rows;
}

function primesUpTo(limit) {
  if (!Number.isInteger(limit) || limit < 2) {
    return Number.isInteger(limit) ? [] : null;
  }

  const sieve = new Uint8Array(limit + 1).fill(1);
  sieve[0] = 0;
  sieve[1] = 0;

  for (let i = 2; i * i <= limit; i += 1) {
    if (!sieve[i]) continue;
    for (let multiple = i * i; multiple <= limit; multiple += i) {
      sieve[multiple] = 0;
    }
  }

  const primes = [];
  for (let i = 2; i <= limit; i += 1) {
    if (sieve[i]) primes.push(i);
  }
  return primes;
}

function compoundInterest(principal, annualRatePct, years, periodsPerYear) {
  if (!isPositive(principal)) return null;
  if (!Number.isFinite(annualRatePct) || annualRatePct < 0) return null;
  if (!Number.isInteger(years) || years < 1) return null;
  if (!Number.isInteger(periodsPerYear) || periodsPerYear < 1) return null;

  const perPeriodRate = annualRatePct / 100 / periodsPerYear;
  const totalPeriods = years * periodsPerYear;
  const rows = [];
  let balance = principal;

  for (let period = 1; period <= totalPeriods; period += 1) {
    const interest = balance * perPeriodRate;
    balance += interest;
    rows.push({ period, interest, balance });
  }

  return {
    rows,
    finalAmount: balance,
    totalInterest: balance - principal,
  };
}

function convertCurrency(amount, from, to) {
  if (!Number.isFinite(amount) || amount < 0) return null;
  const fromRate = CURRENCY_RATES[from];
  const toRate = CURRENCY_RATES[to];
  if (!fromRate || !toRate) return null;
  return (amount * toRate) / fromRate;
}

function exchangeRate(from, to) {
  const fromRate = CURRENCY_RATES[from];
  const toRate = CURRENCY_RATES[to];
  if (!fromRate || !toRate) return null;
  return toRate / fromRate;
}

function parseNumber(text) {
  if (typeof text !== 'string') return NaN;
  const trimmed = text.trim();
  if (!trimmed) return NaN;
  const normalized = trimmed.includes(',')
    ? trimmed.replace(/\./g, '').replace(',', '.')
    : trimmed;
  return Number(normalized);
}

function formatNumber(value, maxDigits = 2) {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString(LOCALE, { maximumFractionDigits: maxDigits });
}

function formatMoney(value) {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString(LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

module.exports = {
  CURRENCY_RATES,
  bmi,
  bmiCategory,
  circle,
  compoundInterest,
  convertCurrency,
  convertTemperature,
  exchangeRate,
  formatMoney,
  formatNumber,
  multiplicationTable,
  parseNumber,
  primesUpTo,
  rectangle,
  triangle,
};
