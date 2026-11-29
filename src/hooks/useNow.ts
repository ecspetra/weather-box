import {useEffect, useState} from 'react';
import {nowInSeconds} from '../utils/time';

export const useNow = () => {
	const [now, setNow] = useState(nowInSeconds);

	useEffect(() => {
		const timer = window.setInterval(() => setNow(nowInSeconds()), 60 * 1000);
		return () => window.clearInterval(timer);
	}, []);

	return now;
};
