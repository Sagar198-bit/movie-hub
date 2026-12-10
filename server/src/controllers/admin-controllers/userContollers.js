
import { ApiError } from "../../utils/appError.js";
import { asyncHandler } from "../../utils/AsyncHandler.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { userModel } from "../../models/admin-models/user.js";
import { cookieOptions } from "../../utils/cookieOptions.js";

dotenv.config();

const createLoginHandler = (requiredRole) =>
  asyncHandler(async (req, res) => {
    const { email, password } = req.body ?? {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    // Check required fields
    if (!normalizedEmail || typeof password !== "string" || !password) {
      throw new ApiError(400, "Email and Password are required");
    }

    // Find user
    const user = await userModel.findOne({ email: normalizedEmail });

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Check password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Check user role
    if (requiredRole && user.role !== requiredRole) {
      throw new ApiError(403, "Administrator access required");
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_CODE,
      { expiresIn: "1d" }
    );

    // Store token in cookie
    res.cookie("admin-token", token, cookieOptions);

    return res.status(200).json({
      status: true,
      message: "Login successful.",
      data: publicUser(user),
    });
  });

// Logout handler
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", cookieOptions);

  return res.status(200).json({
    success: true,
    message: "Logged Out"
  });
});



// Admin login
export const adminLogin = createLoginHandler("admin");
