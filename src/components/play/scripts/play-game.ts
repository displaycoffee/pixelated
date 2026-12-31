/* Packages */
import { produce } from 'immer';

/* Scripts */
import type { GameType, GameActionType, LevelType } from './play-types';
import { playUtils } from './play-utils';

/* Create config for each level */
const level: LevelType = {
	status: 'pending',
	guesses: 0,
	hints: [],
	points: 100,
	values: [],
	title: '',
	characters: '',
};

/* Create game config */
const initialState: GameType = {
	current: {
		phase: 'settings',
		level: 'level1',
	},
	levels: {
		level1: { ...level },
		level2: { ...level },
		level3: { ...level },
		level4: { ...level },
		level5: { ...level },
	},
	scene: 'default',
	scoreSubmitted: false,
	settings: {},
};

export const game = {
	initialState,
	reducer: (state: GameType, action: GameActionType): GameType => {
		// Every change to the game goes through here, so the rules (points, statuses, levels) live in one place
		if (action.type === 'game_reset') return initialState;

		return produce(state, (draft) => {
			const draftLevel = draft.levels[draft.current.level];

			switch (action.type) {
				case 'answer_received': {
					const { answer } = action;

					// Update level data
					draftLevel.guesses = answer.guesses;
					draftLevel.points = answer.points;
					draftLevel.status = answer.status;
					if (answer.title) draftLevel.title = answer.title;
					if (answer.characters) draftLevel.characters = answer.characters;
					break;
				}
				case 'hint_received': {
					// Update hints and level data
					draftLevel.hints = draftLevel.hints.concat([action.hint]);
					draftLevel.points = action.points;
					break;
				}
				case 'level_changed': {
					const levelNumber = playUtils.getLevelNumber(draft.current.level);
					const hasPrevious = draft.current.level != 'level1';
					const hasNext = draftLevel.status != 'pending';
					const isFinal = draft.current.level == 'level5';

					if (action.direction == 'next' && hasNext && isFinal) {
						// "Next" after the last level ends the game (the level stays on level 5)
						draft.current.phase = 'game over';
					} else if (action.direction == 'previous' && hasPrevious) {
						draft.current.level = `level${levelNumber - 1}` as keyof GameType['levels'];
					} else if (action.direction == 'next' && hasNext) {
						draft.current.level = `level${levelNumber + 1}` as keyof GameType['levels'];
					}
					break;
				}
				case 'scene_changed': {
					// Update visible scene
					draft.scene = action.scene;
					break;
				}
				case 'score_submitted': {
					// The score is on the leaderboard, so Game Over stops offering to submit it
					draft.scoreSubmitted = true;
					break;
				}
				case 'settings_submitted': {
					// Update settings and start the game on level 1
					draft.settings = action.settings;
					draft.current.phase = 'playing';
					draft.current.level = 'level1';

					// Fill the first five levels with the selected questions
					for (let number = 1; number <= 5; number++) {
						const levelKey = `level${number}` as keyof GameType['levels'];
						draft.levels[levelKey] = {
							...draft.levels[levelKey],
							values: action.levels[number - 1].values,
						};
					}
					break;
				}
			}
		});
	},
};
