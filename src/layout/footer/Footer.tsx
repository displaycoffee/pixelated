/* Styles */
import './styles/footer.scss';

/* Components */
import { LinkExternal } from '@/components/blocks/Blocks';
import { ButtonScroll } from '@/components/forms/FormsClient';

export const Footer = () => {
	const date = new Date().getFullYear();

	return (
		<footer className="footer">
			<div className="row row-nowrap row-auto row-align-items-center row-justify-content-center">
				<div className="column">
					&copy; {date} <LinkExternal href={'//display.coffee'}>displaycoffee</LinkExternal>
				</div>
				<div className="column">
					<span aria-hidden="true">&bull;</span>
				</div>
				<div className="column">
					<ButtonScroll target={'#index'} label={'Scroll to top'} />
				</div>
			</div>
		</footer>
	);
};
