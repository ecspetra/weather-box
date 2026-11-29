import React, {FC, useId} from 'react';
import classNames from 'classnames';
import {HourlyPoint} from '../../utils/forecast';
import {formatLocalTime} from '../../utils/time';
import {formatTemp} from '../../utils/units';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './HourlyStrip.scss';

type HourlyStripProps = {
	points: HourlyPoint[];
	timezone: number;
};

const COLUMN_WIDTH = 100;
const PLOT_HEIGHT = 160;
const PLOT_TOP = 40;
const PLOT_BOTTOM = 128;

/** Catmull-Rom spline through the points, drawn as cubic Béziers. */
const smoothPath = (points: Array<[number, number]>) =>
	points.map((point, i) => {
		if (i === 0) return `M ${point[0]} ${point[1]}`;
		const p0 = points[Math.max(i - 2, 0)];
		const p1 = points[i - 1];
		const p3 = points[Math.min(i + 1, points.length - 1)];
		const c1 = [p1[0] + (point[0] - p0[0]) / 6, p1[1] + (point[1] - p0[1]) / 6];
		const c2 = [point[0] - (p3[0] - p1[0]) / 6, point[1] - (p3[1] - p1[1]) / 6];
		return `C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${point[0]} ${point[1]}`;
	}).join(' ');

/**
 * The next 24 hours as a smooth temperature curve. Only now, the high and the low are
 * labelled at rest; every other hour shows its reading on hover.
 */
const HourlyStrip: FC<HourlyStripProps> = ({points, timezone}) => {
	const gradientId = useId();
	if (points.length < 2) return null;

	const temps = points.map((point) => point.temp);
	const min = Math.min(...temps);
	const max = Math.max(...temps);
	const range = max - min || 1;
	const y = (temp: number) => PLOT_BOTTOM - ((temp - min) / range) * (PLOT_BOTTOM - PLOT_TOP);
	const coords = points.map((point, idx): [number, number] => [(idx + 0.5) * COLUMN_WIDTH, y(point.temp)]);
	const curve = smoothPath(coords);
	const area = `${curve} L ${coords[coords.length - 1][0]} ${PLOT_HEIGHT} L ${coords[0][0]} ${PLOT_HEIGHT} Z`;
	const maxIdx = temps.indexOf(max);
	const minIdx = temps.indexOf(min);

	return (
		<section className="hourly" aria-labelledby="hourly-title">
			<h2 className="section-title" id="hourly-title">The next 24 hours</h2>
			<div className="hourly__card" tabIndex={0} aria-label="Hourly forecast, scrolls sideways">
				<div className="hourly__chart" style={{'--columns': points.length} as React.CSSProperties}>
					<svg
						className="hourly__svg"
						viewBox={`0 0 ${points.length * COLUMN_WIDTH} ${PLOT_HEIGHT}`}
						preserveAspectRatio="none"
						aria-hidden="true"
					>
						<defs>
							<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
								<stop offset="0" style={{stopColor: 'var(--slate)', stopOpacity: 0.45}} />
								<stop offset="1" style={{stopColor: 'var(--slate)', stopOpacity: 0}} />
							</linearGradient>
						</defs>
						<path d={area} fill={`url(#${gradientId})`} />
						<path className="hourly__line" d={curve} />
					</svg>
					<ol className="hourly__cols">
						{points.map((point, idx) => {
							const top = `${(y(point.temp) / PLOT_HEIGHT) * 100}%`;
							const kind = point.isNow ? 'now' : idx === maxIdx ? 'max' : idx === minIdx ? 'min' : null;
							const time = point.isNow ? 'Now' : formatLocalTime(point.dt, timezone);
							return (
								<li key={point.dt} className={classNames('hourly__col', kind && `is-${kind}`)}>
									<WeatherIcon code={point.icon} size="md" tone="square" />
									<span className="hourly__plot" aria-hidden="true">
										<span className="hourly__cross" />
										<span className="hourly__label" style={{top}}>
											{kind === 'max' && <i>High </i>}
											{kind === 'min' && <i>Low </i>}
											{formatTemp(point.temp)}
										</span>
										<span className="hourly__dot" style={{top}} />
										<span className="hourly__tip">
											<b>{formatTemp(point.temp)}</b> {point.description}
										</span>
									</span>
									<span className="hourly__time">{time}</span>
									<span className="visually-hidden">{formatTemp(point.temp)}, {point.description}</span>
								</li>
							);
						})}
					</ol>
				</div>
			</div>
		</section>
	);
};

export default HourlyStrip;
