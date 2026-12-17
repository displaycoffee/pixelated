'use server';

/* Packages */
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

/* Scripts */
import type {
	AnswersType,
	CheckGuessType,
	CheckGuessRowType,
	CheckGuessUpdateRowType,
	GameCookiesType,
	GetHintType,
	GetHintRowType,
	StartGameRoundType,
	StartGameRowType,
	SubmitScoreType,
	SubmitScoreRowType,
} from './play-types';
import { playUtils } from './play-utils';
import { sql } from '@/_core/scripts/db';

/* Shared variables */
const gameCookies: GameCookiesType = {
	id: 'game_id',
	options: {
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		path: '/',
		maxAge: 60 * 60 * 24 * 2,
	},
};

const expired = { error: 'This game has expired. Start a new game.' };

/* Shared functions */
// Get the game id from the cookie (undefined means the game expired or was never started)
// (not exported: a 'use server' file can only export server actions)
const getGameId = async () => {
	return (await cookies()).get(gameCookies.id)?.value;
};

export const checkGuess = async (guess: string, round: number): Promise<CheckGuessType> => {
	// Server actions are public endpoints, so check the input and round number at runtime (the type annotation doesn't exist there)
	// (these only fail when the action is called directly, so they throw instead of returning a message)
	if (typeof guess !== 'string' || guess.length > 100) throw new Error('Invalid guess.');
	if (!Number.isInteger(round) || round < 1 || round > 5) throw new Error('Invalid round.');

	// A guess with nothing left after normalizing (blank, or only symbols) isn't checked, so it doesn't cost a guess
	const normalizedGuess = playUtils.normalize(guess);
	if (normalizedGuess === '') return { error: 'Enter a guess.' };

	// Get the game id from the cookie (no cookie means the game expired or was never started)
	const gameId = await getGameId();
	if (!gameId) return expired;

	// Look up the round's answer: the round gives the game and question id, the game gives the category
	const rows = (await sql`
		select a.answer, a.title, a.characters
		from game_rounds r
		join games g on g.id = r.game_id
		join answers a on a.category = g.category
			and a.sub_category = g.sub_category
			and a.question_id = r.question_id
		where r.game_id = ${gameId} and r.round = ${round}
	`) as CheckGuessRowType[];

	// No rows means the game was cleaned up or the cookie doesn't match a game
	if (rows.length === 0) return expired;

	// Check for exact match or close match (guess found within answer or vice versa, minimum 4 characters)
	const { answer, title, characters } = rows[0];
	const normalizedAnswer = playUtils.normalize(answer);
	const isMatch = normalizedGuess === normalizedAnswer;
	const isClose =
		!isMatch && normalizedGuess.length >= 4 && (normalizedAnswer.includes(normalizedGuess) || normalizedGuess.includes(normalizedAnswer));

	// Save the guess and work out the round's status and points in one update
	// Steps:
	// 1. guesses: Add 1 for this guess (every guesses on the right side of set is the value from before this update,
	//    so guesses + 1 means this guess in all three lines, whatever order they're in)
	// 2. status: complete on a match, failed when this is the third guess and not a match, otherwise still pending
	//    (case checks its whens in order, like if / else if / else)
	// 3. points: unchanged on a match, 0 on a third miss, otherwise 10 off for a wrong or close guess
	// 4. where: Only this game's round, and only while it's pending, so a finished round (or a double submit) updates nothing
	// 5. returning: Send back the saved guesses, status, and points (0 rows means the round was already finished)
	const updated = (await sql`
		update game_rounds
		set guesses = guesses + 1,
			status = case
				when ${isMatch} then 'complete'
				when guesses + 1 >= 3 then 'failed'
				else 'pending'
			end,
			points = case
				when ${isMatch} then points
				when guesses + 1 >= 3 then 0
				else points - 10
			end
		where game_id = ${gameId} and round = ${round} and status = 'pending'
		returning guesses, status, points
	`) as CheckGuessUpdateRowType[];

	// No rows means the round was already finished
	if (updated.length === 0) return { error: 'This round is already finished.' };

	// Set up result data
	let result: AnswersType['result'] = 'incorrect';
	if (isMatch) {
		result = 'correct';
	} else if (isClose) {
		result = 'close';
	}

	// Send back the saved round, and reveal title and characters once it's finished (correct, or failed on the third miss)
	const saved = updated[0];
	return {
		...saved,
		result,
		...(saved.status !== 'pending' && { title, characters }),
	};
};

