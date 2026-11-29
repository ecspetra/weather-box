import React, {FC} from 'react';
import classNames from 'classnames';
import {DailyForecast} from '../../types';
import {formatShortDate, formatWeekday} from '../../utils/time';
import {formatTemp, toKmPerHour} from '../../utils/units';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './DailyList.scss';

type DailyListProps = {
	items: DailyForecast[];
};

const WindIcon = () => (
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path d="M2 6h8a2 2 0 1 0-2-2M2 10h10a2 2 0 1 1-2 2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
	</svg>
);

const DropIcon = () => (
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path d="M8 2.5S4 7 4 9.5a4 4 0 0 0 8 0C12 7 8 2.5 8 2.5z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
	</svg>
);

/** Each day as a card split in two: the day reading on top, the night in a capsule below. */
const DailyList: FC<DailyListProps> = ({items}) => (
	<section className="daily" aria-labelledby="daily-title">
		<h2 className="section-title" id="daily-title">The days ahead</h2>
		<ul className="daily__list">
			{items.map(({date, day, night}, idx) => {
				const humidity = Math.round(day.humidity);
				return (
					<li key={date} className={classNames('daily__card', {'is-feature': idx === 0})}>
						<div className="daily__day">
							<div className="daily__head">
								<span className="daily__weekday">{formatWeekday(date)}</span>
								<span className="daily__date">{formatShortDate(date)}</span>
							</div>
							<div className="daily__reading">
								<span className="daily__temp">{formatTemp(day.temp)}</span>
								<WeatherIcon code={day.weather.icon} size="lg" />
							</div>
							<p className="daily__desc">{day.weather.description}</p>
							<p className="daily__humidity">
								<DropIcon />
								<span className="daily__meter" aria-hidden="true"><span style={{width: `${humidity}%`}} /></span>
								<span><span className="visually-hidden">Humidity </span>{humidity}%</span>
							</p>
						</div>
						<div className="daily__night">
							<span className="daily__night-label">Night</span>
							{night ? (
								<>
									<WeatherIcon code={night.weather.icon} size="sm" />
									<span className="daily__night-temp">{formatTemp(night.temp)}</span>
								</>
							) : (
								<span className="daily__night-temp" aria-label="No data">—</span>
							)}
							<span className="daily__wind">
								<WindIcon />
								<span className="visually-hidden">Wind </span>
								{toKmPerHour(day.windSpeed)} km/h
							</span>
						</div>
					</li>
				);
			})}
		</ul>
	</section>
);

export default DailyList;
