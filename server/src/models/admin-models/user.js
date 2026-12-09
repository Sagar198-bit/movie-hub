import mongoose from "mongoose";

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: String,
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    watchlist: { type: [String], default: [] },
  },
  {
    timestamps: true,
  },
);

export const userModel = mongoose.model("admin-auth", userSchema);
