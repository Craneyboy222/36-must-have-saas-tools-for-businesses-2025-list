/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 50, // Maximum number of event listeners
  defaultTimeout: 5000, // Default timeout for event processing (ms)
  logEvents: true // Enable logging of event triggers and handlers
};

export const EVENT_ERROR_MESSAGES = {
  listenerLimitExceeded: 'Exceeded maximum number of event listeners.',
  eventTimeout: 'Event processing timed out.',
  generalError: 'An error occurred during event processing.'
};