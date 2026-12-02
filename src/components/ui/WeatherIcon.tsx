import {memo} from 'react';
import clsx from 'clsx';
import {Player} from '@lottiefiles/react-lottie-player';
import {WEATHER_ICONS} from '../../assets/weather-icons';
import styles from './WeatherIcon.module.scss';

export type WeatherIconSize = 'sm' | 'md' | 'lg';

type WeatherIconProps = {
	code: string;
	size?: WeatherIconSize;
	framed?: boolean;
	className?: string;
};

export const WeatherIcon = memo(({code, size = 'md', framed = false, className}: WeatherIconProps) => {
	const animation = WEATHER_ICONS[code];

	return (
		<span aria-hidden="true" className={clsx(styles.icon, styles[size], framed && styles.framed, className)}>
			{animation && <Player src={animation} className={styles.player} loop autoplay />}
		</span>
	);
});

WeatherIcon.displayName = 'WeatherIcon';
