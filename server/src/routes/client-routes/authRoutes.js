import express from "express"
import { register, login, logout, } from "../../controllers/client-controllers/authControllers.js";
import { authenticateUser } from "../../middleware/authenticateUser.js";
import { accountDetails } from "../../controllers/client-controllers/authControllers.js";
const authRoutes = express.Router();

authRoutes.post("/register", register)
authRoutes.post("/login", login)
authRoutes.post("/logout", logout)
authRoutes.get("/account" , authenticateUser, accountDetails)

export { authRoutes }