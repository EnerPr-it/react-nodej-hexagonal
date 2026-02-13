const Publicacion = require("../models/Publicacion");
class PostgresPublicacionRepository {
    async save(publicacion, userId) {
        const newPublicacion = await Publicacion.create({
            detalle: publicacion.detalle,
            user_id: userId
        });
        
        return newPublicacion;
    }
}

module.exports = PostgresPublicacionRepository;