import http from "http";
const port = process.env.PORT || 3001;

http.createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, from: "api", path: _req.url }));
}).listen(port, () => console.log("API on", port));
