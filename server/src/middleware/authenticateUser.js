// // import { ApiError } from "../utils/appError.js"
// import { asyncHandler } from "../utils/AsyncHandler"
// export const authenticUser = asyncHandler((req, res, next) => {
//     console.log("cookie token: ", req.cookies.token)
// })
//
import jwt from "jsonwebtoken"
import { ApiError } from "../utils/appError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import "dotenv/config";
export const authenticateUser = asyncHandler((req, res, next) => {

  const clientToken = req.cookies["client-token"]

  console.log("client Token: ", clientToken)

  if (!clientToken) {
    throw new ApiError(401, "Authentication required.Please login first.")
  }

  try {
    const decoded = jwt.verify(clientToken, process.env.JWT_SECRET_CODE_CLIENT_LOGIN)

    req.user = decoded

    next()

  } catch (error) {

    if (error.name === "TokenExpiredError") {
      throw new ApiError(401, "Your session has expired.");
    }

    if (error.name === "JsonWebTokenError") {
      throw new ApiError(401, "Invalid authentication token.");
    }

    throw error;
  }

});


