import React, {FC} from 'react';
import classNames from 'classnames';
import {Player} from '@lottiefiles/react-lottie-player';
import {WEATHER_ICONS} from '../../assets/weather-icons';
import './WeatherIcon.scss';

type WeatherIconProps = {
	code: string;
	size?: 'sm' | 'md' | 'lg';
	tone?: 'bare' | 'square';
	className?: string;
};

const WeatherIcon: FC<WeatherIconProps> = ({code, size = 'md', tone = 'bare', className}) => {
	const animation = WEATHER_ICONS[code];

	return (
		<span className={classNames('weather-icon', `weather-icon--${size}`, `weather-icon--${tone}`, className)} aria-hidden="true">
			{animation && <Player src={animation} className="player" loop autoplay />}
		</span>
	);
};

export default WeatherIcon;
