/**
 * Task Management System - Frontend JavaScript
 * Handles all client-side interactions and API calls
 */

// API Base URL - Configure according to your backend server
const API_BASE_URL = 'http://localhost:8080/api';

// DOM Elements
const tasksContainer = document.getElementById('tasks-container');
const loadingContainer = document.getElementById('loading-container');
const searchInput = document.getElementById('search-input');
const filterStatus = document.getElementById('filter-status');
const filterPriority = document.getElementById('filter-priority');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    loadStatistics();

    // Add event listeners
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loadTasks();
        }
    });

    filterStatus.addEventListener('change', loadTasks);
    filterPriority.addEventListener('change', loadTasks);
});

// Load all tasks
async function loadTasks() {
    showLoading();

    try {
        const tasks = await fetchTasks();
        renderTasks(tasks);
        updateEmptyState(tasks.length);
    } catch (error) {
        console.error('Error loading tasks:', error);
        showError('Failed to load tasks. Please check the server connection.');
    }
}

// Fetch tasks from API
async function fetchTasks() {
    const params = new URLSearchParams();

    const status = filterStatus.value;
    const priority = filterPriority.value;
    const search = searchInput.value.trim();

    if (search) {
        params.append('search', search);
    }

    let url = `${API_BASE_URL}/tasks`;
    if (status || priority) {
        url += `?status=${status}&priority=${priority}`;
        if (search) {
            url += `&search=${encodeURIComponent(search)}`;
        }
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
}

// Render tasks
function renderTasks(tasks) {
    if (tasks.length === 0) {
        tasksContainer.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="bi bi-clipboard"></i>
                    <h5>No tasks found</h5>
                    <p>Try adjusting your filters or add a new task</p>
                </div>
            </div>
        `;
        return;
    }

    const tasksHtml = tasks.map(task => {
        const priorityClass = `priority-${task.priority.toLowerCase()}`;
        const statusClass = task.status.toLowerCase().replace(/\s+/g, '-');
        const isOverdue = task.status === 'OVERDUE' ||
                         (task.status !== 'COMPLETED' && new Date(task.dueDate) < new Date());
        const dueDate = new Date(task.dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const isToday = dueDate.toDateString() === today.toDateString();

        return `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card task-card status-${task.status.toLowerCase().replace(/\s+/g, '-')}">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <span class="badge ${priorityClass} priority-badge">
                                ${task.priority}
                            </span>
                            <span class="badge ${statusClass} status-badge">
                                ${task.status.replace(/_/g, ' ')}
                            </span>
                        </div>
                        <h5 class="card-title">${escapeHtml(task.title)}</h5>
                        ${task.description ? `<p class="card-text text-muted">${escapeHtml(task.description)}</p>` : ''}
                        <div class="mt-3">
                            <div class="d-flex justify-content-between align-items-center">
                                <small class="text-muted due-date ${isOverdue ? 'overdue' : (isToday ? 'today' : 'normal')}">
                                    Due: ${formatDate(task.dueDate)}
                                </small>
                                <div class="btn-group btn-group-sm" role="group">
                                    <button class="btn btn-outline-primary" onclick="openEditModal(${task.id}, '${escapeJson(task)}')">
                                        <i class="bi bi-pencil"></i>
                                    </button>
                                    <button class="btn btn-outline-danger" onclick="deleteTask(${task.id})">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    tasksContainer.innerHTML = tasksHtml;
}

// Create new task
async function createTask() {
    const title = document.getElementById('task-title').value.trim();
    const description = document.getElementById('task-description').value.trim();
    const dueDate = document.getElementById('task-due-date').value;
    const priority = document.getElementById('task-priority').value;

    if (!title || !dueDate || !priority) {
        showError('Please fill in all required fields');
        return;
    }

    const newTask = {
        title: title,
        description: description,
        dueDate: dueDate,
        priority: priority,
        status: 'PENDING'
    };

    try {
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });

        if (!response.ok) {
            throw new Error('Failed to create task');
        }

        const modal = bootstrap.Modal.getInstance(document.getElementById('addTaskModal'));
        modal.hide();

        loadTasks();
        loadStatistics();

        showSuccess('Task created successfully!');
    } catch (error) {
        console.error('Error creating task:', error);
        showError('Failed to create task. Please try again.');
    }
}

