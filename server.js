const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.send('السيرفر شغال ✅');
});

io.on('connection', (socket) => {
  console.log('لاعب دخل:', socket.id);
  socket.on('disconnect', () => {
    console.log('لاعب خرج:', socket.id);
  });
});

server.listen(3000, () => {
  console.log('السيرفر شغال على http://127.0.0.1:3000');
});
