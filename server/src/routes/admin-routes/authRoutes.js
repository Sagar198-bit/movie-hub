import express from "express";
import { adminLogin, logout } from "../../controllers/admin-controllers/userContollers.js";

export const authRoutes = express.Router();

authRoutes.post("/login", adminLogin);
authRoutes.post("/logout", logout)
