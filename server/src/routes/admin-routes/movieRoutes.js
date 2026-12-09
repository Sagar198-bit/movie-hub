import express from "express";
import { createMovie, listMovies } from "../../controllers/admin-controllers/movieContollers.js";
import { upload } from "../../middleware/upload.js";
export const movieRoutes = express.Router();


movieRoutes.post("/", upload.single("poster"), createMovie);
