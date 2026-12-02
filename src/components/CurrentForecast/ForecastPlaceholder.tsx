import {ErrorMessage, Loader} from '../ui';
import styles from './ForecastPlaceholder.module.scss';

type ForecastPlaceholderProps = {
	error: string | null;
	onRetry?: () => void;
};

export const ForecastPlaceholder = ({error, onRetry}: ForecastPlaceholderProps) => (
	<section aria-busy={!error} className={styles.placeholder}>
		{error ? (
			<ErrorMessage message={error} onRetry={onRetry} className={styles.error} />
		) : (
			<Loader label="Loading the forecast…" />
		)}
	</section>
);
