export interface Coordinates {
	lat: number;
	lon: number;
}

/** A place found by the geocoding search. */
export interface Place extends Coordinates {
	name: string;
	state?: string;
	country: string;
}

export interface WeatherCondition {
	id: number;
	description: string;
	icon: string;
}

/** A city in the "Elsewhere right now" collage. */
export interface CitySummary {
	id: number;
	name: string;
	/** Shift from UTC in seconds. */
	timezone: number;
	coord: Coordinates;
	temp: number;
	weather: WeatherCondition;
}

/** Current conditions for the selected city. */
export interface CurrentConditions {
	id: number;
	name: string;
	country: string;
	coord: Coordinates;
	/** Shift from UTC in seconds. */
	timezone: number;
	description: string;
	icon: string;
	temp: number;
	humidity: number;
	pressure: number;
	/** Metres per second. */
	windSpeed: number;
	sunrise: number;
	sunset: number;
	airQuality: number | null;
	photo: string;
}

/** One 3-hour step of the forecast. */
export interface ForecastSlot {
	/** Unix time, seconds. */
	dt: number;
	temp: number;
	humidity: number;
	pressure: number;
	windSpeed: number;
	weather: WeatherCondition;
}

export interface DailyForecast {
	/** Local calendar date of the city, YYYY-MM-DD. */
	date: string;
	day: ForecastSlot;
	night: ForecastSlot | null;
}

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
