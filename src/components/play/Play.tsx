/* Styles */
import './styles/play.scss';

/* Scripts */
import { getGallery } from './scripts/play-queries';
import { getSettings } from '@/_core/scripts/queries';

/* Components */
import { PlayClient } from './PlayClient';
import { Pixels } from '@/components/pixels/Pixels';

export const Play = async () => {
	// Get settings from the database (runs on the server, at build time since nothing here is per-request)
	const settings = await getSettings();

	return (
		<div className="play">
			<PlayClient settings={settings} />
		</div>
	);
};

export const Gallery = async () => {
	// Get galleries from the database (runs on the server, at build time since nothing here is per-request)
	const galleries = await getGallery();

	return (
		<div className="play margin-trim">
			<div className="level level1">
				{galleries.map((gallery) => {
					return (
						<div className="level-gallery" key={gallery.handle}>
							<h2>{gallery.category}</h2>

							{gallery.questions.map((question) => (
								<div className="level-question" key={`${gallery.handle}-${question.id}`}>
									<div className="level-header">
										<h3>{question.id}</h3>
									</div>

									<div className="level-content row row-wrap row-spacing-20">
										{question.values.map((value, valueIndex) => (
											<div className="level-pixels column column-width-20" key={valueIndex}>
												<Pixels values={value} />
											</div>
										))}
									</div>
								</div>
							))}
						</div>
					);
				})}
			</div>
		</div>
	);
};
