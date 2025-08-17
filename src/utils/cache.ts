import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 3600, checkperiod: 120 });

export function setCache(key: string, value: any) {
  try {
    cache.set(key, value);
  } catch (error) {
    console.error('Cache set error:', error);
  }
}

export function getCache(key: string): any {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
}

export function deleteCache(key: string) {
  try {
    cache.del(key);
  } catch (error) {
    console.error('Cache delete error:', error);
  }
}
