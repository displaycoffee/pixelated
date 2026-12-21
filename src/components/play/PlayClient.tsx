'use client';

/* Packages */
import type { ChangeEvent } from 'react';
import { useActionState, useEffect, useRef, useState, useTransition } from 'react';
import Link from 'next/link';

/* Scripts */
import type {
	ActionsProps,
	GuessFormStateType,
	PlayClientProps,
	RoundFinishedProps,
	RoundHUDProps,
	RoundPixelsProps,
	SettingsProps,
	StatusProps,
} from './scripts/play-types';
import { useRespond, useViewTransition } from '@displaycoffee/alexandria/hooks';
import { checkGuess, getHint as getHintAction, startGame, submitScore as submitScoreAction } from './scripts/play-actions';
import { usePlayContext } from './scripts/play-hooks';
import { playUtils } from './scripts/play-utils';
import { context } from '@/context/scripts/context';

/* Components */
import { PlayContextProvider } from './PlayContext';
import { Alert } from '@/components/alert/Alert';
import { List } from '@/components/blocks/Blocks';
import { Button, Form, FormActions, Input, Select } from '@/components/forms/Forms';
import { PixelCircle, PixelTV } from '@/components/pixels/Pixels';

export const PlayClient = (props: PlayClientProps) => {
	const { settings } = props;

	return (
		<PlayContextProvider>
			<PlaySwitch settings={settings} />
		</PlayContextProvider>
	);
};

const Actions = (props: ActionsProps) => {
	const { getHint, hasHints, isHintPending, status } = props;
	const { game, dispatch } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const hasPrevious = current.round != 'round1';
	const hasNext = currentRound.status != 'pending';
	const handleTransition = useViewTransition();
	const isFinal = current.round == 'round5';

	// Determine when to show answers or characters
	const [showAnswer, setShowAnswer] = useState(false);
	const [showCharacters, setShowCharacters] = useState(false);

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

			<div className="toolbar toolbar-actions">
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
							disabled={!hasHints || isHintPending || status != 'pending'}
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
							disabled={status == 'pending'}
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
							disabled={status == 'pending'}
						/>
					</div>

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
				</div>
			</div>
		</>
	);
};

