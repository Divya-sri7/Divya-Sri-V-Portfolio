import mongoose, { Document, Schema } from 'mongoose';

export interface IEducation extends Document {
  institution: string;
  degree: string;
  score?: string;
  year: string;
  location: string;
  order: number;
}

const educationSchema = new Schema<IEducation>(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    score: { type: String, default: '' },
    year: { type: String, required: true },
    location: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Education = mongoose.model<IEducation>('Education', educationSchema);
