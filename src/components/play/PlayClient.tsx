'use client';

/* Packages */
import type { ChangeEvent, SubmitEvent } from 'react';
import { useState, useTransition } from 'react';

/* Scripts */
import type { PlayClientProps, SettingType, SettingMapType, SettingsProps } from './scripts/play-types';
import { getQuestions } from './scripts/play-actions';
import { usePlayContext } from './scripts/play-hooks';
import { playUtils } from './scripts/play-utils';
import { context } from '@/context/scripts/context';

/* Components */
import { PlayContextProvider } from './PlayContext';
import { Alert } from '@/components/alert/Alert';
import { Button, Form, FormActions, Select } from '@/components/forms/Forms';

export const PlayClient = (props: PlayClientProps) => {
	const { settings } = props;

	return (
		<PlayContextProvider>
			<PlayScreen settings={settings} />
		</PlayContextProvider>
	);
};

const PlayScreen = (props: PlayClientProps) => {
	const { settings } = props;
	const { game } = usePlayContext();
	const hasSettings = context.utils.checkObject(game.settings);

	return hasSettings ? <Round /> : <Settings settings={settings} />;
};

const Round = () => {
	const { game } = usePlayContext();
	console.log('hello round', game);

	return <p>On a round.</p>;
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

				// Update game settings and questions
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
