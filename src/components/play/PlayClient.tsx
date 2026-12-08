'use client';

/* Packages */
import { useState } from 'react';
import type { ChangeEvent } from 'react';

/* Scripts */
import type { PlayProps } from './scripts/play-types';

/* Components */
import { Button, Form, FormActions, Select } from '@/components/forms/Forms';

/* Get the value a setting starts on (the one marked default, or the first) */
const getDefaultValue = (setting: SettingType) => setting.values.find((value) => value.isDefault) ?? setting.values[0];

export const PlayClient = (props: PlayProps) => {
	const { settings } = props;

	// Selected value id for each setting, e.g. { difficulty: '3', category: 'animation-movies' }
	const [selected, setSelected] = useState<ObjectStringType>(() =>
		Object.fromEntries(settings.map((setting) => [setting.id, getDefaultValue(setting)?.id ?? ''])),
	);

	// Update the selected value when a select changes (the select's name is the setting id)
	const updateSelected = (event: ChangeEvent<HTMLSelectElement>) => {
		const { name, value } = event.target;
		setSelected((current) => ({ ...current, [name]: value }));
	};

	return (
		<Form className={'settings'}>
			{settings.map((setting) => {
				// Show the description of whichever value is selected
				const selectedValue = setting.values.find((value) => value.id === selected[setting.id]);

				return setting.type === 'select' ? (
					<Select
						className={'settings-select'}
						id={`settings-${setting.id}`}
						label={`${setting.name}:`}
						name={setting.id}
						value={selected[setting.id]}
						onChange={updateSelected}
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
	);
};
