const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();

// маршрут для проверки работы сервера
app.get('/', (req, res) => {
  res.send('Сервер работает!');
});

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on('connection', ws => {
  ws.on('message', msg => {
    wss.clients.forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(msg.toString());
      }
    });
  });
});

// Render даёт свой порт через process.env.PORT
const PORT = process.env.PORT || 10000;
server.listen(PORT, () => {
  console.log(`Сервер работает на ${PORT}`);
});
