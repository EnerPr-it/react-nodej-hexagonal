class PublicacionUser {
    constructor(publicacionRepository) {
        this.publicacionRepository = publicacionRepository;
    }

    async execute(publicacion, userId) {
        const publicacio = await this.publicacionRepository.save(publicacion, userId);
        return publicacio;
    }
}

module.exports = PublicacionUser;
