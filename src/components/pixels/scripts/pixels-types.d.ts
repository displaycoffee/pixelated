/* Packages */
import type { HTMLAttributes, ReactNode } from 'react';

/* Type definitions */
type PixelFrame = {
	children: ReactNode;
	className?: string;
	corners?: 0 | 1 | 2; // keep in step with $pixel-corners in pixels.scss
	size?: 2 | 4 | 8 | 16;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'style'>;

type PixelTV = {
	children: ReactNode;
	className?: string;
	controls: ReactNode;
};

/* Export prop types */
export type PixelFrameProps = PixelFrame;

export type PixelTVProps = PixelTV;
