// scripts/fetch-login-logs.js
// Usage: node scripts/fetch-login-logs.js <JWT_TOKEN>
// Fetches all login logs as an authorized admin

const axios = require('axios');

const token = process.argv[2];
if (!token) {
  console.error('Usage: node scripts/fetch-login-logs.js <JWT_TOKEN>');
  process.exit(1);
}

async function fetchLoginLogs() {
  try {
    const response = await axios.get('http://localhost:3001/api/admin/login-loggar', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Status:', response.status);
    console.log('Login Logs:', response.data);
  } catch (error) {
    if (error.response) {
      console.error('Error:', error.response.status, error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
}

fetchLoginLogs();
