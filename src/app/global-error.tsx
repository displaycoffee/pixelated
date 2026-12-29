'use client';

/* Styles */
import '@/layout/container/styles/container.scss';

/* Components */
import { Alert } from '@/components/alert/Alert';
import { Button } from '@/components/forms/Forms';
import { ContainerCompact } from '@/layout/container/Container';

export default function GlobalError({ retry }: AppErrorProps) {
	return (
		<html lang="en">
			<body>
				<title>Something went wrong</title>

				<div id="index" tabIndex={-1}>
					<ContainerCompact>
						<Alert>
							<p>
								Something went wrong. <Button label={'Try again'} variant={'link'} onClick={() => retry()} />.
							</p>
						</Alert>
					</ContainerCompact>
				</div>
			</body>
		</html>
	);
}
