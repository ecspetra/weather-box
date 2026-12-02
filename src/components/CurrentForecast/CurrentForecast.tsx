import {useMemo} from 'react';
import clsx from 'clsx';
import {useNow} from '../../hooks/useNow';
import {useAppSelector} from '../../store';
import {selectForecast} from '../../store/forecastSlice';
import {getDailyForecast, getHourlyForecast} from '../../utils/forecast';
import {DailyList} from '../DailyList/DailyList';
import {HourlyStrip} from '../HourlyStrip/HourlyStrip';
import {ForecastPlaceholder} from './ForecastPlaceholder';
import {Hero} from './Hero';
import styles from './CurrentForecast.module.scss';

type CurrentForecastProps = {
	onRetry?: () => void;
};

export const CurrentForecast = ({onRetry}: CurrentForecastProps) => {
	const {current, list, status, error} = useAppSelector(selectForecast);
	const now = useNow();

	const timezone = current?.timezone ?? 0;
	const days = useMemo(() => getDailyForecast(list, timezone, now), [list, timezone, now]);
	const hours = useMemo(() => (current ? getHourlyForecast(current, list, now) : []), [current, list, now]);

	if (!current) {
		return <ForecastPlaceholder error={status === 'failed' ? error : null} onRetry={onRetry} />;
	}

	const isUpdating = status === 'loading';

	return (
		<div
			aria-busy={isUpdating}
			className={clsx(styles.current, isUpdating && styles.updating)}
		>
			<Hero current={current} error={error} onRetry={onRetry} />
			<HourlyStrip points={hours} timezone={timezone} />
			{days.length > 0 && <DailyList items={days} />}
		</div>
	);
};
