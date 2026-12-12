import 'dotenv/config';
import { pool } from '../services/db.js';

try {
  const result = await pool.query(
    "DELETE FROM users WHERE email LIKE $1 AND created_at > now() - interval '15 minutes'",
    ['codex-diagnostic-%@example.invalid']
  );
  console.log(`Removed ${result.rowCount} temporary diagnostic account(s).`);
} finally {
  await pool.end();
}
