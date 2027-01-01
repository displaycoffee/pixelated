/* Packages */
import type { Metadata } from 'next';
import Link from 'next/link';

/* Components */
import { LinkExternal } from '@/components/blocks/Blocks';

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
				"Pixelated" is a simple guessing game created by <LinkExternal href={'//display.coffee'}>displaycoffee</LinkExternal>. It is inspired
				by the Futurama episode "All the Way Down" (Season 11, Episode 10). On each level, you'll try to guess a set of pixel-rendered
				characters from a category. More information on how to play can be found on the <Link href={'/rules'}>Rules</Link> page.
			</p>
		</div>
	);
}
