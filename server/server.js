const express = require("express");
const http = require("http");
const setupWebSocket = require("./websocket/socket");

const app = express();
const server = http.createServer(app);

setupWebSocket(server);

server.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
