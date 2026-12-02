import {type ReactNode, useId} from 'react';
import clsx from 'clsx';
import styles from './Section.module.scss';

type SectionProps = {
	title: string;
	children: ReactNode;
	className?: string;
};

export const Section = ({title, children, className}: SectionProps) => {
	const titleId = useId();

	return (
		<section aria-labelledby={titleId} className={clsx(styles.section, className)}>
			<h2 id={titleId} className={styles.title}>
				{title}
			</h2>
			{children}
		</section>
	);
};
