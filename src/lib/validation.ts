import * as Joi from 'joi';

const userSchema = Joi.object({
  name: Joi.string().max(100).required(),
  email: Joi.string().email().max(100).required(),
  password: Joi.string().min(6).required()
});

const projectSchema = Joi.object({
  projectName: Joi.string().max(100).required(),
  description: Joi.string().max(500).optional(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  ownerId: Joi.number().integer().required()
});

const taskSchema = Joi.object({
  taskName: Joi.string().max(100).required(),
  description: Joi.string().max(500).optional(),
  status: Joi.string().valid('To Do', 'In Progress', 'Completed').required(),
  priority: Joi.string().valid('Low', 'Medium', 'High').required(),
  projectId: Joi.number().integer().required(),
  assigneeId: Joi.number().integer().required()
});

export { userSchema, projectSchema, taskSchema };