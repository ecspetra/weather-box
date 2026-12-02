import {DailyForecast} from '../../types';
import {Section} from '../ui';
import {DailyCard} from './DailyCard';
import styles from './DailyList.module.scss';

type DailyListProps = {
	items: DailyForecast[];
};

export const DailyList = ({items}: DailyListProps) => (
	<Section title="The days ahead">
		<ul className={styles.list}>
			{items.map((item, idx) => (
				<DailyCard
					key={item.date}
					forecast={item}
					tone={idx === 0 ? 'feature' : 'plain'}
					className={styles.item}
				/>
			))}
		</ul>
	</Section>
);
