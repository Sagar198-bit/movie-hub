//register and login contollers
import { asyncHandler } from "../../utils/AsyncHandler.js"
import { ApiError } from "../../utils/appError.js"
import authModel from "../../models/client-models/auth.js";
import { cookieOptions } from "../../utils/cookieOptions.js";
import bycrypt from "bcrypt"
import dotenv from "dotenv";
import jwt from "jsonwebtoken"

dotenv.config();
const registerController = asyncHandler(async (req, res, next) => {

    const SALT_ROUNDS = 10;
    const { name, email, password } = req.body ?? {}
    const REQUIRED_FILEDS = ["name", "email", "password"];


    const MISSING_FIELDS = REQUIRED_FILEDS.filter((field) => {
        return !req.body?.[field]?.trim();
    });

    if (MISSING_FIELDS.length > 0) {
        return next(
            new ApiError(
                400,
                `These fields are required: ${MISSING_FIELDS.join(", ")}`
            )
        );
    }

    const hashedPassword = await bycrypt.hash(password, SALT_ROUNDS)

    const isExist = await authModel.findOne({
        name, email
    })


    if (isExist) {
        return res.status(200).json({
            success: true,
            message: "customer already exist",
            data: {
                isExist
            }
        })
    }

    const result = await authModel.create({
        name,
        email,
        password: hashedPassword
    });
    if (result) {
        res.status(201).json({
            success: true,
            message: "user created successfully",
            data: {
                result
            }
        })
    }

})


const loginController = asyncHandler(async (req, res, next) => {

    const { email, password } = req.body ?? {}

    const REQUIRED_FIELDS = ["email", "password"]

    const MISSING_FIELDS = REQUIRED_FIELDS.filter((eachFields) => {
        return !req.body?.[eachFields]?.trim();
    })
    if (MISSING_FIELDS.length > 0) {
        return next(
            new ApiError(
                400,
                `These fields are required: ${MISSING_FIELDS.join(", ")}`
            )
        );
    }

    const user = await authModel.findOne({ email })

    if (!user) {
        throw new ApiError(400, "Customer Already Exist !!")
    }

    const isPasswordCorrect = await bycrypt.compare(password, user.password)

    if (!isPasswordCorrect) {
        return next(new ApiError(401, "Invalid email or password"));
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET_CODE_CLIENT_LOGIN
    )

    res.cookie("client-token", token, cookieOptions)

    return res.status(200).json({
        status: true,
        message: "Login successful.",
    });
})

const logoutHandler = asyncHandler(async (req, res, next) => {
    res.clearCookie("client-token", cookieOptions);

    return res.status(200).json({
        status: true,
        message: "Logout successfully"
    });
})

export const getAccountDetails = asyncHandler(async (req, res) => {

    const { id } = req.user;



    if (!id) {
        throw new ApiError(401, "Authentication required");
    }

    const account = await authModel
        .findById(id)
        .select("-password");

    if (!account) {
        throw new ApiError(404, "Account not found");
    }

    return res.status(200).json({
        success: true,
        message: "Account details fetched successfully",
        data: account
    });
});

export const register = registerController;
export const login = loginController;
export const logout = logoutHandler;
export const accountDetails = getAccountDetails;
