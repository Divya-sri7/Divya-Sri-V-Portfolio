import mongoose, { Document, Schema } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  category: string;
  icon?: string;
  order: number;
}

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Programming',
        'Web Development',
        'Mobile Development',
        'Database',
        'Data & Analytics',
        'Computer Science',
        'Soft Skills',
      ],
    },
    icon: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Skill = mongoose.model<ISkill>('Skill', skillSchema);
