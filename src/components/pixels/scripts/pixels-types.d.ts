/* Packages */
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/* Shared types (not exported) */
type PixelButton = {
	ref?: Ref<HTMLButtonElement>;
	tag: 'button';
};

type PixelButtonOmit = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'style'>;

type PixelCircleAttributes = {
	children?: ReactNode;
	className?: string;
	size?: 2 | 4 | 8 | 16;
	thickness?: 1 | 2 | 3; // pixels thick, keep in step with the thickness classes in pixels.scss
};

type PixelDiv = {
	tag?: 'div';
};

type PixelDivOmit = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'style'>;

type PixelFrameAttributes = {
	children: ReactNode;
	className?: string;
	corners?: 0 | 1 | 2; // keep in step with $pixel-corners in pixels.scss
	size?: 2 | 4 | 8 | 16;
};

type PixelScenePlacement = {
	className?: string; // a hook for styling or animating this one shape
	name: PixelArt['name'];
	top?: string;
	right?: string;
	bottom?: string;
	left?: string;
	size?: PixelArt['size'];
};

/* Type definitions */
type PixelArt = {
	name: 'cloud' | 'cloud-02' | 'moon' | 'seagull' | 'snowflake' | 'snowflake-02' | 'star' | 'star-small' | 'star-sparkle' | 'sun' | 'sun-half';
	size?: 1 | 2 | 3 | 4 | 5 | 6;
};

type PixelCircle = PixelCircleAttributes & PixelDiv & PixelDivOmit;

type PixelCircleButton = PixelCircleAttributes & PixelButton & PixelButtonOmit;

type PixelFrame = PixelFrameAttributes & PixelDiv & PixelDivOmit;

type PixelFrameButton = PixelFrameAttributes & PixelButton & PixelButtonOmit;

type PixelSceneComponent = {
	className?: string;
	name: keyof PixelScene;
};

type PixelScene = {
	day: PixelSceneAttributes;
	night: PixelSceneAttributes;
	summer: PixelSceneAttributes;
	winter: PixelSceneAttributes;
};

type PixelSceneAttributes = {
	top?: PixelScenePlacement[];
	middle?: PixelScenePlacement[];
	bottom?: PixelScenePlacement[];
};

type PixelTV = {
	children: ReactNode;
	className?: string;
	controlsBottom?: ReactNode;
	controlsSide?: ReactNode;
};

type Pixels = {
	className?: string;
	values: string[][]; // columns of colors, top to bottom
};

type PixelsColumn = {
	values?: string[][]; // columns of colors, top to bottom
};

/* Export types */
export type PixelSceneType = PixelScene;

export type PixelSceneAttributesType = PixelSceneAttributes;

/* Export prop types */
export type PixelArtProps = PixelArt;

export type PixelCircleProps = PixelCircle | PixelCircleButton;

export type PixelFrameProps = PixelFrame | PixelFrameButton;

export type PixelSceneProps = PixelSceneComponent;

export type PixelTVProps = PixelTV;

export type PixelsProps = Pixels;

export type PixelsColumnProps = PixelsColumn;
