/* Styles */
import './styles/footer.scss';

/* Components */
import { LinkExternal } from '@/components/blocks/Blocks';
import { ButtonScroll } from '@/components/forms/FormsClient';

export const Footer = () => {
	const date = new Date().getFullYear();

	return (
		<footer className="footer text-center">
			<div className="row row-wrap row-align-items-center row-justify-content-center">
				<div className="column column-created-by">
					&copy; {date} <LinkExternal href={'//display.coffee'}>displaycoffee</LinkExternal>
				</div>
				<div className="column column-bullet">
					<span aria-hidden="true">&bull;</span>
				</div>
				<div className="column column-scroll">
					<ButtonScroll target={'#index'} label={'Scroll to top'} />
				</div>
			</div>
		</footer>
	);
};
