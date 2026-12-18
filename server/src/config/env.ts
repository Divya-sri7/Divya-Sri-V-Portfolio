import dotenv from 'dotenv';
import path from 'path';

// Load .env from root or server folder
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config(); // fallback to server/.env if present

export const ENV = {
  PORT: process.env.PORT || '5000',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/divyasri_portfolio',
  JWT_SECRET: process.env.JWT_SECRET || 'divyasri_portfolio_secure_jwt_secret_2026_xyz',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'divyasriv2310@gmail.com',
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'AdminPortfolio@2026',
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  EMAIL_HOST: process.env.EMAIL_HOST || 'smtp.gmail.com',
  EMAIL_PORT: Number(process.env.EMAIL_PORT) || 587,
  EMAIL_SECURE: process.env.EMAIL_SECURE === 'true',
  EMAIL_USER: process.env.EMAIL_USER || '',
  EMAIL_PASS: process.env.EMAIL_PASS || '',
  EMAIL_RECEIVER: process.env.EMAIL_RECEIVER || process.env.ADMIN_EMAIL || 'divyasriv2310@gmail.com',
};
