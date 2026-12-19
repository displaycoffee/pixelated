/* Packages */
import type { SyntheticEvent } from 'react';
import type { UtilsType as UtilsSharedType, UtilsBrowserType as UtilsSharedBrowserType } from '@displaycoffee/alexandria/utils-types';
import type themeJson from '@/_core/tokens/theme.json';
import type { icons } from '@/_core/data/icons';

/* Type definitions */
type AppError = {
	error: Error & { digest?: string };
	retry: () => void;
};

type Events = SyntheticEvent | Event;

type FormState = {
	error: string | null;
	success: boolean;
};

type IconName = keyof typeof icons;

type ObjectString = {
	[key: string]: string;
};

type ObjectPrimitive = {
	[key: string]: Primitive;
};

type Primitive = string | number | boolean;

type Setting = {
	id: string;
	name: string;
	type: string;
	values: SettingValue[];
};

type SettingMap = {
	[key: string]: SettingValue;
};

type SettingRow = {
	description: string;
	is_default: boolean;
	name: string;
	setting: string;
	setting_id: number;
	setting_handle: string;
	setting_name: string;
	type: string;
};

type SettingValue = {
	description: string;
	handle: string;
	id: number;
	isDefault: boolean;
	name: string;
};

type Site = {
	name: string;
	description: string;
	url: string;
};

type Target = {
	name: string;
	src: string;
	hasTabindex: boolean;
	isScript: boolean;
};

type Theme = {
	breakpoints: (typeof themeJson)['breakpoint'];
	colors: (typeof themeJson)['color'];
};

type Utils = UtilsSharedType & {
	checkObject: (value: ObjectPrimitive | { [key: string]: ObjectPrimitive }) => boolean;
};

type UtilsBrowser = UtilsSharedBrowserType;

type Variables = {
	paths: {
		basename: string;
	};
	site: Site;
};

declare global {
	// Declare global types
	type EventsType = Events;

	type FormStateType = FormState;

	type IconNameType = IconName;

	type ObjectStringType = ObjectString;

	type ObjectPrimitiveType = ObjectPrimitive;

	type SettingType = Setting;

	type SettingMapType = SettingMap;

	type SettingRowType = SettingRow;

	type SettingValueType = SettingValue;

	type SiteType = Site;

	type TargetType = Target;

	type ThemeType = Theme;

	type UtilsType = Utils;

	type UtilsBrowserType = UtilsBrowser;

	type VariablesType = Variables;

	// Declare global prop types
	type AppErrorProps = AppError;

	type ObjectPrimitiveProps = ObjectPrimitive;
}

/* Export global types */
export {};

/* Declare global module types */
declare module 'react' {
	interface CSSProperties {
		[key: `--${string}`]: string | number; // CSS custom properties, e.g. style={{ '--pixel-size': '4px' }}
	}
}
