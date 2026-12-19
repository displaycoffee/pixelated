/* Packages */
import type { HTMLAttributes, ReactNode } from 'react';

/* Type definitions */
type PixelBlock = {
	children: ReactNode;
	className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>;

/* Export prop types */
export type PixelBlockProps = PixelBlock;
