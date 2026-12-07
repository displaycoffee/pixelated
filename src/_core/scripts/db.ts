/* Packages */
import 'server-only';
import { neon } from '@neondatabase/serverless';

/* Get the database connection string (set by the Neon integration in Vercel, and in .env.local from vercel env pull) */
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL is not set. Run npx vercel env pull .env.local to get it.');

/* Neon client for server-only queries, e.g. await sql`select * from answers where question_id = ${questionId}` */
export const sql = neon(databaseUrl);
