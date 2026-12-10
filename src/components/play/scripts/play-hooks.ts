/* Packages */
import { use } from 'react';

/* Components */
import { PlayContext } from '../PlayContext';

/* Custom hook for consuming play context */
export const usePlayContext = () => {
	const context = use(PlayContext);
	if (!context) throw new Error('usePlayContext must be used inside PlayContextProvider');
	return context;
};
