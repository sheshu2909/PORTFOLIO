const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const DIR = __dirname;

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') return 'text/html';
  if (ext === '.css') return 'text/css';
  if (ext === '.js') return 'application/javascript';
  if (ext === '.json') return 'application/json';
  if (ext === '.xml') return 'application/xml';
  if (ext === '.txt') return 'text/plain';
  if (ext === '.webmanifest') return 'application/manifest+json';
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.svg') return 'image/svg+xml';
  return 'text/plain';
}

function serveFile(res, filePath) {
  fs.readFile(filePath, function(err, content) {
    if (err) {
      res.writeHead(500);
      res.end('Sorry, check with the site admin for error: ' + err.code);
      return;
    }
    const ct = getContentType(filePath);
    res.writeHead(200, { 'Content-Type': ct });
    res.end(content);
  });
}

http.createServer(function(req, res) {
  let filePath = path.join(DIR, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();

  // If .js file, serve it
  if (['.js', '.css', '.html', '.json', '.xml', '.txt', '.webmanifest', '.png', '.jpg', '.jpeg', '.svg'].includes(ext)) {
    serveFile(res, filePath);
  } else {
    res.writeHead(404);
    res.end('404 not found');
  }
}).listen(PORT, function() {
  console.log('Server running at http://localhost:' + PORT + '/');
});