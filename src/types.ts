export interface Coordinates {
	lat: number;
	lon: number;
}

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

export interface CitySummary {
	id: number;
	name: string;
	timezone: number;
	coord: Coordinates;
	temp: number;
	weather: WeatherCondition;
}

export interface CurrentConditions {
	id: number;
	name: string;
	country: string;
	coord: Coordinates;
	timezone: number;
	description: string;
	icon: string;
	temp: number;
	humidity: number;
	pressure: number;
	windSpeed: number;
	sunrise: number;
	sunset: number;
	airQuality: number | null;
	photo: string;
}

export interface ForecastSlot {
	dt: number;
	temp: number;
	humidity: number;
	pressure: number;
	windSpeed: number;
	weather: WeatherCondition;
}

export interface DailyForecast {
	date: string;
	day: ForecastSlot;
	night: ForecastSlot | null;
}

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
