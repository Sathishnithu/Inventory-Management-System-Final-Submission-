import { Server } from "socket.io";

export default function handler(req, res) {
  if (!res.socket.server.io) {
    const io = new Server(res.socket.server);
    res.socket.server.io = io;

    io.on("connection", (socket) => {
      console.log("Client connected");

      // Listen for stock updates
      socket.on("update-stock", (updatedProduct) => {
        io.emit("stock-updated", updatedProduct); // Broadcast to all clients
      });
    });
  }
  res.end();
}
