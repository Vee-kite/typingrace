TypingRace Multiplayer

This project is a typing-race game. The server serves the client files and provides a WebSocket endpoint that supports rooms so players can create private matches.

Files in this folder:
- `server.js` - Node.js server (Express + ws) that serves files and manages rooms
- `Typingrace.html` - Client (browser) updated to support rooms and WebSocket multiplayer

Local install & run
1. Install Node.js (v14+ recommended).
2. Open PowerShell in the project directory and install dependencies:

   npm install express ws

3. Start the server:

   node server.js

The server serves the static files (so you can open `http://<host>:3000/Typingrace.html`) and listens for WebSocket connections on the same port.

Connecting clients on your LAN
- Find the host machine's LAN IP (run `ipconfig` and look for IPv4 address).
- Open `http://<host-ip>:3000/Typingrace.html` in each player's browser.
- In the UI enter the server URL (e.g. `ws://<host-ip>:3000`) and an optional room name, click "Connect & Join", register a name and start the game.

Expose the server publicly (two simple ways)

1) Quick test with ngrok (no router changes)
- Install ngrok: https://ngrok.com/
- Start server locally: `node server.js`
- In another terminal run (example for HTTP):

  ngrok http 3000

- ngrok will show a public URL like `https://abcd1234.ngrok.io`. Use that URL in the browser to open `https://abcd1234.ngrok.io/Typingrace.html` and use the WebSocket URL `wss://abcd1234.ngrok.io` (note the `wss://` for secure websocket) in the client's connect field.

2) Deploy to Railway / Render / VPS (for persistent public hosting)
- Create an account on Railway (or Render/Heroku/VPS provider).
- Create a new Node service, point it at this repo (or upload files), set start command: `node server.js` and ensure `PORT` environment variable is respected (already supported).
- Railway will provide a public URL (https://...). Use that URL to open the game and connect with `wss://<your-url>`.

Firewall & router notes
- If you host from your home/LAN and want a public endpoint without ngrok, enable port forwarding on your router for port 3000 to the host machine and open that port in the Windows Firewall.

Security & production notes
- For production you should use TLS (https/wss), authentication, and better room/permission checks.
- This implementation is minimal and intended for testing and learning.

Next steps I can help with
- Add a lobby UI to list/create rooms and show players in each room
- Add smoother interpolation for opponent movement and reconnection logic
- Help deploy to Railway or set up a domain + TLS

If you'd like, tell me which deployment option you want and I will produce the exact commands and help you run them.
