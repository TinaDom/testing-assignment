const capitalize = require('./capitalize');

test('capitalizes first letter', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('handles already capitalized', () => {
  expect(capitalize('Hello')).toBe('Hello');
});

test('handles empty string', () => {
  expect(capitalize('')).toBe('');
});