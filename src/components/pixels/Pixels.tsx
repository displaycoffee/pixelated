/* Styles */
import './styles/pixels.scss';

/* Scripts */
import type { PixelFrameProps, PixelTVProps } from './scripts/pixels-types';

export const PixelFrame = (props: PixelFrameProps) => {
	const { children, className: propClassName, corners = 1, size = 4, ...rest } = props;
	const classes = `pixel-frame pixel-frame-corners-${corners}`;
	const className = propClassName ? `${propClassName} ${classes}` : classes;

	return (
		<div className={className} style={{ '--pixel-size': `${size}px` }} {...rest}>
			{children}
		</div>
	);
};

export const PixelTV = (props: PixelTVProps) => {
	const { children, className: propClassName, controls, ...rest } = props;
	const classes = `row row-auto row-spacing-20 row-wrap`;
	const className = propClassName ? `tv ${propClassName} ${classes}` : `tv ${classes}`;

	return (
		<div className="container-compact container-tv">
			<PixelFrame className={className} {...rest}>
				<PixelFrame className={'tv-screen column'}>{children}</PixelFrame>
				<PixelFrame className={'tv-controls column'}>{controls}</PixelFrame>
			</PixelFrame>
		</div>
	);
};
