const calculator = require('./calculator');

test('adds numbers', () => {
  expect(calculator.add(2, 3)).toBe(5);
});

test('subtracts numbers', () => {
  expect(calculator.subtract(5, 2)).toBe(3);
});

test('multiplies numbers', () => {
  expect(calculator.multiply(2, 3)).toBe(6);
});

test('divides numbers', () => {
  expect(calculator.divide(6, 3)).toBe(2);
});

test('divides by zero', () => {
  expect(calculator.divide(5, 0)).toBe(Infinity);
});