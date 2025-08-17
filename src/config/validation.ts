import { body, param } from 'express-validator';

export const projectValidationRules = () => [
  body('projectName').isString().isLength({ min: 1 }).withMessage('Project name is required'),
  body('description').isString().optional(),
  body('startDate').isISO8601().withMessage('Start date must be a valid date'),
  body('endDate').isISO8601().optional()
];

export const taskValidationRules = () => [
  body('taskName').isString().isLength({ min: 1 }).withMessage('Task name is required'),
  body('status').isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status'),
  body('priority').isIn(['low', 'medium', 'high']).withMessage('Invalid priority')
];