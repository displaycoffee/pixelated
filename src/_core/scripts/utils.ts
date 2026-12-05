/* Packages */
import { utils as utilsShared, utilsBrowser as utilsBrowserShared } from '@displaycoffee/burmecia/utils';

/* Utils from @displaycoffee/burmecia (common), plus any custom scripts for this project */
export const utils: UtilsType = {
	...utilsShared,
};

export const utilsBrowser: UtilsBrowserType = {
	...utilsBrowserShared,
};
