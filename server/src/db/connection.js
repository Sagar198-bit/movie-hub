// config/db.js
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import "dotenv/config";
import { userModel } from "../models/admin-models/user.js";
export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);

        await userModel.deleteOne({ email: "admin@moviehub.com" })

        await userModel.create({
            name: "Admin",
            email: "admin@moviehub.com",
            password: await bcrypt.hash("123456", 10),
            role: "admin",
        })
        console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1); // stop the app if the DB can't connect
    }
};