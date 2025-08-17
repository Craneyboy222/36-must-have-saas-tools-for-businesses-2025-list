import helmet from 'helmet';
import express from 'express';
import { rateLimiter } from './rateLimit';

const app = express();

app.use(helmet());
app.use(rateLimiter);

export default app;