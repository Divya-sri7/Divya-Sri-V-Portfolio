import { Request, Response } from 'express';
import { Certification } from '../models/Certification';

export const getAllCertifications = async (_req: Request, res: Response): Promise<void> => {
  try {
    const certifications = await Certification.find().sort({ order: 1 });
    res.status(200).json({ success: true, count: certifications.length, certifications });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving certifications', error: (error as Error).message });
  }
};

export const createCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, organization, score, description, certificateUrl, year, order } = req.body;
    if (!title) {
      res.status(400).json({ message: 'Title is required' });
      return;
    }
    const cert = await Certification.create({
      title,
      organization: organization || '',
      score: score || '',
      description: description || '',
      certificateUrl: certificateUrl || '',
      year: year || '',
      order: Number(order) || 0,
    });
    res.status(201).json({ success: true, certification: cert, message: 'Certification created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating certification', error: (error as Error).message });
  }
};

export const updateCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const cert = await Certification.findByIdAndUpdate(id, req.body, { new: true });
    if (!cert) {
      res.status(404).json({ message: 'Certification not found' });
      return;
    }
    res.status(200).json({ success: true, certification: cert, message: 'Certification updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating certification', error: (error as Error).message });
  }
};

export const deleteCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Certification.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Certification not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Certification deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting certification', error: (error as Error).message });
  }
};
