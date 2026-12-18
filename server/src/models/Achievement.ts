import mongoose, { Document, Schema } from 'mongoose';

export interface IAchievement extends Document {
  title: string;
  award: string;
  organization: string;
  description: string;
  year?: string;
  order: number;
}

const achievementSchema = new Schema<IAchievement>(
  {
    title: { type: String, required: true, trim: true },
    award: { type: String, required: true },
    organization: { type: String, required: true },
    description: { type: String, default: '' },
    year: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Achievement = mongoose.model<IAchievement>('Achievement', achievementSchema);
