const axios = require('axios');

const testMentorAuth = async () => {
    try {
        console.log('🔍 Testing mentor authentication and API access...');
        
        // First login as Sarah Mentor to get a token
        const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'mentor@test.com',
            password: 'password123'
        });

        const token = loginResponse.data.token;
        const user = loginResponse.data;
        console.log('✅ Login successful');
        console.log('User:', user.name, user.role, 'ID:', user._id);

        // Now test the projects API with the token
        console.log('\n📋 Testing /api/projects endpoint...');
        const projectsResponse = await axios.get('http://localhost:5000/api/projects', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log(`Projects API returned: ${projectsResponse.data.length} projects`);
        projectsResponse.data.forEach(project => {
            console.log(`- ${project.title} (Mentor: ${project.mentor?.name || 'None'})`);
        });

        // Test if the mentor ID matches
        console.log('\n🔍 Checking mentor ID match...');
        const mentorProjects = projectsResponse.data.filter(p => 
            p.mentor && p.mentor._id === user._id
        );
        console.log(`Projects where mentor ID matches: ${mentorProjects.length}`);

    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
};

testMentorAuth();
