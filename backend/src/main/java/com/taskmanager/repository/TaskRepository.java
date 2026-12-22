package com.taskmanager.repository;

import com.taskmanager.model.Task;
import com.taskmanager.model.Task.Priority;
import com.taskmanager.model.Task.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * Repository interface for Task entity.
 * Provides CRUD operations and custom query methods.
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    /**
     * Find all tasks with a specific status
     */
    List<Task> findByStatus(Status status);

    /**
     * Find all tasks by priority
     */
    List<Task> findByPriority(Priority priority);

    /**
     * Find all pending or in-progress tasks (not completed)
     */
    List<Task> findByStatusNot(Status status);

    /**
     * Find tasks with due date before a specific date
     */
    List<Task> findByDueDateBefore(LocalDate date);

    /**
     * Find tasks with due date after a specific date
     */
    List<Task> findByDueDateAfter(LocalDate date);

    /**
     * Find tasks with due date between two dates
     */
    List<Task> findByDueDateBetween(LocalDate startDate, LocalDate endDate);

    /**
     * Search tasks by title or description containing keywords
     */
    @Query("SELECT t FROM Task t WHERE t.title LIKE %:keyword% OR t.description LIKE %:keyword%")
    List<Task> searchByKeyword(@Param("keyword") String keyword);

    /**
     * Find tasks by priority and status
     */
    List<Task> findByPriorityAndStatus(Priority priority, Status status);

    /**
     * Count tasks by status
     */
    Long countByStatus(Status status);

    /**
     * Count tasks by priority
     */
    Long countByPriority(Priority priority);

    /**
     * Find tasks ordered by due date (earliest first)
     */
    List<Task> findAllByOrderByDueDateAsc();

    /**
     * Find tasks ordered by creation date (newest first)
     */
    List<Task> findAllByOrderByCreatedAtDesc();
}