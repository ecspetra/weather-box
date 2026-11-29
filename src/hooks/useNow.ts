import {useEffect, useState} from 'react';
import {nowInSeconds} from '../utils/time';

/** Current Unix time in seconds, refreshed every minute. */
export const useNow = () => {
	const [now, setNow] = useState(nowInSeconds);

	useEffect(() => {
		const timer = window.setInterval(() => setNow(nowInSeconds()), 60 * 1000);
		return () => window.clearInterval(timer);
	}, []);

	return now;
};
