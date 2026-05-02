const mongoose = require('mongoose');
const Project = require('./models/Project');
const User = require('./models/User');
require('dotenv').config();

const checkCurrentAssignments = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Get all users
        const users = await User.find({});
        console.log('\n👥 Users:');
        users.forEach(user => {
            console.log(`- ${user.name} (${user.role}) - ID: ${user._id}`);
        });

        // Get all projects with their assignments
        const projects = await Project.find({})
            .populate('mentor', 'name email')
            .populate('students', 'name email');
        
        console.log(`\n📋 Projects and Assignments (${projects.length}):`);
        projects.forEach(project => {
            console.log(`\n- Project: ${project.title}`);
            console.log(`  Mentor: ${project.mentor?.name || 'None'}`);
            console.log(`  Students: ${project.students?.length || 0}`);
            project.students?.forEach(student => {
                console.log(`    - ${student.name} (${student.email})`);
            });
        });

        // Test what each user would see
        console.log('\n🔍 What each user would see:');
        
        for (const user of users) {
            let query = {};
            
            if (user.role === 'student') {
                query.students = user._id;
            } else if (user.role === 'mentor') {
                query.mentor = user._id;
            }
            // coordinator sees all

            const userProjects = await Project.find(query)
                .populate('mentor', 'name email')
                .populate('students', 'name email');
            
            console.log(`\n${user.name} (${user.role}): ${userProjects.length} projects`);
            userProjects.forEach(project => {
                console.log(`  - ${project.title}`);
            });
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

checkCurrentAssignments();
