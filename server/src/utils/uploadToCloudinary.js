import cloudinary from "../config/cloudinary";

export const uploadToCloudinary = (buffer, folder = "movies") => {
    new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder }, (error, resut) => {
            if (error) {
                reject(error);
            }
            else {
                resolve(error);
            }
        });
        stream.end(buffer);
    })
}