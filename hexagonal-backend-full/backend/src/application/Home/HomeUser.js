class HomeUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(userId) {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new Error("User not found");

        return {
            id: user.id,
            email: user.email,
            publicaciones: Array.isArray(user.publicaciones)
                ? user.publicaciones
                : []
        };
    }
}

module.exports = HomeUser;