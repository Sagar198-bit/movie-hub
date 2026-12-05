import multer from "multer"
import { ApiError } from "../utils/AppError"


export const upload = multer({
    storage: multer.memoryStorage(),
    limits: { filesize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) cb(null, true);
        else cb(new ApiError(400, "Only image file are allowed"));
    }
})