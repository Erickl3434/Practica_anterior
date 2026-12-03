const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('¡Hola Mundo!\n');
}).listen(3000, '0.0.0.0');

console.log('Listo en el puerto 3000');

