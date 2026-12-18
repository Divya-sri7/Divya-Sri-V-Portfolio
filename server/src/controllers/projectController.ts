import { Request, Response } from 'express';
import { Project } from '../models/Project';

// Helper to slugify
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
};

export const getAllProjects = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, search, featured } = req.query;
    const filter: any = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { technologies: { $in: [searchRegex] } },
      ];
    }

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: projects.length, projects });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving projects', error: (error as Error).message });
  }
};

export const getProjectBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const project = await Project.findOne({ slug });
    if (!project) {
      res.status(404).json({ success: false, message: `Project with slug '${slug}' not found` });
      return;
    }
    res.status(200).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching project details', error: (error as Error).message });
  }
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, technologies, category, features, image, gallery, githubUrl, liveUrl, featured, order } = req.body;

    if (!title || !description || !technologies || !category) {
      res.status(400).json({ message: 'Title, description, technologies, and category are required' });
      return;
    }

    let slug = req.body.slug ? slugify(req.body.slug) : slugify(title);
    // ensure unique slug
    let existing = await Project.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const newProject = await Project.create({
      title,
      slug,
      description,
      technologies: Array.isArray(technologies) ? technologies : [technologies],
      category,
      features: Array.isArray(features) ? features : [],
      challenges: req.body.challenges || '',
      solution: req.body.solution || '',
      image: image || '',
      gallery: Array.isArray(gallery) ? gallery : [],
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      featured: Boolean(featured),
      order: Number(order) || 0,
    });

    res.status(201).json({ success: true, project: newProject, message: 'Project created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating project', error: (error as Error).message });
  }
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (updateData.title && !updateData.slug) {
      // keep current slug unless explicitly updating
    }

    const updated = await Project.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      res.status(404).json({ message: 'Project not found' });
      return;
    }
    res.status(200).json({ success: true, project: updated, message: 'Project updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating project', error: (error as Error).message });
  }
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Project.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Project not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting project', error: (error as Error).message });
  }
};
