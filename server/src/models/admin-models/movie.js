import mongoose from "mongoose"


export const movieSchema = new mongoose.Schema({
    title: {
        type: String, required: [true, "Title is Required"], trim: true
    },
    description: {
        type: String,
        trim: true
    },
    genre: { type: [String], default: [] },
    releaseYear: { type: Number, min: 1888 },
    posterUrl: String,
    trailerUrl: String,
}, {
    timestamps: true
})


export const movieModel = mongoose.model("Movie", movieSchema)