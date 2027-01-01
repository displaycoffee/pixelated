/* Styles */
import './styles/forms.scss';

/* Packages */
import type { Route } from 'next';
import Link from 'next/link';

/* Scripts */
import type {
	ButtonProps,
	ButtonLinkProps,
	DescriptionProps,
	ErrorFieldProps,
	FormProps,
	FormActionsProps,
	FormFieldProps,
	FormFieldDetailsProps,
	InputProps,
	RequiredProps,
	SelectProps,
} from './scripts/forms-types';
import { forms } from './scripts/forms';
import { context } from '@/context/scripts/context';

/* Components */
import { Alert } from '@/components/alert/Alert';
import { FieldClose } from './FormsClient';
import { Icon } from '@/components/icons/Icons';
import { PixelFrame } from '@/components/pixels/Pixels';

export const Button = (props: ButtonProps) => {
	const { children, className: propClassName, hideLabel = false, label, size = 'md', type = 'button', variant = 'primary', ...rest } = props;
	const isLg = size == 'lg';
	const isButtonFrame = !(variant == 'link' || variant == 'unstyled');
	const buttonClass = variant != 'unstyled' && variant != 'link' ? 'button ' : '';
	const variantClass = variant == 'link' ? `button-${variant} button-unstyled a` : `button-${variant}`;
	const className = forms.build.className(
		`${buttonClass}${variantClass}${isButtonFrame && isLg ? ' button-lg' : ''}`,
		propClassName,
		rest?.disabled,
		true,
	);

	// Button attributes
	const buttonAttributes = {
		className: className,
		'aria-label': hideLabel ? label : undefined,
		type: type,
	};

	// Button content
	const buttonContent = (
		<>
			{children}
			{hideLabel ? null : <span className="button-label">{label}</span>}
		</>
	);

	return isButtonFrame ? (
		<PixelFrame {...buttonAttributes} size={isLg ? 4 : 2} tag={'button'} {...rest}>
			{buttonContent}
		</PixelFrame>
	) : (
		<button {...buttonAttributes} {...rest}>
			{buttonContent}
		</button>
	);
};

export const ButtonLink = (props: ButtonLinkProps) => {
	const { children, className: propClassName, hideLabel = false, label, url, variant = 'primary', ...rest } = props;
	const buttonClass = variant != 'unstyled' && variant != 'link' ? 'button ' : '';
	const variantClass = variant == 'link' ? `button-${variant} button-unstyled a` : `button-${variant}`;
	const className = forms.build.className(`${buttonClass}${variantClass}`, propClassName, false, true);
	const link = forms.get.link(url, context.variables.site.url);
	const isExternal = link.type === 'external';
	const newTabNote = ' (opens in a new tab)';

	// Button attributes
	// Note: aria-label replaces the content, so it carries the new tab note when the label is hidden
	const buttonAttributes = {
		className: className,
		'aria-label': hideLabel ? `${label}${isExternal ? newTabNote : ''}` : undefined,
	};

	// Button content
	const buttonContent = (
		<>
			{children}
			{hideLabel ? null : <span className="button-label">{label}</span>}
			{isExternal && !hideLabel ? <span className="sr-only">{newTabNote}</span> : null}
		</>
	);

	return link.type === 'internal' ? (
		<Link {...buttonAttributes} href={link.url as Route} {...rest}>
			{buttonContent}
		</Link>
	) : isExternal ? (
		<a {...buttonAttributes} href={link.url} target="_blank" rel="noreferrer" {...rest}>
			{buttonContent}
		</a>
	) : (
		<a {...buttonAttributes} href={link.url} {...rest}>
			{buttonContent}
		</a>
	);
};

export const Form = (props: FormProps) => {
	const { children, className: propClassName, hasMarginTrim = true, ...rest } = props;
	const formClass = hasMarginTrim ? `form margin-trim` : `form`;
	const className = forms.build.className(formClass, propClassName);

	return (
		<form className={className} {...rest}>
			{children}
		</form>
	);
};

export const FormActions = (props: FormActionsProps) => {
	const { children, className: propClassName } = props;
	const className = forms.build.className(`form-actions`, propClassName);

	return <div className={className}>{children}</div>;
};

