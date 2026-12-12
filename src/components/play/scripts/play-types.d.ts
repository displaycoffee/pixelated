/* Type definitions */
type Actions = {
	getHint?: () => void;
	hasActions: boolean;
	hasHints: boolean;
};

type Answers = {
	characters?: string;
	close: string;
	message: string;
	success: string;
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

type Difficulty = {
	description: string;
	id: number;
	name: string;
};

type DifficultyList = Difficulty[];

type Game = {
	current: {
		guess: string | null;
		points: number;
		phase: 'settings' | 'playing' | 'game over';
		round: 'round1' | 'round2' | 'round3' | 'round4' | 'round5';
		status: 'pending' | 'correct' | 'incorrect' | 'close';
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
	| { type: 'guess_submitted'; guess: string }
	| { type: 'hint_received'; message: string }
	| { type: 'round_changed'; direction: 'previous' | 'next' }
	| { type: 'score_logged' }
	| { type: 'settings_submitted'; settings: SettingMap; rounds: StartGameRound[] };

type Hints = {
	message: string;
};

type HintsRequest = [Hints, () => void, Statuses];

type Pagination = {
	resetGame: () => void;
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

export type PixelRowType = PixelRow;

export type PlayContextValuesType = PlayContextValues;

export type RoundType = Round;

export type SettingType = Setting;

export type SettingMapType = SettingMap;

export type SettingRowType = SettingRow;

export type SettingValueType = SettingValue;

export type StartGameRoundType = StartGameRound;

export type StartGameRowType = StartGameRow;

/* Export prop types */
export type ActionsProps = Actions;

export type CategoriesObjectProps = CategoriesObject;

export type PaginationProps = Pagination;

export type PlayClientProps = PlayClient;

export type PlayContextProps = PlayContext;

export type SettingsProps = SettingsComponent;
