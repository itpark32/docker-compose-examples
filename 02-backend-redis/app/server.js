import http from "http";
import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL;
const PORT = process.env.PORT || 3000;

const client = createClient({ url: REDIS_URL });
client.on("error", (e) => console.error("Redis error", e));

await client.connect();

const server = http.createServer(async (_req, res) => {
  const n = await client.incr("hits");
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, hits: n }));
});

server.listen(PORT, () => console.log(`Listening on :${PORT}`));
