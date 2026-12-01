import express from "express"
import { login } from "../controllers/userContollers";
export const authRoutes = express.Router();

authRoutes.post("/login", login)
