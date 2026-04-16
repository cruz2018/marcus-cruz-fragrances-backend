// scripts/login-and-fetch-log.js
// Usage: node scripts/login-and-fetch-log.js
// Logs in as admin, fetches all login logs, and shows the latest entry

const axios = require('axios');

const email = 'admin@marcuscruz.com';
const password = 'AdminPass123';

async function loginAndFetchLogs() {
  try {
    // 1. Login to get JWT token
    const loginRes = await axios.post('http://localhost:3001/api/auth/login', {
      email,
      password,
    });
    const token = loginRes.data.accessToken || loginRes.data.access_token || loginRes.data.token;
    if (!token) {
      console.error('No token received from login!');
      process.exit(1);
    }
    console.log('Logged in. JWT:', token);

    // 2. Fetch all login logs
    const logsRes = await axios.get('http://localhost:3001/api/admin/login-loggar', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const logs = logsRes.data;
    console.log('Total logs:', logs.length);
    if (logs.length > 0) {
      console.log('Latest log entry:', logs[0]);
    } else {
      console.log('No logs found.');
    }
  } catch (error) {
    if (error.response) {
      console.error('Error:', error.response.status, error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
}

loginAndFetchLogs();
