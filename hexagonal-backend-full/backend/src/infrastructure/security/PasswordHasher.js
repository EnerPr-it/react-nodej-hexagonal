const bcrypt = require("bcryptjs");
class PasswordHasher {
  hash(p) { return bcrypt.hash(p, 10); }
  compare(p, h) { return bcrypt.compare(p, h); }
}
module.exports = PasswordHasher;
