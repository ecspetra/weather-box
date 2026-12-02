import type {ButtonHTMLAttributes} from 'react';
import clsx from 'clsx';
import styles from './Button.module.scss';

export type ButtonVariant = 'dark' | 'light' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'icon';

type ButtonStyleOptions = {
	variant?: ButtonVariant;
	size?: ButtonSize;
	className?: string;
};

export const buttonClassName = ({variant = 'dark', size = 'md', className}: ButtonStyleOptions = {}) =>
	clsx(styles.button, styles[variant], styles[size], className);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & Omit<ButtonStyleOptions, 'className'>;

export const Button = ({variant, size, className, type = 'button', ...props}: ButtonProps) => (
	<button type={type} className={buttonClassName({variant, size, className})} {...props} />
);
