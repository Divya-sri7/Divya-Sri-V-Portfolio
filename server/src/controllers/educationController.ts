import { Request, Response } from 'express';
import { Education } from '../models/Education';

export const getAllEducation = async (_req: Request, res: Response): Promise<void> => {
  try {
    const educationList = await Education.find().sort({ order: 1 });
    res.status(200).json({ success: true, count: educationList.length, education: educationList });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving education details', error: (error as Error).message });
  }
};

export const createEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { institution, degree, score, year, location, order } = req.body;
    if (!institution || !degree || !year) {
      res.status(400).json({ message: 'Institution, degree, and year are required' });
      return;
    }
    const education = await Education.create({
      institution,
      degree,
      score: score || '',
      year,
      location: location || '',
      order: Number(order) || 0,
    });
    res.status(201).json({ success: true, education, message: 'Education created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating education', error: (error as Error).message });
  }
};

export const updateEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const education = await Education.findByIdAndUpdate(id, req.body, { new: true });
    if (!education) {
      res.status(404).json({ message: 'Education record not found' });
      return;
    }
    res.status(200).json({ success: true, education, message: 'Education updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating education', error: (error as Error).message });
  }
};

export const deleteEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Education.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Education record not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Education record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting education', error: (error as Error).message });
  }
};
