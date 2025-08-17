import { body, param, validationResult } from 'express-validator';

export const validateProjectCreation = [
  body('ProjectName').isString().isLength({ min: 1 }).withMessage('Project name is required'),
  body('OwnerID').isInt().withMessage('Valid User ID is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export const validateTaskCreation = [
  body('TaskName').isString().isLength({ min: 1 }).withMessage('Task name is required'),
  body('ProjectID').isInt().withMessage('Valid Project ID is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];