const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const socketInit = require("./socket");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/chatapp");

app.use("/api/auth", require("./routes/auth"));

socketInit(server);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});