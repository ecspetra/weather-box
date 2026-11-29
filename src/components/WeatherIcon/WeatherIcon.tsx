import React, {FC} from 'react';
import classNames from 'classnames';
import {Player} from '@lottiefiles/react-lottie-player';
import {WEATHER_ICONS} from '../../assets/weather-icons';
import './WeatherIcon.scss';

type WeatherIconProps = {
	/** OpenWeather icon code, e.g. "01d". */
	code: string;
	/** sm 36px, md 52px, lg 72px. */
	size?: 'sm' | 'md' | 'lg';
	/** bare (default): the icon alone. square: on a dark rounded tile. */
	tone?: 'bare' | 'square';
	className?: string;
};

/** The animated Lottie weather icon; decorative, so the condition must also be given as text nearby. */
const WeatherIcon: FC<WeatherIconProps> = ({code, size = 'md', tone = 'bare', className}) => {
	const animation = WEATHER_ICONS[code];

	return (
		<span className={classNames('weather-icon', `weather-icon--${size}`, `weather-icon--${tone}`, className)} aria-hidden="true">
			{animation && <Player src={animation} className="player" loop autoplay />}
		</span>
	);
};

export default WeatherIcon;
