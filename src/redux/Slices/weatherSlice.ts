
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  weatherData: null,
  loading: false,
  error: null,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setWeatherData(state, action) {
      state.weatherData = action.payload;
      state.error = null;
    },
    setWeatherLoading(state, action) {
      state.loading = action.payload;
    },
    setWeatherError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { setWeatherData, setWeatherLoading, setWeatherError } = weatherSlice.actions;
export default weatherSlice.reducer;
