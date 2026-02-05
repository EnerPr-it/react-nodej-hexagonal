class AuthController {
  constructor(registerUser, loginUser) {
    this.registerUser = registerUser;
    this.loginUser = loginUser;
  }
  register = async (req, res) => {
    await this.registerUser.execute(req.body);
    res.status(201).json({ message: "User created" });
  };
  login = async (req, res) => {
    try {
      const token = await this.loginUser.execute(req.body);
      res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 3600000,
      });
      res.json({ message: "Login ok" });
    } catch {
      res.status(401).json({ error: "Invalid credentials" });
    }
  };
  logout = (_, res) => {
    res.clearCookie("token");
    res.json({ message: "Logout ok" });
  };
}
module.exports = AuthController;
