/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 5, // Minimum number of connections
  idleTimeoutMillis: 30000, // 30 seconds
  connectionTimeoutMillis: 2000 // 2 seconds
};

export const CONNECTION_POOL_ERROR_MESSAGES = {
  connectionError: 'Failed to acquire a connection from the pool.',
  timeoutError: 'Connection request timed out.',
  generalError: 'An unexpected error occurred with the connection pool.'
};