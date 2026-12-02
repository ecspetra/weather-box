import {useEffect, useMemo} from 'react';
import clsx from 'clsx';
import {useNow} from '../../hooks/useNow';
import {useAppDispatch, useAppSelector} from '../../store';
import {loadCities, selectCities} from '../../store/citiesSlice';
import {Coordinates} from '../../types';
import {distributeIntoColumns} from '../../utils/collage';
import {ErrorMessage, Loader, Section} from '../ui';
import {CityCard} from './CityCard';
import styles from './CityList.module.scss';

type CityListProps = {
	onSelectCity: (coords: Coordinates) => void;
};

const COLUMN_COUNT = 3;

const ROW_WEIGHTS = [
	[1.5, 1, 1.2],
	[1, 1.6, 1.1],
	[1.25, 0.9, 1.55],
];

const rowWeight = (column: number, row: number) => {
	const weights = ROW_WEIGHTS[column % ROW_WEIGHTS.length];
	return weights[row % weights.length];
};

export const CityList = ({onSelectCity}: CityListProps) => {
	const dispatch = useAppDispatch();
	const {status, items} = useAppSelector(selectCities);
	const now = useNow();

	useEffect(() => {
		dispatch(loadCities());
	}, [dispatch]);

	const columns = useMemo(
		() => distributeIntoColumns(items.map((city, order) => ({city, order})), COLUMN_COUNT),
		[items],
	);

	if (status === 'failed') {
		return (
			<ErrorMessage
				message="Other cities are unavailable right now."
				onRetry={() => dispatch(loadCities())}
				className={styles.status}
			/>
		);
	}

	if (status !== 'succeeded') {
		return (
			<div className={styles.status}>
				<Loader label="Loading other cities" />
			</div>
		);
	}

	const hasWideCard = items.length % 2 === 1;

	return (
		<Section title="Elsewhere right now" className={styles.cities}>
			<div className={styles.collage}>
				{columns.map((column, columnIdx) => (
					<ul key={columnIdx} className={styles.column}>
						{column.map(({city, order}, rowIdx) => {
							const isWide = hasWideCard && order === items.length - 1;
							return (
								<li
									key={city.id}
									style={{order, flexGrow: rowWeight(columnIdx, rowIdx)}}
									className={clsx(styles.item, isWide && styles.wide)}
								>
									<CityCard
										city={city}
										now={now}
										onSelect={onSelectCity}
										className={clsx(styles.card, isWide && styles.wideCard)}
									/>
								</li>
							);
						})}
					</ul>
				))}
			</div>
		</Section>
	);
};
