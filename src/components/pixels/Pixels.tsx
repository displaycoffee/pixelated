/* Styles */
import './styles/pixels.scss';

/* Scripts */
import type { PixelCircleProps, PixelFrameProps, PixelTVProps } from './scripts/pixels-types';

export const PixelCircle = (props: PixelCircleProps) => {
	const { children, className: propClassName, size = 4, tag = 'div', thickness = 1, ...rest } = props;
	const classes = `pixel-circle pixel-circle-thickness-${thickness}`;
	const className = propClassName ? `${propClassName} ${classes}` : classes;
	const Tag = tag as React.ElementType;

	return (
		<Tag className={className} style={{ '--pixel-size': `${size}px` }} {...rest}>
			{children}
		</Tag>
	);
};

export const PixelFrame = (props: PixelFrameProps) => {
	const { children, className: propClassName, corners = 1, size = 4, tag = 'div', ...rest } = props;
	const classes = `pixel-frame pixel-frame-corners-${corners}`;
	const className = propClassName ? `${propClassName} ${classes}` : classes;
	const Tag = tag as React.ElementType;

	return (
		<Tag className={className} style={{ '--pixel-size': `${size}px` }} {...rest}>
			{children}
		</Tag>
	);
};

export const PixelTV = (props: PixelTVProps) => {
	const { children, className: propClassName, controlsBottom, controlsSide, ...rest } = props;
	const classes = `row row-spacing-20 row-wrap`;
	const className = propClassName ? `tv ${propClassName} ${classes}` : `tv ${classes}`;

	// TV leg element
	const tvLeg = (
		<div className="tv-leg">
			<div className="tv-leg-inner"></div>
		</div>
	);

	return (
		<div className="container-compact container-tv">
			<PixelFrame className={className} {...rest}>
				<PixelFrame className={'tv-screen column'}>{children}</PixelFrame>
				{controlsSide ? <PixelFrame className={'tv-controls tv-controls-side column'}>{controlsSide}</PixelFrame> : null}
				{controlsBottom ? <PixelFrame className={'tv-controls tv-controls-bottom column'}>{controlsBottom}</PixelFrame> : null}
			</PixelFrame>

			<div className="tv-legs flex-nowrap">
				{tvLeg}
				{tvLeg}
			</div>
		</div>
	);
};
