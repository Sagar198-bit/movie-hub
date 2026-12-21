import express from "express"
import { getAllMovies } from "../../controllers/client-controllers/getallMovies.js"
import { getmoviesById } from "../../controllers/client-controllers/getMoviesById.js"
const movieRoutes = express()

movieRoutes.get("/movies", getAllMovies)
movieRoutes.get("/movies/:id", getmoviesById)
export { movieRoutes }