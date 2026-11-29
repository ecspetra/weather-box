import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getCitySummary} from '../api/openWeather';
import {DEFAULT_CITY_IDS} from '../config';
import {CitySummary, RequestStatus} from '../types';
import type {RootState} from './index';

interface CitiesState {
	status: RequestStatus;
	items: CitySummary[];
}

const initialState: CitiesState = {
	status: 'idle',
	items: [],
};

/** Weather for the default cities; a city that fails to load is skipped, not the whole list. */
export const loadCities = createAsyncThunk(
	'cities/load',
	async () => {
		const results = await Promise.allSettled(DEFAULT_CITY_IDS.map((id) => getCitySummary(id)));
		const cities = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
		if (!cities.length) throw new Error('No cities loaded');
		return cities;
	},
	{
		// Load once per visit, also under StrictMode's double effects.
		condition: (_, {getState}) => (getState() as RootState).cities.status === 'idle',
	},
);

const citiesSlice = createSlice({
	name: 'cities',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(loadCities.pending, (state) => {
				state.status = 'loading';
			})
			.addCase(loadCities.fulfilled, (state, action) => {
				state.status = 'succeeded';
				state.items = action.payload;
			})
			.addCase(loadCities.rejected, (state) => {
				state.status = 'failed';
			});
	},
});

export const selectCities = (state: RootState) => state.cities;

export default citiesSlice.reducer;
