/* Packages */
import type { Metadata } from 'next';

/* Scripts */
import type { ScoreboardType } from './scripts/scoreboard-types';
import { getScoreboard } from './scripts/scoreboard-queries';

/* Page title */
const title = 'Scoreboard';

export const metadata: Metadata = {
	title: title,
};

export default async function Scoreboard() {
	const scoreboard = await getScoreboard();

	return (
		<div className="scoreboard text-center margin-trim">
			<h2>{title}</h2>

			{scoreboard.length !== 0 ? (
				<>
					<div className="scoreboard-data">
						<div className="data block pixelated" aria-label="Scoreboard" role="table">
							<div className="data-row row row-wrap row-spacing-10" role="row">
								<div className="data-column column initials" role="columnheader">
									<strong>Initials</strong>
								</div>

								<div className="data-column column points" role="columnheader">
									<strong>Points</strong>
								</div>

								<div className="data-column column date" role="columnheader">
									<strong>Date</strong>
								</div>

								<div className="data-column column difficulty" role="columnheader">
									<strong>Difficulty</strong>
								</div>

								<div className="data-column column category" role="columnheader">
									<strong>Category</strong>
								</div>
							</div>

							{scoreboard.map((score: ScoreboardType, index: number) => {
								const key = `${score.initials}-${score.date}-${index}`;

								return (
									<div className="data-row row row-wrap row-spacing-10" role="row" key={key}>
										<div className="data-column column initials">{score.initials}</div>

										<div className="data-column column points">{score.points}</div>

										<div className="data-column column date">{score.date}</div>

										<div className="data-column column difficulty">{score.difficulty}</div>

										<div className="data-column column category">{score.category}</div>
									</div>
								);
							})}
						</div>
					</div>
				</>
			) : (
				<p>No scores have been logged yet.</p>
			)}
		</div>
	);
}
