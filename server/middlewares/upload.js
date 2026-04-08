import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';
dotenv.config();

// Configure Cloudinary with credentials from .env
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Setup Multer storage engine integrating with Cloudinary
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'complaints_evidence',
        allowed_formats: ['jpg', 'jpeg', 'png', 'pdf'], // Support standard image & pdf files
        // transformation: [{ width: 1000, height: 1000, crop: 'limit' }]
    }
});

// Initialize the upload middleware
export const upload = multer({ storage: storage });
