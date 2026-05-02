const express = require('express');
const router = express.Router();
const { addMentee, removeMentee, getMentees, getAvailableStudents } = require('../controllers/menteeController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to add a mentee (Mentor only)
router.post('/add', protect, authorize('mentor'), addMentee);

// Route to remove a mentee (Mentor only)
router.delete('/:studentId', protect, authorize('mentor'), removeMentee);

// Route to get mentor's mentees (Mentor only)
router.get('/', protect, authorize('mentor'), getMentees);

// Route to get available students without mentors (Mentor only)
router.get('/available', protect, authorize('mentor'), getAvailableStudents);

module.exports = router;
