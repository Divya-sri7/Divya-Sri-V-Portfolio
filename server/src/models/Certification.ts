import mongoose, { Document, Schema } from 'mongoose';

export interface ICertification extends Document {
  title: string;
  organization: string;
  score?: string;
  description?: string;
  certificateUrl?: string;
  year?: string;
  order: number;
}

const certificationSchema = new Schema<ICertification>(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, default: '' },
    score: { type: String, default: '' },
    description: { type: String, default: '' },
    certificateUrl: { type: String, default: '' },
    year: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Certification = mongoose.model<ICertification>('Certification', certificationSchema);
