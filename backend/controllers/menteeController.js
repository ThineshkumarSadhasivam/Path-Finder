const User = require('../models/User');

// @desc    Add mentee to mentor
// @route   POST /api/mentees/add
// @access  Private/Mentor
const addMentee = async (req, res) => {
    const { studentId } = req.body;

    try {
        // Verify the student exists and is actually a student
        const student = await User.findById(studentId);
        if (!student || student.role !== 'student') {
            return res.status(400).json({ message: 'Invalid student ID' });
        }

        // Check if student already has a mentor
        if (student.mentor) {
            return res.status(400).json({ message: 'Student already has a mentor' });
        }

        // Add student to mentor's mentees
        const mentor = await User.findById(req.user._id);
        if (!mentor || mentor.role !== 'mentor') {
            return res.status(403).json({ message: 'Only mentors can add mentees' });
        }

        // Check if mentor already has this student as mentee
        if (mentor.mentees.includes(studentId)) {
            return res.status(400).json({ message: 'Student is already your mentee' });
        }

        // Update both mentor and student
        mentor.mentees.push(studentId);
        student.mentor = req.user._id;

        await mentor.save();
        await student.save();

        // Return updated mentor with populated mentees
        const updatedMentor = await User.findById(req.user._id).populate('mentees', 'name email');

        res.json(updatedMentor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove mentee from mentor
// @route   DELETE /api/mentees/:studentId
// @access  Private/Mentor
const removeMentee = async (req, res) => {
    const { studentId } = req.params;

    try {
        const mentor = await User.findById(req.user._id);
        if (!mentor || mentor.role !== 'mentor') {
            return res.status(403).json({ message: 'Only mentors can remove mentees' });
        }

        // Check if student is actually a mentee of this mentor
        if (!mentor.mentees.includes(studentId)) {
            return res.status(400).json({ message: 'Student is not your mentee' });
        }

        // Remove student from mentor's mentees
        mentor.mentees = mentor.mentees.filter(menteeId => menteeId.toString() !== studentId);

        // Remove mentor reference from student
        const student = await User.findById(studentId);
        if (student) {
            student.mentor = null;
            await student.save();
        }

        await mentor.save();

        // Return updated mentor with populated mentees
        const updatedMentor = await User.findById(req.user._id).populate('mentees', 'name email');

        res.json(updatedMentor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get mentor's mentees
// @route   GET /api/mentees
// @access  Private/Mentor
const getMentees = async (req, res) => {
    try {
        const mentor = await User.findById(req.user._id).populate('mentees', 'name email');
        
        if (!mentor || mentor.role !== 'mentor') {
            return res.status(403).json({ message: 'Only mentors can view their mentees' });
        }

        res.json(mentor.mentees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get available students (without mentors)
// @route   GET /api/mentees/available
// @access  Private/Mentor
const getAvailableStudents = async (req, res) => {
    try {
        const availableStudents = await User.find({ 
            role: 'student', 
            mentor: { $exists: false } 
        }).select('name email');

        res.json(availableStudents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addMentee,
    removeMentee,
    getMentees,
    getAvailableStudents
};
