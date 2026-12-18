export interface ProfileData {
  _id?: string;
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
  updatedAt?: string;
}

export interface ProjectData {
  _id?: string;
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
  createdAt?: string;
  updatedAt?: string;
}

export interface SkillData {
  _id?: string;
  name: string;
  category:
    | 'Programming'
    | 'Web Development'
    | 'Mobile Development'
    | 'Database'
    | 'Data & Analytics'
    | 'Computer Science'
    | 'Soft Skills';
  icon?: string;
  order: number;
}

export interface InternshipData {
  _id?: string;
  company: string;
  role: string;
  location?: string;
  mode: 'Offline' | 'Virtual' | 'Hybrid';
  duration: string;
  project?: string;
  description: string[];
  technologies: string[];
  order: number;
}

export interface EducationData {
  _id?: string;
  institution: string;
  degree: string;
  score?: string;
  year: string;
  location?: string;
  order: number;
}

export interface AchievementData {
  _id?: string;
  title: string;
  award: string;
  organization: string;
  description: string;
  year?: string;
  order: number;
}

export interface CertificationData {
  _id?: string;
  title: string;
  organization?: string;
  score?: string;
  description?: string;
  certificateUrl?: string;
  year?: string;
  order: number;
}

export interface ContactMessageData {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
}
