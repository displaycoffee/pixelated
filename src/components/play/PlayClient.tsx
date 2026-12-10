'use client';

/* Packages */
import type { ChangeEvent, SubmitEvent } from 'react';
import { useState, useTransition } from 'react';

/* Scripts */
import type { ActionsProps, PaginationProps, PlayClientProps, SettingType, SettingMapType, SettingsProps } from './scripts/play-types';
import { useViewTransition } from '@displaycoffee/alexandria/hooks';
import { getQuestions } from './scripts/play-actions';
import { usePlayContext } from './scripts/play-hooks';
import { playUtils } from './scripts/play-utils';
import { context } from '@/context/scripts/context';

/* Components */
import { PlayContextProvider } from './PlayContext';
import { Alert } from '@/components/alert/Alert';
import { List } from '@/components/blocks/Blocks';
import { Button, Form, FormActions, Input, Select } from '@/components/forms/Forms';

export const PlayClient = (props: PlayClientProps) => {
	const { settings } = props;

	return (
		<PlayContextProvider>
			<PlaySwitch settings={settings} />
		</PlayContextProvider>
	);
};

const PlaySwitch = (props: PlayClientProps) => {
	const { settings } = props;
	const { game } = usePlayContext();

	// One screen per phase (typed by the keys, so a missing phase is a type error)
	const screens = {
		settings: <Settings settings={settings} />,
		playing: <Round />,
		'game over': <GameOver />,
	};

	return screens[game.current.phase];
};

const GameOver = () => {
	const { dispatch, game } = usePlayContext();
	const { current } = game;

	// Reset game
	const resetGame = () => {
		dispatch({ type: 'game_reset' });
	};

	// Set score
	const setScore = () => {
		//if (!current.scoreLogged) {
		// // Get details for score
		// const today = new Date().toISOString().split('T')[0];
		// const settingsDifficulty = settings.difficulty as DifficultyType;
		// const settingsCategory = settings.category as CategoryType;
		// const difficultyDetails = difficulty.filter((diff) => diff.id === settingsDifficulty.id).pop();
		// const categoryDetails = categories.filter((category) => category.id === settingsCategory.id).pop();
		// // Check current and new score cookie
		// const scoreLimit = 10;
		// const currentScoreboard: string[] = cookies?.scoreboard ? cookies.scoreboard.split('|') : [];
		// const newScore = `${current.points};${today};${difficultyDetails?.name};${categoryDetails?.name}`;
		// // Prepend new score and trim to limit
		// const updatedScoreboard = [newScore, ...currentScoreboard].slice(0, scoreLimit).join('|');
		// setCookie('scoreboard', updatedScoreboard, { path: '/', maxAge: 60 * 60 * 24 * 365 });
		// // Update score logged
		// dispatch({ type: 'score_logged' });
		//}
	};

	return (
		<div className="game-over">
			<h2>Game Over</h2>

			<Points />

			<div className="game-end flex-wrap flex-align-items-center flex-justify-content-center">
				<Button label={'New Game?'} onClick={() => resetGame()} />

				<Button label={'Log Score'} onClick={() => setScore()} disabled={current.scoreLogged} />

				<Button
					label={'Why Not Both?'}
					onClick={() => {
						setScore();
						resetGame();
					}}
					disabled={current.scoreLogged}
				/>
			</div>
		</div>
	);
};

const Points = () => {
	const { game } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const isFinal = current.round == 'round5';

	return (
		<div className="points">
			{current.phase != 'game over' ? (
				<p>
					<strong>Current:</strong> {currentRound.points}
				</p>
			) : null}

			<p>
				<strong>Total:</strong> {current.points}
			</p>

			{isFinal && current.points == 500 ? <p className="flawless-victory">Flawless Victory</p> : null}
		</div>
	);
};

const Round = () => {
	const { dispatch, game } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const pixels = currentRound.values;
	const title = `Round ${current.round.replace('round', '')}`;
	console.log(game);

	// Reset game
	const resetGame = () => {
		dispatch({ type: 'game_reset' });
	};

	// Component display for round
	const status = {
		complete: <Status status={'complete'} />,
		failed: <Status status={'failed'} />,
		pending: <RoundGuess />,
	};

	return (
		<div className={`round ${current.round}`}>
			<h2>{title}</h2>

			<Points />

			{currentRound && currentRound.values.length !== 0 ? (
				<>
					<div className="pixels">
						<div className="row row-fit row-nowrap row-align-items-center row-justify-content-center row-spacing-10">
							{pixels.map((pixel, index) => {
								return (
									<div className="column" key={`${currentRound.id}-${index}`}>
										{pixel.map((color, colorIndex) => {
											return (
												<div className="pixel-block" style={{ backgroundColor: color }} key={`${color}-${colorIndex}`}></div>
											);
										})}
									</div>
								);
							})}
						</div>
					</div>

					{status[currentRound.status]}
				</>
			) : null}

			<RoundPagination resetGame={resetGame} />
		</div>
	);
};

