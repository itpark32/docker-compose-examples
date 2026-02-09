import http from "http";
import pg from "pg";

const { Client } = pg;
const DATABASE_URL = process.env.DATABASE_URL;
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (_req, res) => {
  try {
    const client = new Client({ connectionString: DATABASE_URL });
    await client.connect();
    const r = await client.query("SELECT NOW() as now");
    await client.end();

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, db_time: r.rows[0].now }));
  } catch (e) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: String(e) }));
  }
});

server.listen(PORT, () => console.log(`Listening on :${PORT}`));
