export const OPENWEATHER_API_KEY = import.meta.env.REACT_APP_OPENWEATHER_API_KEY ?? '';
export const UNSPLASH_ACCESS_KEY = import.meta.env.REACT_APP_UNSPLASH_ACCESS_KEY ?? '';

export const OPENWEATHER_URL = 'https://api.openweathermap.org';
export const UNSPLASH_URL = 'https://api.unsplash.com';

export const DEFAULT_LOCATION = {name: 'London', lat: 51.50853, lon: -0.12574};

export const DEFAULT_CITY_IDS = [6167865, 5128581, 5368361, 3451190, 1850147, 2950158, 3117735, 2158177, 2643743];

export const AIR_QUALITY_LABELS: Record<number, string> = {
	1: 'Good',
	2: 'Fair',
	3: 'Moderate',
	4: 'Poor',
	5: 'Very poor',
};