const RoundActions = (props: ActionsProps) => {
	const { hasActions, getHint, hasHints } = props;
	const { game } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const [showAnswer, setShowAnswer] = useState(false);
	const [showCharacters, setShowCharacters] = useState(false);

	return (
		<>
			{showAnswer || showCharacters ? (
				<div className="details">
					{showAnswer && (
						<p>
							<strong>Title:</strong> {currentRound.title}
						</p>
					)}

					{showCharacters && (
						<p>
							<strong>Characters:</strong> {currentRound.characters}
						</p>
					)}
				</div>
			) : null}

			<div className="actions">
				<div className="row row-auto row-nowrap row-align-items-center row-justify-content-center row-spacing-10">
					<div className="column">
						<Button
							label={'Get Hint'}
							className={'actions-get-hint'}
							onClick={() => {
								if (typeof getHint == 'function') {
									getHint();
								} else {
									return false;
								}
							}}
							disabled={!hasHints}
						/>
					</div>

					<div className="column">
						<Button
							label={'Get Answer'}
							className={'actions-get-answer'}
							onClick={() => {
								if (!showAnswer) {
									setShowAnswer(true);
								} else {
									return false;
								}
							}}
							disabled={!hasActions || showAnswer}
						/>
					</div>

					<div className="column">
						<Button
							label={'Get Character'}
							className={'actions-get-characters'}
							onClick={() => {
								if (!showCharacters) {
									setShowCharacters(true);
								} else {
									return false;
								}
							}}
							disabled={!hasActions || showCharacters}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

const RoundGuess = () => {
	const { game } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	//const settingsCategory = settings.category as CategoryType;
	const questionId = currentRound.id as string;
	const hintsLength = currentRound.hints.length;
	//const hintId = `h${hintsLength + 1}`;
	const hasHints = hintsLength < 3;

	// // Use custom hook to get hints
	// const [hintsData, hintsRefetch, hintsStatus] = useReactQuery('hints', settingsCategory, questionId, hintId) as HintsRequestType;
	// useEffect(() => {
	// 	if (hintsData) {
	// 		// Update game when hints are fetched
	// 		dispatch({ type: 'hint_received', message: hintsData.message });
	// 	}
	// }, [hintsData, dispatch]);

	// Get hint by using refetch
	const getHint = () => {
		// if (hasHints) {
		// 	hintsRefetch();
		// } else {
		// 	return null;
		// }
	};

	// Use custom hook to get answers
	// const [answersData, _answersRefetch, answersStatus] = useReactQuery(
	// 	'answers',
	// 	settingsCategory,
	// 	questionId,
	// 	current.guess as string,
	// 	currentRound.guesses,
	// ) as AnswersRequestType;

	// Submit guess
	const submitGuess = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		// // Get form data
		// const formData = new FormData(e.currentTarget);
		// const guessData = formData.get('guess') as string;

		// // Update game (only if there is a guess and it's not the same as previous guess)
		// if (guessData && guessData != current.guess) {
		// 	dispatch({ type: 'guess_submitted', guess: guessData });
		// }
	};

	// useEffect(() => {
	// 	if (answersData) {
	// 		// Update game settings when guess is submitted
	// 		dispatch({ type: 'answer_received', answer: answersData });
	// 	}
	// }, [answersData, dispatch]);

	return (
		<>
			{current.status == 'incorrect' || current.status == 'close' ? <Status status={current.status} /> : null}

			{/* {hintsStatus.error || answersStatus.error ? (
				<div className="status" role="alert">
					<p>😵 Something went wrong. Please try again.</p>
				</div>
			) : null} */}

			<Form className={'guess flex flex-nowrap flex-align-items-center'} onSubmit={(e) => submitGuess(e)}>
				<Input
					className={'guess-field'}
					hasClose={true}
					hideLabel={true}
					id={questionId}
					label={'Guess'}
					name={'guess'}
					placeholder={'Guess the pixels.'}
				/>

				<FormActions>
					<Button label={'Submit'} className={'guess-submit'} type={'submit'} />
				</FormActions>
			</Form>

			{currentRound.hints.length !== 0 ? (
				<div className="hints">
					<List>
						{currentRound.hints.map((hint) => (
							<li key={hint}>{hint}</li>
						))}
					</List>
				</div>
			) : null}

			<RoundActions key={current.round} hasActions={false} getHint={getHint} hasHints={hasHints} />
		</>
	);
};

const RoundPagination = (props: PaginationProps) => {
	const resetGame = props.resetGame;
	const { game, dispatch } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const hasPrevious = current.round != 'round1';
	const hasNext = currentRound.status != 'pending';
	const handleTransition = useViewTransition();
	const isFinal = current.round == 'round5';

	// Set button labels
	const previousLabel = 'Previous';
	const previousAriaLabel = 'Previous';
	const nextLabel = isFinal ? 'Game End' : 'Next';
	const nextAriaLabel = nextLabel;

	// Navigation to round
	const goToRound = (direction: 'previous' | 'next') => {
		dispatch({ type: 'round_changed', direction });
	};

	return (
		<div className="pagination">
			<div className="row row-auto row-nowrap row-align-items-center row-justify-content-center row-spacing-10">
				<div className="column">
					<Button
						label={previousLabel}
						aria-label={previousAriaLabel}
						className={'pagination-previous'}
						onClick={(e) => handleTransition(e, () => goToRound('previous'))}
						disabled={!hasPrevious}
					/>
				</div>

				<div className="column">
					<Button
						label={nextLabel}
						aria-label={nextAriaLabel}
						className={'pagination-next'}
						onClick={(e) => handleTransition(e, () => goToRound('next'))}
						disabled={!hasNext}
					/>
				</div>

				<div className="column">
					<Button label={'New Game?'} className={'pagination-start-over'} onClick={(e) => handleTransition(e, () => resetGame())} />
				</div>
			</div>
		</div>
	);
};

const Settings = (props: SettingsProps) => {
	const { settings } = props;
	const { dispatch } = usePlayContext();
	const [error, setError] = useState('');
	const [isPending, startTransition] = useTransition();

	// Get default settings
	const getDefaultValue = (setting: SettingType) => setting.values.find((value) => value.isDefault) ?? setting.values[0];
	const defaultSettings: SettingMapType = {};

	// Find default settings and add to object
	settings.forEach((setting) => {
		defaultSettings[setting.id] = getDefaultValue(setting);
	});

	// Set state for settings
	const [selected, setSelected] = useState(defaultSettings);

	// Find selected value
	const findSelected = (setting: SettingType, id: string) => {
		return setting.values.find((value) => value.id === id);
	};

	// Update the selected value when a select changes (the select's name is the setting id)
	const updateSelected = (event: ChangeEvent<HTMLSelectElement>, setting: SettingType) => {
		const { name, value } = event.target;
		const selectedValue = findSelected(setting, value);
		if (!selectedValue) return;
		setSelected((current) => ({ ...current, [name]: selectedValue }));
	};

	// Submit setting selections to start game
	const submitSettings = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError('');

		startTransition(async () => {
			try {
				// If there's no settings or an error with data, don't proceed
				if (!context.utils.checkObject(selected)) throw new Error('No settings selected.');

				// Set difficulty as a number
				const difficulty = Number(selected.difficulty.id);

				// Get questions from the selected category id
				const questionsData = await getQuestions(selected.category.id);

				// Loop through the questions data to create pixel map
				const questions = questionsData.map((question) => {
					const levels = question.hex_map ? playUtils.setPixels(question.colors, question.hex_map) : playUtils.setPixels(question.colors);
					return { id: question.question_id, values: levels[levels.length - difficulty] };
				});

				// Update game settings and questions (this also starts round 1)
				dispatch({ type: 'settings_submitted', settings: selected, questions: questions });
			} catch (error) {
				console.error('Error:', error);
				setError('Could not set up the game. Please try again.');
			}
		});
	};

	return (
		<>
			<h2>Choose settings</h2>

			{error ? <Alert>{error}</Alert> : null}

			<Form className={'settings'} onSubmit={(e) => submitSettings(e)}>
				{settings.map((setting) => {
					const selectedValue = selected[setting.id];

					return setting.type === 'select' ? (
						<Select
							className={'settings-select'}
							id={`settings-${setting.id}`}
							label={`${setting.name}:`}
							name={setting.id}
							value={selectedValue?.id}
							onChange={(e) => updateSelected(e, setting)}
							description={selectedValue?.description}
							key={setting.id}
						>
							{setting.values.map((value) => (
								<option value={value.id} key={value.id}>
									{value.name}
								</option>
							))}
						</Select>
					) : null;
				})}

				<FormActions>
					<Button label={isPending ? 'Loading...' : 'Play'} type={'submit'} disabled={isPending} />
				</FormActions>
			</Form>
		</>
	);
};

const Status = (props: ObjectPrimitiveProps) => {
	const status = props.status;

	// Determine status message
	let message = '😍 You got it!';
	if (status == 'close') {
		message = '🤔 Close! Try again!';
	} else if (status == 'incorrect') {
		message = '😠 Try again!';
	} else if (status == 'failed') {
		message = '😩 Out of guesses!';
	}

	return (
		<div className="status" role="status">
			<p>{message}</p>
		</div>
	);
};
