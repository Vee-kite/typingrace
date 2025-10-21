// TypingRace server with rooms and static file hosting
// Usage: npm install express ws
//        node server.js

const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3000;

// Serve static files from project root so clients can open the HTML from the server
app.use(express.static(path.join(__dirname)));

// Rooms structure: { roomId: Set(ws) }
const rooms = new Map();
let nextId = 1;

function send(ws, data) {
  try { ws.send(JSON.stringify(data)); } catch (e) { }
}

wss.on('connection', (ws, req) => {
  ws._id = (nextId++).toString();
  ws._room = null;

  // send assigned id
  send(ws, { type: 'id', id: ws._id });

  ws.on('message', (raw) => {
    let data;
    try { data = JSON.parse(raw); } catch (e) { return; }

    if (data.type === 'join') {
      const roomId = data.room || 'global';
      if (!rooms.has(roomId)) rooms.set(roomId, new Set());
      rooms.get(roomId).add(ws);
      ws._room = roomId;
      // acknowledge
      send(ws, { type: 'joined', room: roomId });
    }

    else if (data.type === 'leave') {
      const roomId = ws._room;
      if (roomId && rooms.has(roomId)) {
        rooms.get(roomId).delete(ws);
        ws._room = null;
      }
    }

    else if (data.type === 'state') {
      // broadcast to everyone else in the same room
      const roomId = ws._room || 'global';
      const payload = { type: 'state', from: ws._id, name: data.name, progress: data.progress };
      const set = rooms.get(roomId);
      if (set) {
        set.forEach((client) => {
          if (client !== ws && client.readyState === WebSocket.OPEN) send(client, payload);
        });
      }
    }
  });

  ws.on('close', () => {
    // notify room members and remove from room
    const roomId = ws._room;
    if (roomId && rooms.has(roomId)) {
      rooms.get(roomId).delete(ws);
      const payload = { type: 'left', from: ws._id };
      rooms.get(roomId).forEach((client) => {
        if (client.readyState === WebSocket.OPEN) send(client, payload);
      });
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
