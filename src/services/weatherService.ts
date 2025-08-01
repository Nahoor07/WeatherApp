// services/weatherService.js
import axios from 'axios';

const WEATHER_API_KEY = '6beabfd938fce6b7c240b4a5fe2ad4c5';

export const fetchWeather = async (lat: any, lon: any) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          lat,
          lon,
          units: 'metric',
          appid: WEATHER_API_KEY,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Weather API error:', error);
    throw error;
  }
};

export const fetchWeeklyForecast = async (lat: number, lon: number) => {
  try {
    const response = await axios.get(
      'https://api.open-meteo.com/v1/forecast',
      {
        params: {
          latitude: lat,
          longitude: lon,
          daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
          timezone: 'auto',
        },
      }
    );


    return response.data.daily;
  } catch (error) {
    console.error('Weekly Forecast API error:', error);
    throw error;
  }
};



export const fetchCoordsFromCity = async (city) => {
  const res = await axios.get(
    `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${WEATHER_API_KEY}`
  );
  if (!res.data || res.data.length === 0) throw new Error('City not found');
  const { lat, lon, name, country } = res.data[0];
  return { lat, lon, location: `${name}, ${country}` };
};

export const fetchWeatherByCoords = async (lat, lon) => {
  const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
    params: {
      lat,
      lon,
      units: 'metric',
      appid: WEATHER_API_KEY,
    },
  });



  return res.data;
};
