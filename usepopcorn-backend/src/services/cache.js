import Redis from "ioredis";

const redis = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: process.env.REDIS_PORT || 6379,
});

export async function getCache(key) {
  return await redis.get(key);
}

export async function setCache(key, value, ttl = 3600) {
  await redis.set(key, JSON.stringify(value), "EX", ttl);
}
