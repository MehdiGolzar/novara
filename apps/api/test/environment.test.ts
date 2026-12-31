import { expect, test } from 'vitest';
import { validateEnvironment, type ApiEnvironment } from '../src/config/environment';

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
  const config = validateEnvironment(input);
  expect(config.NODE_ENV).toBe(mode);
  expect(config.API_PORT).toBe(3001);
  expect(config.DATABASE_URL === valid.DATABASE_URL).toBe(true);
  expect('EXTRA' in config).toBe(false);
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
  'postgres://localhost/db%00',
  'postgres://localhost/db%FF',
  'postgres://localhost/db/../other',
  'postgres://host1,host2/db',
  'postgres://host1%2Chost2/db',
  'postgres://%2Ftmp/db',
  'postgres://localhost:/db',
  'postgres://localhost/..',
  'postgres://localhost/%2e',
  'postgres://localhost/.%2E',
  'postgres://localhost/%2e%2e/db',
  'postgres://localhost/db%2Fother',
  'postgres://localhost/db%5cother',
  'postgres://localhost/db\\other',
  'postgres://localhost/db//',
  'postgres://localhost/db%',
  'postgres://localhost/db%C0%AF',
  'postgres://localhost/db\uD800',
  'postgres://localhost/db?application_name=%FF',
  'postgres://name%00@localhost/db',
  'postgres://name:%FF@localhost/db',
  'postgres://localhost/db?host=other',
  'postgres://localhost/db?%64bname=other',
  'postgres://localhost/db?port=0',
  'postgres://localhost/db?hostaddr=other',
])('rejects invalid PostgreSQL configuration (case %#)', (url) => {
  expect(() => validateEnvironment({ ...valid, DATABASE_URL: url })).toThrow('DATABASE_URL');
});

test('preserves the postgres alias, IPv6 and query options without changing process.env', () => {
  const url = 'postgres://[::1]/novara_test?sslmode=require';
  const before = process.env.DATABASE_URL;
  expect(validateEnvironment({ ...valid, DATABASE_URL: url }).DATABASE_URL === url).toBe(true);
  expect(process.env.DATABASE_URL === before).toBe(true);
});

test.each([
  'postgres://localhost:1/db',
  'postgres://localhost:65535/db%20name?application_name=a%2Fb',
  'postgres://user%40name:p%3Ass@localhost/novara_test',
  'postgresql://user:p%40ss@[2001:db8::1]:5432/novara%5Ftest?sslmode=require&application_name=novara',
])('preserves valid encoded credentials and database URL (case %#)', (url) => {
  expect(validateEnvironment({ ...valid, DATABASE_URL: url }).DATABASE_URL === url).toBe(true);
});

// Structural assignment alone would miss the loss of a readonly modifier.
type SameType<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

test('exposes only readonly settings and leaves explicit input unchanged', () => {
  const readonlyOutput: SameType<ApiEnvironment, Readonly<ApiEnvironment>> = true;
  expect(readonlyOutput).toBe(true);
  const input = { ...valid, OTHER: 'unused' };
  const before = { ...input };
  const config = validateEnvironment(input);
  expect(Object.keys(config).sort()).toEqual(['API_PORT', 'DATABASE_URL', 'NODE_ENV']);
  expect(JSON.stringify(input) === JSON.stringify(before)).toBe(true);
  expect(Object.isFrozen(input)).toBe(false);
});

test('returns a frozen validated configuration object', () => {
  const config = validateEnvironment(valid);
  expect(Object.isFrozen(config)).toBe(true);
  expect(Reflect.set(config, 'API_PORT', 4000)).toBe(false);
  expect(config.API_PORT).toBe(3001);
});

test.each(['NODE_ENV', 'API_PORT', 'DATABASE_URL'])('redacts invalid %s values', (key) => {
  const marker = 'synthetic-marker';
  const url = `postgres://example:${marker}@localhost:invalid/db`;
  const validate = () => validateEnvironment({ ...valid, [key]: url });
  expect(validate).toThrow(key);
  expect(validate).not.toThrow(marker);
});
