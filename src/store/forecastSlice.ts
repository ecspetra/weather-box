import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getAirQuality, getCurrentWeather, getForecast, toCondition} from '../api/openWeather';
import {getCityPhoto} from '../api/unsplash';
import {Coordinates, CurrentConditions, ForecastSlot, RequestStatus} from '../types';
import type {RootState} from './index';

interface ForecastState {
	status: RequestStatus;
	error: string | null;
	current: CurrentConditions | null;
	list: ForecastSlot[];
	requestId: string | null;
	lastRequest: Coordinates | null;
}

const initialState: ForecastState = {
	status: 'idle',
	error: null,
	current: null,
	list: [],
	requestId: null,
	lastRequest: null,
};

const LOAD_ERROR = 'We couldn’t load the forecast for that place. Check your connection or try another city.';

export const loadForecast = createAsyncThunk('forecast/load', async (coords: Coordinates, {signal}) => {
	const [forecast, current, airQuality] = await Promise.all([
		getForecast(coords, signal),
		getCurrentWeather(coords, signal),
		getAirQuality(coords, signal).catch(() => null),
	]);
	const photo = await getCityPhoto(forecast.city.name, 'hero');
	const {description, icon} = toCondition(current.weather);

	const conditions: CurrentConditions = {
		id: forecast.city.id,
		name: forecast.city.name,
		country: forecast.city.country,
		coord: forecast.city.coord,
		timezone: forecast.city.timezone,
		description,
		icon,
		temp: current.main.temp,
		humidity: current.main.humidity,
		pressure: current.main.pressure,
		windSpeed: current.wind.speed,
		sunrise: current.sys.sunrise ?? forecast.city.sunrise,
		sunset: current.sys.sunset ?? forecast.city.sunset,
		airQuality,
		photo,
	};
	return {current: conditions, list: forecast.list};
});

const forecastSlice = createSlice({
	name: 'forecast',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(loadForecast.pending, (state, action) => {
				state.status = 'loading';
				state.error = null;
				state.requestId = action.meta.requestId;
				state.lastRequest = action.meta.arg;
			})
			.addCase(loadForecast.fulfilled, (state, action) => {
				if (state.requestId !== action.meta.requestId) return;
				state.status = 'succeeded';
				state.current = action.payload.current;
				state.list = action.payload.list;
			})
			.addCase(loadForecast.rejected, (state, action) => {
				if (state.requestId !== action.meta.requestId || action.meta.aborted) return;
				state.status = 'failed';
				state.error = LOAD_ERROR;
			});
	},
});

export const selectForecast = (state: RootState) => state.forecast;
export const selectIsForecastLoading = (state: RootState) => state.forecast.status === 'loading';

export default forecastSlice.reducer;
