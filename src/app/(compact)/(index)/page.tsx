/* Styles */
import './styles/index.scss';

/* Scripts */
import { queries } from '@/_core/scripts/queries';

/* Components */
import { PlayClient } from '@/components/play/PlayClient';

/* Page title */
const title = 'Play';

export default async function Index() {
	// Get settings from the database (runs on the server, at build time since nothing here is per-request)
	const settings = await queries.get.settings();

	return (
		<div className="play margin-trim">
			<h2>{title} - Choose settings</h2>

			{settings.length !== 0 ? <PlayClient settings={settings} /> : <p>Ooops.</p>}
		</div>
	);
}
