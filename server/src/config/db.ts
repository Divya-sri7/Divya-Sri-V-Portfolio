import mongoose from 'mongoose';
import { ENV } from './env';

export const connectDB = async (): Promise<boolean> => {
  try {
    const conn = await mongoose.connect(ENV.MONGODB_URI);
    console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}, database: ${conn.connection.name}`);
    return true;
  } catch (error) {
    console.error(`[MongoDB] Connection error: ${(error as Error).message}`);
    console.warn(`[MongoDB] Tip: Ensure MongoDB service is running on ${ENV.MONGODB_URI} or provide a cloud MongoDB Atlas URI in .env`);
    return false;
  }
};
