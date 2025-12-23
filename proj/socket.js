const Message = require("./models/Message");

module.exports = (server) => {
  const io = require("socket.io")(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", (room) => {
      socket.join(room);
    });

    socket.on("chatMessage", async (data) => {
      const message = await Message.create(data);
      io.to(data.room).emit("chatMessage", message);
    });

    socket.on("typing", (room) => {
      socket.to(room).emit("typing");
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};