import Redis from 'ioredis';

const url = process.env.REDIS_URL || 'redis://localhost:6379';
const client = new Redis(url);

client.on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('Redis error', err);
});

export async function getCache(key: string) {
  const val = await client.get(key);
  if (!val) return null;
  try {
    return JSON.parse(val);
  } catch {
    return val;
  }
}

export async function setCache(key: string, value: any, ttlSeconds?: number) {
  const payload = typeof value === 'string' ? value : JSON.stringify(value);
  if (ttlSeconds && ttlSeconds > 0) {
    await client.set(key, payload, 'EX', ttlSeconds);
  } else {
    await client.set(key, payload);
  }
}

export async function delCache(key: string) {
  await client.del(key);
}

export default client;
