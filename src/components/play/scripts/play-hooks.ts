/* Packages */
import { use, useCallback, useEffect, useRef, useState } from 'react';

/* Components */
import { PlayContext } from '../PlayContext';

/* Custom hook for consuming play context */
export const usePlayContext = () => {
	const context = use(PlayContext);
	if (!context) throw new Error('usePlayContext must be used inside PlayContextProvider');
	return context;
};

/* Custom hook for a status message on the TV screen that shows for a few seconds */
export const useScreenStatus = (duration = 5000) => {
	const [showStatus, setShowStatus] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	// Show the status, then hide it after the duration (a new message restarts the timer, so an older one can't hide it early)
	const flashStatus = useCallback(() => {
		clearTimeout(timer.current);
		setShowStatus(true);
		timer.current = setTimeout(() => setShowStatus(false), duration);
	}, [duration]);

	// Stop a pending timer when the screen unmounts
	useEffect(() => () => clearTimeout(timer.current), []);

	return { flashStatus, showStatus };
};
