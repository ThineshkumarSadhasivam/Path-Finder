const express = require('express');
const router = express.Router();
const { createTask, getTasks, getMyTasks } = require('../controllers/taskController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get all tasks assigned to me
router.get('/my-tasks', protect, getMyTasks);

// Get tasks for a project
router.get('/:projectId', protect, getTasks);

// Create a task (only coordinators and mentors can assign tasks)
router.post('/', protect, authorize('coordinator', 'mentor'), createTask);

module.exports = router;
