/**
 * Database types
 */

/**
 * Represents a project in the application.
 */
export interface Project {
  projectID: number;
  projectName: string;
  description: string;
  startDate: Date;
  endDate: Date;
  ownerID: number;
}

/**
 * Represents a task associated with a project.
 */
export interface Task {
  taskID: number;
  taskName: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  projectID: number;
  assigneeID: number;
}

/**
 * Represents a time entry for task tracking.
 */
export interface TimeEntry {
  entryID: number;
  taskID: number;
  userID: number;
  timeSpent: number; // in hours
  date: Date;
}