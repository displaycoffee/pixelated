/* Packages */
import type { Metadata } from 'next';
import Link from 'next/link';

/* Scripts */
import { navigationHeader } from '@/components/navigation/scripts/navigation';
import { navigationUtils } from '@/components/navigation/scripts/navigation-utils';

/* Components */
import { List } from '@/components/blocks/Blocks';

/* Page title */
const title = 'Pixels Gallery';

/* Get navigation menu */
const navigationList = navigationUtils.get.listItem(navigationHeader, 'pixels-gallery');

export const metadata: Metadata = {
	title: title,
};

export default function PixelsGallery() {
	return (
		<div className="pixels-gallery margin-trim">
			<h2>{title}</h2>

			{navigationList?.children && navigationList.children.length !== 0 ? (
				<>
					<h3>Child Pages</h3>

					<List>
						{navigationList.children.map((nav) => {
							return (
								<li key={nav.url}>
									<Link href={nav.url}>{nav.label}</Link>
								</li>
							);
						})}
					</List>
				</>
			) : null}

			<p>This is the second page.</p>

			<div className="row row-auto row-spacing-20 row-wrap">
				<div className="column column-width-33">Column 01</div>

				<div className="column column-width-33">Column 02</div>

				<div className="column column-width-33">Column 03</div>
			</div>

			<p>An element below the row example.</p>
		</div>
	);
}
