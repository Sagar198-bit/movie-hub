import express from "express";
import "dotenv/config";
import { authenticateUser } from "../../middleware/authenticateUser.js";
import { checkSession } from "../../controllers/client-controllers/checkSession.js";
export const authenticUser = express.Router();

authenticUser.get("/check-session", authenticateUser, checkSession);