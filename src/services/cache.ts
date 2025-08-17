import Redis from 'ioredis';

const redis = new Redis();

export const cacheMiddleware = (req, res, next) => {
  const key = `cache:${req.originalUrl || req.url}`;
  redis.get(key, (err, data) => {
    if (err) throw err;
    if (data !== null) {
      res.send(JSON.parse(data));
    } else {
      res.sendResponse = res.send;
      res.send = (body) => {
        redis.set(key, JSON.stringify(body), 'EX', 60 * 5);
        res.sendResponse(body);
      };
      next();
    }
  });
};