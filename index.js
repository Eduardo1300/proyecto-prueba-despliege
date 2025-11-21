// index.js
const http = require('http');
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.end('¡Hola desde Docker y Azure!');
}).listen(PORT, () => console.log('Servidor corriendo en puerto', PORT));                 