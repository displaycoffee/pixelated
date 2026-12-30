/* Styles */
import './styles/header.scss';

/* Packages */
import Link from 'next/link';

/* Scripts */
import { context } from '@/context/scripts/context';

/* Components */
import { PixelsColumn } from '@/components/pixels/Pixels';

export const Header = () => {
	const { variables } = context;
	const name = variables.site.name.toLowerCase() == 'pixelated' ? variables.site.name.split(/(l)/) : [];
	const hasNameArray = name.length !== 0;

	return (
		<header className="header">
			<h1 className="header-title">
				<Link className={'no-decoration'} href={'/'} aria-label={hasNameArray ? variables.site.name : undefined}>
					{hasNameArray ? (
						<span className="header-letters flex flex-nowrap flex-align-items-center flex-justify-content-center">
							{name.map((letters, index) => {
								const isL = letters == 'l';

								return (
									<span className={`letters${isL ? ' letters-l' : ''}`} key={`${letters}-${index}`}>
										{isL ? (
											<span className="pixels">
												<PixelsColumn />
											</span>
										) : (
											letters
										)}
									</span>
								);
							})}
						</span>
					) : (
						variables.site.name
					)}
				</Link>
			</h1>
		</header>
	);
};
