const Task = require('../models/Task');

// @desc    Create a new task for a project
// @route   POST /api/tasks
// @access  Private (Coordinator or Mentor)
const createTask = async (req, res) => {
    const { project, title, description, assignedTo, deadline } = req.body;

    try {
        const task = await Task.create({
            project,
            title,
            description,
            assignedTo,
            deadline
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get tasks for a specific project
// @route   GET /api/tasks/:projectId
// @access  Private
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ project: req.params.projectId })
            .populate('assignedTo', 'name email');
            
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all tasks assigned to the current user
// @route   GET /api/tasks/my-tasks
// @access  Private
const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ assignedTo: req.user._id })
            .populate('project', 'title')
            .populate('assignedTo', 'name');
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTask, getTasks, getMyTasks };
