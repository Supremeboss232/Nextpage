import Redis from 'ioredis';

const url = process.env.REDIS_URL || 'redis://localhost:6379';

const redis = new Redis(url);

redis.on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('Redis error', err);
});

export default {
  client: redis,
  async getCache(key: string) {
    if (!key) return null;
    const val = await redis.get(key);
    return val ? JSON.parse(val) : null;
  },
  async setCache(key: string, value: unknown, ttl = 3600) {
    if (!key) return;
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
  },
  async delCache(key: string) {
    if (!key) return;
    await redis.del(key);
  }
};
