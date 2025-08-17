import cors from 'cors';

const corsOptions = {
  origin: 'https://example.com',
  optionsSuccessStatus: 200
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;