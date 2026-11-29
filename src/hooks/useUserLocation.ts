import {useCallback, useEffect, useRef, useState} from 'react';
import {DEFAULT_LOCATION} from '../config';
import {Coordinates} from '../types';

/** If the visitor neither allows nor blocks location, the default city shows after this long. */
const PROMPT_FALLBACK_MS = 8000;

const GEOLOCATION_OPTIONS: PositionOptions = {timeout: 10000, maximumAge: 10 * 60 * 1000};

/**
 * Asks for the visitor's position on mount and on `locate()`, and passes it to `onLocation`.
 * When the position is unavailable it falls back to the default city (only if nothing is shown yet)
 * and sets a message explaining why.
 */
export const useUserLocation = (onLocation: (coords: Coordinates) => void) => {
	const [message, setMessage] = useState('');
	const hasLocation = useRef(false);
	const onLocationRef = useRef(onLocation);

	useEffect(() => {
		onLocationRef.current = onLocation;
	}, [onLocation]);

	const show = useCallback((coords: Coordinates) => {
		hasLocation.current = true;
		onLocationRef.current(coords);
	}, []);

	const fallBack = useCallback((reason: string) => {
		if (hasLocation.current) {
			// A city is already on screen: keep it and only explain.
			setMessage(`${reason} Search for a city above.`);
			return;
		}
		show(DEFAULT_LOCATION);
		setMessage(`${reason} We’re showing ${DEFAULT_LOCATION.name} for now. Search for your city above.`);
	}, [show]);

	const locate = useCallback(() => {
		if (!('geolocation' in navigator)) {
			fallBack('Your browser can’t share its location.');
			return;
		}
		navigator.geolocation.getCurrentPosition(
			({coords: {latitude, longitude}}) => {
				setMessage('');
				show({lat: latitude, lon: longitude});
			},
			(error) => fallBack(error.code === error.PERMISSION_DENIED
				? 'Location access is off. Allow it in your browser settings to see your local weather.'
				: 'We couldn’t find your location.'),
			GEOLOCATION_OPTIONS,
		);
	}, [fallBack, show]);

	useEffect(() => {
		locate();
		const timer = window.setTimeout(() => {
			if (!hasLocation.current) fallBack('Still waiting for your location.');
		}, PROMPT_FALLBACK_MS);
		return () => window.clearTimeout(timer);
	}, [locate, fallBack]);

	const dismissMessage = useCallback(() => setMessage(''), []);

	return {message, locate, dismissMessage};
};
