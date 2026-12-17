/* Styles */
import './styles/play.scss';

/* Scripts */
import { getGallery } from './scripts/play-queries';
import { getSettings } from '@/_core/scripts/queries';

/* Components */
import { PlayClient } from './PlayClient';

export const Play = async () => {
	// Get settings from the database (runs on the server, at build time since nothing here is per-request)
	const settings = await getSettings();

	return (
		<div className="play margin-trim">
			<PlayClient settings={settings} />
		</div>
	);
};

export const Gallery = async () => {
	// Get galleries from the database (runs on the server, at build time since nothing here is per-request)
	const galleries = await getGallery();

	return (
		<div className="play margin-trim">
			<div className="round round1">
				{galleries.map((gallery) => {
					return (
						<div className="round-gallery" key={gallery.handle}>
							<h2>{gallery.category}</h2>

							{gallery.questions.map((question) => (
								<div className="round-question" key={`${gallery.handle}-${question.id}`}>
									<div className="round-header">
										<h3>{question.id}</h3>
									</div>

									<div className="round-content row row-wrap row-spacing-20">
										{question.values.map((value, valueIndex) => (
											<div className="round-pixels column column-width-20" key={valueIndex}>
												<div className="pixels">
													<div className="row row-fit row-nowrap row-align-items-center row-justify-content-center row-spacing-10">
														{value.map((pixels, pixelsIndex) => (
															<div className="column" key={pixelsIndex}>
																{pixels.map((pixel, pixelIndex) => (
																	<div
																		className="pixel-block"
																		style={{ backgroundColor: pixel }}
																		key={pixelIndex}
																	></div>
																))}
															</div>
														))}
													</div>
												</div>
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
