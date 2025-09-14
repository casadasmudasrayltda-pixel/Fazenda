const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('Um cliente conectado');
  socket.emit('status', { motorTemp: 60, combustivel: 140, pneu: [70,70,70,50] });
});

http.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
