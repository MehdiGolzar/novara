/** Backend-only settings. Never log this object or send it to the web client. */
export interface ApiEnvironment {
  /** Runtime mode used by the API process. */
  readonly NODE_ENV: 'development' | 'test' | 'production';
  /** TCP listening port, excluding automatic allocation on port zero. */
  readonly API_PORT: number;
  /** Original PostgreSQL connection string, which can contain credentials. */
  readonly DATABASE_URL: string;
}

function hasValidEncoding(value: string): boolean {
  // Check the original UTF-16 input because URL parsing can replace lone surrogates.
  if (!value.isWellFormed()) return false;
  try {
    // Check UTF-8 escapes and NUL in every component without using decoded delimiters to parse.
    return !decodeURIComponent(value).includes('\u0000');
  } catch {
    // Keep malformed escape diagnostics independent of the supplied value.
    return false;
  }
}

function databaseUrl(value: string | undefined): string {
  // URL.parse validates host syntax, IPv6 and the upper port bound without throwing the input.
  const url = value && URL.parse(value);
  // Match exactly one raw segment before URL normalization can hide dot segments.
  const parts = value?.match(/^postgres(?:ql)?:\/\/([^/?#]+)\/([^/?#]+)(?:\?[^#]*)?$/iu);
  // Preserve the authority because URL parsing drops an empty explicit port.
  const authority = parts?.[1];
  // Retain the raw database name to check encoded separators independently of the query.
  const database = parts?.[2];
  if (
    !url ||
    !authority ||
    authority.endsWith(':') ||
    !database ||
    // Exclude host lists, percent-encoded host delimiters and Unix socket paths.
    !url.hostname ||
    /[,%]/u.test(url.hostname) ||
    url.port === '0' ||
    // Reject raw whitespace, controls and backslashes before returning the original string.
    /[\p{Cc}\s\\]/u.test(value) ||
    !hasValidEncoding(value) ||
    // Encoding has been checked, so decoding this segment cannot throw.
    /^(?:\.|\.\.)$|[/\\]/u.test(decodeURIComponent(database)) ||
    // Do not let query options replace the single host, port or database.
    ['host', 'hostaddr', 'port', 'dbname'].some((key) => url.searchParams.has(key))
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
  return Object.freeze({
    NODE_ENV,
    API_PORT: Number(API_PORT),
    DATABASE_URL: databaseUrl(DATABASE_URL),
  });
}
