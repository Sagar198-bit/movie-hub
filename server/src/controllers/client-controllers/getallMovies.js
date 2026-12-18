import { movieModel } from "../../models/admin-models/movie.js";
import { asyncHandler } from "../../utils/AsyncHandler.js";


export const getAllMovies = asyncHandler(async (req, res) => {

    const result = await movieModel.find({});

    if (result.length === 0) {
        return res.status(404).json({
            status: false,
            message: "No movies found"
        });
    }

    return res.status(200).json({
        status: true,
        message: "All movies fetched successfully",
        data: {
            result
        }
    });
});