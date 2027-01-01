/* Packages */
import type { Metadata } from 'next';

/* Scripts */
import { getSettings } from '@/_core/scripts/queries';

/* Components */
import { List } from '@/components/blocks/Blocks';

/* Page title */
const title = 'Rules';

export const metadata: Metadata = {
	title: title,
};

export default async function Rules() {
	const settings = await getSettings();
	const difficulty = settings.find((setting) => setting.id === 'difficulty')?.values;
	const startText = 'Start by choosing a "Difficulty" and "Category".';

	return (
		<div className="rules text-center margin-trim">
			<h2>{title}</h2>

			<h3>How to Play</h3>

			<List variant={'ol'}>
				<li>
					{difficulty && difficulty.length != 0 ? (
						<>
							{startText} "Difficulty" values are as follows:
							<List>
								{difficulty.map((diff) => {
									return (
										<li key={diff.id}>
											<strong>{diff.name}:</strong> {diff.description}
										</li>
									);
								})}
							</List>
						</>
					) : (
						startText
					)}
				</li>
				<li>There are five levels and each level is randomly generated.</li>
				<li>In each level, you will have three guesses and three hints to complete the level.</li>
				<li>You can log your score once "Level 5" is complete.</li>
			</List>

			<h3>Scoring</h3>

			<List variant={'ol'}>
				<li>
					Each wrong or close guess is <strong>minus 10 points</strong>.
				</li>
				<li>
					Each hint is <strong>minus 10 points</strong>. You'll get the same type of hint for each level:
					<List>
						<li>
							<strong>Hint 1:</strong> The first letter of each character's name.
						</li>
						<li>
							<strong>Hint 2:</strong> A rhyming word for a character's name.
						</li>
						<li>
							<strong>Hint 3:</strong> Emoji clues.
						</li>
					</List>
				</li>
				<li>
					Therefore, if you use three hints and two guesses and complete the level on the third guess, you have <strong>50 points</strong>{' '}
					for the level.
				</li>
				<li>
					If you aren't able to guess correctly, it's <strong>0 points</strong> for that level.
				</li>
			</List>

			<h3>Hints and tips</h3>

			<List variant={'ol'}>
				<li>
					Each level you will have five characters generated. The pixel blocks rendered are not to the scale of a character's height.
					Meaning, all characters will be rendered the same height. The topmost block can be thought of as the character's hat or hair,
					while the bottom block would be pants or shoes. The characters displayed are usually going to be five main characters from the
					category, however, some will be secondary or supporting.
				</li>
				<li>
					Casing (lowercase or uppercase) doesn't matter when submitting your guess. Special characters have also been stripped out in the
					final answer, so don't worry about those.
				</li>
			</List>
		</div>
	);
}
