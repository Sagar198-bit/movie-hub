import { uploadToCloudinary } from "../../utils/uploadToCloudinary.js";
import { asyncHandler } from "../../utils/AsyncHandler.js";
import { movieModel } from "../../models/admin-models/movie.js";
import { ApiError } from "../../utils/appError.js";
import { getYoutubeId } from "../../utils/getYoutubeId.js";

export const listMovies = asyncHandler(async (req, res) => {
  const movies = await movieModel.find().sort({ createdAt: -1 }).lean();
  return res.status(200).json({ success: true, data: movies });
});

export const createMovie = asyncHandler(async (req, res) => {
  const REQUIRED_FIELDS = [
    "title",
    "description",
    "genre",
    "releaseYear",
    "trailer",
  ];
  const { title, description, genre, releaseYear, trailer } = req.body || {};

  const missingFields = REQUIRED_FIELDS.filter((field) => {
    const value = req.body?.[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missingFields.length > 0) {
    throw new ApiError(
      `These fields are required: ${missingFields.join(", ")}`,
      400,
    );
  }

  if (!req.file) {
    throw new ApiError("Poster image is required", 400);
  }

  const videoId = getYoutubeId(trailer);

  if (!videoId) throw new ApiError(400, "Please provide a valid YouTube link");

  const poster = await uploadToCloudinary(req.file.buffer);

  const movie = await movieModel.create({
    title,
    description,
    genre: genre
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    releaseYear,
    posterUrl: poster.secure_url,
    trailerUrl: `https://www.youtube.com/watch?v=${videoId}`,
  });

  return res.status(200).json({
    success: true,
    message: "Movie created successfully",
    data: movie,
  });
});
