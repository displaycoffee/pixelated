/* Styles */
import './styles/pixels.scss';

/* Scripts */
import type {
	PixelArtProps,
	PixelCircleProps,
	PixelFrameProps,
	PixelSceneAttributesType,
	PixelSceneProps,
	PixelTVProps,
	PixelsProps,
	PixelsColumnProps,
} from './scripts/pixels-types';
import { pixelScene } from '@/components/pixels/scripts/pixel-scene';

export const PixelArt = (props: PixelArtProps) => {
	const { name, size = 4 } = props;

	return <div className={`pixel-art pixel-art-${name}`} style={{ zoom: size }}></div>;
};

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

export const PixelScene = (props: PixelSceneProps) => {
	const { className: propClassName, name } = props;
	const classes = `pixel-scene pixel-scene-${name}`;
	const className = propClassName ? `${propClassName} ${classes}` : classes;
	const scene = pixelScene[name];

	const buildSceneSection = (section: keyof PixelSceneAttributesType) => {
		return scene[section] ? (
			<div className={`pixel-scene-section pixel-scene-section-${section}`}>
				{scene[section]?.map((art, index) => {
					// The rest of the placement is its position (top, right, bottom, left), which goes on the wrapper so zoom doesn't scale it
					const { className: artClassName, name: artName, size: artSize, ...position } = art;

					// The numbered class matches the shape's place in the scene data, to find it in DevTools (not for styling, since it changes when the data is reordered)
					const classes = `pixel-scene-art pixel-scene-art-${index + 1}`;
					const artClasses = artClassName ? `${classes} ${artClassName}` : classes;

					// --art-index staggers the scene animations, so shapes with the same animation don't move in step
					return (
						<div className={artClasses} style={{ ...position, '--art-index': index }} key={index}>
							<PixelArt name={artName} size={artSize} />
						</div>
					);
				})}
			</div>
		) : null;
	};

	return (
		<PixelFrame className={className}>
			{buildSceneSection('top')}
			{buildSceneSection('middle')}
			{buildSceneSection('bottom')}
		</PixelFrame>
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
		<div className="container-tv">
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

export const Pixels = (props: PixelsProps) => {
	const { className: propClassName, values } = props;
	const classes = 'pixels';
	const className = propClassName ? `${propClassName} ${classes}` : classes;

	// Grid size, for the max height in pixels.scss (columns over rows is the grid's shape)
	const columns = values.length;
	const rows = Math.max(0, ...values.map((column) => column.length));

	// Nothing to draw without colors
	if (columns === 0 || rows === 0) return null;

	return (
		<div className={className} style={{ '--pixel-columns': columns, '--pixel-rows': rows }}>
			<div className="pixels-grid">
				<PixelsColumn values={values} />
			</div>
		</div>
	);
};

export const PixelsColumn = (props: PixelsColumnProps) => {
	const { values = [['#2f3e6b', '#f7dfba', '#ec1250', '#63a0aa', '#d6855a']] } = props;

	return values.map((column, columnIndex) => (
		<div className="pixels-column" key={columnIndex}>
			{column.map((color, colorIndex) => (
				<div className="pixel-block" style={{ backgroundColor: color }} key={colorIndex}></div>
			))}
		</div>
	));
};
