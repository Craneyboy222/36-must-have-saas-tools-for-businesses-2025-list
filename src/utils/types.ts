export interface User {
  userID: number;
  name: string;
  email: string;
  passwordHash: string;
}

export interface Project {
  projectID: number;
  projectName: string;
  description: string;
  startDate: Date;
  endDate: Date;
  ownerID: number;
}

export interface Task {
  taskID: number;
  taskName: string;
  description: string;
  status: string;
  priority: string;
  projectID: number;
  assigneeID: number;
}

export interface TimeEntry {
  entryID: number;
  taskID: number;
  userID: number;
  timeSpent: number;
  date: Date;
}
