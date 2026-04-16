// scripts/login-missing-fields.js
// Usage: node scripts/login-missing-fields.js
// Attempts to log in with missing required fields and prints the response

const axios = require('axios');

async function loginMissingEmail() {
  try {
    await axios.post('http://localhost:3001/api/auth/login', {
      password: 'AdminPass123',
    });
    console.error('❌ Unexpected success: Login should fail with missing email');
  } catch (error) {
    if (error.response) {
      console.log('Missing email - Status:', error.response.status);
      console.log('Missing email - Data:', error.response.data);
    } else {
      console.error('Missing email - Error:', error.message);
    }
  }
}

async function loginMissingPassword() {
  try {
    await axios.post('http://localhost:3001/api/auth/login', {
      email: 'admin@marcuscruz.com',
    });
    console.error('❌ Unexpected success: Login should fail with missing password');
  } catch (error) {
    if (error.response) {
      console.log('Missing password - Status:', error.response.status);
      console.log('Missing password - Data:', error.response.data);
    } else {
      console.error('Missing password - Error:', error.message);
    }
  }
}

loginMissingEmail().then(loginMissingPassword);
