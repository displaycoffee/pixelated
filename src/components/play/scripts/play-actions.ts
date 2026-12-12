'use server';

/* Packages */
import { cookies } from 'next/headers';

/* Scripts */
import type { StartGameRoundType, StartGameRowType } from './play-types';
import { playUtils } from './play-utils';
import { sql } from '@/_core/scripts/db';

export const startGame = async (categoryHandle: string, difficultyId: number): Promise<StartGameRoundType[]> => {
	// Server actions are public endpoints, so check the input at runtime (the type annotation doesn't exist there)
	if (typeof categoryHandle !== 'string' || categoryHandle === '') throw new Error('Invalid category');
	if (!Number.isInteger(difficultyId)) throw new Error('Invalid difficulty');

	// Create the game and its 5 rounds in one statement (one statement is atomic, so either every row is saved or none are)
	// Steps:
	// 1. category: The category and sub_category that match the handle (distinct, since pixels has a row per question)
	// 2. difficulty: The difficulty, if it exists in settings
	// 3. game: Save the game (if category or difficulty is empty, the join is empty and no game is saved, so the statement returns 0 rows)
	// 4. picked: Pick 5 random questions from the game's category, numbered 1-5 as rounds
	//    (the shuffle goes inside row_number, since window functions run before order by and limit;
	//    ::int because row_number is a bigint, which the Neon driver returns as a string)
	// 5. rounds: Save the 5 rounds (an insert in a with always runs, even though nothing reads it)
	// 6. select: Return the rounds from game and picked (rows inserted in this statement can't be read back from game_rounds)
	const rows = (await sql`
		with
		category as (
			select distinct category, sub_category
			from pixels
			where category || '-' || sub_category = ${categoryHandle}
		),
		difficulty as (
			select setting_id
			from settings
			where setting = 'difficulty' and setting_id = ${difficultyId}
		),
		game as (
			insert into games (category, sub_category, difficulty)
			select c.category, c.sub_category, d.setting_id
			from category c, difficulty d
			returning id, category, sub_category
		),
		picked as (
			select p.question_id, p.colors, p.hex_map,
				(row_number() over (order by random()))::int as round
			from pixels p
			join game g using (category, sub_category)
			order by round
			limit 5
		),
		rounds as (
			insert into game_rounds (game_id, round, question_id)
			select g.id, p.round, p.question_id
			from game g, picked p
		)
		select g.id as game_id, p.round, p.question_id, p.colors, p.hex_map
		from game g, picked p
		order by p.round
	`) as StartGameRowType[];

	// No rows means the category or difficulty doesn't exist
	if (rows.length === 0) {
		throw new Error('Unknown category or difficulty.');
	}

	// Save the game id in an httpOnly cookie, so checkGuess, getHint, and submitScore know which game this browser is playing
	// without the browser sending an id it could change (page scripts can't read or set an httpOnly cookie)
	(await cookies()).set('game_id', rows[0].game_id, {
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		path: '/',
		maxAge: 60 * 60 * 24,
	});

	// Loop through the questions data to create pixel map
	const gameRows = rows.map((row) => {
		const levels = row.hex_map ? playUtils.setPixels(row.colors, row.hex_map) : playUtils.setPixels(row.colors);
		return { round: row.round, values: levels[levels.length - difficultyId] };
	});

	return gameRows;
};
