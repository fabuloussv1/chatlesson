const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send messages
  socket.on("send_message", (data) => {
    console.log("Message:", data);

    io.emit("receive_message", data);
  });

  // Typing
  socket.on("typing", () => {
    socket.broadcast.emit("user_typing");
  });

  // Stop typing
  socket.on("stop_typing", () => {
    socket.broadcast.emit("user_stop_typing");
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3001, () => {
  console.log("Server running on port 3001");
});