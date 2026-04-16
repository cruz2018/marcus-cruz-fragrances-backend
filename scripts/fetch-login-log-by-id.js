// scripts/fetch-login-log-by-id.js
// Usage: node scripts/fetch-login-log-by-id.js <JWT_TOKEN> <LOG_ID>
// Fetches a specific login log by ID as an authorized admin



// This script fetches a specific login log entry by its ID using the admin JWT token.
// Usage:
//   node scripts/fetch-login-log-by-id.js <JWT_TOKEN> <LOG_ID>
//   or (if ACCESS_TOKEN is set in .env):
//   node scripts/fetch-login-log-by-id.js <LOG_ID>

const axios = require('axios');
require('dotenv').config();


// Argument parsing logic:
// If two arguments: node script.js <JWT_TOKEN> <LOG_ID>
// If one argument: node script.js <LOG_ID> (uses ACCESS_TOKEN from .env)
let token, logId;
if (process.argv.length === 4) {
  // node script.js <JWT_TOKEN> <LOG_ID>
  token = process.argv[2];
  logId = process.argv[3];
} else if (process.argv.length === 3) {
  // node script.js <LOG_ID> (uses .env)
  token = process.env.ACCESS_TOKEN;
  logId = process.argv[2];
} else {
  console.error('Usage: node scripts/fetch-login-log-by-id.js <JWT_TOKEN> <LOG_ID>');
  console.error('Or set ACCESS_TOKEN in your .env file and run: node scripts/fetch-login-log-by-id.js <LOG_ID>');
  process.exit(1);
}

// Main function to fetch the login log by ID
async function fetchLoginLogById() {
  try {
    // Make a GET request to the backend API for the specific login log
    const response = await axios.get(`http://localhost:3001/api/admin/login-loggar/${logId}`, {
      headers: {
        // Pass the JWT token in the Authorization header
        Authorization: `Bearer ${token}`,
      },
    });
    // Print the HTTP status and the login log object
    console.log('Status:', response.status);
    console.log('Login Log:', response.data);
  } catch (error) {
    // Print error details if the request fails
    if (error.response) {
      console.error('Error:', error.response.status, error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
}

// Run the function
fetchLoginLogById();
