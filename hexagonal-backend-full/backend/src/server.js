const app = require("./app");
const http = require("http");
const socketIO = require("socket.io");

const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: "http://localhost:5173", credentials: true }
});

// Hacer io global para acceder desde controladores
global.io = io;

// Importar manejador de eventos
require("./infrastructure/sockets/socketHandler")(io);

server.listen(4000, () => console.log("API running on 4000"));
