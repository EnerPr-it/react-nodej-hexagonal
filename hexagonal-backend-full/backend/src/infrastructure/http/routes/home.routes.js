const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const PostgresUserRepository = require("../../repositories/PostgresUserRepository");
const PostgresPublicacionRepository = require("../../repositories/PostgresPublicacionRepository");
const HomeUser = require("../../../application/Home/HomeUser");
const HomeController = require("../controllers/HomeController");
const PublicacionController = require("../controllers/PublicacionController");
const PublicacionUser = require("../../../application/Home/PublicacionUser");


const userRepository = new PostgresUserRepository();

const publicacionRepository = new PostgresPublicacionRepository();

const publicacionUser = new PublicacionUser(publicacionRepository);
const publicacionController = new PublicacionController(publicacionUser);       

const homeUser = new HomeUser(userRepository);
const homeController = new HomeController(homeUser);



router.get("/home", authMiddleware, homeController.home);
router.post("/publicacion", authMiddleware, publicacionController.create);

module.exports = router;
