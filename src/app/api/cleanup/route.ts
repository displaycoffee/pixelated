/* Scripts */
import { sql } from '@/_core/scripts/db';

export async function GET(request: Request) {
	const secret = process.env.CRON_SECRET;
	const authorization = request.headers.get('authorization');

	// Only Vercel's cron (which sends the secret) can run the cleanup
	if (!secret || authorization !== `Bearer ${secret}`) return new Response('Unauthorized', { status: 401 });

	const rows = await sql`
		with deleted as (
			delete from games
			where initials is null and created_at < now() - interval '2 days'
			returning id
		)
		select count(*)::int as deleted from deleted
	`;

	// Returning deleted so the cron logs show what happened
	return Response.json({ deleted: rows[0].deleted });
}
