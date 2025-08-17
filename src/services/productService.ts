import { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { Project, Task, TimeEntry, User } from '../models';
import { verifyToken } from '../middleware/authMiddleware';
import { logger } from '../utils/logger';

// Middleware for checking validation errors
export const validate = (method: string) => {
  switch (method) {
    case 'createProject': {
      return [
        check('ProjectName').exists().isString(),
        check('OwnerID').exists().isInt(),
      ];
    }
    case 'updateProject': {
      return [
        check('ProjectName').optional().isString(),
        check('OwnerID').optional().isInt(),
      ];
    }
    // Add more cases for other methods
  }
};

// Error handling and response formatter
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export class ProductService {
  // Create a new project
  static async createProject(req: Request, res: Response) {
    try {
      await verifyToken(req, res);
      const { ProjectName, Description, StartDate, EndDate, OwnerID } = req.body;
      const newProject = await Project.create({
        ProjectName,
        Description,
        StartDate,
        EndDate,
        OwnerID,
      });
      res.status(201).json(newProject);
    } catch (error) {
      logger.error('Error creating project:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }

  // Retrieve a list of projects
  static async getProjects(req: Request, res: Response) {
    try {
      await verifyToken(req, res);
      const projects = await Project.findAll();
      res.status(200).json(projects);
    } catch (error) {
      logger.error('Error retrieving projects:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }

  // Retrieve a specific project
  static async getProjectById(req: Request, res: Response) {
    try {
      await verifyToken(req, res);
      const projectId = parseInt(req.params.id, 10);
      const project = await Project.findByPk(projectId);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.status(200).json(project);
    } catch (error) {
      logger.error('Error retrieving project:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }

  // Update a specific project
  static async updateProject(req: Request, res: Response) {
    try {
      await verifyToken(req, res);
      const projectId = parseInt(req.params.id, 10);
      const { ProjectName, Description, StartDate, EndDate, OwnerID } = req.body;
      const project = await Project.findByPk(projectId);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      await project.update({ ProjectName, Description, StartDate, EndDate, OwnerID });
      res.status(200).json(project);
    } catch (error) {
      logger.error('Error updating project:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }

  // Delete a specific project
  static async deleteProject(req: Request, res: Response) {
    try {
      await verifyToken(req, res);
      const projectId = parseInt(req.params.id, 10);
      const project = await Project.findByPk(projectId);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      await project.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting project:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }

  // Additional methods for task management, time tracking, etc. can be added here
}

// Ensure the use of the validate and handleErrors middleware in routes
