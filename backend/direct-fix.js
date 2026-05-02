const mongoose = require('mongoose');
const Project = require('./models/Project');
const User = require('./models/User');
require('dotenv').config();

const directFix = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Find the specific project
        const project = await Project.findOne({ title: 'E commerce with UI' });
        console.log('Found project:', project.title, 'Mentor:', project.mentor);

        // Find Sarah Mentor
        const sarah = await User.findOne({ name: 'Sarah Mentor' });
        console.log('Found Sarah:', sarah.name, 'ID:', sarah._id);

        // Update the project
        await Project.findByIdAndUpdate(project._id, { mentor: sarah._id });
        console.log('✅ Updated project with Sarah as mentor');

        // Verify the update
        const updatedProject = await Project.findById(project._id).populate('mentor', 'name');
        console.log('Updated project mentor:', updatedProject.mentor?.name);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

directFix();
