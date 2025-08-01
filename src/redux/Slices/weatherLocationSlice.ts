import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WeatherLocationState {
  showWeatherFallback: boolean;
}

const initialState: WeatherLocationState = {
  showWeatherFallback: false,
};

const weatherLocationSlice = createSlice({
  name: 'weatherLocation',
  initialState,
  reducers: {
    setShowWeatherFallback(state, action: PayloadAction<boolean>) {
      state.showWeatherFallback = action.payload;
    },
  },
});

export const { setShowWeatherFallback } = weatherLocationSlice.actions;
export default weatherLocationSlice.reducer;
