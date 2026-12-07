/* Styles */
import './styles/index.scss';

/* Scripts */
import { sql } from '@/_core/scripts/db';

/* Components */
import { List } from '@/components/blocks/Blocks';
import { Dropdown } from '@/components/dropdown/Dropdown';

/* Page title */
const title = 'Home';

async function DataTest() {
	const answersCount = await sql`select count(*) as total from answers`;
	const hintsCount = await sql`select count(*) as total from hints`;

	return (
		<p>
			Something: {answersCount[0].total} - {hintsCount[0].total}
		</p>
	);
}

export default function Index() {
	return (
		<div className="index margin-trim">
			<h2>{title}</h2>

			<DataTest />

			<p>This is an index page.</p>

			<Dropdown buttonLabel={'Label'}>
				<List>
					<li>Item 1</li>
					<li>Item 2</li>
					<li>Item 3</li>
					<li>Item 4</li>
				</List>
			</Dropdown>

			<List>
				<li>Item 1</li>
				<li>Item 2</li>
				<li>Item 3</li>
				<li>Item 4</li>
			</List>

			<List variant={'ol'}>
				<li>Item 1</li>
				<li>Item 2</li>
				<li>Item 3</li>
				<li>Item 4</li>
			</List>
		</div>
	);
}
