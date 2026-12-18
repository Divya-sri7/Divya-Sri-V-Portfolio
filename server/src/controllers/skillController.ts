import { Request, Response } from 'express';
import { Skill } from '../models/Skill';

export const getAllSkills = async (_req: Request, res: Response): Promise<void> => {
  try {
    const skills = await Skill.find().sort({ order: 1, name: 1 });
    res.status(200).json({ success: true, count: skills.length, skills });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving skills', error: (error as Error).message });
  }
};

export const createSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, category, icon, order } = req.body;
    if (!name || !category) {
      res.status(400).json({ message: 'Skill name and category are required' });
      return;
    }
    const skill = await Skill.create({
      name,
      category,
      icon: icon || '',
      order: Number(order) || 0,
    });
    res.status(201).json({ success: true, skill, message: 'Skill created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating skill', error: (error as Error).message });
  }
};

export const updateSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const skill = await Skill.findByIdAndUpdate(id, req.body, { new: true });
    if (!skill) {
      res.status(404).json({ message: 'Skill not found' });
      return;
    }
    res.status(200).json({ success: true, skill, message: 'Skill updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating skill', error: (error as Error).message });
  }
};

export const deleteSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Skill.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Skill not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Skill deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting skill', error: (error as Error).message });
  }
};
