'use client';

/* Packages */
import type { ChangeEvent } from 'react';
import { useActionState, useEffect, useId, useRef, useState, useTransition } from 'react';
import Link from 'next/link';

/* Scripts */
import type {
	GuessFormStateType,
	InfoProps,
	PlayClientProps,
	PlayOverlayProps,
	SceneNameType,
	ScreenOverlayProps,
	SettingsProps,
	StatusProps,
	ToolbarActionsProps,
	ToolbarFormProps,
} from './scripts/play-types';
import { useRespond, useViewTransition } from '@displaycoffee/alexandria/hooks';
import { checkGuess, getHint as getHintAction, startGame, submitScore as submitScoreAction } from './scripts/play-actions';
import { usePlayContext, useScreenStatus } from './scripts/play-hooks';
import { playUtils } from './scripts/play-utils';
import { context } from '@/context/scripts/context';

/* Components */
import { Alert } from '@/components/alert/Alert';
import { List } from '@/components/blocks/Blocks';
import { Button, Form, FormActions, Input, Select } from '@/components/forms/Forms';
import { Icon } from '@/components/icons/Icons';
import { Overlay } from '@/components/overlay/Overlay';
import { PixelFrame, PixelTV, PixelScene, Pixels } from '@/components/pixels/Pixels';

/* Scene options for the scene toolbar (Default shows no scene) */
const scenes: { name: string; value: SceneNameType }[] = [
	{ name: 'Default', value: 'default' },
	{ name: 'Day', value: 'day' },
	{ name: 'Night', value: 'night' },
	{ name: 'Summer', value: 'summer' },
	{ name: 'Winter', value: 'winter' },
];

/* Note: the game state comes from PlayContextProvider in the root layout, so a game survives navigating to other pages and back */
export const PlayClient = (props: PlayClientProps) => {
	const { settings } = props;
	const { game } = usePlayContext();

	// One screen per phase (typed by the keys, so a missing phase is a type error)
	const screens = {
		settings: <Settings settings={settings} />,
		playing: <Level key={game.current.level} />,
		'game over': <GameOver />,
	};

	return screens[game.current.phase];
};

const GameOver = () => {
	const { dispatch, game, transitions } = usePlayContext();
	const { scoreSubmitted } = game;
	const isDesktop = useRespond(context.theme.breakpoints.md);
	// Note: New Game only transitions the TV screen, like in the levels
	const handleScreenTransition = useViewTransition(transitions.tvScreen);
	const handlePageTransition = useViewTransition(); // the scoreboard link leaves the page, so it uses the page transition like the navigation links

	// Determine when to show the screen status or the New Game confirm
	const { flashStatus, showStatus } = useScreenStatus();
	const [showConfirm, setShowConfirm] = useState(false);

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

				// Show errors a player can run into (expired game, invalid initials) on the screen for a few seconds
				if ('error' in initialsData) {
					flashStatus();
					return { error: initialsData.error, success: false };
				}

				// If action is both, reset game (transitioning the screen; there's no click event in a form action)
				if (action == 'both') {
					handleScreenTransition(null, () => resetGame());
					return { error: null, success: true };
				}

				// Save the submission with the game, which keeps the success message up (it links to the scoreboard) and disables the score buttons
				dispatch({ type: 'score_submitted' });
				return { error: null, success: true };
			} catch (error) {
				// Return error state
				console.error('Error:', error);
				flashStatus();
				return { error: 'Could not submit score. Please try again.', success: false };
			}
		},
		{ error: null, success: false },
	);

	// Messages for scoreboard statuses
	const error = <>😵 {state.error}</>;
	const success = (
		<>
			😍 Score submitted! Go to{' '}
			<Link href={'/scoreboard'} onClick={(e) => handlePageTransition(e, '/scoreboard')}>
				scoreboard
			</Link>
			.
		</>
	);

	// toolbar-actions component
	// Note: empty on purpose, so the side panel still renders and the TV keeps the same shape as the other screens
	const toolbarActions = <></>;

	// toolbar-form component
	const toolbarFormFields = (
		<Input
			label={'Initials'}
			hideLabel={true}
			placeholder={'Enter your initials.'}
			hasClose={true}
			id={`initials`}
			name={'initials'}
			disabled={scoreSubmitted}
			autoComplete={'off'}
		/>
	);
	const toolbarForm = (
		<ToolbarForm action={formAction} fields={toolbarFormFields}>
			<Button
				label={isPending ? 'Loading...' : 'Log Score'}
				name={'action'}
				value={'log-score'}
				type={'submit'}
				disabled={isPending || scoreSubmitted}
			/>
			<Button label={'New Game?'} onClick={(e) => (scoreSubmitted ? handleScreenTransition(e, () => resetGame()) : setShowConfirm(true))} />
			<Button
				label={isPending ? 'Loading...' : 'Why Not Both?'}
				name={'action'}
				value={'both'}
				type={'submit'}
				disabled={isPending || scoreSubmitted}
			/>
		</ToolbarForm>
	);

	// Control panels
	const controlsBottom = toolbarForm;
	const controlsSide = isDesktop ? toolbarActions : null;

	return (
		<div className="game-over play-shared">
			<PixelTV controlsBottom={controlsBottom} controlsSide={controlsSide}>
				<div className="tv-screen-section tv-screen-top">
					<Info title={'Game Over'} />
				</div>

				<ScreenOverlay active={showStatus || scoreSubmitted}>
					{scoreSubmitted ? (
						<Status status={'complete'} message={success} />
					) : state.error ? (
						<Status status={'error'} message={error} />
					) : null}
				</ScreenOverlay>
			</PixelTV>

			<PlayOverlay
				content={"Your score hasn't been logged yet. Start a new game anyway?"}
				header={'New Game?'}
				isOpen={showConfirm}
				onClose={() => setShowConfirm(false)}
				onConfirm={(e) => handleScreenTransition(e, () => resetGame())}
			/>
		</div>
	);
};

