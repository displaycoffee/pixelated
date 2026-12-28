/* Packages */
import { preload } from 'react-dom';

/* Scripts */
import { head } from '@/layout/head/scripts/head';
import themeJson from '@/_core/tokens/theme.json' with { type: 'json' };

/* Components */
import { PreloadedStyles } from '@/layout/head/Head';
import { Container } from '@/layout/container/Container';
import { PlayContextProvider } from '@/components/play/PlayContext';
import { ThemeToggleScript } from '@/components/theme-toggle/ThemeToggleScript';

export const metadata = head.metadata.all;
export const viewport = head.metadata.viewport;

export default function RootLayout({ children }: LayoutProps<'/'>) {
	// Only preload fonts needed for the first render; the rest load on demand through their @font-face rule
	head.preload.fonts();

	// Buttons use the bold header font on first render, but the kit only preloads the header weight (400)
	preload(themeJson.font['src-header-bold'], { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });

	// Note: suppressHydrationWarning only covers <html>'s own attributes, since ThemeToggleScript sets data-theme before React hydrates
	// Note: PlayContextProvider is here because the root layout stays mounted across navigations (route group layouts don't), so a game in progress isn't lost
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<ThemeToggleScript />
				<PreloadedStyles />
			</head>
			<body className="scrollbar">
				<PlayContextProvider>
					<Container>{children}</Container>
				</PlayContextProvider>
			</body>
		</html>
	);
}
