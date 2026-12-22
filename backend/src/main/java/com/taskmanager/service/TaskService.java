package com.taskmanager.service;

import com.taskmanager.model.Task;
import com.taskmanager.model.Task.Priority;
import com.taskmanager.model.Task.Status;
import com.taskmanager.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Service layer for Task management.
 * Handles business logic and coordinates between repository and controller.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class TaskService {

    private final TaskRepository taskRepository;

    @Value("${app.task.overdue.auto-update:true}")
    private boolean autoUpdateOverdue;

    /**
     * Get all tasks with optional filtering
     */
    @Transactional(readOnly = true)
    public List<Task> getAllTasks() {
        log.debug("Fetching all tasks");
        updateOverdueTasks();
        return taskRepository.findAllByOrderByCreatedAtDesc();
    }

    /**
     * Get a single task by ID
     */
    @Transactional(readOnly = true)
    public Optional<Task> getTaskById(Long id) {
        log.debug("Fetching task with id: {}", id);
        return taskRepository.findById(id);
    }

    /**
     * Create a new task
     */
    public Task createTask(Task task) {
        log.info("Creating new task: {}", task.getTitle());
        validateTask(task);
        if (autoUpdateOverdue) {
            checkAndSetOverdueStatus(task);
        }
        Task savedTask = taskRepository.save(task);
        log.info("Task created successfully with id: {}", savedTask.getId());
        return savedTask;
    }

    /**
     * Update an existing task
     */
    public Optional<Task> updateTask(Long id, Task taskDetails) {
        log.info("Updating task with id: {}", id);
        return taskRepository.findById(id).map(task -> {
            task.setTitle(taskDetails.getTitle());
            task.setDescription(taskDetails.getDescription());
            task.setDueDate(taskDetails.getDueDate());
            task.setPriority(taskDetails.getPriority());
            task.setStatus(taskDetails.getStatus());

            if (autoUpdateOverdue) {
                checkAndSetOverdueStatus(task);
            }

            Task updatedTask = taskRepository.save(task);
            log.info("Task updated successfully");
            return updatedTask;
        });
    }

    /**
     * Delete a task by ID
     */
    public void deleteTask(Long id) {
        log.info("Deleting task with id: {}", id);
        taskRepository.deleteById(id);
        log.info("Task deleted successfully");
    }

    /**
     * Get tasks by status
     */
    @Transactional(readOnly = true)
    public List<Task> getTasksByStatus(Status status) {
        log.debug("Fetching tasks with status: {}", status);
        return taskRepository.findByStatus(status);
    }

    /**
     * Get tasks by priority
     */
    @Transactional(readOnly = true)
    public List<Task> getTasksByPriority(Priority priority) {
        log.debug("Fetching tasks with priority: {}", priority);
        return taskRepository.findByPriority(priority);
    }

    /**
     * Get overdue tasks
     */
    @Transactional(readOnly = true)
    public List<Task> getOverdueTasks() {
        log.debug("Fetching overdue tasks");
        return taskRepository.findByDueDateBefore(LocalDate.now());
    }

    /**
     * Search tasks by keyword
     */
    @Transactional(readOnly = true)
    public List<Task> searchTasks(String keyword) {
        log.debug("Searching tasks with keyword: {}", keyword);
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllTasks();
        }
        return taskRepository.searchByKeyword(keyword.trim());
    }

    /**
     * Get tasks by priority and status
     */
    @Transactional(readOnly = true)
    public List<Task> getTasksByFilters(Priority priority, Status status) {
        log.debug("Fetching tasks with priority: {} and status: {}", priority, status);
        return taskRepository.findByPriorityAndStatus(priority, status);
    }

    /**
     * Get paginated tasks
     */
    @Transactional(readOnly = true)
    public Page<Task> getTasksPaginated(Pageable pageable) {
        log.debug("Fetching paginated tasks");
        return taskRepository.findAll(pageable);
    }

    /**
     * Get task statistics
     */
    @Transactional(readOnly = true)
    public TaskStatistics getStatistics() {
        log.debug("Calculating task statistics");
        long totalTasks = taskRepository.count();
        long completedTasks = taskRepository.countByStatus(Status.COMPLETED);
        long overdueTasks = taskRepository.countByStatus(Status.OVERDUE);
        long pendingTasks = taskRepository.countByStatus(Status.PENDING);

        return TaskStatistics.builder()
                .totalTasks(totalTasks)
                .completedTasks(completedTasks)
                .overdueTasks(overdueTasks)
                .pendingTasks(pendingTasks)
                .completionRate(calculateCompletionRate(totalTasks, completedTasks))
                .build();
    }

    /**
     * Mark task as completed
     */
    public Optional<Task> markTaskAsCompleted(Long id) {
        log.info("Marking task {} as completed", id);
        return taskRepository.findById(id).map(task -> {
            task.setStatus(Status.COMPLETED);
            return taskRepository.save(task);
        });
    }

    /**
     * Mark task as in progress
     */
    public Optional<Task> markTaskAsInProgress(Long id) {
        log.info("Marking task {} as in progress", id);
        return taskRepository.findById(id).map(task -> {
            task.setStatus(Status.IN_PROGRESS);
            return taskRepository.save(task);
        });
    }

    /**
     * Update overdue tasks automatically
     */
    private void updateOverdueTasks() {
        if (autoUpdateOverdue) {
            LocalDate today = LocalDate.now();
            taskRepository.findByDueDateBefore(today).forEach(task -> {
                if (task.getStatus() != Status.COMPLETED) {
                    task.setStatus(Status.OVERDUE);
                }
            });
        }
    }

    /**
     * Check and set overdue status for a task
     */
    private void checkAndSetOverdueStatus(Task task) {
        if (task.getDueDate() != null &&
            task.getDueDate().isBefore(LocalDate.now()) &&
            task.getStatus() != Status.COMPLETED) {
            task.setStatus(Status.OVERDUE);
        }
    }

    /**
     * Validate task before creation/update
     */
    private void validateTask(Task task) {
        if (task.getTitle() == null || task.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Task title cannot be empty");
        }
        if (task.getDueDate() == null) {
            throw new IllegalArgumentException("Task due date cannot be null");
        }
        if (task.getPriority() == null) {
            throw new IllegalArgumentException("Task priority cannot be null");
        }
    }

    /**
     * Calculate completion rate
     */
    private double calculateCompletionRate(long total, long completed) {
        if (total == 0) {
            return 0.0;
        }
        return (double) completed / total * 100;
    }

    /**
     * Inner class for task statistics
     */
    @Data
    @Builder
    public static class TaskStatistics {
        private long totalTasks;
        private long completedTasks;
        private long pendingTasks;
        private long overdueTasks;
        private double completionRate;
    }
}