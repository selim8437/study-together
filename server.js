// server.js
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const { Server } = require("socket.io");

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    handle(req, res);
  });

  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", socket => {
    console.log("User connected");
    socket.on("joinPost", postId => socket.join(`post_${postId}`));
    socket.on("message", msg => io.to(`post_${msg.postId}`).emit("message", msg));
  });

  server.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
  });
});
