const axios = require('axios');

// Test the API endpoints
const testAPI = async () => {
  try {
    // Test health check
    console.log('Testing health check endpoint...');
    const healthResponse = await axios.get('http://localhost:5000/');
    console.log('Health check response:', healthResponse.data);
    
    // Test user registration
    console.log('\nTesting user registration...');
    const registerResponse = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      phone: '1234567890',
      userType: 'volunteer'
    });
    console.log('Registration response:', registerResponse.data);
    
    // Test user login
    console.log('\nTesting user login...');
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('Login response:', loginResponse.data);
    
    console.log('\nAll tests completed successfully!');
  } catch (error) {
    console.error('Error testing API:', error.response ? error.response.data : error.message);
  }
};

testAPI();