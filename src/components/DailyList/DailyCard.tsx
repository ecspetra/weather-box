import clsx from 'clsx';
import {DailyForecast} from '../../types';
import {formatShortDate, formatWeekday} from '../../utils/time';
import {formatPercent, formatTemp, formatWind} from '../../utils/units';
import {DropIcon, WeatherIcon, WindIcon} from '../ui';
import styles from './DailyCard.module.scss';

export type DailyCardTone = 'plain' | 'feature';

type DailyCardProps = {
	forecast: DailyForecast;
	tone?: DailyCardTone;
	className?: string;
};

export const DailyCard = ({forecast: {date, day, night}, tone = 'plain', className}: DailyCardProps) => {
	const humidity = Math.round(day.humidity);

	return (
		<li className={clsx(styles.card, tone === 'feature' && styles.feature, className)}>
			<div className={styles.day}>
				<div className={styles.head}>
					<span className={styles.weekday}>{formatWeekday(date)}</span>
					<span className={styles.date}>{formatShortDate(date)}</span>
				</div>
				<div className={styles.reading}>
					<span className={styles.temp}>{formatTemp(day.temp)}</span>
					<WeatherIcon code={day.weather.icon} size="lg" />
				</div>
				<p className={styles.description}>{day.weather.description}</p>
				<p className={styles.humidity}>
					<DropIcon size={14} />
					<span aria-hidden="true" className={styles.meter}>
						<span className={styles.meterFill} style={{width: `${humidity}%`}} />
					</span>
					<span>
						<span className="visually-hidden">Humidity </span>
						{formatPercent(humidity)}
					</span>
				</p>
			</div>
			<div className={styles.night}>
				<span className={styles.nightLabel}>Night</span>
				{night ? (
					<>
						<WeatherIcon code={night.weather.icon} size="sm" />
						<span className={styles.nightTemp}>{formatTemp(night.temp)}</span>
					</>
				) : (
					<span className={styles.nightTemp} aria-label="No data">
						—
					</span>
				)}
				<span className={styles.wind}>
					<WindIcon size={14} />
					<span className="visually-hidden">Wind </span>
					{formatWind(day.windSpeed)}
				</span>
			</div>
		</li>
	);
};
