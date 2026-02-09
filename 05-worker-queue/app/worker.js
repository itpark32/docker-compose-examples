import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL;

const redis = createClient({ url: REDIS_URL });
redis.on("error", (e) => console.error("Redis error", e));
await redis.connect();

console.log("Worker started. Waiting for jobs...");

while (true) {
  // BRPOP блокирует, пока в очереди не появится задача
  const job = await redis.brPop("jobs", 0);
  const payload = JSON.parse(job.element);

  // "обработка" задачи
  await new Promise(r => setTimeout(r, 800));

  await redis.incr("done");
  console.log("Processed job:", payload);
}
