import { QueryResult } from './database';
import { User, Project, Task, TimeEntry } from './models';

export interface UserRepository {
  findById(id: number): Promise<QueryResult<User>>;
  createUser(user: User): Promise<void>;
}

export interface ProjectRepository {
  findById(id: number): Promise<QueryResult<Project>>;
  createProject(project: Project): Promise<void>;
}

export interface TaskRepository {
  findById(id: number): Promise<QueryResult<Task>>;
  createTask(task: Task): Promise<void>;
}

export interface TimeEntryRepository {
  findById(id: number): Promise<QueryResult<TimeEntry>>;
  createTimeEntry(entry: TimeEntry): Promise<void>;
}
