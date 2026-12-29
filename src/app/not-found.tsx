/* Packages */
import type { Metadata } from 'next';
import Link from 'next/link';

/* Components */
import { ContainerCompact } from '@/layout/container/Container';

export const metadata: Metadata = {
	title: 'Page Not Found',
};

// Note: this renders in the root layout rather than a route group layout, so it adds the whole compact container (header, navigation, content, and footer)
export default function NotFound() {
	return (
		<ContainerCompact>
			<div className="not-found">
				<p>
					Page not found. <Link href={'/'}>Go back</Link>.
				</p>
			</div>
		</ContainerCompact>
	);
}
