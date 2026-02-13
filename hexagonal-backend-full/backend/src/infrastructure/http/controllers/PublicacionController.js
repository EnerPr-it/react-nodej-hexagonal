class PublicacionController {
    constructor(publicacionUser) {
        this.publicacionUser = publicacionUser;
    }

    create = async (req, res) => {
        try {
            const publicacion = await this.publicacionUser.execute(req.body, req.user.id);
            res.status(201).json({ 
                message: "Publicación creada",
                id: publicacion.id,
                publicacion_id: publicacion.id
            });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };
}

module.exports = PublicacionController;
