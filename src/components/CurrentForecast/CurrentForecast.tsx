import React, {useMemo, useState} from 'react';
import classNames from 'classnames';
import {AIR_QUALITY_LABELS} from '../../config';
import {useNow} from '../../hooks/useNow';
import {useAppDispatch, useAppSelector} from '../../store';
import {loadForecast, selectForecast} from '../../store/forecastSlice';
import {getDailyForecast, getHourlyForecast} from '../../utils/forecast';
import {formatLocalTime} from '../../utils/time';
import {formatTemp, toKmPerHour} from '../../utils/units';
import DailyList from '../DailyList/DailyList';
import HourlyStrip from '../HourlyStrip/HourlyStrip';
import Loader from '../Loader/Loader';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './CurrentForecast.scss';

const CurrentForecast = () => {
	const dispatch = useAppDispatch();
	const {current, list, status, error, lastRequest} = useAppSelector(selectForecast);
	const now = useNow();
	// The photo that finished loading; compared with the current one, so a new city fades its photo in again.
	const [loadedPhoto, setLoadedPhoto] = useState<string | null>(null);

	const timezone = current?.timezone ?? 0;
	const days = useMemo(() => getDailyForecast(list, timezone, now), [list, timezone, now]);
	const hours = useMemo(() => (current ? getHourlyForecast(current, list, now) : []), [current, list, now]);

	if (!current) {
		if (status === 'failed') {
			return (
				<section className="hero hero--placeholder">
					<div className="hero__failure" role="alert">
						<p>{error}</p>
						{lastRequest && (
							<button type="button" className="hero__retry" onClick={() => dispatch(loadForecast(lastRequest))}>
								Try again
							</button>
						)}
					</div>
				</section>
			);
		}
		return (
			<section className="hero hero--placeholder" aria-busy="true">
				<Loader label="Loading the forecast…" />
			</section>
		);
	}

	const isUpdating = status === 'loading';
	const isPhotoLoaded = loadedPhoto === current.photo;
	const airQuality = current.airQuality ? AIR_QUALITY_LABELS[current.airQuality] : undefined;

	const facts = [
		{label: 'Humidity', value: `${Math.round(current.humidity)}%`},
		{label: 'Wind', value: `${toKmPerHour(current.windSpeed)} km/h`},
		{label: 'Pressure', value: `${Math.round(current.pressure)} hPa`},
		...(airQuality ? [{label: 'Air', value: airQuality}] : []),
		{label: 'Sunrise', value: formatLocalTime(current.sunrise, timezone)},
		{label: 'Sunset', value: formatLocalTime(current.sunset, timezone)},
	];

	return (
		<div className={classNames('current', {'is-updating': isUpdating})} aria-busy={isUpdating}>
			<section className="hero" aria-labelledby="current-city">
				<div className={classNames('hero__photo', {'is-loaded': isPhotoLoaded})}>
					<img
						key={current.photo}
						src={current.photo}
						alt=""
						onLoad={() => setLoadedPhoto(current.photo)}
						onError={() => setLoadedPhoto(current.photo)}
					/>
				</div>
				{!isPhotoLoaded && <span className="hero__loading"><Loader label="Loading photo" /></span>}
				{error && <p className="hero__error" role="alert">{error}</p>}

				<div className="hero__head">
					<h1 className="hero__city" id="current-city">
						{current.name}
						{current.country && <sup>{current.country}</sup>}
					</h1>
					<div className="hero__now">
						<p className="hero__temp">
							{formatTemp(current.temp)}
							<span className="visually-hidden">C</span>
						</p>
						<p className="hero__desc">
							<WeatherIcon code={current.icon} size="md" />
							<span className="hero__desc-text">{current.description}</span>
						</p>
					</div>
				</div>

				<dl className="hero__strip">
					{facts.map((fact) => (
						<div key={fact.label} className="hero__fact">
							<dt>{fact.label}</dt>
							<dd>{fact.value}</dd>
						</div>
					))}
				</dl>
			</section>

			<HourlyStrip points={hours} timezone={timezone} />
			{days.length > 0 && <DailyList items={days} />}
		</div>
	);
};

export default CurrentForecast;
