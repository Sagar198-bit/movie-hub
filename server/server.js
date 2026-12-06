import "dotenv/config";
import express from "express";
import { movieRoutes } from "./src/routes/movieRoutes.js";
import cors from "cors";
import { authRoutes } from "./src/routes/authRoutes.js";
import cookieParser from "cookie-parser";
import { connectDB } from "./src/db/connection.js";
import { notFound, errorHandler } from "./src/middleware/errorHandler.js";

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

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);

app.use(notFound);
app.use(errorHandler);

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`Server running at http://localhost:${PORT}`),
  );
});
