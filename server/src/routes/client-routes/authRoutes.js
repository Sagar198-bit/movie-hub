import express from "express"
import { register } from "../../controllers/client-controllers/authControllers";
const authRoutes = express.Router();

authRoutes.post("/register", register)

export { authRoutes }