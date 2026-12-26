const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('لاعب دخل:', socket.id);

  socket.on('move', (data) => {
    console.log('حركة من', socket.id, data);
    socket.broadcast.emit('playerMove', { id: socket.id, ...data });
  });

  socket.on('disconnect', () => console.log('لاعب خرج:', socket.id));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('السيرفر شغال على بورت', PORT));
