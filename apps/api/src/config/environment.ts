/** Backend-only settings. Never log this object or send it to the web client. */
export interface ApiEnvironment {
  /** Runtime mode used by the API process. */
  readonly NODE_ENV: 'development' | 'test' | 'production';
  /** TCP listening port, excluding automatic allocation on port zero. */
  readonly API_PORT: number;
  /** Original PostgreSQL connection string, which can contain credentials. */
  readonly DATABASE_URL: string;
}

function databaseUrl(value: string | undefined): string {
  // URL.parse returns null on failure without attaching the input to an exception.
  const url = value && URL.parse(value);
  // Accept one TCP host and one database in either PostgreSQL URI scheme.
  if (
    !url ||
    (url.protocol !== 'postgres:' && url.protocol !== 'postgresql:') ||
    !url.hostname ||
    // URL.parse rejects out-of-range ports but allows zero.
    url.port === '0' ||
    !/^\/[^/]+$/.test(url.pathname) ||
    // Reject raw control characters, whitespace, fragments and malformed escapes.
    /[\p{Cc}\s#]|%(?![\da-f]{2})/iu.test(value)
  ) {
    // Avoid exposing credentials, server names and driver options.
    throw new Error('DATABASE_URL: expected a PostgreSQL URL with a host and database');
  }
  // Preserve the original encoding and query options for the driver.
  return value;
}

/** Validate explicit inputs without reading or changing the process environment. */
export function validateEnvironment(
  env: Readonly<Record<string, string | undefined>>,
): ApiEnvironment {
  // Select only the settings used by the backend.
  const { NODE_ENV, API_PORT, DATABASE_URL } = env;
  // Refuse unknown modes instead of falling back to development.
  if (NODE_ENV !== 'development' && NODE_ENV !== 'test' && NODE_ENV !== 'production') {
    // Report the key and allowed values without echoing input.
    throw new Error('NODE_ENV: expected development, test or production');
  }
  // Accept decimal TCP ports only, without signs, spaces or exponent notation.
  if (!API_PORT || !/^[1-9][0-9]{0,4}$/.test(API_PORT) || Number(API_PORT) > 65535) {
    // Keep diagnostics independent of the supplied value.
    throw new Error('API_PORT: expected a decimal port from 1 to 65535');
  }
  // Return a fresh object with a numeric port and no unrelated environment keys.
  return { NODE_ENV, API_PORT: Number(API_PORT), DATABASE_URL: databaseUrl(DATABASE_URL) };
}