const Info = (props: InfoProps) => {
	const { isFlex = false, title } = props;
	const { game } = usePlayContext();
	const { current, levels } = game;
	const currentLevel = levels[current.level];
	const isFinal = current.level == 'level5';
	const total = playUtils.getTotalPoints(levels);

	return (
		<div className={`info${isFlex ? ' flex flex-wrap' : ''}`}>
			<h2 className="h4">{title}</h2>

			<div className="points flex flex-wrap">
				{current.phase != 'game over' ? (
					<>
						<p>
							<strong>Current:</strong> {currentLevel.points}
						</p>
						<span aria-hidden="true">&bull;</span>
					</>
				) : null}

				<p>
					<strong>Total:</strong> {total}
				</p>

				{isFinal && total == 500 ? <p className="flawless-victory">Flawless Victory</p> : null}
			</div>
		</div>
	);
};

const Level = () => {
	const { dispatch, game, transitions } = usePlayContext();
	const { current, levels } = game;
	const isSmallUp = useRespond(context.theme.breakpoints.sm);
	const isDesktop = useRespond(context.theme.breakpoints.md);
	const currentLevel = levels[current.level];

	// Variables for the current level
	const { characters, hints, status, title } = currentLevel;
	const pixels = currentLevel.values;

	// Determine when to show answers, characters, the screen status, or the New Game confirm
	const [showAnswer, setShowAnswer] = useState(false);
	const [showCharacters, setShowCharacters] = useState(false);
	const { flashStatus, showStatus } = useScreenStatus();
	const [showConfirm, setShowConfirm] = useState(false);

	// Configurations for hints
	const [hintError, setHintError] = useState('');
	const [isHintPending, startHintTransition] = useTransition();
	const hasHints = hints.length < 3;

	// Get hint
	const getHint = () => {
		// If max number of hints has been reached, don't proceed
		if (!hasHints) return;

		// Reset hint error
		setHintError('');

		startHintTransition(async () => {
			try {
				// Get hint from current level
				const hintData = await getHintAction(playUtils.getLevelNumber(current.level));

				// Show errors a player can run into (expired game or finished level)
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

	// Configurations for guesses
	const guessRef = useRef<HTMLInputElement>(null);
	const [lastGuess, setLastGuess] = useState('');

	// Submit guess
	const [state, formAction, isPending] = useActionState(
		async (previousState: GuessFormStateType, formData: FormData): Promise<GuessFormStateType> => {
			// Get form data
			const guess = formData.get('guess') as string;

			// Skip a repeat of the last guess, since every checked guess costs points
			const comparableGuess = guess.trim().toLowerCase();
			if (comparableGuess === lastGuess) return previousState;

			try {
				// Check guess from user input and current level
				const answerData = await checkGuess(guess, playUtils.getLevelNumber(current.level));

				// Show errors a player can run into (expired game, finished level, empty guess)
				if ('error' in answerData) return { error: answerData.error, success: false };

				// Update the level with the saved guesses, status, and points
				setLastGuess(comparableGuess);
				dispatch({ type: 'answer_received', answer: answerData });

				// Show the result on the screen for a few seconds
				flashStatus();

				// Return success state and show the result message for a miss (a correct guess finishes the level, which shows its own status)
				return { error: null, success: true, ...(answerData.result !== 'correct' && { result: answerData.result }) };
			} catch (error) {
				// Return error state
				console.error('Error:', error);
				return { error: 'Could not check answer. Please try again.', success: false };
			}
		},
		{ error: null, success: false },
	);

	// Focus the guess field when a level starts
	// Level remounts each level (it's keyed by level in PlayClient)
	useEffect(() => {
		guessRef.current?.focus();
	}, []);

	// Configurations for toolbar actions
	// Note: level changes and New Game only transition the TV screen, so the page transition stays with the navigation links
	const handleScreenTransition = useViewTransition(transitions.tvScreen);
	const isFinal = current.level == 'level5';
	const hasPrevious = current.level != 'level1';
	const hasNext = status != 'pending';

	// Next reference and effect to handle focus when a guess is submitted
	const nextRef = useRef<HTMLButtonElement>(null);
	useEffect(() => {
		if (status != 'pending') nextRef.current?.focus();
	}, [status]);

	// Navigation to level
	const goToLevel = (direction: 'previous' | 'next') => {
		dispatch({ type: 'level_changed', direction });
	};

	// Reset game
	const resetGame = () => {
		dispatch({ type: 'game_reset' });
	};

	// Scene toolbar, which takes the guess toolbar's place while it's open
	const [toolbarSceneActive, setToolbarSceneActive] = useState(false);

	// Close the scene toolbar, and send focus back to the button that opened it (Close hides itself, which would drop focus to the page)
	const sceneRef = useRef<HTMLButtonElement>(null);
	const closeToolbarScene = () => {
		setToolbarSceneActive(false);
		sceneRef.current?.focus();
	};

	// Toolbar button and input content
	const guessLabel = isPending ? 'Loading...' : 'Guess';
	const inputLabel = 'Guess the title';
	const nextLabel = isFinal ? 'Game End' : 'Next';

	// Toolbar button labels: the short label shows from the small breakpoint up, and the long one on desktop or when the label is hidden
	// Note: Button uses a hidden label as the aria-label, so icon-only buttons still get the long label as their name
	const getToolbarLabel = (short: string, long = short, alwaysHide = false) => {
		const hideLabel = alwaysHide || !isSmallUp;
		return { hideLabel, label: hideLabel || isDesktop ? long : short };
	};

	// toolbar-actions component
	const toolbarActions = (
		<ToolbarActions>
			<Button
				{...getToolbarLabel('Hint', 'Get Hint')}
				className={'actions-get-hint'}
				onClick={() => getHint()}
				disabled={!hasHints || isHintPending || status != 'pending'}
			>
				<Icon name={'search'} />
			</Button>
			<Button
				{...getToolbarLabel('Answer', 'Get Answer')}
				className={'actions-get-answer'}
				onClick={() => setShowAnswer(true)}
				disabled={showAnswer || status == 'pending'}
			>
				<Icon name={'sparkles'} />
			</Button>
			<Button
				{...getToolbarLabel('Characters', 'Get Characters')}
				className={'actions-get-characters'}
				onClick={() => setShowCharacters(true)}
				disabled={showCharacters || status == 'pending'}
			>
				<Icon name={'users'} />
			</Button>
			<Button
				{...getToolbarLabel('Scene', 'Change Scene')}
				className={'actions-change-scene'}
				aria-expanded={toolbarSceneActive}
				onClick={() => setToolbarSceneActive(!toolbarSceneActive)}
				ref={sceneRef}
			>
				<Icon name={'camera'} />
			</Button>
			<Button
				{...getToolbarLabel('Previous', 'Previous', true)}
				className={'actions-previous'}
				onClick={(e) => handleScreenTransition(e, () => goToLevel('previous'))}
				disabled={!hasPrevious}
			>
				<Icon name={'chevron-left'} />
			</Button>
			<Button
				{...getToolbarLabel(nextLabel, nextLabel, true)}
				className={'actions-next'}
				onClick={(e) => handleScreenTransition(e, () => goToLevel('next'))}
				disabled={!hasNext}
				ref={nextRef}
			>
				<Icon name={'chevron-right'} />
			</Button>
		</ToolbarActions>
	);

	// toolbar-form component
	const toolbarFormFields = (
		<Input
			label={inputLabel}
			hideLabel={true}
			placeholder={`${inputLabel}.`}
			hasClose={true}
			id={`guess-${current.level}`}
			name={'guess'}
			disabled={status != 'pending'}
			autoComplete={'off'}
			ref={guessRef}
		/>
	);
	const toolbarForm = (
		<ToolbarForm action={formAction} active={!toolbarSceneActive} fields={toolbarFormFields}>
			<Button
				{...getToolbarLabel(guessLabel)}
				className={'guess-submit'}
				type={'submit'}
				variant={'secondary'}
				disabled={isPending || status != 'pending'}
			>
				<Icon name={'lightbulb-off'} />
			</Button>
			<Button {...getToolbarLabel('New Game')} variant={'tertiary'} onClick={() => setShowConfirm(true)}>
				<Icon name={'refresh'} />
			</Button>
		</ToolbarForm>
	);

	// toolbar-scene component
	const toolbarSceneFields = (
		<Select
			className={'scene-select'}
			id={'scene-select'}
			hideLabel={true}
			label={'Change Scene'}
			name={'scene-select'}
			value={game.scene}
			onChange={(e) => {
				const scene = e.target.value as SceneNameType;
				handleScreenTransition(null, () => dispatch({ type: 'scene_changed', scene }));
			}}
		>
			{scenes.map((scene) => (
				<option value={scene.value} key={scene.value}>
					{scene.name}
				</option>
			))}
		</Select>
	);
	const toolbarScene = (
		<ToolbarForm active={toolbarSceneActive} fields={toolbarSceneFields} name={'scene'}>
			<Button {...getToolbarLabel('Cancel')} variant={'tertiary'} onClick={closeToolbarScene}>
				<Icon name={'close'} />
			</Button>
		</ToolbarForm>
	);

	// Control panels
	const controlsBottom = (
		<>
			{toolbarForm}
			{toolbarScene}
			{isDesktop ? null : toolbarActions}
		</>
	);
	const controlsSide = isDesktop ? toolbarActions : null;

	return (
		<div className={`level ${current.level} play-shared`}>
			<PixelTV controlsBottom={controlsBottom} controlsSide={controlsSide}>
				{game.scene !== 'default' ? <PixelScene name={game.scene} /> : null}

				<div className="tv-screen-section tv-screen-top">
					<Info isFlex={true} title={`Level ${playUtils.getLevelNumber(current.level)}`} />

					{status == 'pending' ? (
						hints.length !== 0 ? (
							<div className="hints">
								<List>
									{hints.map((hint) => (
										<li key={hint}>{hint}</li>
									))}
								</List>
							</div>
						) : null
					) : showAnswer || showCharacters ? (
						<div className="details">
							{showAnswer && (
								<p>
									<strong>Title:</strong> {title}
								</p>
							)}
							{showCharacters && (
								<p>
									<strong>Characters:</strong> {characters}
								</p>
							)}
						</div>
					) : null}
				</div>

				<div className="tv-screen-section tv-screen-bottom">{pixels.length !== 0 ? <Pixels values={pixels} /> : null}</div>

				<ScreenOverlay active={showStatus || status != 'pending'}>
					{status == 'pending' ? (
						<>
							{state.result == 'incorrect' || state.result == 'close' ? <Status status={state.result} /> : null}
							{state.error ? <Status status={'error'} message={`😵 ${state.error}`} /> : null}
							{hintError ? <Status status={'error'} message={`😵 ${hintError}`} /> : null}
						</>
					) : (
						<Status status={status} />
					)}
				</ScreenOverlay>
			</PixelTV>

			<PlayOverlay
				content={'Are you sure you want to start a new game?'}
				header={'New Game?'}
				isOpen={showConfirm}
				onClose={() => setShowConfirm(false)}
				onConfirm={(e) => handleScreenTransition(e, () => resetGame())}
			/>
		</div>
	);
};

const PlayOverlay = (props: PlayOverlayProps) => {
	const { content, header, isOpen, labelAccept = 'Confirm', labelCancel = 'Cancel', onClose, onConfirm } = props;
	const titleId = useId();

	// Note: aria-labelledby names the dialog with its title, so screen readers announce more than "dialog"
	return (
		<Overlay className={'play-overlay'} isOpen={isOpen} onClose={onClose} aria-labelledby={titleId}>
			<PixelFrame>
				<header className="play-overlay-header flex flex-nowrap">
					<h3 id={titleId} className="play-overlay-title h5">
						{header}
					</h3>
					<Button className={'play-overlay-close'} hideLabel={true} label={'Close'} onClick={() => onClose()} variant={'unstyled'}>
						<Icon name={'close'} />
					</Button>
				</header>
				<div className="play-overlay-content margin-trim">
					<p>{content}</p>
					<div className="play-overlay-actions">
						<Button label={labelAccept} className={'play-overlay-action-accept'} variant={'secondary'} onClick={(e) => onConfirm(e)}>
							<Icon name={'check-double'} />
						</Button>
						<Button label={labelCancel} className={'play-overlay-action-cancel'} variant={'tertiary'} onClick={() => onClose()}>
							<Icon name={'close'} />
						</Button>
					</div>
				</div>
			</PixelFrame>
		</Overlay>
	);
};

const ScreenOverlay = (props: ScreenOverlayProps) => {
	const { active, children } = props;

	// Inert while hidden, so screen readers and the keyboard can't reach the message below the screen
	return (
		<div className={`tv-screen-section tv-screen-overlay${active ? ' tv-screen-overlay-active' : ''} text-center`} inert={!active}>
			<PixelFrame size={2}>{children}</PixelFrame>
		</div>
	);
};

const Settings = (props: SettingsProps) => {
	const { settings } = props;
	const { dispatch, transitions } = usePlayContext();
	const formId = 'settings-form';
	const handleScreenTransition = useViewTransition(transitions.tvScreen);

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

				// Update game settings and questions (this also starts level 1), transitioning the TV screen
				// Note: a form action gets no click event, so pass null (the transition starts once the game data is back)
				handleScreenTransition(null, () => dispatch({ type: 'settings_submitted', settings: selected, levels: gameData }));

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

	// toolbar-form component
	// Form actions are connected by form id
	const toolbarForm = (
		<FormActions>
			<Button
				aria-label={isPending ? 'Loading...' : 'Play'}
				form={formId}
				label={isPending ? '...' : 'Play'}
				type={'submit'}
				size={'lg'}
				variant={'secondary'}
				disabled={isPending}
			>
				<Icon name={'gamepad'} />
			</Button>
		</FormActions>
	);

	// Control panels: both are rendered, and CSS shows the side panel on desktop and the bottom panel on mobile
	// Note: Settings is in the server HTML, where the screen width isn't known, so CSS avoids the layout switching after load (the button has no state of its own, so rendering it twice is fine)
	return (
		<div className="settings">
			<PixelTV controlsBottom={toolbarForm} controlsSide={toolbarForm}>
				<h2 className="h4">Choose Settings</h2>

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

const ToolbarActions = (props: ToolbarActionsProps) => {
	const { children } = props;

	return <div className="toolbar toolbar-actions flex flex-nowrap">{children}</div>;
};

const ToolbarForm = (props: ToolbarFormProps) => {
	const { action, active, children, fields, name = 'form' } = props;
	const hasActiveClass = typeof active == 'boolean';
	const toolbarClass = `toolbar toolbar-${name}`;
	const toolbarFormClass = hasActiveClass ? `${toolbarClass}${active ? ' toolbar-active' : ''}` : toolbarClass;

	return (
		<div className={toolbarFormClass}>
			<Form className={'flex flex-nowrap flex-align-items-center'} action={action}>
				{fields}
				<FormActions>{children}</FormActions>
			</Form>
		</div>
	);
};
