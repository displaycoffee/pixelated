/* Packages */
import type { HTMLAttributes, ReactNode } from 'react';

/* Type definitions */
type PixelCircle = {
	children?: ReactNode;
	className?: string;
	size?: 2 | 4 | 8 | 16;
	thickness?: 1 | 2 | 3; // pixels thick, keep in step with the thickness classes in pixels.scss
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'style'>;

type PixelFrame = {
	children: ReactNode;
	className?: string;
	corners?: 0 | 1 | 2; // keep in step with $pixel-corners in pixels.scss
	size?: 2 | 4 | 8 | 16;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'style'>;

type PixelTV = {
	children: ReactNode;
	className?: string;
	controlsBottom?: ReactNode;
	controlsSide?: ReactNode;
};

/* Export prop types */
export type PixelCircleProps = PixelCircle;

export type PixelFrameProps = PixelFrame;

export type PixelTVProps = PixelTV;
