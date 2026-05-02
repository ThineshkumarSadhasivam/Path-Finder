const mongoose = require('mongoose');
const Project = require('./models/Project');
const User = require('./models/User');
require('dotenv').config();

const testMentorAPI = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Find Sarah Mentor
        const sarah = await User.findOne({ name: 'Sarah Mentor' });
        console.log('Sarah Mentor ID:', sarah._id);

        // Simulate the API query that the backend makes for mentors
        const mentorProjects = await Project.find({ mentor: sarah._id })
            .populate('mentor', 'name email')
            .populate('students', 'name email');

        console.log(`\n📋 Projects found for Sarah Mentor: ${mentorProjects.length}`);
        mentorProjects.forEach(project => {
            console.log(`- ${project.title}`);
            console.log(`  Mentor: ${project.mentor?.name}`);
            console.log(`  Students: ${project.students?.length || 0}`);
        });

        // Also test the exact query format used in the controller
        console.log('\n🔍 Testing exact controller query...');
        const query = { mentor: sarah._id };
        console.log('Query:', JSON.stringify(query));

        const projectsRaw = await Project.find(query)
            .populate('mentor', 'name email')
            .populate('students', 'name email');

        console.log(`Raw query results: ${projectsRaw.length} projects`);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

testMentorAPI();
