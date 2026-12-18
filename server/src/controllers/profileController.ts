import { Request, Response } from 'express';
import { Profile } from '../models/Profile';

export const getProfile = async (_req: Request, res: Response): Promise<void> => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({
        name: 'Divya Sri V',
        title: 'B.E. Computer Science and Engineering Student',
        careerFocus: 'Aspiring App Developer / Software Developer',
        university: 'Dr. N.G.P Institute of Technology, Coimbatore',
        degree: 'B.E. Computer Science and Engineering',
        duration: '2024 – 2028',
        summary:
          'I’m Divya Sri V, a B.E. Computer Science and Engineering student and aspiring App Developer with a strong passion for technology and innovation. I am interested in software development, artificial intelligence, and problem-solving, with hands-on experience gained through academic projects and internships. I am eager to learn new technologies, contribute effectively to dynamic teams, and continuously grow while creating meaningful solutions and making a positive impact in the tech industry.',
        email: 'divyasriv2310@gmail.com',
        phone: '7397079131',
        linkedin: 'https://www.linkedin.com/in/divyasri-vadivel',
        github: 'https://github.com/Divya-sri7',
        resumeUrl: '/uploads/resume/Divya_Sri_V_Resume.pdf',
        profileImage: '',
      });
    }
    res.status(200).json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: (error as Error).message });
  }
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile(req.body);
    } else {
      Object.assign(profile, req.body);
    }
    await profile.save();
    res.status(200).json({ success: true, profile, message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error: (error as Error).message });
  }
};
