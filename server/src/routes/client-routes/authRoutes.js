import express from "express"
import { register, login } from "../../controllers/client-controllers/authControllers.js";

const authRoutes = express.Router();

authRoutes.post("/register", register)
authRoutes.post("/login", login)

authRoutes.post("/logout", )

export { authRoutes }