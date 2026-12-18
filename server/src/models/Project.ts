import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  category: 'AI' | 'Mobile' | 'Web' | 'IoT' | 'Data Analytics';
  features: string[];
  challenges?: string;
  solution?: string;
  image: string;
  gallery: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    technologies: [{ type: String, required: true }],
    category: {
      type: String,
      required: true,
      enum: ['AI', 'Mobile', 'Web', 'IoT', 'Data Analytics'],
    },
    features: [{ type: String }],
    challenges: { type: String, default: '' },
    solution: { type: String, default: '' },
    image: { type: String, default: '' },
    gallery: [{ type: String }],
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Project = mongoose.model<IProject>('Project', projectSchema);
