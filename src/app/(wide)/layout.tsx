/* Components */
import { ContainerFull } from '@/layout/container/Container';

/* Pages in this group use the wide width */
/* Note: route groups don't change the url, so (wide)/page-two would still be /page-two */
export default function WideLayout({ children }: LayoutProps<'/'>) {
	return <ContainerFull>{children}</ContainerFull>;
}
