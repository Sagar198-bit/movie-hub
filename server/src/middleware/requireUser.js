import jwt from "jsonwebtoken";
import { ApiError } from "../utils/appError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { userModel } from "../models/admin-models/user.js";

export const requireUser = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) throw new ApiError(401, "Please sign in to continue");

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET_CODE_ADMIN_LOGIN);
  } catch {
    throw new ApiError(401, "Your session has expired. Please sign in again");
  }

  const user = await userModel.findById(payload.userId).select("-password");
  if (!user || user.role !== "user") {
    throw new ApiError(401, "Please sign in to continue");
  }
  req.user = user;
  next();
});
