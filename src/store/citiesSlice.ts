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

export const loadCities = createAsyncThunk(
	'cities/load',
	async () => {
		const results = await Promise.allSettled(DEFAULT_CITY_IDS.map((id) => getCitySummary(id)));
		const cities = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
		if (!cities.length) throw new Error('No cities loaded');
		return cities;
	},
	{
		condition: (_, {getState}) => {
			const {status} = (getState() as RootState).cities;
			return status === 'idle' || status === 'failed';
		},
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
