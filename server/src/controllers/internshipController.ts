import { Request, Response } from 'express';
import { Internship } from '../models/Internship';

export const getAllInternships = async (_req: Request, res: Response): Promise<void> => {
  try {
    const internships = await Internship.find().sort({ order: 1 });
    res.status(200).json({ success: true, count: internships.length, internships });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving internships', error: (error as Error).message });
  }
};

export const createInternship = async (req: Request, res: Response): Promise<void> => {
  try {
    const { company, role, location, mode, duration, project, description, technologies, order } = req.body;
    if (!company || !role || !duration) {
      res.status(400).json({ message: 'Company, role, and duration are required' });
      return;
    }
    const internship = await Internship.create({
      company,
      role,
      location: location || '',
      mode: mode || 'Offline',
      duration,
      project: project || '',
      description: Array.isArray(description) ? description : (description ? [description] : []),
      technologies: Array.isArray(technologies) ? technologies : (technologies ? [technologies] : []),
      order: Number(order) || 0,
    });
    res.status(201).json({ success: true, internship, message: 'Internship created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating internship', error: (error as Error).message });
  }
};

export const updateInternship = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const internship = await Internship.findByIdAndUpdate(id, req.body, { new: true });
    if (!internship) {
      res.status(404).json({ message: 'Internship not found' });
      return;
    }
    res.status(200).json({ success: true, internship, message: 'Internship updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating internship', error: (error as Error).message });
  }
};

export const deleteInternship = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Internship.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Internship not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Internship deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting internship', error: (error as Error).message });
  }
};
