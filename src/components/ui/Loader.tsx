import clsx from 'clsx';
import {Spinner} from './Spinner';
import styles from './Loader.module.scss';

type LoaderProps = {
	label?: string;
	tone?: 'dark' | 'light';
	className?: string;
};

export const Loader = ({label = 'Loading', tone = 'dark', className}: LoaderProps) => (
	<span role="status" className={clsx(styles.loader, styles[tone], className)}>
		<Spinner tone={tone === 'light' ? 'light' : 'ink'} />
		<span>{label}</span>
	</span>
);
