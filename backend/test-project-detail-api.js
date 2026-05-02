const axios = require('axios');

const testProjectDetailAPI = async () => {
    try {
        console.log('🔍 Testing project detail API endpoints...');
        
        // Login as student
        const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'student1@test.com',
            password: 'password123'
        });

        const token = loginResponse.data.token;
        const user = loginResponse.data;
        console.log('✅ Login successful as:', user.name, user.role);

        // Get student's projects
        const projectsResponse = await axios.get('http://localhost:5000/api/projects', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log(`✅ Found ${projectsResponse.data.length} projects for student`);
        
        if (projectsResponse.data.length > 0) {
            const projectId = projectsResponse.data[0]._id;
            const projectTitle = projectsResponse.data[0].title;
            
            console.log(`🔍 Testing project detail API for: ${projectTitle} (ID: ${projectId})`);
            
            try {
                // Test project detail endpoint
                const projectDetailResponse = await axios.get(`http://localhost:5000/api/projects/${projectId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                
                console.log('✅ Project detail API works');
                console.log('Project:', projectDetailResponse.data.title);
                console.log('Description:', projectDetailResponse.data.description?.substring(0, 100) + '...');
                console.log('Mentor:', projectDetailResponse.data.mentor?.name);
                
            } catch (error) {
                console.log('❌ Project detail API error:', error.response?.data);
                console.log('❌ Status:', error.response?.status);
            }
            
            try {
                // Test tasks endpoint
                const tasksResponse = await axios.get(`http://localhost:5000/api/tasks/${projectId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                
                console.log(`✅ Tasks API works: ${tasksResponse.data.length} tasks found`);
                tasksResponse.data.forEach(task => {
                    console.log(`- ${task.title} (${task.status})`);
                });
                
            } catch (error) {
                console.log('❌ Tasks API error:', error.response?.data);
                console.log('❌ Status:', error.response?.status);
            }
        } else {
            console.log('❌ No projects found for student');
        }

    } catch (error) {
        console.error('❌ Error in test:', error.response?.data || error.message);
    }
};

testProjectDetailAPI();
