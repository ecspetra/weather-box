import {type CSSProperties, useId, useMemo} from 'react';
import {areaUnder, type Point, smoothPath, toSvgId} from '../../utils/chart';
import {getHourlyHighlights, HourlyPoint} from '../../utils/forecast';
import {Section} from '../ui';
import {COLUMN_UNITS, createTempScale, PLOT_HEIGHT, PLOT_OFFSET} from './geometry';
import {HourlyColumn} from './HourlyColumn';
import styles from './HourlyStrip.module.scss';

type HourlyStripProps = {
	points: HourlyPoint[];
	timezone: number;
};

export const HourlyStrip = ({points, timezone}: HourlyStripProps) => {
	const gradientId = toSvgId(useId());

	const chart = useMemo(() => {
		const scale = createTempScale(points.map((point) => point.temp));
		const ys = points.map((point) => scale(point.temp));
		const coords = ys.map((y, idx): Point => [(idx + 0.5) * COLUMN_UNITS, y]);
		const curve = smoothPath(coords);
		return {ys, curve, area: areaUnder(curve, coords, PLOT_HEIGHT), highlights: getHourlyHighlights(points)};
	}, [points]);

	if (points.length < 2) return null;

	return (
		<Section title="The next 24 hours">
			<div
				role="region"
				tabIndex={0}
				aria-label="Hourly forecast, scrolls sideways"
				className={styles.card}
			>
				<div className={styles.chart} style={{'--columns': points.length} as CSSProperties}>
					<svg
						viewBox={`0 0 ${points.length * COLUMN_UNITS} ${PLOT_HEIGHT}`}
						preserveAspectRatio="none"
						aria-hidden="true"
						focusable="false"
						style={{top: PLOT_OFFSET, height: PLOT_HEIGHT}}
						className={styles.svg}
					>
						<defs>
							<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1" className={styles.gradient}>
								<stop offset="0" stopColor="currentColor" stopOpacity={0.45} />
								<stop offset="1" stopColor="currentColor" stopOpacity={0} />
							</linearGradient>
						</defs>
						<path d={chart.area} fill={`url(#${gradientId})`} />
						<path
							d={chart.curve}
							vectorEffect="non-scaling-stroke"
							className={styles.line}
						/>
					</svg>
					<ol className={styles.columns}>
						{points.map((point, idx) => (
							<HourlyColumn
								key={point.dt}
								point={point}
								y={chart.ys[idx]}
								highlight={chart.highlights[idx]}
								timezone={timezone}
							/>
						))}
					</ol>
				</div>
			</div>
		</Section>
	);
};
