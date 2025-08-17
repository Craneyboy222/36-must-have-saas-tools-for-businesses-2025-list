/* Indexes migration */
CREATE INDEX idx_project_name ON Projects (ProjectName);
CREATE INDEX idx_task_name ON Tasks (TaskName);
CREATE INDEX idx_time_entries_date ON TimeEntries (Date);
CREATE INDEX idx_user_email ON Users (Email);