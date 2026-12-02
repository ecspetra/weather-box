import clsx from 'clsx';
import {Button} from './Button';
import styles from './ErrorMessage.module.scss';

type ErrorMessageProps = {
	message: string;
	onRetry?: () => void;
	compact?: boolean;
	className?: string;
};

export const ErrorMessage = ({message, onRetry, compact = false, className}: ErrorMessageProps) => (
	<div role="alert" className={clsx(compact ? styles.compact : styles.stacked, className)}>
		<p>{message}</p>
		{onRetry && (
			<Button size={compact ? 'sm' : 'md'} onClick={onRetry}>
				Try again
			</Button>
		)}
	</div>
);
