// Local preview server: npm run dev. Not needed on your live hosting.
const http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
let port = +process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end(); return; }
  const file = path.join(__dirname, name.endsWith('/') ? name + 'index.html' : name);
  if (!file.startsWith(__dirname + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(data);
  });
});
server.on('error', (e) => { if (e.code === 'EADDRINUSE') server.listen(++port, 'localhost'); else throw e; });
server.on('listening', () => console.log(`\n  Site running at http://localhost:${port}\n  Press Ctrl+C to stop\n`));
server.listen(port, 'localhost');
