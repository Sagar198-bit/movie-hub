import { ApiError } from "../utils/appError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { userModel } from "../models/admin-models/user.js";
import { cookieOptions } from "../utils/cookieOptions.js";
dotenv.config();

const createLoginHandler = (requiredRole) =>
  asyncHandler(async (req, res) => {
    const { email, password: enteredPassword } = req.body ?? {};

    if (!email || !enteredPassword) {
      throw new ApiError(400, "Email and Password are required");
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      throw new ApiError(404, "User Not Found");
    }

    const isPasswordCorrect = await bcrypt.compare(
      enteredPassword,
      user.password,
    );

    if (!isPasswordCorrect) {
      throw new ApiError(401, "Invalid email or password");
    }

    if (requiredRole && user.role !== requiredRole) {
      throw new ApiError(403, "Administrator access required");
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_CODE, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production with HTTPS
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      status: true,
      message: "Login successful.",
    });
  });


const logoutHandler = asyncHandler(async (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({
    success: true,
    message: "Logged Out"
  })
})

export const logout = logoutHandler()

export const login = createLoginHandler();
export const adminLogin = createLoginHandler("admin");
