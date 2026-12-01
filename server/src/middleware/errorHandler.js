import { ApiError } from "../../utils/AppError";


export const notFound = (req, res, next) => {
    next(new ApiError(404, `Route not found ${req.originalUrl}`))
}

export const errorHandler = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Server error";

    return res.status(statusCode).json({
        success: false,
        message: message
    })
}