import multer from 'multer';
import path from 'path';

// Use memory storage so uploaded images & resumes persist in MongoDB Atlas
// (Render free tier has an ephemeral disk that wipes local /uploads on restart)
const storage = multer.memoryStorage();

// File filter for images and documents (PDF for resume)
const fileFilter = (req, file, cb) => {
  const allowedExtensions = /jpg|jpeg|png|webp|svg|gif|pdf/;
  const extname = allowedExtensions.test(path.extname(file.originalname).toLowerCase());
  const mimetype = /image\/(jpeg|jpg|png|webp|svg\+xml|gif)|application\/pdf/.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type! Allowed types: JPG, JPEG, PNG, WEBP, SVG, GIF, PDF'));
  }
};

export const fileToDataUrl = (file) => {
  if (!file || !file.buffer) return null;
  const mime = file.mimetype || 'application/octet-stream';
  return `data:${mime};base64,${file.buffer.toString('base64')}`;
};

export const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB limit (safe within MongoDB 16MB BSON limit)
  fileFilter,
});
