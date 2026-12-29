/* Styles */
import './styles/container.scss';

/* Packages */
import type { ContainerProps, ContainerLayoutProps } from './scripts/container-types';

/* Scripts */
import { navigationHeader } from '@/components/navigation/scripts/navigation';

/* Components */
import { ContainerBody, ContainerMain } from './ContainerClient';
import { Navigation } from '@/components/navigation/Navigation';
import { ButtonScroll } from '@/components/forms/FormsClient';
import { Slideout } from '@/components/slideout/Slideout';
import { Header } from '@/layout/header/Header';
import { Content } from '@/layout/content/Content';
import { Footer } from '@/layout/footer/Footer';
import { ThemeToggle } from '@/components/theme-toggle/ThemeToggle';

export const Container = (props: ContainerProps) => {
	const { children } = props;

	return (
		<div id="index" tabIndex={-1}>
			{children}

			<ThemeToggle />
		</div>
	);
};

export const ContainerTop = () => {
	// Slideout options
	const slideoutOptions = {
		hideDesktop: true,
		id: 'menu',
		label: 'Menu',
	};

	return (
		<>
			<ContainerBody defaultPrefix={'index'} />

			<a href="#main-content" className="skip-link sr-only no-decoration">
				Skip to main content
			</a>

			<Header />

			<Navigation data={navigationHeader} hideMobile={true} label={'Header Navigation'} />

			<Slideout options={slideoutOptions}>
				<Navigation data={navigationHeader} direction={'vertical'} disableTransition={true} label={'Mobile Navigation'} />
			</Slideout>
		</>
	);
};

export const ContainerBottom = () => {
	return (
		<>
			<Footer />

			<ButtonScroll target={'#index'} label={'Scroll to top'} />
		</>
	);
};

export const ContainerCompact = (props: ContainerLayoutProps) => {
	const { children } = props;

	return (
		<div className="container">
			<ContainerTop />

			<ContainerMain>
				<Content>{children}</Content>
			</ContainerMain>

			<ContainerBottom />
		</div>
	);
};

export const ContainerWide = (props: ContainerLayoutProps) => {
	const { children } = props;

	return (
		<>
			<div className="container">
				<ContainerTop />
			</div>

			<div className="container container-wide container-middle">
				<ContainerMain>
					<Content>{children}</Content>
				</ContainerMain>
			</div>

			<div className="container">
				<ContainerBottom />
			</div>
		</>
	);
};
