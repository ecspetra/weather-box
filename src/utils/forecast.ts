import {AIR_QUALITY_LABELS} from '../config';
import {CurrentConditions, DailyForecast, ForecastSlot} from '../types';
import {formatLocalTime, localDateKey, localHour} from './time';
import {formatPercent, formatPressure, formatWind} from './units';

const DAY_HOUR = 14;
const NIGHT_HOUR = 3;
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

export const getDailyForecast = (list: ForecastSlot[], timezone: number, now: number): DailyForecast[] => {
	const today = localDateKey(now, timezone);
	const byDate = new Map<string, ForecastSlot[]>();
	[...list]
		.sort((a, b) => a.dt - b.dt)
		.forEach((slot) => {
			const key = localDateKey(slot.dt, timezone);
			const slots = byDate.get(key);
			if (slots) slots.push(slot);
			else byDate.set(key, [slot]);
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

export type HourlyHighlight = 'now' | 'max' | 'min' | null;

export const getHourlyHighlights = (points: HourlyPoint[]): HourlyHighlight[] => {
	const temps = points.map((point) => point.temp);
	const maxIdx = temps.indexOf(Math.max(...temps));
	const minIdx = temps.indexOf(Math.min(...temps));
	return points.map((point, idx) => {
		if (point.isNow) return 'now';
		if (idx === maxIdx) return 'max';
		if (idx === minIdx) return 'min';
		return null;
	});
};

export interface ConditionFact {
	label: string;
	value: string;
}

export const getConditionFacts = (current: CurrentConditions): ConditionFact[] => {
	const airQuality = current.airQuality ? AIR_QUALITY_LABELS[current.airQuality] : undefined;
	return [
		{label: 'Humidity', value: formatPercent(current.humidity)},
		{label: 'Wind', value: formatWind(current.windSpeed)},
		{label: 'Pressure', value: formatPressure(current.pressure)},
		...(airQuality ? [{label: 'Air', value: airQuality}] : []),
		{label: 'Sunrise', value: formatLocalTime(current.sunrise, current.timezone)},
		{label: 'Sunset', value: formatLocalTime(current.sunset, current.timezone)},
	];
};
