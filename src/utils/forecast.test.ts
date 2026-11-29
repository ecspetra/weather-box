import {CurrentConditions, ForecastSlot} from '../types';
import {getDailyForecast, getHourlyForecast} from './forecast';
import {formatLocalTime, formatShortDate, formatWeekday, localDateKey} from './time';

const HOUR = 3600;
// 2026-11-28 00:00 UTC
const START = Date.UTC(2026, 10, 28) / 1000;

const slot = (dt: number, temp = 10): ForecastSlot => ({
	dt,
	temp,
	humidity: 50,
	pressure: 1000,
	windSpeed: 2,
	weather: {id: 800, description: 'clear sky', icon: '01d'},
});

/** Five days of 3-hour steps starting at midnight UTC, like OpenWeather's forecast. */
const fiveDays = () => Array.from({length: 40}, (_, i) => slot(START + i * 3 * HOUR, i));

describe('time helpers', () => {
	it('formats the wall clock of the city, not of the browser', () => {
		expect(formatLocalTime(START, 0)).toBe('00:00');
		expect(formatLocalTime(START, 9 * HOUR)).toBe('09:00');
		expect(formatLocalTime(START, -5 * HOUR)).toBe('19:00');
		expect(formatLocalTime(START, 5.5 * HOUR)).toBe('05:30');
	});

	it('gives the local date and its names', () => {
		expect(localDateKey(START, -1 * HOUR)).toBe('2026-11-27');
		expect(formatWeekday('2026-11-28')).toBe('Saturday');
		expect(formatShortDate('2026-11-28')).toBe('28 Nov');
	});
});

describe('getDailyForecast', () => {
	it.each([0, 1, -2, 4, 5.5, 9, -8, 13])('gives one entry per future day at UTC%+d', (offsetHours) => {
		const timezone = offsetHours * HOUR;
		const days = getDailyForecast(fiveDays(), timezone, START + HOUR);
		const dates = days.map((day) => day.date);

		expect(new Set(dates).size).toBe(dates.length);
		expect(dates).not.toContain(localDateKey(START + HOUR, timezone));
		days.forEach((day) => {
			const hour = Number(formatLocalTime(day.day.dt, timezone).slice(0, 2));
			expect(hour).toBeGreaterThanOrEqual(12);
			expect(hour).toBeLessThanOrEqual(16);
		});
	});

	it('takes the night from the early hours after the day', () => {
		const [first] = getDailyForecast(fiveDays(), 0, START);
		expect(first.date).toBe('2026-11-29');
		expect(formatLocalTime(first.day.dt, 0)).toBe('15:00');
		expect(first.night && formatLocalTime(first.night.dt, 0)).toBe('03:00');
		expect(first.night && localDateKey(first.night.dt, 0)).toBe('2026-11-30');
	});

	it('leaves the night empty when the forecast ends', () => {
		const days = getDailyForecast(fiveDays(), 0, START);
		expect(days[days.length - 1].night).toBeNull();
	});
});

describe('getHourlyForecast', () => {
	const current = {temp: 7, description: 'mist', icon: '50d'} as CurrentConditions;

	it('starts with the current conditions and adds the next steps', () => {
		const now = START + 4 * HOUR;
		const points = getHourlyForecast(current, fiveDays(), now);

		expect(points).toHaveLength(8);
		expect(points[0]).toMatchObject({dt: now, temp: 7, isNow: true});
		expect(points[1].dt).toBe(START + 6 * HOUR);
		expect(points.slice(1).every((point) => !point.isNow && point.dt > now)).toBe(true);
	});
});
