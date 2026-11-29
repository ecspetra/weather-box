import {CurrentConditions, DailyForecast, ForecastSlot} from '../types';
import {localDateKey, localHour} from './time';

const DAY_HOUR = 14;
const NIGHT_HOUR = 3;
/** With 3-hour steps every full day has a slot within 1.5 h of the target. */
const MAX_DISTANCE = 1.5;

const closestTo = (slots: ForecastSlot[], hour: number, timezone: number): ForecastSlot | null => {
	let best: ForecastSlot | null = null;
	let bestDistance = Infinity;
	for (const slot of slots) {
		const distance = Math.abs(localHour(slot.dt, timezone) - hour);
		if (distance <= MAX_DISTANCE && distance < bestDistance) {
			best = slot;
			bestDistance = distance;
		}
	}
	return best;
};

/**
 * Splits the 3-hour forecast into the coming days, in the city's local time:
 * the slot nearest 14:00 stands for the day, the slot nearest 03:00 the next morning for the night.
 * Today and days without an afternoon reading are left out.
 */
export const getDailyForecast = (list: ForecastSlot[], timezone: number, now: number): DailyForecast[] => {
	const today = localDateKey(now, timezone);
	const byDate = new Map<string, ForecastSlot[]>();
	[...list]
		.sort((a, b) => a.dt - b.dt)
		.forEach((slot) => {
			const key = localDateKey(slot.dt, timezone);
			byDate.set(key, [...(byDate.get(key) ?? []), slot]);
		});

	const dates = Array.from(byDate.keys());
	return dates.flatMap((date, idx) => {
		if (date <= today) return [];
		const day = closestTo(byDate.get(date) ?? [], DAY_HOUR, timezone);
		if (!day) return [];
		const nextDate = dates[idx + 1];
		const night = nextDate ? closestTo(byDate.get(nextDate) ?? [], NIGHT_HOUR, timezone) : null;
		return [{date, day, night}];
	});
};

export interface HourlyPoint {
	dt: number;
	temp: number;
	description: string;
	icon: string;
	isNow: boolean;
}

/** Current conditions first, then the next forecast steps: `count` points in all. */
export const getHourlyForecast = (current: CurrentConditions, list: ForecastSlot[], now: number, count = 8): HourlyPoint[] => [
	{dt: now, temp: current.temp, description: current.description, icon: current.icon, isNow: true},
	...list
		.filter((slot) => slot.dt > now)
		.slice(0, count - 1)
		.map((slot) => ({
			dt: slot.dt,
			temp: slot.temp,
			description: slot.weather.description,
			icon: slot.weather.icon,
			isNow: false,
		})),
];