const GameOver = () => {
	const { dispatch } = usePlayContext();
	const handleTransition = useViewTransition();

	// Reset game
	const resetGame = () => {
		dispatch({ type: 'game_reset' });
	};

	// Submit score
	const [state, formAction, isPending] = useActionState(
		async (_previousState: FormStateType, formData: FormData): Promise<FormStateType> => {
			// Get form data
			const initials = formData.get('initials') as string;
			const action = formData.get('action') as string;

			try {
				// Get point data based on initials
				const initialsData = await submitScoreAction(initials);

				// Show errors a player can run into (expired game, invalid initials)
				if ('error' in initialsData) return { error: initialsData.error, success: false };

				// If action is both, reset game
				if (action == 'both') dispatch({ type: 'game_reset' });

				// Nothing needs to be dispatched, but return a success (disables score submit buttons)
				return { error: null, success: true };
			} catch (error) {
				// Return error state
				console.error('Error:', error);
				return { error: 'Could not submit score. Please try again.', success: false };
			}
		},
		{ error: null, success: false },
	);

	// Messages for scoreboard statuses
	const error = <>😵 {state.error}</>;
	const success = (
		<>
			😍 Score submitted! Go to <Link href={'/scoreboard'}>scoreboard</Link>.
		</>
	);

	return (
		<div className="game-over">
			<h2>Game Over</h2>

			<Points />

			{state.error ? <Status status={'error'} message={error} /> : null}

			{state.success ? <Status status={'complete'} message={success} /> : null}

			<Form className={`game-end flex-wrap flex-align-items-center flex-justify-content-center`} action={formAction}>
				<Input
					className={'initials-field'}
					hasClose={true}
					hideLabel={true}
					id={`initials`}
					label={'Initials'}
					name={'initials'}
					placeholder={'Enter your initials.'}
				/>

				<FormActions>
					<Button
						label={isPending ? 'Loading...' : 'Log Score'}
						name={'action'}
						value={'log-score'}
						type={'submit'}
						disabled={isPending || state.success}
					/>

					<Button label={'New Game?'} onClick={(e) => handleTransition(e, () => resetGame())} />

					<Button
						label={isPending ? 'Loading...' : 'Why Not Both?'}
						name={'action'}
						value={'both'}
						type={'submit'}
						disabled={isPending || state.success}
					/>
				</FormActions>
			</Form>
		</div>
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

const Points = () => {
	const { game } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const isFinal = current.round == 'round5';
	const total = playUtils.getTotalPoints(rounds);

	return (
		<div className="points">
			{current.phase != 'game over' ? (
				<p>
					<strong>Current:</strong> {currentRound.points}
				</p>
			) : null}

			<p>
				<strong>Total:</strong> {total}
			</p>

			{isFinal && total == 500 ? <p className="flawless-victory">Flawless Victory</p> : null}
		</div>
	);
};

const Round = () => {
	const { game } = usePlayContext();
	const { current, rounds } = game;
	const title = `Round ${playUtils.getRoundNumber(current.round)}`;

	// Component display for round
	const status = {
		complete: <RoundFinished key={current.round} status={'complete'} />,
		failed: <RoundFinished key={current.round} status={'failed'} />,
		pending: <RoundGuess key={current.round} />,
	};

	return (
		<div className={`round ${current.round}`}>
			<RoundHUD showPoints={true} title={title} />

			{status[rounds[`${current.round}`].status]}
		</div>
	);
};

const RoundFinished = (props: RoundFinishedProps) => {
	const { status } = props;
	const isDesktop = useRespond(context.theme.breakpoints.md);

	// Control elements for pixel tv
	const roundControls = <Actions status={status} />;

	// Control panels
	const controlsBottom = (
		<>
			<div className="toolbar toolbar-form">
				<RoundReset />
			</div>
			{isDesktop ? null : roundControls}
		</>
	);
	const controlsSide = isDesktop ? roundControls : null;

	return (
		<PixelTV controlsBottom={controlsBottom} controlsSide={controlsSide}>
			<RoundPixels>
				<Status status={status} />
			</RoundPixels>
		</PixelTV>
	);
};

const RoundGuess = () => {
	const { dispatch, game } = usePlayContext();
	const { current, rounds } = game;
	const isDesktop = useRespond(context.theme.breakpoints.md);
	const currentRound = rounds[`${current.round}`];
	const guessRef = useRef<HTMLInputElement>(null);

	// Configurations for guesses
	const [lastGuess, setLastGuess] = useState('');

	// Configurations for hints
	const [hintError, setHintError] = useState('');
	const [isHintPending, startHintTransition] = useTransition();
	const hintsLength = currentRound.hints.length;
	const hasHints = hintsLength < 3;

	// Get hint
	const getHint = () => {
		// If max number of hints has been reached, don't proceed
		if (!hasHints) return;

		// Reset hint error
		setHintError('');

		startHintTransition(async () => {
			try {
				// Get hint from current round
				const hintData = await getHintAction(playUtils.getRoundNumber(current.round));

				// Show errors a player can run into (expired game or finished round)
				if ('error' in hintData) {
					setHintError(hintData.error);
					return;
				}

				// Add returned hint to list of hints
				dispatch({ type: 'hint_received', hint: hintData.hint, points: hintData.points });
			} catch (error) {
				console.error('Error:', error);
				setHintError('Could not get a hint. Please try again.');
			}
		});
	};

	// Submit guess
	const [state, formAction, isPending] = useActionState(
		async (previousState: GuessFormStateType, formData: FormData): Promise<GuessFormStateType> => {
			// Get form data
			const guess = formData.get('guess') as string;

			// Skip a repeat of the last guess, since every checked guess costs points
			const comparableGuess = guess.trim().toLowerCase();
			if (comparableGuess === lastGuess) return previousState;

			try {
				// Check guess from user input and current round
				const answerData = await checkGuess(guess, playUtils.getRoundNumber(current.round));

				// Show errors a player can run into (expired game, finished round, empty guess)
				if ('error' in answerData) return { error: answerData.error, success: false };

				// Update the round with the saved guesses, status, and points
				setLastGuess(comparableGuess);
				dispatch({ type: 'answer_received', answer: answerData });

				// Return success state and show the result message for a miss (a correct guess finishes the round, which shows its own status)
				return { error: null, success: true, ...(answerData.result !== 'correct' && { result: answerData.result }) };
			} catch (error) {
				// Return error state
				console.error('Error:', error);
				return { error: 'Could not check answer. Please try again.', success: false };
			}
		},
		{ error: null, success: false },
	);

	// Focus the guess field when a round starts (RoundGuess mounts fresh each round)
	useEffect(() => {
		guessRef.current?.focus();
	}, []);

	// Control elements for pixel tv
	const formActions = (
		<div className="toolbar toolbar-form">
			<Form className={'flex flex-nowrap flex-align-items-center'} action={formAction}>
				<Input
					hasClose={true}
					hideLabel={true}
					id={`guess-${current.round}`}
					label={'Guess'}
					name={'guess'}
					placeholder={'Guess the pixels.'}
					ref={guessRef}
				/>

				<FormActions>
					<PixelCircle className={'pixel-circle-button pixel-circle-play'}>
						<Button label={isPending ? 'Loading...' : 'Guess'} className={'guess-submit'} type={'submit'} disabled={isPending} />
					</PixelCircle>
					<RoundReset />
				</FormActions>
			</Form>
		</div>
	);
	const roundControls = <Actions getHint={getHint} hasHints={hasHints} isHintPending={isHintPending} status={'pending'} />;

	// Control panels
	const controlsBottom = (
		<>
			{formActions}
			{isDesktop ? null : roundControls}
		</>
	);
	const controlsSide = isDesktop ? roundControls : null;

	return (
		<PixelTV controlsBottom={controlsBottom} controlsSide={controlsSide}>
			<RoundPixels>
				{state.result == 'incorrect' || state.result == 'close' ? <Status status={state.result} /> : null}

				{state.error ? <Status status={'error'} message={`😵 ${state.error}`} /> : null}

				{hintError ? <Status status={'error'} message={`😵 ${hintError}`} /> : null}

				{currentRound.hints.length !== 0 ? (
					<div className="hints">
						<List>
							{currentRound.hints.map((hint) => (
								<li key={hint}>{hint}</li>
							))}
						</List>
					</div>
				) : null}
			</RoundPixels>
		</PixelTV>
	);
};

const RoundHUD = (props: RoundHUDProps) => {
	const { showPoints = false, title } = props;

	return (
		<div className="container-compact">
			<div className="round-hud">
				<h2>{title}</h2>

				{showPoints ? <Points /> : null}
			</div>
		</div>
	);
};

const RoundPixels = (props: RoundPixelsProps) => {
	const { children } = props;
	const { game } = usePlayContext();
	const { current, rounds } = game;
	const currentRound = rounds[`${current.round}`];
	const pixels = currentRound.values;

	return pixels.length !== 0 ? (
		<>
			{children}

			<div className="pixels">
				<div className="row row-fit row-nowrap row-align-items-center row-justify-content-center row-spacing-10">
					{pixels.map((pixel, index) => {
						return (
							<div className="column" key={`${current.round}-${index}`}>
								{pixel.map((color, colorIndex) => {
									return <div className="pixel-block" style={{ backgroundColor: color }} key={`${color}-${colorIndex}`}></div>;
								})}
							</div>
						);
					})}
				</div>
			</div>
		</>
	) : null;
};

const RoundReset = () => {
	const { dispatch } = usePlayContext();
	const handleTransition = useViewTransition();

	// Reset game
	const resetGame = () => {
		dispatch({ type: 'game_reset' });
	};

	return (
		<PixelCircle className={'pixel-circle-button pixel-circle-reset'}>
			<Button label={'Reset'} onClick={(e) => handleTransition(e, () => resetGame())} />
		</PixelCircle>
	);
};

const Settings = (props: SettingsProps) => {
	const { settings } = props;
	const { dispatch } = usePlayContext();
	const formId = 'settings-form';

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
	const findSelected = (setting: SettingType, handle: string) => {
		return setting.values.find((value) => value.handle === handle);
	};

	// Update the selected value when a select changes (the select's name is the setting id)
	const updateSelected = (event: ChangeEvent<HTMLSelectElement>, setting: SettingType) => {
		const { name, value } = event.target;
		const selectedValue = findSelected(setting, value);
		if (!selectedValue) return;
		setSelected((current) => ({ ...current, [name]: selectedValue }));
	};

	// Submit setting selections to start game
	const [state, formAction, isPending] = useActionState(
		async (_previousState: FormStateType, _formData: FormData): Promise<FormStateType> => {
			try {
				// If there's no settings or an error with data, don't proceed
				if (!context.utils.checkObject(selected)) throw new Error('No settings selected.');

				// Set game data from the selected category handle and difficulty level
				const gameData = await startGame(selected.category.handle, selected.difficulty.id);

				// Update game settings and questions (this also starts round 1)
				dispatch({ type: 'settings_submitted', settings: selected, rounds: gameData });

				// Return success state
				return { error: null, success: true };
			} catch (error) {
				// Return error state
				console.error('Error:', error);
				return { error: 'Could not set up the game. Please try again.', success: false };
			}
		},
		{ error: null, success: false },
	);

	// Control elements for pixel tv
	// Form actions are connected by form id
	const formActions = (
		<FormActions>
			<PixelCircle className={'pixel-circle-button pixel-circle-play'}>
				<Button
					aria-label={isPending ? 'Loading...' : 'Play'}
					form={formId}
					label={isPending ? '...' : 'Play'}
					type={'submit'}
					disabled={isPending}
				/>
			</PixelCircle>
		</FormActions>
	);

	// Control panels: both are rendered, and CSS shows the side panel on desktop and the bottom panel on mobile
	// Note: Settings is in the server HTML, where the screen width isn't known, so CSS avoids the layout switching after load (the button has no state of its own, so rendering it twice is fine)
	return (
		<div className="settings">
			<RoundHUD title={'Choose settings'} />

			<PixelTV controlsBottom={formActions} controlsSide={formActions}>
				{state.error ? <Alert>{state.error}</Alert> : null}

				<Form id={formId} action={formAction}>
					{settings.map((setting) => {
						const selectedValue = selected[setting.id];

						return setting.type === 'select' ? (
							<Select
								className={'settings-select'}
								id={`settings-${setting.id}`}
								label={`${setting.name}:`}
								name={setting.id}
								value={selectedValue?.handle}
								onChange={(e) => updateSelected(e, setting)}
								description={selectedValue?.description}
								key={setting.id}
							>
								{setting.values.map((value) => (
									<option value={value.handle} key={value.handle}>
										{value.name}
									</option>
								))}
							</Select>
						) : null;
					})}
				</Form>
			</PixelTV>
		</div>
	);
};

const Status = (props: StatusProps) => {
	const { status } = props;
	let { message } = props;

	// Determine status message
	if (!message) {
		if (status == 'close') {
			message = '🤔 Close! Try again!';
		} else if (status == 'incorrect') {
			message = '😠 Try again!';
		} else if (status == 'failed') {
			message = '😩 Out of guesses!';
		} else {
			message = '😍 You got it!';
		}
	}

	return (
		<div className="status" role={status === 'error' ? 'alert' : 'status'}>
			<p>{message}</p>
		</div>
	);
};
