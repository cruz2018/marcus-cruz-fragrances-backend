// scripts/fetch-login-logs-unauthorized.js
// Usage: node scripts/fetch-login-logs-unauthorized.js [invalidToken]
// Attempts to fetch login logs without or with an invalid JWT token

const axios = require('axios');

const invalidToken = process.argv[2];

async function fetchWithoutToken() {
  try {
    await axios.get('http://localhost:3001/api/admin/login-loggar');
    console.error('❌ Unexpected success: Endpoint should require authentication');
  } catch (error) {
    if (error.response) {
      console.log('No token - Status:', error.response.status);
      console.log('No token - Data:', error.response.data);
    } else {
      console.error('No token - Error:', error.message);
    }
  }
}

async function fetchWithInvalidToken() {
  if (!invalidToken) return;
  try {
    await axios.get('http://localhost:3001/api/admin/login-loggar', {
      headers: {
        Authorization: `Bearer ${invalidToken}`,
      },
    });
    console.error('❌ Unexpected success: Endpoint should reject invalid token');
  } catch (error) {
    if (error.response) {
      console.log('Invalid token - Status:', error.response.status);
      console.log('Invalid token - Data:', error.response.data);
    } else {
      console.error('Invalid token - Error:', error.message);
    }
  }
}

fetchWithoutToken().then(fetchWithInvalidToken);