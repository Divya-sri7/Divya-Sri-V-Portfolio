import { Request, Response } from 'express';
import { Profile } from '../models/Profile';

export const uploadResume = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No resume PDF file uploaded.' });
      return;
    }

    const relativeUrl = `/uploads/resume/${req.file.filename}`;
    
    // Update profile with new resume url
    let profile = await Profile.findOne();
    if (profile) {
      profile.resumeUrl = relativeUrl;
      await profile.save();
    }

    res.status(200).json({
      success: true,
      message: 'Resume uploaded successfully',
      resumeUrl: relativeUrl,
      filename: req.file.originalname,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading resume', error: (error as Error).message });
  }
};

export const uploadImage = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No image file uploaded.' });
      return;
    }

    const relativeUrl = `/uploads/images/${req.file.filename}`;

    res.status(200).json({
      success: true,
      message: 'Image uploaded successfully',
      imageUrl: relativeUrl,
      filename: req.file.originalname,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading image', error: (error as Error).message });
  }
};