// Open edit modal
function openEditModal(taskId, taskJson) {
    const task = JSON.parse(taskJson);

    document.getElementById('edit-task-id').value = task.id;
    document.getElementById('edit-task-title').value = task.title;
    document.getElementById('edit-task-description').value = task.description || '';
    document.getElementById('edit-task-due-date').value = task.dueDate;
    document.getElementById('edit-task-priority').value = task.priority;

    const modal = new bootstrap.Modal(document.getElementById('editTaskModal'));
    modal.show();
}

// Update task
async function updateTask() {
    const id = document.getElementById('edit-task-id').value;
    const title = document.getElementById('edit-task-title').value.trim();
    const description = document.getElementById('edit-task-description').value.trim();
    const dueDate = document.getElementById('edit-task-due-date').value;
    const priority = document.getElementById('edit-task-priority').value;

    if (!title || !dueDate || !priority) {
        showError('Please fill in all required fields');
        return;
    }

    const updatedTask = {
        title: title,
        description: description,
        dueDate: dueDate,
        priority: priority,
        status: 'PENDING'
    };

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedTask)
        });

        if (!response.ok) {
            throw new Error('Failed to update task');
        }

        const modal = bootstrap.Modal.getInstance(document.getElementById('editTaskModal'));
        modal.hide();

        loadTasks();
        loadStatistics();

        showSuccess('Task updated successfully!');
    } catch (error) {
        console.error('Error updating task:', error);
        showError('Failed to update task. Please try again.');
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete task');
        }

        loadTasks();
        loadStatistics();

        showSuccess('Task deleted successfully!');
    } catch (error) {
        console.error('Error deleting task:', error);
        showError('Failed to delete task. Please try again.');
    }
}

// Mark task as completed
async function completeTask(taskId) {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/complete`, {
            method: 'PATCH'
        });

        if (!response.ok) {
            throw new Error('Failed to complete task');
        }

        loadTasks();
        loadStatistics();

        showSuccess('Task marked as completed!');
    } catch (error) {
        console.error('Error completing task:', error);
        showError('Failed to complete task. Please try again.');
    }
}

// Load statistics
async function loadStatistics() {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks/statistics`);
        if (!response.ok) {
            throw new Error('Failed to load statistics');
        }

        const stats = await response.json();

        document.getElementById('total-tasks').textContent = stats.totalTasks;
        document.getElementById('completed-tasks').textContent = stats.completedTasks;
        document.getElementById('pending-tasks').textContent = stats.pendingTasks;
        document.getElementById('overdue-tasks').textContent = stats.overdueTasks;
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Search tasks
async function searchTasks() {
    loadTasks();
}

// Show loading state
function showLoading() {
    tasksContainer.innerHTML = `
        <div class="col-12">
            <div class="loading-spinner">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-3">Loading tasks...</p>
            </div>
        </div>
    `;
}

// Show success message
function showSuccess(message) {
    showToast(message, 'success');
}

// Show error message
function showError(message) {
    showToast(message, 'danger');
}

// Show toast notification
function showToast(message, type) {
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '1050';

    const toast = document.createElement('div');
    toast.className = `toast align-items-center border-0 ${type}`;
    toast.role = 'alert';
    toast.ariaLabelledby = 'toastMessage';

    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body" id="toastMessage">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;

    toastContainer.appendChild(toast);
    document.body.appendChild(toastContainer);

    const bsToast = new bootstrap.Toast(toast, {
        delay: 3000
    });
    bsToast.show();

    toast.addEventListener('hidden.bs.toast', () => {
        toastContainer.remove();
    });
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Escape JSON for safe use in HTML attributes
function escapeJson(str) {
    return JSON.stringify(str);
}

// Update empty state
function updateEmptyState(count) {
    if (count === 0) {
        const emptyMessage = document.querySelector('.empty-state');
        if (emptyMessage) {
            emptyMessage.style.display = 'block';
        }
    } else {
        const emptyMessage = document.querySelector('.empty-state');
        if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
    }
}

// Export functions for global access
window.loadTasks = loadTasks;
window.createTask = createTask;
window.updateTask = updateTask;
window.deleteTask = deleteTask;
window.completeTask = completeTask;
window.searchTasks = searchTasks;
window.openEditModal = openEditModal;