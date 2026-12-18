import { Request, Response } from 'express';
import { Achievement } from '../models/Achievement';

export const getAllAchievements = async (_req: Request, res: Response): Promise<void> => {
  try {
    const achievements = await Achievement.find().sort({ order: 1 });
    res.status(200).json({ success: true, count: achievements.length, achievements });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving achievements', error: (error as Error).message });
  }
};

export const createAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, award, organization, description, year, order } = req.body;
    if (!title || !award || !organization) {
      res.status(400).json({ message: 'Title, award, and organization are required' });
      return;
    }
    const achievement = await Achievement.create({
      title,
      award,
      organization,
      description: description || '',
      year: year || '',
      order: Number(order) || 0,
    });
    res.status(201).json({ success: true, achievement, message: 'Achievement created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating achievement', error: (error as Error).message });
  }
};

export const updateAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const achievement = await Achievement.findByIdAndUpdate(id, req.body, { new: true });
    if (!achievement) {
      res.status(404).json({ message: 'Achievement not found' });
      return;
    }
    res.status(200).json({ success: true, achievement, message: 'Achievement updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating achievement', error: (error as Error).message });
  }
};

export const deleteAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Achievement.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Achievement not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Achievement deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting achievement', error: (error as Error).message });
  }
};
