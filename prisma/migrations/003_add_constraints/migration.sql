/* Constraints migration */
ALTER TABLE Projects ADD CONSTRAINT chk_project_dates CHECK (EndDate >= StartDate);
ALTER TABLE Tasks ADD CONSTRAINT chk_task_priority CHECK (Priority IN ('High', 'Medium', 'Low'));
ALTER TABLE Tasks ADD CONSTRAINT chk_task_status CHECK (Status IN ('Not Started', 'In Progress', 'Completed', 'Blocked'));