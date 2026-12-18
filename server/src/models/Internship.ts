import mongoose, { Document, Schema } from 'mongoose';

export interface IInternship extends Document {
  company: string;
  role: string;
  location: string;
  mode: 'Offline' | 'Virtual' | 'Hybrid';
  duration: string;
  project?: string;
  description: string[];
  technologies: string[];
  order: number;
}

const internshipSchema = new Schema<IInternship>(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, default: '' },
    mode: { type: String, enum: ['Offline', 'Virtual', 'Hybrid'], default: 'Offline' },
    duration: { type: String, required: true },
    project: { type: String, default: '' },
    description: [{ type: String }],
    technologies: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Internship = mongoose.model<IInternship>('Internship', internshipSchema);
