import React, {useCallback, useEffect} from 'react';
import {useUserLocation} from '../../hooks/useUserLocation';
import {useAppDispatch} from '../../store';
import {loadCities} from '../../store/citiesSlice';
import {loadForecast} from '../../store/forecastSlice';
import {Coordinates} from '../../types';
import CityList from '../CityList/CityList';
import CurrentForecast from '../CurrentForecast/CurrentForecast';
import Header from '../Header/Header';
import Notice from '../Notice/Notice';

const App = () => {
	const dispatch = useAppDispatch();

	const showForecast = useCallback((coords: Coordinates) => {
		dispatch(loadForecast(coords));
	}, [dispatch]);

	const {message, locate, dismissMessage} = useUserLocation(showForecast);

	useEffect(() => {
		dispatch(loadCities());
	}, [dispatch]);

	return (
		<div className="app">
			<a className="skip-link" href="#forecast">Skip to forecast</a>

			<div className="app__overlay">
				<Header onLocate={locate} onSelectPlace={showForecast} />
				{message && <Notice message={message} onDismiss={dismissMessage} />}
			</div>

			<main id="forecast" className="app__main">
				<CurrentForecast />
				<CityList onSelectCity={showForecast} />
			</main>

			<footer className="footer">
				<p className="footer__title">Weather for every city, at a glance.</p>
			</footer>
		</div>
	);
};

export default App;
