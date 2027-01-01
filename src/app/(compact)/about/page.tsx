/* Styles */
import './styles/about.scss';

/* Packages */
import type { Metadata } from 'next';
import Link from 'next/link';

/* Components */
import { Bullet, LinkExternal } from '@/components/blocks/Blocks';
import { Icon } from '@/components/icons/Icons';

/* Page title */
const title = 'About';

export const metadata: Metadata = {
	title: title,
};

export default function About() {
	return (
		<div className="about text-center margin-trim">
			<h2>{title}</h2>
			<p>
				"Pixelated" is a guessing game started by selecting a category and difficulty. On each level, you guess the media title based on a set
				of pixel-rendered characters. More information on how to play can be found on the <Link href={'/rules'}>"Rules"</Link> page.
			</p>

			<hr />

			<h3>
				<Icon name={'brush'} />
				Created By
			</h3>
			<p>
				<LinkExternal href={'//display.coffee'}>displaycoffee</LinkExternal>
			</p>

			<h3>
				<Icon name={'lightbulb'} />
				Inspired By
			</h3>
			<p>
				Futurama, "All the Way Down"
				<br />
				<small>Season 11, Episode 10</small>
			</p>

			<h3>
				<Icon name={'tools'} />
				Built With
			</h3>
			<p>
				Next.js
				<Bullet />
				Neon Postgres
				<Bullet />
				Vercel
			</p>
		</div>
	);
}
