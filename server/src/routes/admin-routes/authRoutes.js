import express from "express";
import { adminLogin } from "../../controllers/admin-controllers/userContollers.js";
import { requireUser } from "../../middleware/requireUser.js";
export const authRoutes = express.Router();

authRoutes.post("/login", adminLogin);
