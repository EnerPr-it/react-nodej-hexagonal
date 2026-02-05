class RegisterUser {
  constructor(repo, hasher) {
    this.repo = repo;
    this.hasher = hasher;
  }
  async execute({ email, password }) {
    const hashed = await this.hasher.hash(password);
    return this.repo.save({ email, password: hashed });
  }
}
module.exports = RegisterUser;
