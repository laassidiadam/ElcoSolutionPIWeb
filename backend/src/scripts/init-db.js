const fs = require('fs');
const path = require('path');

require('dotenv').config();
const pool = require('../db');

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Set it in backend/.env');
  }

  const sqlPath = path.join(__dirname, '..', '..', 'sql', '001_init.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');

  await pool.query(sql);
  await pool.end();
  console.log('DB init complete.');
}

main().catch(async (err) => {
  console.error('DB init failed:', err.message);
  try {
    await pool.end();
  } catch {}
  process.exit(1);
});

