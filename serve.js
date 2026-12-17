// Local static server (no dependencies): node serve.js  ->  http://localhost:5173
var http = require('http'), fs = require('fs'), path = require('path');
var root = __dirname, port = +process.env.PORT || 5173;
var types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/plain; charset=utf-8', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.mjs': 'text/javascript; charset=utf-8', '.wasm': 'application/wasm' };
http.createServer(function (req, res) {
  if (req.url.split('?')[0] === '/api/chat') { import('./api/chat.mjs').then(function (m) { m.default(req, res); }); return; }
  var p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  var f = path.normalize(path.join(root, p));
  if (f.indexOf(root) !== 0) { res.writeHead(403); return res.end(); }
  fs.readFile(f, function (err, data) {
    if (err) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); res.end(data);
  });
}).listen(port, function () { console.log('Durus Revision: http://localhost:' + port); });
