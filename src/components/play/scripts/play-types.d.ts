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

type AnswersRequest = [Answers, () => void, Statuses];

type Category = {
	category: string;
	description: string;
	id: number;
	name: string;
	subCategory: string;
};

type CategoryHexMap = {
	[key: string]: string[][];
};

type CategoryNumbersMap = {
	[key: string]: {
		[key: string]: number[];
	};
};

type CategoryQuestions = {
	id: number;
	values: string[][];
}[];

type CategoryValues = Category & {
	values: CategoryQuestions;
};

type CategoryValuesRaw = {
	hexMap: CategoryNumbersMap | null;
	id: string;
	values: string[][];
}[];

type CategoriesList = CategoryValues[];

type CategoriesObject = {
	[key: string]: CategoriesList;
};

type CheckGuess = Answers | { error: string };

type CheckGuessRow = {
	answer: string;
	characters: string;
	title: string;
};

type CheckGuessUpdateRow = Pick<Round, 'guesses' | 'points' | 'status'>;

type Difficulty = {
	description: string;
	id: number;
	name: string;
};

type DifficultyList = Difficulty[];

type Game = {
	current: {
		phase: 'settings' | 'playing' | 'game over';
		round: 'round1' | 'round2' | 'round3' | 'round4' | 'round5';
		scoreLogged: boolean;
	};
	rounds: {
		round1: Round;
		round2: Round;
		round3: Round;
		round4: Round;
		round5: Round;
	};
	settings: SettingMap;
};

type GameAction =
	| { type: 'answer_received'; answer: Answers }
	| { type: 'game_reset' }
	| { type: 'hint_received'; hint: string; points: number }
	| { type: 'round_changed'; direction: 'previous' | 'next' }
	| { type: 'settings_submitted'; settings: SettingMap; rounds: StartGameRound[] };

type GameCookies = {
	id: string;
	options: ObjectPrimitiveType;
};

type GetHint = Hints | { error: string };

type GetHintRow = Hints;

type GuessFormState = FormStateType & {
	result?: 'close' | 'incorrect';
};

type Hints = {
	hint: string;
	points: number;
};

type PixelRow = {
	colors: string[][];
	hex_map: CategoryNumbersMap | null;
	question_id: number;
};

type PlayClient = {
	settings: Setting[];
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

type Score = {
	points: number;
};

type Setting = {
	id: string;
	name: string;
	type: string;
	values: SettingValue[];
};

type SettingsComponent = {
	settings: Setting[];
};

type SettingMap = {
	[key: string]: SettingValue;
};

type SettingRow = {
	description: string;
	is_default: boolean;
	name: string;
	setting: string;
	setting_id: number;
	setting_handle: string;
	setting_name: string;
	type: string;
};

type SettingValue = {
	description: string;
	handle: string;
	id: number;
	isDefault: boolean;
	name: string;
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
	message?: string;
	status: 'close' | 'complete' | 'error' | 'failed' | 'incorrect';
};

type SubmitScore = Score | { error: string };

type SubmitScoreRow = Score;

/* Export types */
export type AnswersType = Answers;

export type AnswersRequestType = AnswersRequest;

export type CategoryType = Category;

export type CategoryHexMapType = CategoryHexMap;

export type CategoryNumbersMapType = CategoryNumbersMap;

export type CategoryQuestionsType = CategoryQuestions;

export type CategoryValuesType = CategoryValues;

export type CategoryValuesRawType = CategoryValuesRaw;

export type CategoriesListType = CategoriesList;

export type CategoriesObjectType = CategoriesObject;

export type CheckGuessType = CheckGuess;

export type CheckGuessRowType = CheckGuessRow;

export type CheckGuessUpdateRowType = CheckGuessUpdateRow;

export type DifficultyType = Difficulty;

export type DifficultyListType = DifficultyList;

export type GameType = Game;

export type GameActionType = GameAction;

export type GameCookiesType = GameCookies;

export type GetHintType = GetHint;

export type GetHintRowType = GetHintRow;

export type GuessFormStateType = GuessFormState;

export type PixelRowType = PixelRow;

export type PlayContextValuesType = PlayContextValues;

export type RoundType = Round;

export type SettingType = Setting;

export type SettingMapType = SettingMap;

export type SettingRowType = SettingRow;

export type SettingValueType = SettingValue;

export type StartGameRoundType = StartGameRound;

export type StartGameRowType = StartGameRow;

export type SubmitScoreType = SubmitScore;

export type SubmitScoreRowType = SubmitScoreRow;

/* Export prop types */
export type ActionsProps = Actions;

export type CategoriesObjectProps = CategoriesObject;

export type PlayClientProps = PlayClient;

export type PlayContextProps = PlayContext;

export type SettingsProps = SettingsComponent;

export type StatusProps = Status;
