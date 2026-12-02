import {ConditionFact} from '../../utils/forecast';
import styles from './FactStrip.module.scss';

type FactStripProps = {
	facts: ConditionFact[];
};

export const FactStrip = ({facts}: FactStripProps) => (
	<dl className={styles.strip}>
		{facts.map(({label, value}) => (
			<div key={label} className={styles.fact}>
				<dt className={styles.label}>{label}</dt>
				<dd className={styles.value}>{value}</dd>
			</div>
		))}
	</dl>
);
