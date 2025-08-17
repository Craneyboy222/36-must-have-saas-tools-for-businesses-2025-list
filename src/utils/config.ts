/* Configuration */

export const CONFIG = {
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  loggingEnabled: process.env.LOGGING_ENABLED === 'true',
  featureFlags: {
    enableNewDashboard: process.env.FEATURE_ENABLE_NEW_DASHBOARD === 'true',
    enableBetaFeatures: process.env.FEATURE_ENABLE_BETA === 'true'
  }
};

export function getConfigValue(key: string): any {
  return CONFIG[key];
}