import "dotenv/config";
import express from "express";
import { movieRoutes } from "./src/routes/admin-routes/movieRoutes.js";
import cors from "cors";
import { authRoutes as clientAuthRoutes } from "./src/routes/client-routes/authRoutes.js";
import cookieParser from "cookie-parser";
import { connectDB } from "./src/db/connection.js";
import { notFound, errorHandler } from "./src/middleware/errorHandler.js";
import { authRoutes as adminAuthRoutes } from "./src/routes/admin-routes/authRoutes.js";
import { authenticateUser } from "./src/middleware/authenticateUser.js";
import { authenticUser } from "./src/routes/client-routes/authenticUserRoutes.js";
import { getAllMovies } from "./src/controllers/client-controllers/getallMovies.js";
import { movieRoutes as clientMovieRoutes } from "./src/routes/client-routes/getAllMovies.js";
const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

//admin routes
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/movies", movieRoutes);

//client routes
app.use("/api/client/auth", clientAuthRoutes);

//authenticate user routes
app.use("/api/auth", authenticateUser, authenticUser)

//get all movies
app.use("/api", clientMovieRoutes)

app.use(notFound);
app.use(errorHandler);

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`Server running at http://localhost:${PORT}`),
  );
});
