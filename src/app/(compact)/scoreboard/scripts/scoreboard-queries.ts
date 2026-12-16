/* Scripts */
import type { ScoreboardType } from './scoreboard-types';
import { sql } from '@/_core/scripts/db';

export const getScoreboard = async (): Promise<ScoreboardType[]> => {
	// Get scoreboard (order by is needed, since Postgres doesn't promise any row order without it)
	const rows = (await sql`
		select g.initials, g.points, to_char(g.submitted_at, 'YYYY-MM-DD') as date, c.name as category, d.name as difficulty
		from games g
		join settings c on c.setting = 'category' and c.setting_handle = g.category || '-' || g.sub_category
		join settings d on d.setting = 'difficulty' and d.setting_id = g.difficulty
		where g.initials is not null
		order by g.points desc, g.submitted_at
		limit 50
	`) as ScoreboardType[];

	return rows;
};