export const FormField = (props: FormFieldProps) => {
	const { children, hideLabel, id, isChoice = false, label, required } = props;
	const className = forms.build.className(`form-field`, props?.className);

	// Create elements for form field
	const Tag = isChoice ? 'fieldset' : 'div';
	const Label = isChoice ? 'span' : 'label';

	// Determine attributes for label
	const labelAttributes = {
		className: `label${!hideLabel && !isChoice ? ' pointer' : ''}${hideLabel ? ' sr-only' : ''}`,
		htmlFor: isChoice ? undefined : id,
	};

	return (
		<Tag className={className}>
			{isChoice ? <legend className="sr-only">{label}</legend> : null}

			{hideLabel ? (
				isChoice ? null : (
					<Label {...labelAttributes}>{label}</Label>
				)
			) : (
				<div className="form-field-label">
					<Label {...labelAttributes} aria-hidden={isChoice ? 'true' : undefined}>
						{label}
						<Required isRequired={required ?? false} />
					</Label>
				</div>
			)}

			<div className="form-field-control">{children}</div>
		</Tag>
	);
};

export const Input = (props: InputProps) => {
	const {
		className: propClassName,
		description = '',
		error = '',
		hasClose = false,
		hideLabel = false,
		id,
		label,
		required = false,
		type = 'text',
		...rest
	} = props;
	const freeformFields = ['email', 'number', 'password', 'search', 'tel', 'text', 'url'];
	const inputClass = `input input-${type}${freeformFields.includes(type) ? ' input-freeform' : ''}`;
	const className = forms.build.className(inputClass, propClassName, rest?.disabled);
	const { descriptionId, errorId } = forms.get.ids({ description, error, id });

	// Form field attributes
	const formFieldAttributes = forms.build.formFieldAttributes({ hideLabel, id, label, required });

	// Input attributes
	const inputAttributes = forms.build.fieldAttributes(id, className, descriptionId, error, errorId, required);

	return (
		<FormField {...formFieldAttributes}>
			<PixelFrame className={'input-wrapper'} size={2}>
				<FieldClose defaultValue={rest.defaultValue} hasClose={hasClose} value={rest.value}>
					<input {...inputAttributes} type={type} {...rest} />
				</FieldClose>
			</PixelFrame>
			<FormFieldDetails description={description} descriptionId={descriptionId} error={error} errorId={errorId} />
		</FormField>
	);
};

export const Select = (props: SelectProps) => {
	const { children, className: propClassName, description = '', error = '', hideLabel = false, icon, id, label, required = false, ...rest } = props;
	const className = forms.build.className(`select`, propClassName, rest?.disabled, true);
	const { descriptionId, errorId } = forms.get.ids({ description, error, id });

	// Form field attributes
	const formFieldAttributes = forms.build.formFieldAttributes({ hideLabel, id, label, required });

	// Select attributes
	const selectAttributes = forms.build.fieldAttributes(id, className, descriptionId, error, errorId, required);

	return (
		<FormField {...formFieldAttributes}>
			<PixelFrame className={'select-wrapper'} size={2}>
				<select {...selectAttributes} {...rest}>
					{children}
				</select>
				<Icon name={icon ?? 'chevron-down'} />
			</PixelFrame>
			<FormFieldDetails description={description} descriptionId={descriptionId} error={error} errorId={errorId} />
		</FormField>
	);
};

/* Components for forms only; not exported */
const Description = (props: DescriptionProps) => {
	const { description, id } = props;

	return description ? (
		<div id={id} className="form-description">
			{description}
		</div>
	) : null;
};

const ErrorField = (props: ErrorFieldProps) => {
	const { error, id } = props;

	return error ? (
		<Alert id={id} type={'warning'}>
			{error}
		</Alert>
	) : null;
};

const FormFieldDetails = (props: FormFieldDetailsProps) => {
	const { description, descriptionId, error, errorId } = props;

	return (
		<>
			<Description description={description} id={descriptionId} />
			<ErrorField error={error} id={errorId} />
		</>
	);
};

const Required = (props: RequiredProps) => {
	const { isRequired } = props;

	return isRequired ? (
		<span className="form-required" aria-hidden="true">
			*
		</span>
	) : null;
};
