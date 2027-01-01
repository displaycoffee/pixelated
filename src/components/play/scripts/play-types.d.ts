/* Packages */
import type { Dispatch, MouseEvent, ReactNode } from 'react';
import type { FormProps } from '@/components/forms/scripts/forms-types';
import type { PixelSceneType } from '@/components/pixels/scripts/pixels-types';

/* Type definitions */
type Answers = {
	characters?: string;
	guesses: number;
	points: number;
	result: 'correct' | 'close' | 'incorrect';
	status: Level['status'];
	title?: string;
};

type CheckGuess = Answers | { error: string };

type CheckGuessRow = {
	answer: string;
	characters: string;
	title: string;
};

type CheckGuessUpdateRow = Pick<Level, 'guesses' | 'points' | 'status'>;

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
		level: 'level1' | 'level2' | 'level3' | 'level4' | 'level5';
	};
	levels: {
		level1: Level;
		level2: Level;
		level3: Level;
		level4: Level;
		level5: Level;
	};
	scene: SceneName;
	scoreSubmitted: boolean; // kept with the game (not the Game Over screen), so leaving the page and coming back doesn't offer the score again
	settings: SettingMapType;
};

type GameAction =
	| { type: 'answer_received'; answer: Answers }
	| { type: 'game_reset' }
	| { type: 'hint_received'; hint: string; points: number }
	| { type: 'level_changed'; direction: 'previous' | 'next' }
	| { type: 'scene_changed'; scene: SceneName }
	| { type: 'score_submitted' }
	| { type: 'settings_submitted'; settings: SettingMapType; levels: StartGameLevel[] };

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

type Info = {
	isFlex?: boolean;
	title: string;
};

type Level = {
	characters: string;
	guesses: number;
	hints: string[];
	points: number;
	status: 'pending' | 'complete' | 'failed';
	title: string;
	values: string[][];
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
	transitions: {
		[key: string]: {
			name: string;
			selector: string;
		};
	};
};

type PlayOverlay = {
	content: string;
	header: string;
	isOpen: boolean;
	labelAccept?: string;
	labelCancel?: string;
	onClose: () => void;
	onConfirm: (e: MouseEvent<HTMLButtonElement>) => void;
};

type SceneName = keyof PixelSceneType | 'default';

type Score = {
	points: number;
};

type ScreenOverlay = {
	active: boolean;
	children: ReactNode;
};

type Settings = {
	settings: SettingType[];
};

type StartGameLevel = {
	level: number;
	values: string[][];
};

type StartGameRow = PixelRow & {
	game_id: string;
	level: number;
};

type Status = {
	message?: string | ReactNode;
	status: 'close' | 'complete' | 'error' | 'failed' | 'incorrect';
};

type SubmitScore = Score | { error: string };

type SubmitScoreRow = Score;

type ToolbarActions = {
	children: ReactNode;
};

type ToolbarForm = {
	action?: FormProps['action'];
	active?: boolean;
	children: ReactNode;
	fields: ReactNode;
	name?: 'form' | 'scene';
};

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

export type LevelType = Level;

export type PlayContextValuesType = PlayContextValues;

export type SceneNameType = SceneName;

export type StartGameLevelType = StartGameLevel;

export type StartGameRowType = StartGameRow;

export type SubmitScoreType = SubmitScore;

export type SubmitScoreRowType = SubmitScoreRow;

/* Export prop types */
export type InfoProps = Info;

export type PlayClientProps = PlayClient;

export type PlayContextProps = PlayContext;

export type PlayOverlayProps = PlayOverlay;

export type SettingsProps = Settings;

export type ScreenOverlayProps = ScreenOverlay;

export type StatusProps = Status;

export type ToolbarActionsProps = ToolbarActions;

export type ToolbarFormProps = ToolbarForm;
