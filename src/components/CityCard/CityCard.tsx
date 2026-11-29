import React, {FC, useEffect, useState} from 'react';
import classNames from 'classnames';
import {getCityPhoto} from '../../api/unsplash';
import {CitySummary, Coordinates} from '../../types';
import {formatLocalTime} from '../../utils/time';
import {formatTemp} from '../../utils/units';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './CityCard.scss';

type CityCardProps = {
	city: CitySummary;
	now: number;
	onSelect: (coords: Coordinates) => void;
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Postcard: the photo sits inset in a frame, the reading runs underneath. */
const CityCard: FC<CityCardProps> = ({city, now, onSelect}) => {
	const [photo, setPhoto] = useState<string | null>(null);
	const [isPhotoLoaded, setIsPhotoLoaded] = useState(false);
	const localTime = formatLocalTime(now, city.timezone);

	useEffect(() => {
		let isCurrent = true;
		getCityPhoto(city.name, 'card').then((src) => {
			if (isCurrent) setPhoto(src);
		});
		return () => {
			isCurrent = false;
		};
	}, [city.name]);

	const handleClick = () => {
		window.scrollTo({top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth'});
		onSelect(city.coord);
	};

	return (
		<button
			type="button"
			className="city-card"
			onClick={handleClick}
			aria-label={`${city.name}: ${formatTemp(city.temp)}C, ${city.weather.description}, local time ${localTime}. Open forecast`}
		>
			<span className="city-card__frame">
				<span className={classNames('city-card__photo', {'is-loaded': isPhotoLoaded})}>
					{photo && (
						<img
							src={photo}
							alt=""
							loading="lazy"
							decoding="async"
							onLoad={() => setIsPhotoLoaded(true)}
							onError={() => setIsPhotoLoaded(true)}
						/>
					)}
				</span>
				<span className="city-card__time">{localTime} local</span>
				<span className="city-card__go" aria-hidden="true">
					<svg viewBox="0 0 16 16">
						<path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</span>
			</span>
			<span className="city-card__row">
				<WeatherIcon code={city.weather.icon} size="md" tone="square" className="city-card__icon" />
				<span className="city-card__text">
					<span className="city-card__name">{city.name}</span>
					<span className="city-card__desc">{city.weather.description}</span>
				</span>
				<span className="city-card__temp">{formatTemp(city.temp)}</span>
			</span>
		</button>
	);
};

export default CityCard;
