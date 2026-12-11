'use server';

/* Scripts */
import type { PixelRowType } from './play-types';
import { sql } from '@/_core/scripts/db';

export const getQuestions = async (categoryHandle: string): Promise<PixelRowType[]> => {
	// Server actions are public endpoints, so check the input at runtime (the type annotation doesn't exist there)
	if (typeof categoryHandle !== 'string' || categoryHandle === '') {
		throw new Error('Invalid category');
	}

	// Get questions from the pixels table
	const rows = (await sql`
		select question_id, colors, hex_map
		from pixels
		where category || '-' || sub_category = ${categoryHandle}
		order by random() limit 5
	`) as PixelRowType[];

	// No rows means the category doesn't exist
	if (rows.length === 0) {
		throw new Error('Unknown category.');
	}

	return rows;
};
