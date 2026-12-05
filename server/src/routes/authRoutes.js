import express from "express";
import { adminLogin } from "../controllers/userContollers.js";
export const authRoutes = express.Router();


authRoutes.post("/admin/login", adminLogin);
