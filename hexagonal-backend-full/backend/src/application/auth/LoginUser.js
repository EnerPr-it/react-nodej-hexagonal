class LoginUser {
  constructor(repo, hasher, jwt) {
    this.repo = repo;
    this.hasher = hasher;
    this.jwt = jwt;
  }
  async execute({ email, password }) {
    const user = await this.repo.findByEmail(email);
    if (!user) throw new Error("INVALID");
    const ok = await this.hasher.compare(password, user.password);
    if (!ok) throw new Error("INVALID");
    return this.jwt.sign({ id: user.id, email: user.email });
  }
}
module.exports = LoginUser;
