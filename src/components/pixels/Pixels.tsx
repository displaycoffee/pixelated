/* Styles */
import './styles/pixels.scss';

/* Scripts */
import type { PixelBlockProps } from './scripts/pixels-types';

export const PixelBlock = (props: PixelBlockProps) => {
	const { children, className: propClassName, ...rest } = props;
	const classes = `pixel-block margin-trim`;
	const className = propClassName ? `${propClassName} ${classes}` : classes;

	return (
		<div className={className} {...rest}>
			{children}
		</div>
	);
};
