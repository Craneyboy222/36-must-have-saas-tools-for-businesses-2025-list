import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "36 Must-Have SaaS Tools For Businesses [2025 List]", description: "Modern 36 Must-Have SaaS Tools For Businesses [2025 List] app with enterprise quality.", quality: 'enterprise' });
});
export default api;
