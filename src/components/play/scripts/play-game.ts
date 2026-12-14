/* Packages */
import { produce } from 'immer';

/* Scripts */
import type { GameType, GameActionType, RoundType } from './play-types';
import { playUtils } from './play-utils';

/* Create config for each round */
const round: RoundType = {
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
		round: 'round1',
		scoreLogged: false,
	},
	rounds: {
		round1: { ...round },
		round2: { ...round },
		round3: { ...round },
		round4: { ...round },
		round5: { ...round },
	},
	settings: {},
};

export const game = {
	initialState,
	reducer: (state: GameType, action: GameActionType): GameType => {
		// Every change to the game goes through here, so the rules (points, statuses, rounds) live in one place
		if (action.type === 'game_reset') return initialState;

		return produce(state, (draft) => {
			const draftRound = draft.rounds[draft.current.round];

			switch (action.type) {
				case 'answer_received': {
					const { answer } = action;

					// Update round data
					draftRound.guesses = answer.guesses;
					draftRound.points = answer.points;
					draftRound.status = answer.status;
					if (answer.title) draftRound.title = answer.title;
					if (answer.characters) draftRound.characters = answer.characters;
					break;
				}
				case 'hint_received': {
					// Update hints and round data
					draftRound.hints = draftRound.hints.concat([action.hint]);
					draftRound.points = action.points;
					break;
				}
				case 'round_changed': {
					const roundNumber = playUtils.getRoundNumber(draft.current.round);
					const hasPrevious = draft.current.round != 'round1';
					const hasNext = draftRound.status != 'pending';
					const isFinal = draft.current.round == 'round5';

					if (action.direction == 'next' && hasNext && isFinal) {
						// "Next" after the last round ends the game (the round stays on round 5)
						draft.current.phase = 'game over';
					} else if (action.direction == 'previous' && hasPrevious) {
						draft.current.round = `round${roundNumber - 1}` as keyof GameType['rounds'];
					} else if (action.direction == 'next' && hasNext) {
						draft.current.round = `round${roundNumber + 1}` as keyof GameType['rounds'];
					}
					break;
				}
				case 'score_logged': {
					draft.current.scoreLogged = true;
					break;
				}
				case 'settings_submitted': {
					// Update settings and start the game on round 1
					draft.settings = action.settings;
					draft.current.phase = 'playing';
					draft.current.round = 'round1';

					// Fill the first five rounds with the selected questions
					for (let number = 1; number <= 5; number++) {
						const roundKey = `round${number}` as keyof GameType['rounds'];
						draft.rounds[roundKey] = {
							...draft.rounds[roundKey],
							values: action.rounds[number - 1].values,
						};
					}
					break;
				}
			}
		});
	},
};
