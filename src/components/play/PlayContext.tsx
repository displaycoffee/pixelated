'use client';

/* Packages */
import { createContext, useReducer } from 'react';

/* Scripts */
import type { PlayContextProps, PlayContextValuesType } from './scripts/play-types';
import { game as gameUtils } from './scripts/play-game';

/* Create context (null outside the provider, so usePlayContext can throw) */
export const PlayContext = createContext<PlayContextValuesType | null>(null);

/* Create Context wrapper */
export const PlayContextProvider = ({ children }: PlayContextProps) => {
	// Set game state
	const [game, dispatch] = useReducer(gameUtils.reducer, gameUtils.initialState);

	const values: PlayContextValuesType = {
		dispatch,
		game,
		transitions: {
			tvScreen: { name: 'tv-screen', selector: '.tv-screen' },
		},
	};

	return <PlayContext value={values}>{children}</PlayContext>;
};
