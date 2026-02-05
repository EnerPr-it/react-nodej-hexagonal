const JwtService = require("../../security/JwtService");
const jwt = new JwtService();
module.exports = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.sendStatus(401);
  try {
    req.user = jwt.verify(token);
    next();
  } catch {
    res.sendStatus(403);
  }
};
