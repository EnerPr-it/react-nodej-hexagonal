class RegisterUser {
  constructor(repo, hasher) {
    this.repo = repo;
    this.hasher = hasher;
  }
  async execute({ email, password, nombre, apellido, alias }) {
    const hashed = await this.hasher.hash(password);
    return this.repo.save({ email, password: hashed, nombre, apellido, alias });
  }
}
module.exports = RegisterUser;
