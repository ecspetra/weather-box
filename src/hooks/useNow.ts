import {useEffect, useState} from 'react';
import {nowInSeconds} from '../utils/time';

const MINUTE_MS = 60 * 1000;

export const useNow = () => {
	const [now, setNow] = useState(nowInSeconds);

	useEffect(() => {
		let timer: number;
		const tick = () => {
			setNow(nowInSeconds());
			timer = window.setTimeout(tick, MINUTE_MS - (Date.now() % MINUTE_MS));
		};
		timer = window.setTimeout(tick, MINUTE_MS - (Date.now() % MINUTE_MS));
		return () => window.clearTimeout(timer);
	}, []);

	return now;
};
