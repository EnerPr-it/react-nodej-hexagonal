module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log(`Usuario conectado: ${socket.id}`);    // Usuario se une a una sala específica


    // Nuevo comentario en tiempo real
      socket.on("nuevoComentario", (data) => {
        console.log(`llego el comentario: ${data.comentario}`);
        io.emit("comment-added", data);
    });

    // Nueva publicación


    // Usuario se desconecta
    socket.on("disconnect", () => {
      console.log(`Usuario desconectado: ${socket.id}`);
    });
  })
};
