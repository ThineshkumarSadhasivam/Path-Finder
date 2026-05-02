const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const createTestUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Clear existing users
        await User.deleteMany({});
        console.log('Cleared existing users');

        // Create test users
        const users = [
            {
                name: 'John Coordinator',
                email: 'coordinator@test.com',
                password: 'password123',
                role: 'coordinator'
            },
            {
                name: 'Sarah Mentor',
                email: 'mentor@test.com',
                password: 'password123',
                role: 'mentor'
            },
            {
                name: 'Mike Student',
                email: 'student1@test.com',
                password: 'password123',
                role: 'student'
            },
            {
                name: 'Lisa Student',
                email: 'student2@test.com',
                password: 'password123',
                role: 'student'
            },
            {
                name: 'Tom Student',
                email: 'student3@test.com',
                password: 'password123',
                role: 'student'
            }
        ];

        const createdUsers = await User.create(users);
        console.log('Created test users:');
        createdUsers.forEach(user => {
            console.log(`- ${user.name} (${user.role}) - ${user.email}`);
        });

        console.log('\nTest users created successfully!');
        console.log('You can now login with:');
        console.log('Coordinator: coordinator@test.com / password123');
        console.log('Mentor: mentor@test.com / password123');
        console.log('Students: student1@test.com, student2@test.com, student3@test.com / password123');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
};

createTestUsers();
