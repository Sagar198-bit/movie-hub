import mongoose from "mongoose"


const { Schema } = mongoose

export const authSchema = new Schema({
    name: {
        type: String,
        required: [true, "Full name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 6
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },
}, {
    timestamps: true
})

const authModel = mongoose.model("client-auth", authSchema)

export default authModel