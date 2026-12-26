import { expect, test } from '@jest/globals';
import { validateEnvironment } from '../src/config/environment';

// Synthetic input only. These tests never open a database connection.
const valid = Object.freeze({
  NODE_ENV: 'test',
  API_PORT: '3001',
  DATABASE_URL: 'postgresql://localhost:5432/novara_test',
});

test.each(['NODE_ENV', 'API_PORT', 'DATABASE_URL'])('reports missing %s', (key) => {
  expect(() => validateEnvironment({ ...valid, [key]: undefined })).toThrow(key);
});

test.each(['development', 'test', 'production'])('accepts %s and selects only API keys', (mode) => {
  const input = Object.freeze({ ...valid, NODE_ENV: mode, EXTRA: 'unused' });
  expect(validateEnvironment(input)).toStrictEqual({
    NODE_ENV: mode,
    API_PORT: 3001,
    DATABASE_URL: valid.DATABASE_URL,
  });
});

test.each(['', 'staging', 'TEST', ' production'])('rejects invalid NODE_ENV %j', (mode) => {
  expect(() => validateEnvironment({ ...valid, NODE_ENV: mode })).toThrow('NODE_ENV');
});

test.each(['', ' ', '0', '-1', '65536', '1.5', '3e3', '80x', ' 80'])(
  'rejects API_PORT %j',
  (port) => {
    expect(() => validateEnvironment({ ...valid, API_PORT: port })).toThrow('API_PORT');
  },
);

test.each(['1', '65535'])('accepts API port boundary %s', (port) => {
  expect(validateEnvironment({ ...valid, API_PORT: port }).API_PORT).toBe(Number(port));
});

test.each([
  '',
  'invalid',
  'https://localhost/db',
  'postgres:///db',
  'postgres://localhost/',
  'postgres://localhost:0/db',
  'postgres://localhost:65536/db',
  'postgres://localhost/db/extra',
  'postgres://localhost/db name',
  'postgres://localhost/db#fragment',
  'postgres://localhost/db%ZZ',
  'postgres://localhost/db\u0000name',
])('rejects invalid PostgreSQL configuration (case %#)', (url) => {
  expect(() => validateEnvironment({ ...valid, DATABASE_URL: url })).toThrow('DATABASE_URL');
});

test('preserves the postgres alias, IPv6 and query options without changing process.env', () => {
  const url = 'postgres://[::1]/novara_test?sslmode=require';
  const before = process.env.DATABASE_URL;
  expect(validateEnvironment({ ...valid, DATABASE_URL: url }).DATABASE_URL).toBe(url);
  expect(process.env.DATABASE_URL === before).toBe(true);
});

test.each(['NODE_ENV', 'API_PORT', 'DATABASE_URL'])('redacts invalid %s values', (key) => {
  const marker = 'synthetic-marker';
  const url = `postgres://example:${marker}@localhost:invalid/db`;
  const validate = () => validateEnvironment({ ...valid, [key]: url });
  expect(validate).toThrow(key);
  expect(validate).not.toThrow(marker);
});
