import {useEffect, useState} from 'react';
import clsx from 'clsx';
import {getCityPhoto} from '../../api/unsplash';
import {useImageLoad} from '../../hooks/useImageLoad';
import {CitySummary, Coordinates} from '../../types';
import {scrollToTop} from '../../utils/motion';
import {formatLocalTime} from '../../utils/time';
import {formatTemp} from '../../utils/units';
import {ArrowRightIcon, WeatherIcon} from '../ui';
import styles from './CityCard.module.scss';

type CityCardProps = {
	city: CitySummary;
	now: number;
	onSelect: (coords: Coordinates) => void;
	className?: string;
};

const useCityPhoto = (city: string) => {
	const [photo, setPhoto] = useState<string | null>(null);

	useEffect(() => {
		let isCurrent = true;
		getCityPhoto(city, 'card').then((src) => {
			if (isCurrent) setPhoto(src);
		});
		return () => {
			isCurrent = false;
		};
	}, [city]);

	return photo;
};

export const CityCard = ({city, now, onSelect, className}: CityCardProps) => {
	const photo = useCityPhoto(city.name);
	const {isLoaded, imageProps} = useImageLoad(photo);
	const localTime = formatLocalTime(now, city.timezone);
	const temp = formatTemp(city.temp);

	const handleClick = () => {
		scrollToTop();
		onSelect(city.coord);
	};

	return (
		<button
			type="button"
			onClick={handleClick}
			aria-label={`${city.name}: ${temp}C, ${city.weather.description}, local time ${localTime}. Open forecast`}
			className={clsx(styles.card, className)}
		>
			<span className={styles.frame}>
				{photo && (
					<img
						src={photo}
						alt=""
						loading="lazy"
						decoding="async"
						{...imageProps}
						className={clsx(styles.photo, isLoaded && styles.loaded)}
					/>
				)}
				<span className={styles.time}>{localTime} local</span>
				<span aria-hidden="true" className={styles.go}>
					<ArrowRightIcon size={15} />
				</span>
			</span>
			<span className={styles.row}>
				<WeatherIcon code={city.weather.icon} framed className={styles.icon} />
				<span className={styles.text}>
					<span className={styles.name}>{city.name}</span>
					<span className={styles.description}>{city.weather.description}</span>
				</span>
				<span className={styles.temp}>{temp}</span>
			</span>
		</button>
	);
};
