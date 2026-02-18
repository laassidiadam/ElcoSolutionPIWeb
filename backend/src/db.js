const { Pool } = require('pg');
const dotenv = require('dotenv');

// Ensure .env values override any existing environment vars (like a global DATABASE_URL)
dotenv.config({ override: true });

// Create a connection pool to PostgreSQL using DATABASE_URL
// Example: postgres://user:password@localhost:5432/ElcoSolutionPI
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;

