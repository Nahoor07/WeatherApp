
import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from './Slices/weatherSlice';
import locationReducer from './Slices/userLocationSlice';
import weatherLocationReducer from './Slices/weatherLocationSlice';



export const store = configureStore({
    reducer: {
        weather: weatherReducer,
        location: locationReducer,
         weatherLocation: weatherLocationReducer,
    },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;