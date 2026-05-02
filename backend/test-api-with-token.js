const axios = require('axios');

const testAPIWithToken = async () => {
    try {
        // First login as Sarah Mentor to get a token
        const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'mentor@test.com',
            password: 'password123'
        });

        const token = loginResponse.data.token;
        console.log('✅ Login successful, got token');

        // Now test the projects API with the token
        const projectsResponse = await axios.get('http://localhost:5000/api/projects', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log(`\n📋 Projects API returned: ${projectsResponse.data.length} projects`);
        projectsResponse.data.forEach(project => {
            console.log(`- ${project.title} (Mentor: ${project.mentor?.name})`);
        });

    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
};

testAPIWithToken();
