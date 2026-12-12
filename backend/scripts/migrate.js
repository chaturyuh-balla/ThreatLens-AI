import 'dotenv/config';
import fs from 'node:fs/promises';
import { pool } from '../services/db.js';
const sql = await fs.readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
await pool.query(sql);
console.log('ThreatLens schema is ready.');
await pool.end();
