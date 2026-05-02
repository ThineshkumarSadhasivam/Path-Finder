const axios = require('axios');

const testMentorCompleteFlow = async () => {
    try {
        console.log('🔍 Testing complete mentor flow...');
        
        // Step 1: Login as Sarah Mentor
        console.log('\n📝 Step 1: Login as Sarah Mentor');
        const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'mentor@test.com',
            password: 'password123'
        });

        const token = loginResponse.data.token;
        const user = loginResponse.data;
        console.log('✅ Login successful');
        console.log('User:', user.name, user.role, 'ID:', user._id);
        console.log('Token length:', token.length);

        // Step 2: Test projects API
        console.log('\n📋 Step 2: Test /api/projects endpoint');
        const projectsResponse = await axios.get('http://localhost:5000/api/projects', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log(`✅ Projects API returned: ${projectsResponse.data.length} projects`);
        projectsResponse.data.forEach(project => {
            console.log(`- ${project.title} (Mentor: ${project.mentor?.name || 'None'})`);
        });

        // Step 3: Test mentees API
        console.log('\n👥 Step 3: Test /api/mentees endpoint');
        try {
            const menteesResponse = await axios.get('http://localhost:5000/api/mentees', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(`✅ Mentees API returned: ${menteesResponse.data.length} mentees`);
            menteesResponse.data.forEach(mentee => {
                console.log(`- ${mentee.name} (${mentee.email})`);
            });
        } catch (error) {
            console.log('❌ Mentees API error:', error.response?.data);
            console.log('❌ Mentees API status:', error.response?.status);
            console.log('❌ Mentees API full error:', error.message);
        }

        // Step 4: Test available students API
        console.log('\n🎯 Step 4: Test /api/mentees/available endpoint');
        try {
            const availableResponse = await axios.get('http://localhost:5000/api/mentees/available', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(`✅ Available students API returned: ${availableResponse.data.length} students`);
            availableResponse.data.forEach(student => {
                console.log(`- ${student.name} (${student.email})`);
            });
        } catch (error) {
            console.log('❌ Available students API error:', error.response?.data);
            console.log('❌ Available students API status:', error.response?.status);
            console.log('❌ Available students API full error:', error.message);
        }

        // Step 5: Test users API
        console.log('\n👤 Step 5: Test /api/auth/users endpoint');
        const usersResponse = await axios.get('http://localhost:5000/api/auth/users', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(`✅ Users API returned: ${usersResponse.data.length} users`);
        
        const mentors = usersResponse.data.filter(u => u.role === 'mentor');
        const students = usersResponse.data.filter(u => u.role === 'student');
        console.log(`Mentors: ${mentors.length}, Students: ${students.length}`);

        console.log('\n🎉 All mentor API tests completed successfully!');

    } catch (error) {
        console.error('❌ Error in mentor flow test:', error.response?.data || error.message);
        console.error('❌ Status:', error.response?.status);
    }
};

testMentorCompleteFlow();
