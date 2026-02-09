import http from "http";
import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL;
const PORT = process.env.PORT || 3000;

const redis = createClient({ url: REDIS_URL });
redis.on("error", (e) => console.error("Redis error", e));
await redis.connect();

http.createServer(async (req, res) => {
  if (req.url.startsWith("/enqueue")) {
    const payload = { at: Date.now(), job: "resize-image", id: Math.floor(Math.random() * 100000) };
    await redis.lPush("jobs", JSON.stringify(payload));
    await redis.incr("enqueued");
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ok: true, enqueued: payload }));
  }

  if (req.url.startsWith("/stats")) {
    const enq = await redis.get("enqueued") || "0";
    const done = await redis.get("done") || "0";
    const len = await redis.lLen("jobs");
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ok: true, queue_len: len, enqueued: Number(enq), done: Number(done) }));
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Try /enqueue or /stats");
}).listen(PORT, () => console.log(`API on :${PORT}`));
