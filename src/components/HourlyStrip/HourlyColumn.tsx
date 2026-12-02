import clsx from 'clsx';
import {HourlyHighlight, HourlyPoint} from '../../utils/forecast';
import {formatLocalTime} from '../../utils/time';
import {formatTemp} from '../../utils/units';
import {WeatherIcon} from '../ui';
import {PLOT_GAP, PLOT_HEIGHT} from './geometry';
import styles from './HourlyColumn.module.scss';

type HourlyColumnProps = {
	point: HourlyPoint;
	y: number;
	highlight: HourlyHighlight;
	timezone: number;
};

const HIGHLIGHT_PREFIX: Partial<Record<NonNullable<HourlyHighlight>, string>> = {
	max: 'High ',
	min: 'Low ',
};

export const HourlyColumn = ({point, y, highlight, timezone}: HourlyColumnProps) => {
	const top = `${(y / PLOT_HEIGHT) * 100}%`;
	const temp = formatTemp(point.temp);
	const prefix = highlight ? HIGHLIGHT_PREFIX[highlight] : undefined;

	return (
		<li className={clsx(styles.column, highlight && styles.highlighted, point.isNow && styles.now)}>
			<WeatherIcon code={point.icon} framed />
			<span aria-hidden="true" className={styles.plot} style={{height: PLOT_HEIGHT, marginTop: PLOT_GAP}}>
				<span className={styles.cross} />
				<span className={styles.label} style={{top}}>
					{prefix && <span className={styles.prefix}>{prefix}</span>}
					{temp}
				</span>
				<span className={styles.dot} style={{top}} />
				<span className={styles.tip}>
					<span className={styles.tipTemp}>{temp}</span> {point.description}
				</span>
			</span>
			<span className={styles.time}>{point.isNow ? 'Now' : formatLocalTime(point.dt, timezone)}</span>
			<span className="visually-hidden">
				{temp}, {point.description}
			</span>
		</li>
	);
};
