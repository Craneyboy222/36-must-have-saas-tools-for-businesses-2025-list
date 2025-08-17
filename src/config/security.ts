export const securityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'default_secret',
  bcryptSaltRounds: 10,
  allowedOrigins: ['https://example.com'],
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100
  }
};