/* Scripts */
import type { CategoryNumbersMapType, GameType } from './play-types';

export const playUtils = {
	getRoundNumber: (value: string) => {
		// Get number back from round text, i.e. "round1" returns 1
		return Number(value.replace('round', ''));
	},
	getTotalPoints: (rounds: GameType['rounds']) => {
		// Add up the points of finished rounds (the points come from the server, so this is the saved score)
		return Object.values(rounds)
			.filter((round) => round.status !== 'pending')
			.reduce((total, round) => total + round.points, 0);
	},
	normalize: (value: string) => {
		// Normalize strings for matching (replace & with 'and', strip special characters, trim, lowercase)
		return value
			.replace(/&/g, 'and')
			.replace(/[^a-z0-9\s]/gi, '')
			.toLowerCase()
			.trim();
	},
	setPixels: (allColors: string[][], map?: CategoryNumbersMapType) => {
		// Function to get an array of hex colors
		let hexMap = [1, 2, 3, 4, 5];
		const hexColors = [];

		// Start loop for five sets of hex colors
		for (let i = 0; hexColors.length < 5; i++) {
			// Adjust map based on number of blocks
			if (i === 1) {
				hexMap = [1, 3, 4, 5];
			} else if (i === 2) {
				hexMap = [1, 3, 4];
			} else if (i === 3) {
				hexMap = [1, 3];
			} else if (i === 4) {
				hexMap = [1];
			}

			// Map and filter colors
			const currentColors = allColors.map((colors, index) => {
				// Set color map to check what colors should be included
				const numberOfPixels = 5 - i;
				const mapIndex = index + 1;
				const colorMap = map && map[mapIndex] && map[mapIndex][numberOfPixels] ? map[mapIndex][numberOfPixels] : hexMap;

				// Return valid colors
				return colors.filter((color, colorIndex) => {
					return colorMap.includes(colorIndex + 1);
				});
			});

			// Push colors
			hexColors.push(currentColors);
		}

		return hexColors;
	},
};
