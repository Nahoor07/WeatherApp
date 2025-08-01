// hooks/useWeather.js
import { useEffect, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { fetchWeather } from '../services/weatherService';
import { setWeatherData } from '../redux/Slices/weatherSlice';
import { useDispatch } from 'react-redux';
import { setLocation } from '../redux/Slices/userLocationSlice';



type WeatherData = {
    name: string;
    main: {
        temp: number;
        temp_min: number;
        temp_max: number;
    };
    weather: {
        description: string;
    }[];
};


export const useWeather = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        requestLocationPermission();
    }, []);

    const requestLocationPermission = async () => {
        console.log("i am requesting")
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
                );
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    proceedCurrentPosition();
                } else {
                    setError('Location permission denied');
                }
            } else {
                proceedCurrentPosition(); // iOS handled in Info.plist
            }
        } catch (err:any) {
            setError(err.message);
        }
    };

    const proceedCurrentPosition = () => {
        Geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    dispatch(setLocation({ latitude, longitude }));
                    console.log('📍 Using live Location:', latitude, longitude);
                    const data = await fetchWeather(latitude, longitude);
                    console.log("data of api", data);
                    dispatch(setWeatherData(data));
                    setWeather(data);
                    setLoading(false)

                } catch (e) {
                    setLoading(false)
                    console.log("Error fetching location", e)

                }
            }, (e) => {
                console.log("Error Getting Current Position:", e);
            });
    }

    return { weather, loading, error, refetch: proceedCurrentPosition, locationAccess:requestLocationPermission };
};
