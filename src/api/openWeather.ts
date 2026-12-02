import {OPENWEATHER_API_KEY, OPENWEATHER_URL} from '../config';
import {CitySummary, Coordinates, ForecastSlot, Place, WeatherCondition} from '../types';
import {getJson} from './http';

interface RawMain {
	temp: number;
	humidity: number;
	pressure: number;
}

interface RawCurrent {
	id: number;
	name: string;
	dt: number;
	timezone: number;
	coord: Coordinates;
	main: RawMain;
	weather: WeatherCondition[];
	wind: {speed: number};
	sys: {country: string; sunrise: number; sunset: number};
}

interface RawForecast {
	city: {id: number; name: string; country: string; coord: Coordinates; timezone: number; sunrise: number; sunset: number};
	list: Array<{dt: number; main: RawMain; weather: WeatherCondition[]; wind: {speed: number}}>;
}

interface RawAirPollution {
	list: Array<{main: {aqi: number}}>;
}

const buildUrl = (path: string, params: Readonly<Record<string, string | number>>) => {
	const url = new URL(path, OPENWEATHER_URL);
	Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, String(value)));
	url.searchParams.set('appid', OPENWEATHER_API_KEY);
	return url;
};

const UNKNOWN_CONDITION: WeatherCondition = {id: 0, description: 'no data', icon: ''};

export const toCondition = (conditions: WeatherCondition[] | undefined): WeatherCondition => {
	const [first] = conditions ?? [];
	return first ? {id: first.id, description: first.description, icon: first.icon} : UNKNOWN_CONDITION;
};

const METRIC = {units: 'metric'} as const;

export const getCurrentWeather = (coords: Coordinates, signal?: AbortSignal) =>
	getJson<RawCurrent>(buildUrl('/data/2.5/weather', {...coords, ...METRIC}), {signal});

export const getForecast = async (coords: Coordinates, signal?: AbortSignal) => {
	const data = await getJson<RawForecast>(buildUrl('/data/2.5/forecast', {...coords, ...METRIC}), {signal});
	const list: ForecastSlot[] = data.list.map((item) => ({
		dt: item.dt,
		temp: item.main.temp,
		humidity: item.main.humidity,
		pressure: item.main.pressure,
		windSpeed: item.wind.speed,
		weather: toCondition(item.weather),
	}));
	return {city: data.city, list};
};

export const getAirQuality = async (coords: Coordinates, signal?: AbortSignal): Promise<number | null> => {
	const data = await getJson<RawAirPollution>(buildUrl('/data/2.5/air_pollution', {...coords}), {signal});
	return data.list[0]?.main.aqi ?? null;
};

export const getCitySummary = async (id: number, signal?: AbortSignal): Promise<CitySummary> => {
	const data = await getJson<RawCurrent>(buildUrl('/data/2.5/weather', {id, ...METRIC}), {signal});
	return {
		id: data.id,
		name: data.name,
		timezone: data.timezone,
		coord: data.coord,
		temp: data.main.temp,
		weather: toCondition(data.weather),
	};
};

export const searchPlaces = async (query: string, signal?: AbortSignal): Promise<Place[]> => {
	const data = await getJson<Place[]>(buildUrl('/geo/1.0/direct', {q: query, limit: 5}), {signal});
	const seen = new Set<string>();
	return data
		.map(({name, state, country, lat, lon}) => ({name, state, country, lat, lon}))
		.filter((place) => {
			const key = `${place.name}|${place.state ?? ''}|${place.country}`;
			if (seen.has(key)) return false;
			seen.add(key);
			return true;
		});
};
