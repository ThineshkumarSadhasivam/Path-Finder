const mongoose = require('mongoose');
const Project = require('./models/Project');
const User = require('./models/User');
require('dotenv').config();

const fixProjectMentor = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Find the project without a mentor (null or undefined)
        const projectWithoutMentor = await Project.findOne({ 
            $or: [
                { mentor: { $exists: false } },
                { mentor: null }
            ]
        });
        
        if (projectWithoutMentor) {
            console.log(`Found project without mentor: ${projectWithoutMentor.title}`);
            
            // Find a mentor to assign
            const mentor = await User.findOne({ role: 'mentor' });
            
            if (mentor) {
                console.log(`Assigning to mentor: ${mentor.name}`);
                
                // Update the project with the mentor
                await Project.findByIdAndUpdate(
                    projectWithoutMentor._id,
                    { mentor: mentor._id }
                );
                
                console.log('✅ Project mentor assignment fixed!');
            } else {
                console.log('❌ No mentors found in the database');
            }
        } else {
            console.log('✅ All projects have mentors assigned');
        }

        // Show updated project list
        const projects = await Project.find({})
            .populate('mentor', 'name email')
            .populate('students', 'name email');
        
        console.log('\n📋 Updated Projects:');
        projects.forEach(project => {
            console.log(`- ${project.title} -> Mentor: ${project.mentor?.name || 'None'}`);
        });

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

fixProjectMentor();
