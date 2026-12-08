'use client';

/* Styles */
import './styles/play.scss';

/* Packages */
import { useState } from 'react';
import type { ChangeEvent } from 'react';

/* Scripts */
import type { PlayClientProps, SettingType, SettingMapType, SettingsProps } from './scripts/play-types';
import { usePlayContext } from './scripts/play-hooks';

/* Components */
import { PlayContextProvider } from './PlayContext';
import { Button, Form, FormActions, Select } from '@/components/forms/Forms';

export const PlayClient = (props: PlayClientProps) => {
	const { settings } = props;

	return <PlayContextProvider>{settings.length !== 0 ? <Settings settings={settings} /> : <Round />}</PlayContextProvider>;
};

export const Round = () => {
	return <p>On a round.</p>;
};

export const Settings = (props: SettingsProps) => {
	const { dispatch } = usePlayContext();
	const { settings } = props;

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

	return (
		<>
			<h2>Choose settings</h2>

			<Form className={'settings'}>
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
					<Button label={'Play'} type={'submit'} />
				</FormActions>
			</Form>
		</>
	);
};
