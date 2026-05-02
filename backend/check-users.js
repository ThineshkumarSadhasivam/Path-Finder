const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const checkUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Get all users
        const allUsers = await User.find({});
        console.log('\n📋 All Users:');
        allUsers.forEach(user => {
            console.log(`- ${user.name} (${user.role}) - ${user.email}`);
            console.log(`  Mentor: ${user.mentor || 'None'}`);
            console.log(`  Mentees: ${user.mentees?.length || 0} students`);
        });

        // Get students without mentors
        const availableStudents = await User.find({ 
            role: 'student', 
            mentor: { $exists: false } 
        });
        console.log(`\n🎯 Available Students (no mentor): ${availableStudents.length}`);
        availableStudents.forEach(student => {
            console.log(`- ${student.name} - ${student.email}`);
        });

        // Get students with mentors
        const studentsWithMentors = await User.find({ 
            role: 'student', 
            mentor: { $exists: true } 
        }).populate('mentor', 'name email');
        console.log(`\n👨‍🏫 Students with Mentors: ${studentsWithMentors.length}`);
        studentsWithMentors.forEach(student => {
            console.log(`- ${student.name} - Mentor: ${student.mentor?.name}`);
        });

        // Get mentors and their mentees
        const mentors = await User.find({ role: 'mentor' }).populate('mentees', 'name email');
        console.log(`\n👨‍🏫 Mentors and their Mentees:`);
        mentors.forEach(mentor => {
            console.log(`- ${mentor.name}:`);
            if (mentor.mentees && mentor.mentees.length > 0) {
                mentor.mentees.forEach(mentee => {
                    console.log(`  - ${mentee.name} (${mentee.email})`);
                });
            } else {
                console.log(`  - No mentees assigned`);
            }
        });

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

checkUsers();
