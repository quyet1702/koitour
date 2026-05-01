import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidEmail, normalizeEmail } from '../src/pages/ForgotPasswordPage';
import { isValidPassword } from '../src/pages/ResetPasswordPage';

test('normalizeEmail trims and lowercases', () => {
  assert.equal(normalizeEmail('  A@Example.Com  '), 'a@example.com');
});

test('isValidEmail validates basic email format', () => {
  assert.equal(isValidEmail('a@example.com'), true);
  assert.equal(isValidEmail('a+tag@example.co'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@'), false);
  assert.equal(isValidEmail('a@example'), false);
});

test('isValidPassword enforces minimum length', () => {
  assert.equal(isValidPassword('1234567'), false);
  assert.equal(isValidPassword('12345678'), true);
});

