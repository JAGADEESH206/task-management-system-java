-- Initial data for Task Management System
-- This file populates the database with sample tasks

INSERT INTO tasks (title, description, due_date, priority, status, created_at) VALUES
('Complete Spring Boot Project', 'Finish building the full-stack task management application', '2026-12-25', 'HIGH', 'IN_PROGRESS', '2026-12-20 10:00:00'),
('Review Pull Requests', 'Review and merge pending PRs from the team', '2026-12-23', 'MEDIUM', 'PENDING', '2026-12-20 09:30:00'),
('Write Documentation', 'Create comprehensive documentation for all APIs', '2026-12-28', 'LOW', 'PENDING', '2026-12-20 08:00:00'),
('Fix Critical Bug #123', 'Resolve the authentication issue reported by users', '2026-12-22', 'CRITICAL', 'PENDING', '2026-12-20 11:00:00'),
('Team Meeting', 'Weekly sync with development team to discuss progress', '2026-12-20', 'MEDIUM', 'COMPLETED', '2026-12-19 14:00:00'),
('Update Dependencies', 'Upgrade all project dependencies to latest versions', '2026-12-30', 'HIGH', 'PENDING', '2026-12-20 07:00:00'),
('Client Presentation', 'Prepare and deliver presentation for client demo', '2026-12-24', 'CRITICAL', 'IN_PROGRESS', '2026-12-19 16:00:00'),
('Code Review', 'Review team member code for best practices', '2026-12-27', 'LOW', 'PENDING', '2026-12-20 13:00:00');

-- Note: The tasks table should have columns: id, title, description, due_date, priority, status, created_at, updated_at