import clsx from 'clsx';
import styles from './Spinner.module.scss';

export type SpinnerTone = 'ink' | 'accent' | 'light';

type SpinnerProps = {
	size?: 'sm' | 'md';
	tone?: SpinnerTone;
	className?: string;
};

export const Spinner = ({size = 'md', tone = 'ink', className}: SpinnerProps) => (
	<span aria-hidden="true" className={clsx(styles.spinner, styles[size], styles[tone], className)} />
);
