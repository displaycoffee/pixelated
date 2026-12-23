/* Packages */
import type {
	AnchorHTMLAttributes,
	ButtonHTMLAttributes,
	FormHTMLAttributes,
	InputHTMLAttributes,
	ReactNode,
	Ref,
	SelectHTMLAttributes,
} from 'react';
import type { Route } from 'next';

/* Shared field concerns for form controls with a label / error / required state */
type Field = {
	className?: string;
	description?: string;
	error?: ReactNode;
	hideLabel?: boolean;
	id: string;
	label: string;
	required?: boolean;
};

/* Type definitions */
type Button = {
	children?: ReactNode;
	className?: string;
	hideLabel?: boolean;
	isCircle?: boolean;
	label: string;
	ref?: Ref<HTMLButtonElement>;
	type?: 'button' | 'reset' | 'submit';
	variant?: 'link' | 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'unstyled';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'style' | 'type' | 'variant'>;

type ButtonLink = {
	children?: ReactNode;
	className?: string;
	hideLabel?: boolean;
	label: string;
	ref?: Ref<HTMLAnchorElement>;
	url: Route;
	variant?: 'link' | 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'unstyled';
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href' | 'variant'>;

type ButtonScroll = Omit<Button, 'onClick' | 'type' | 'variant'> & {
	offset?: number;
	target: string;
};

type Description = {
	description?: string;
	id?: string;
};

type ErrorField = {
	error?: ReactNode;
	id?: string;
};

type Form = {
	children: ReactNode;
	className?: string;
	hasMarginTrim?: boolean;
} & Omit<FormHTMLAttributes<HTMLFormElement>, 'children' | 'className'>;

type FormActions = {
	children: ReactNode;
	className?: string;
};

type FormField = {
	children: ReactNode;
	className?: string;
	hideLabel?: boolean;
	id: string;
	isChoice?: boolean;
	label: string;
	required?: boolean;
};

type FormFieldDetails = {
	description?: string;
	descriptionId?: string;
	error?: ReactNode;
	errorId?: string;
};

type FieldClose = {
	children: ReactNode;
	defaultValue?: InputHTMLAttributes<HTMLInputElement>['defaultValue'];
	hasClose: boolean;
	value?: InputHTMLAttributes<HTMLInputElement>['value'];
};

type Input = Field & {
	hasClose?: boolean;
	ref?: Ref<HTMLInputElement>;
	type?:
		| 'color'
		| 'date'
		| 'datetime-local'
		| 'email'
		| 'file'
		| 'month'
		| 'number'
		| 'password'
		| 'range'
		| 'search'
		| 'tel'
		| 'text'
		| 'time'
		| 'url'
		| 'week';
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'className' | 'required' | 'type'>;

type Required = {
	isRequired: boolean;
};

type Select = Field & {
	children: ReactNode;
	icon?: IconNameType;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'className' | 'required'>;

/* Export prop types */
export type ButtonProps = Button;

export type ButtonLinkProps = ButtonLink;

export type ButtonScrollProps = ButtonScroll;

export type DescriptionProps = Description;

export type ErrorFieldProps = ErrorField;

export type FormProps = Form;

export type FormActionsProps = FormActions;

export type FormFieldProps = FormField;

export type FieldCloseProps = FieldClose;

export type FormFieldDetailsProps = FormFieldDetails;

export type InputProps = Input;

export type RequiredProps = Required;

export type SelectProps = Select;
