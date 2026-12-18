import mongoose, { Document, Schema } from 'mongoose';

export interface IProfile extends Document {
  name: string;
  title: string;
  careerFocus: string;
  university: string;
  degree: string;
  duration: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  profileImage: string;
  updatedAt: Date;
}

const profileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true, default: 'Divya Sri V' },
    title: { type: String, required: true, default: 'B.E. Computer Science and Engineering Student' },
    careerFocus: { type: String, default: 'Aspiring App Developer / Software Developer' },
    university: { type: String, default: 'Dr. N.G.P Institute of Technology, Coimbatore' },
    degree: { type: String, default: 'B.E. Computer Science and Engineering' },
    duration: { type: String, default: '2024 – 2028' },
    summary: {
      type: String,
      required: true,
      default:
        'I’m Divya Sri V, a B.E. Computer Science and Engineering student and aspiring App Developer with a strong passion for technology and innovation. I am interested in software development, artificial intelligence, and problem-solving, with hands-on experience gained through academic projects and internships. I am eager to learn new technologies, contribute effectively to dynamic teams, and continuously grow while creating meaningful solutions and making a positive impact in the tech industry.',
    },
    email: { type: String, required: true, default: 'divyasriv2310@gmail.com' },
    phone: { type: String, default: '7397079131' },
    linkedin: { type: String, default: 'https://www.linkedin.com/in/divyasri-vadivel' },
    github: { type: String, default: 'https://github.com/Divya-sri7' },
    resumeUrl: { type: String, default: '/uploads/resume/Divya_Sri_V_Resume.pdf' },
    profileImage: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

export const Profile = mongoose.model<IProfile>('Profile', profileSchema);
