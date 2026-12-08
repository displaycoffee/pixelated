/* Styles */
import './styles/play.scss';

/* Scripts */
import { queries } from './scripts/play-queries';

/* Components */
import { PlayClient } from './PlayClient';

export const Play = async () => {
	// Get settings from the database (runs on the server, at build time since nothing here is per-request)
	const settings = await queries.get.settings();

	return (
		<div className="play margin-trim">
			<PlayClient settings={settings} />
		</div>
	);
};
