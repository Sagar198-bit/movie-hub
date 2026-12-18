import express from "express"
import { getAllMovies } from "../../controllers/client-controllers/getallMovies.js"

const movieRoutes = express()

movieRoutes.get("/movies", getAllMovies)

export { movieRoutes }