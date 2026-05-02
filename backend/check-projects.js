const mongoose = require('mongoose');
const Project = require('./models/Project');
const User = require('./models/User');
require('dotenv').config();

const checkProjects = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Get all users
        const users = await User.find({});
        console.log('\n👥 Users:');
        users.forEach(user => {
            console.log(`- ${user.name} (${user.role}) - ID: ${user._id}`);
        });

        // Get all projects
        const projects = await Project.find({})
            .populate('mentor', 'name email')
            .populate('students', 'name email');
        
        console.log(`\n📋 All Projects (${projects.length}):`);
        projects.forEach(project => {
            console.log(`\n- Project: ${project.title}`);
            console.log(`  ID: ${project._id}`);
            console.log(`  Mentor: ${project.mentor ? `${project.mentor.name} (${project.mentor._id})` : 'None'}`);
            console.log(`  Students: ${project.students?.length || 0}`);
            project.students?.forEach(student => {
                console.log(`    - ${student.name} (${student._id})`);
            });
        });

        // Test mentor query
        const mentor = await User.findOne({ role: 'mentor' });
        if (mentor) {
            console.log(`\n🔍 Testing mentor query for: ${mentor.name} (ID: ${mentor._id})`);
            const mentorProjects = await Project.find({ mentor: mentor._id })
                .populate('mentor', 'name email')
                .populate('students', 'name email');
            
            console.log(`Projects assigned to ${mentor.name}: ${mentorProjects.length}`);
            mentorProjects.forEach(project => {
                console.log(`- ${project.title}`);
            });
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

checkProjects();
