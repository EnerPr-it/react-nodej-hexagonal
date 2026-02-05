const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const PostgresUserRepository = require("../../repositories/PostgresUserRepository");
const HomeUser = require("../../../application/Home/HomeUser");
const HomeController = require("../controllers/HomeController");

const userRepository = new PostgresUserRepository();
const homeUser = new HomeUser(userRepository);
const homeController = new HomeController(homeUser);

router.get("/home", authMiddleware, homeController.home);

module.exports = router;
