import {useCallback, useRef} from 'react';
import {useAppDispatch, useAppSelector} from '../store';
import {loadForecast, selectForecast} from '../store/forecastSlice';
import {Coordinates} from '../types';

export const useForecastRequest = () => {
	const dispatch = useAppDispatch();
	const {lastRequest} = useAppSelector(selectForecast);
	const inFlight = useRef<{abort: () => void} | null>(null);

	const request = useCallback(
		(coords: Coordinates) => {
			inFlight.current?.abort();
			inFlight.current = dispatch(loadForecast(coords));
		},
		[dispatch],
	);

	const retry = useCallback(() => {
		if (lastRequest) request(lastRequest);
	}, [lastRequest, request]);

	return {request, retry: lastRequest ? retry : undefined};
};
