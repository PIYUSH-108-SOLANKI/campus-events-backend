require("dotenv").config();
require("./config/db");

const app = require("./app");
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

// socket setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// make io available globally
global.io = io;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
