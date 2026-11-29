import {useEffect, useState} from 'react';
import {searchPlaces} from '../api/openWeather';
import {Place} from '../types';

export type SearchStatus = 'idle' | 'loading' | 'done' | 'error';

const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 300;

/** Debounced city search: one request after the visitor pauses typing; stale requests are cancelled. */
export const useCitySearch = (query: string) => {
	const [results, setResults] = useState<Place[]>([]);
	const [status, setStatus] = useState<SearchStatus>('idle');
	const trimmed = query.trim();

	useEffect(() => {
		if (trimmed.length < MIN_QUERY_LENGTH) {
			setResults([]);
			setStatus('idle');
			return;
		}

		setStatus('loading');
		const controller = new AbortController();
		const timer = window.setTimeout(() => {
			searchPlaces(trimmed, controller.signal)
				.then((places) => {
					setResults(places);
					setStatus('done');
				})
				.catch(() => {
					if (!controller.signal.aborted) setStatus('error');
				});
		}, DEBOUNCE_MS);

		return () => {
			window.clearTimeout(timer);
			controller.abort();
		};
	}, [trimmed]);

	return {results, status, isActive: trimmed.length >= MIN_QUERY_LENGTH};
};
