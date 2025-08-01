// hooks/useWeeklyForecast.js
import { useEffect, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { fetchWeeklyForecast } from '../services/weatherService';

export const useWeeklyForecast = () => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          proceedCurrentPosition();
        } else {
          setError('Location permission denied');
          setLoading(false);
        }
      } else {
        proceedCurrentPosition(); // iOS
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const proceedCurrentPosition = () => {
     Geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    console.log('📍 Using live Location:', latitude, longitude);
                    const data = await fetchWeeklyForecast(latitude, longitude);
                    console.log("data of weekky api", data);
                  
                    setLoading(false)

                } catch (e) {
                    setLoading(false)
                    console.log("Error fetching location", e)

                }
            }, (e) => {
                console.log("Error Getting Current Position:", e);
            });
  };

  return { weeklyData, loading, error };
};
