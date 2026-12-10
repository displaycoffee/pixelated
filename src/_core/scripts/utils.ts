/* Packages */
import { utils as utilsShared, utilsBrowser as utilsBrowserShared } from '@displaycoffee/alexandria/utils';

/* Utils from @displaycoffee/alexandria (common), plus any custom scripts for this project */
export const utils: UtilsType = {
	...utilsShared,
	checkObject: (value: ObjectPrimitiveType | { [key: string]: ObjectPrimitiveType }) => {
		// Check if object as any length
		return value && Object.keys(value).length !== 0 ? true : false;
	},
};

export const utilsBrowser: UtilsBrowserType = {
	...utilsBrowserShared,
};
