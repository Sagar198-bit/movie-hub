import express from "express";
import { adminLogin, logout } from "../controllers/userContollers.js";
export const authRoutes = express.Router();


authRoutes.post("/admin/login", adminLogin);
authRoutes.post("/admin/logout", logout)