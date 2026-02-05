const express = require("express");
const router = express.Router();

const Repo = require("../../repositories/PostgresUserRepository");
const Hasher = require("../../security/PasswordHasher");
const Jwt = require("../../security/JwtService");

const Register = require("../../../application/auth/RegisterUser");
const Login = require("../../../application/auth/LoginUser");
const Controller = require("../controllers/AuthController");

const repo = new Repo();
const hasher = new Hasher();
const jwt = new Jwt();

const controller = new Controller(
  new Register(repo, hasher),
  new Login(repo, hasher, jwt)
);

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/logout", controller.logout);

module.exports = router;
