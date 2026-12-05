import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import { asyncHandler } from "../utils/AsyncHandler";
import { ApiError } from "../utils/AppError";
export const createMovie = asyncHandler(async (req, res) => {
    const { title, description, genre, releaseYear, posterUrl, trailerUrl } = req.body || {}

    return res.json({
        
    })
})