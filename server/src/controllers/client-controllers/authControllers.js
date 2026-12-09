//register and login contollers
import { asyncHandler } from "../../utils/AsyncHandler.js"
import { ApiError } from "../../utils/appError.js"
import authModel from "../../models/client-models/auth.js";
import bycrypt from "bcrypt"

const registerController = asyncHandler(async (req, res) => {

    const SALT_ROUNDS = 10;
    const { name, email, password } = req.body ?? {}
    const REQUIRED_FILEDS = ["name", "email", "password"];
    const MISSING_FILEDS = REQUIRED_FILEDS.filter((eachFiled) => {
        const required = req.body
        if (required?.[eachFiled].length === 0 || required?.[eachFiled] === "" || required?.[eachFiled] === undefined) {
            return eachFiled
        }
    })

    if (MISSING_FILEDS.length > 0) {
        return ApiError(400, `This fileds are required ${MISSING_FILEDS}`)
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

    const result = await authModel.create({ name, email, hashedPassword })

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


export const register = registerController

// export const loginController = async (req, res) => {
// }
