// scripts/login-admin.js
// Usage: node scripts/login-admin.js
// Prints the JWT token for the seeded admin user

const axios = require('axios');

async function loginAdmin() {
  try {
    const response = await axios.post('http://localhost:3001/api/auth/login', {
      email: 'admin@marcuscruz.com',
      password: 'AdminPass123'
    });
    console.log('JWT Token:', response.data.access_token || response.data.token || response.data);
  } catch (error) {
    console.error('Login failed:', error.response ? error.response.data : error.message);
  }
}

loginAdmin();
