import { asyncHandler } from "../../utils/AsyncHandler.js"
import { ApiError } from "../../utils/appError.js"
import { movieModel } from "../../models/admin-models/movie.js"
import mongoose from "mongoose"
export const getmoviesById = asyncHandler(async (req, res) => {
    const { id } = req.params || {}

    if (!id) {
        throw new ApiError(400, "Movie ID is required")
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid movie ID");
    }

    const movie = await movieModel.findById(id)

    if (!movie) {
        throw new ApiError("404", "Movie not found")
    }

    return res.status(200).json({
        success: true,
        message: "Movie fetched successfully",
        data: movie
    });

})