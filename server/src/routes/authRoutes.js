import express from "express";
import { adminLogin, login } from "../controllers/userContollers.js";
export const authRoutes = express.Router();


authRoutes.post("/admin/login", adminLogin);
