/* Packages */
import { use } from 'react';

/* Components */
import { PlayContext } from '../PlayContext';

/* Custom hook for consuming play context */
export const usePlayContext = () => use(PlayContext);
