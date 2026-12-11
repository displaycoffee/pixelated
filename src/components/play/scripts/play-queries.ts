/* Scripts */
import type { SettingType, SettingRowType } from './play-types';
import { sql } from '@/_core/scripts/db';

export const getSettings = async (): Promise<SettingType[]> => {
	// Get game settings (order by is needed, since Postgres doesn't promise any row order without it)
	const rows = (await sql`
		select setting, setting_id, setting_name, setting_handle, type, name, description, is_default
		from settings
		order by sort_order
	`) as SettingRowType[];

	// Settings array storage
	const settings: SettingType[] = [];

	// Build settings data
	rows.forEach((row) => {
		// If setting does not exist, add it (settings keep the order of their first value)
		let setting = settings.find((item) => item.id === row.setting);
		if (!setting) {
			setting = {
				id: row.setting,
				name: row.setting_name,
				type: row.type,
				values: [],
			};
			settings.push(setting);
		}

		// Then add values
		setting.values.push({
			handle: row.setting_handle,
			id: row.setting_id,
			name: row.name,
			description: row.description,
			isDefault: row.is_default,
		});
	});

	return settings;
};
