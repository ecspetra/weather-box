import {CurrentConditions} from '../types';
import {areaUnder, smoothPath, toSvgId} from './chart';
import {distributeIntoColumns} from './collage';
import {getConditionFacts, getHourlyHighlights, HourlyPoint} from './forecast';
import {formatPercent, formatPressure, formatTemp, formatWind} from './units';

const point = (temp: number, isNow = false): HourlyPoint => ({dt: temp, temp, description: '', icon: '', isNow});

describe('units', () => {
	it('formats readings for display', () => {
		expect(formatTemp(-0.4)).toBe('0°');
		expect(formatTemp(12.6)).toBe('13°');
		expect(formatPercent(48.5)).toBe('49%');
		expect(formatWind(5)).toBe('18 km/h');
		expect(formatPressure(1012.7)).toBe('1013 hPa');
	});
});

describe('distributeIntoColumns', () => {
	it('deals items round-robin', () => {
		expect(distributeIntoColumns([1, 2, 3, 4, 5], 3)).toEqual([[1, 4], [2, 5], [3]]);
	});
});

describe('chart helpers', () => {
	it('draws a curve through every point and closes the area on the baseline', () => {
		const points = [[0, 10], [100, 20], [200, 5]] as const;
		const curve = smoothPath(points);
		expect(curve.startsWith('M 0 10')).toBe(true);
		expect(curve.endsWith('200 5')).toBe(true);
		expect(areaUnder(curve, points, 160)).toBe(`${curve} L 200 160 L 0 160 Z`);
		expect(areaUnder('', [], 160)).toBe('');
	});

	it('turns React ids into safe SVG ids', () => {
		expect(toSvgId(':r1:')).toBe('r1');
	});
});

describe('getHourlyHighlights', () => {
	it('marks now, the high and the low', () => {
		expect(getHourlyHighlights([point(5, true), point(9), point(2), point(4)])).toEqual(['now', 'max', 'min', null]);
	});

	it('lets now take precedence over an extreme', () => {
		expect(getHourlyHighlights([point(9, true), point(4), point(1)])).toEqual(['now', null, 'min']);
	});
});

describe('getConditionFacts', () => {
	const current = {
		humidity: 71.2,
		windSpeed: 3,
		pressure: 1009,
		airQuality: 2,
		sunrise: 0,
		sunset: 12 * 3600,
		timezone: 3600,
	} as CurrentConditions;

	it('lists the readings in order', () => {
		expect(getConditionFacts(current)).toEqual([
			{label: 'Humidity', value: '71%'},
			{label: 'Wind', value: '11 km/h'},
			{label: 'Pressure', value: '1009 hPa'},
			{label: 'Air', value: 'Fair'},
			{label: 'Sunrise', value: '01:00'},
			{label: 'Sunset', value: '13:00'},
		]);
	});

	it('leaves air quality out when it is unknown', () => {
		expect(getConditionFacts({...current, airQuality: null}).map((fact) => fact.label)).not.toContain('Air');
	});
});
