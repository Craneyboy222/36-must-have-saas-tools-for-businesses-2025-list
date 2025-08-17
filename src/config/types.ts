/* TypeScript types */
export type User = {
  userID: number;
  name: string;
  email: string;
  passwordHash: string;
};

export type Project = {
  projectID: number;
  projectName: string;
  description: string;
  startDate: Date;
  endDate: Date;
  ownerID: number;
};

export type Task = {
  taskID: number;
  taskName: string;
  description: string;
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  projectID: number;
  assigneeID: number;
};

export type TimeEntry = {
  entryID: number;
  taskID: number;
  userID: number;
  timeSpent: number;
  date: Date;
};