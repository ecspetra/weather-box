import {useForecastRequest} from '../../hooks/useForecastRequest';
import {useUserLocation} from '../../hooks/useUserLocation';
import {CityList} from '../CityList/CityList';
import {CurrentForecast} from '../CurrentForecast/CurrentForecast';
import {Header} from '../Header/Header';
import {Notice} from '../ui';
import styles from './App.module.scss';

export const App = () => {
	const {request, retry} = useForecastRequest();
	const {message, locate, dismissMessage} = useUserLocation(request);

	return (
		<div className={styles.app}>
			<a href="#forecast" className={styles.skipLink}>
				Skip to forecast
			</a>

			<div className={styles.overlay}>
				<Header onLocate={locate} onSelectPlace={request} />
				{message && <Notice message={message} onDismiss={dismissMessage} />}
			</div>

			<main id="forecast" className={styles.main}>
				<CurrentForecast onRetry={retry} />
				<CityList onSelectCity={request} />
			</main>

			<footer className={styles.footer}>
				<p className={styles.tagline}>Weather for every city, at a glance.</p>
			</footer>
		</div>
	);
};
