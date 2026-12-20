/* Packages */
import type { Dispatch, ReactNode } from 'react';

/* Type definitions */
type Actions = {
	getHint?: () => void;
	hasHints?: boolean;
	isHintPending?: boolean;
	status: Round['status'];
};

type Answers = {
	characters?: string;
	guesses: number;
	points: number;
	result: 'correct' | 'close' | 'incorrect';
	status: Round['status'];
	title?: string;
};

type CheckGuess = Answers | { error: string };

type CheckGuessRow = {
	answer: string;
	characters: string;
	title: string;
};

type CheckGuessUpdateRow = Pick<Round, 'guesses' | 'points' | 'status'>;

type Gallery = {
	category?: string;
	handle: string;
	questions: GalleryQuestions[];
};

type GalleryRow = PixelRow & {
	category: string;
	handle: string;
};

type GalleryQuestions = {
	id: number;
	values: string[][][];
};

type Game = {
	current: {
		phase: 'settings' | 'playing' | 'game over';
		round: 'round1' | 'round2' | 'round3' | 'round4' | 'round5';
	};
	rounds: {
		round1: Round;
		round2: Round;
		round3: Round;
		round4: Round;
		round5: Round;
	};
	settings: SettingMapType;
};

type GameAction =
	| { type: 'answer_received'; answer: Answers }
	| { type: 'game_reset' }
	| { type: 'hint_received'; hint: string; points: number }
	| { type: 'round_changed'; direction: 'previous' | 'next' }
	| { type: 'settings_submitted'; settings: SettingMapType; rounds: StartGameRound[] };

type GameCookies = {
	id: string;
	options: ObjectPrimitiveType;
};

type GetHint = Hints | { error: string };

type GetHintRow = Hints;

type GuessFormState = FormStateType & {
	result?: 'close' | 'incorrect';
};

type HexMap = {
	[key: string]: {
		[key: string]: number[];
	};
};

type Hints = {
	hint: string;
	points: number;
};

type PixelRow = {
	colors: string[][];
	hex_map: HexMap | null;
	question_id: number;
};

type PlayClient = {
	settings: SettingType[];
};

type PlayContext = {
	children: ReactNode;
};

type PlayContextValues = {
	dispatch: Dispatch<GameActionType>;
	game: GameType;
};

type Round = {
	characters: string;
	guesses: number;
	hints: string[];
	points: number;
	status: 'pending' | 'complete' | 'failed';
	title: string;
	values: string[][];
};

type RoundFinished = {
	status: 'complete' | 'failed';
};

type RoundHUD = {
	showPoints?: boolean;
	title: string;
};

type RoundPixels = {
	children: ReactNode;
};

type Score = {
	points: number;
};

type Settings = {
	settings: SettingType[];
};

type StartGameRound = {
	round: number;
	values: string[][];
};

type StartGameRow = PixelRow & {
	game_id: string;
	round: number;
};

type Status = {
	message?: string | ReactNode;
	status: 'close' | 'complete' | 'error' | 'failed' | 'incorrect';
};

type SubmitScore = Score | { error: string };

type SubmitScoreRow = Score;

/* Export types */
export type AnswersType = Answers;

export type CheckGuessType = CheckGuess;

export type CheckGuessRowType = CheckGuessRow;

export type CheckGuessUpdateRowType = CheckGuessUpdateRow;

export type GalleryType = Gallery;

export type GalleryRowType = GalleryRow;

export type GameType = Game;

export type GameActionType = GameAction;

export type GameCookiesType = GameCookies;

export type GetHintType = GetHint;

export type GetHintRowType = GetHintRow;

export type GuessFormStateType = GuessFormState;

export type HexMapType = HexMap;

export type PlayContextValuesType = PlayContextValues;

export type RoundType = Round;

export type StartGameRoundType = StartGameRound;

export type StartGameRowType = StartGameRow;

export type SubmitScoreType = SubmitScore;

export type SubmitScoreRowType = SubmitScoreRow;

/* Export prop types */
export type ActionsProps = Actions;

export type PlayClientProps = PlayClient;

export type PlayContextProps = PlayContext;

export type RoundFinishedProps = RoundFinished;

export type RoundHUDProps = RoundHUD;

export type RoundPixelsProps = RoundPixels;

export type SettingsProps = Settings;

export type StatusProps = Status;
