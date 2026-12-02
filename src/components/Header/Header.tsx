import {useAppSelector} from '../../store';
import {selectIsForecastLoading} from '../../store/forecastSlice';
import {Coordinates} from '../../types';
import {Button, buttonClassName, LocateIcon} from '../ui';
import {CitySearch} from './CitySearch';
import styles from './Header.module.scss';

type HeaderProps = {
	onLocate: () => void;
	onSelectPlace: (coords: Coordinates) => void;
};

export const Header = ({onLocate, onSelectPlace}: HeaderProps) => {
	const isForecastLoading = useAppSelector(selectIsForecastLoading);

	return (
		<header className={styles.header}>
			<a href="./" className={buttonClassName({className: styles.logo})}>
				WeatherBox
			</a>

			<CitySearch onSelect={onSelectPlace} isBusy={isForecastLoading} className={styles.search} />

			<Button variant="light" onClick={onLocate} aria-label="Show weather for my location" className={styles.locate}>
				<LocateIcon />
				<span className={styles.locateLabel}>My location</span>
			</Button>
		</header>
	);
};
