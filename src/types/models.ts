export type User = {
  userId: number;
  name: string;
  email: string;
  passwordHash: string;
};

export type Project = {
  projectId: number;
  projectName: string;
  description: string;
  startDate: Date;
  endDate: Date;
  ownerId: number;
};

export type Task = {
  taskId: number;
  taskName: string;
  description: string;
  status: string;
  priority: string;
  projectId: number;
  assigneeId: number;
};

export type TimeEntry = {
  entryId: number;
  taskId: number;
  userId: number;
  timeSpent: number;
  date: Date;
};
