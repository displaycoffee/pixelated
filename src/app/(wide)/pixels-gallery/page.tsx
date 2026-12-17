/* Packages */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

/* Components */
import { Gallery } from '@/components/play/Play';

/* Page title */
const title = 'Pixels Gallery';

export const metadata: Metadata = {
	title: title,
};

export default function PixelsGallery() {
	// Testing page, only available in next dev
	if (process.env.NODE_ENV !== 'development') notFound();

	return <Gallery />;
}
