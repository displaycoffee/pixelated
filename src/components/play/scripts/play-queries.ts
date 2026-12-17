/* Scripts */
import type { GalleryType, GalleryRowType } from './play-types';
import { playUtils } from './play-utils';
import { sql } from '@/_core/scripts/db';

export const getGallery = async (): Promise<GalleryType[]> => {
	// Get pixels data to form gallery
	const rows = (await sql`
		select p.question_id, p.colors, p.hex_map, c.name as category, c.setting_handle as handle
		from pixels p
		join settings c on c.setting = 'category' and c.setting_handle = p.category || '-' || p.sub_category
		order by p.category, p.sub_category, p.question_id
	`) as GalleryRowType[];

	// Pixels array storage
	const pixels: GalleryType[] = [];

	// Build pixels data
	rows.forEach((row) => {
		// If category does not exist, add it to gallery
		let category = pixels.find((item) => item.handle === row.handle);
		if (!category) {
			category = {
				handle: row.handle,
				category: row.category,
				questions: [],
			};
			pixels.push(category);
		}

		// Then add each question (with its values) for that category
		category.questions.push({
			id: row.question_id,
			values: row.hex_map ? playUtils.setPixels(row.colors, row.hex_map) : playUtils.setPixels(row.colors),
		});
	});

	return pixels;
};
