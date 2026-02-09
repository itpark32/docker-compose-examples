import http from "http";

const PORT = process.env.PORT || 3000;

http.createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello! Change this text in DEV and it will reload.\n");
}).listen(PORT, () => console.log("Listening on", PORT));
