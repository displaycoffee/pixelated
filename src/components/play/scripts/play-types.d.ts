/* Packages */
// import type { QueryFunctionContext } from '@tanstack/react-query';
// import type { SyntheticEvent } from 'react';
//import type { UtilsType as UtilsSharedType, UtilsBrowserType as UtilsSharedBrowserType } from '@displaycoffee/burmecia/utils-types';
// import type themeJson from '@/_core/tokens/theme.json';
// import type { icons } from '@/_core/data/icons';

/* Type definitions */
type Actions = {
	hasActions: boolean;
	getHint?: () => void;
	hasHints: boolean;
};

type Answers = {
	close: string;
	message: string;
	success: string;
	title?: string;
	characters?: string;
};

type AnswersRequest = [Answers, () => void, Statuses];

type Category = {
	name: string;
	id: string;
	category: string;
	subCategory: string;
	description: string;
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
	id: string;
	values: string[][][];
}[];

type CategoryValues = Category & {
	values: CategoryQuestions;
};

type CategoryValuesRaw = {
	id: string;
	values: string[][];
	hexMap: CategoryNumbersMap | boolean;
}[];

type CategoriesList = CategoryValues[];

type CategoriesObject = {
	[key: string]: CategoriesList;
};

type Difficulty = {
	id: number;
	name: string;
	description: string;
};

type DifficultyList = Difficulty[];

type Game = {
	current: {
		guess: boolean | string;
		points: number;
		round: 'round1' | 'round2' | 'round3' | 'round4' | 'round5' | 'round6';
		status: 'pending' | 'correct' | 'incorrect' | 'close';
		scoreLogged: boolean;
	};
	rounds: {
		round1: Round;
		round2: Round;
		round3: Round;
		round4: Round;
		round5: Round;
		round6: Round;
	};
	settings: SettingMap;
};

type GameAction =
	| { type: 'game_reset' }
	| { type: 'settings_submitted'; settings: SettingMap; questions: CategoryQuestions }
	| { type: 'guess_submitted'; guess: string }
	| { type: 'hint_received'; message: string }
	| { type: 'answer_received'; answer: Answers }
	| { type: 'round_changed'; direction: 'previous' | 'next' }
	| { type: 'score_logged' };

type Hints = {
	message: string;
};

type HintsRequest = [Hints, () => void, Statuses];

type Pagination = {
	resetGame: () => void;
};

type PlayClient = {
	settings: Setting[];
};

type PlayContext = {
	children: ReactNode;
};

type PlayContextValues = {
	game: GameType;
	dispatch: Dispatch<GameActionType>;
};

type Round = {
	id: boolean | string;
	status: 'pending' | 'complete' | 'failed' | 'close' | 'game end';
	guesses: number;
	hints: string[];
	points: number;
	values: string[][][];
	title: string;
	characters: string;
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
	setting: string;
	setting_id: string;
	setting_name: string;
	type: string;
	name: string;
	description: string;
	is_default: boolean;
};

type SettingValue = {
	id: string;
	name: string;
	description: string;
	isDefault: boolean;
};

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

export type DifficultyType = Difficulty;

export type DifficultyListType = DifficultyList;

export type GameType = Game;

export type GameActionType = GameAction;

export type HintsType = Hints;

export type HintsRequestType = HintsRequest;

export type PlayContextValuesType = PlayContextValues;

export type RoundType = Round;

export type SettingType = Setting;

export type SettingMapType = SettingMap;

export type SettingRowType = SettingRow;

export type SettingValueType = SettingValue;

/* Export prop types */
export type ActionsProps = Actions;

export type CategoriesObjectProps = CategoriesObject;

export type PaginationProps = Pagination;

export type PlayClientProps = PlayClient;

export type PlayContextProps = PlayContext;

export type SettingsProps = SettingsComponent;
