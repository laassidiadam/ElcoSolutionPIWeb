require('dotenv').config();

const bcrypt = require('bcryptjs');
const pool = require('../db');

async function upsertUser({ name, email, role, password }) {
  const passwordHash = await bcrypt.hash(password, 10);

  await pool.query(
    `
    INSERT INTO users (name, email, role, password_hash)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (email)
    DO UPDATE SET
      name = EXCLUDED.name,
      role = EXCLUDED.role,
      password_hash = EXCLUDED.password_hash,
      updated_at = now()
    `,
    [name, email, role, passwordHash],
  );
}

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Set it in backend/.env');
  }

  // Default credentials (change after first login)
  const users = [
    { name: 'Admin', email: 'admin@webfigma.local', role: 'admin', password: 'ChangeMe123!' },
    { name: 'Manager', email: 'manager@webfigma.local', role: 'manager', password: 'ChangeMe123!' },
    { name: 'Technicien', email: 'technicien@webfigma.local', role: 'technicien', password: 'ChangeMe123!' },
    { name: 'Engineer', email: 'engineer@webfigma.local', role: 'engineer', password: 'ChangeMe123!' },
  ];

  for (const u of users) {
    await upsertUser(u);
  }

  await pool.end();
  console.log('Seed complete. Users created/updated:', users.map((u) => u.email).join(', '));
}

main().catch(async (err) => {
  console.error('Seed failed:', err.message);
  try {
    await pool.end();
  } catch {}
  process.exit(1);
});