export const getHint = async (round: number): Promise<GetHintType> => {
	// Server actions are public endpoints, so check round number at runtime (the type annotation doesn't exist there)
	// (these only fail when the action is called directly, so they throw instead of returning a message)
	if (!Number.isInteger(round) || round < 1 || round > 5) throw new Error('Invalid round.');

	// Get the game id from the cookie (no cookie means the game expired or was never started)
	const gameId = await getGameId();
	if (!gameId) return expired;

	// Save the hint and get its text in one statement
	// Steps:
	// 1. updated: Add 1 to hints and take 10 off points (hints + 1 on the right side of set uses the value from before the update)
	//    where: Only this game's round, only while it's pending, and only with hints left (hints < 3),
	//    so a finished round or a fourth hint updates nothing
	//    returning: The saved row, which the select below can read in the same statement
	// 2. select: The hint whose hint_id matches the new count (the round gives the game and question id, the game gives the category),
	//    plus the saved points
	const rows = (await sql`
		with updated as (
			update game_rounds
			set hints = hints + 1, points = points - 10
			where game_id = ${gameId} and round = ${round} and status = 'pending' and hints < 3
			returning game_id, question_id, hints, points
		)
		select h.hint, u.points
		from updated u
		join games g on g.id = u.game_id
		join hints h on h.category = g.category
			and h.sub_category = g.sub_category
			and h.question_id = u.question_id
			and h.hint_id = u.hints
	`) as GetHintRowType[];

	// No rows means the round is finished, has no hints left, or doesn't match a game
	if (rows.length === 0) return { error: 'No hint available for this round.' };

	// Send back the hint and the round's saved points
	return { hint: rows[0].hint, points: rows[0].points };
};

export const startGame = async (categoryHandle: string, difficultyId: number): Promise<StartGameRoundType[]> => {
	// Server actions are public endpoints, so check the input at runtime (the type annotation doesn't exist there)
	if (typeof categoryHandle !== 'string' || categoryHandle === '') throw new Error('Invalid category.');
	if (!Number.isInteger(difficultyId)) throw new Error('Invalid difficulty.');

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
	if (rows.length === 0) throw new Error('Unknown category or difficulty.');

	// Save the game id in an httpOnly cookie, so checkGuess, getHint, and submitScore know which game this browser is playing
	// without the browser sending an id it could change (page scripts can't read or set an httpOnly cookie)
	const { game_id } = rows[0];
	(await cookies()).set(gameCookies.id, game_id, gameCookies.options);

	// Loop through the questions data to create pixel map
	const gameRows = rows.map((row) => {
		const levels = row.hex_map ? playUtils.setPixels(row.colors, row.hex_map) : playUtils.setPixels(row.colors);
		return { round: row.round, values: levels[levels.length - difficultyId] };
	});

	return gameRows;
};

export const submitScore = async (initials: string): Promise<SubmitScoreType> => {
	// Server actions are public endpoints, so check initials at runtime (the type annotation doesn't exist there)
	// (these only fail when the action is called directly, so they throw instead of returning a message)
	if (typeof initials !== 'string' || initials.length > 100) throw new Error('Invalid initials.');

	// Normalize and clean initials
	const cleaned = initials.normalize('NFC').toUpperCase();

	// Count user-perceived characters (graphemes)
	const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
	const graphemes = [...segmenter.segment(cleaned)];

	// If initial submission is invalid, return error stating so
	if (/[\s\p{C}]/u.test(cleaned) || graphemes.length !== 3) return { error: 'Enter 3 characters (letters, symbols, or emoji) with no spaces.' };

	// Get the game id from the cookie (no cookie means the game expired or was never started)
	const gameId = await getGameId();
	if (!gameId) return expired;

	// Save the score and delete the game's rounds in one statement (the leaderboard only reads games)
	// Steps:
	// 1. saved: Set initials, the total of the game's round points, and the time it was submitted
	//    where: Only this game, only if it hasn't been submitted (initials is null),
	//    and only if no round is still pending (not exists is true when the subquery finds no rows)
	//    returning: The game's id and saved total (no row means the game is missing, unfinished, or already submitted)
	// 2. deleted: Delete the rounds of the game saved in step 1, so nothing is deleted when nothing was saved
	//    (it runs even though nothing reads it, and sum / not exists still see the rounds,
	//    since every step sees the data as it was before the statement started)
	// 3. select: Return the saved total
	const rows = (await sql`
		with 
		saved as (
			update games
			set initials = ${cleaned},
				points = (select sum(points) from game_rounds where game_id = ${gameId}),
				submitted_at = now()
			where id = ${gameId}
				and initials is null
				and not exists (select 1 from game_rounds where game_id = ${gameId} and status = 'pending')
			returning id, points
		),
		deleted as (
			delete from game_rounds
			where game_id in (select id from saved)
		)
		select points from saved
	`) as SubmitScoreRowType[];

	// No row back means the game isn't finished or was already submitted
	if (rows.length === 0) return { error: `This score can't be saved. It may already be on the leaderboard.` };

	// Re-validate scoreboard path
	revalidatePath('/scoreboard');

	// Send back the game's total points
	return { points: rows[0].points };
};
