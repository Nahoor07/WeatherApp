import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import colors from '../constants/colors'
import WeeklyForecastItem from './WeeklyForecastItem'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import { fetchWeeklyForecast } from '../services/weatherService'
import AsyncStorage from '@react-native-async-storage/async-storage'



const WEEKLY_CACHE_KEY = 'cached_weekly_forecast';

const WeeklyForecast = () => {

  const [weeklyItems, setWeeklyItems] = useState<any>([]);

  const latitude = useSelector((state: RootState) => state.location.latitude);
  const longitude = useSelector((state: RootState) => state.location.longitude);

  const showFallback = useSelector((state: RootState) => state.weatherLocation.showWeatherFallback);


  console.log("showFallback", showFallback)



  useEffect(() => {
    const getWeeklyData = async () => {
      try {
        const cached = await AsyncStorage.getItem(WEEKLY_CACHE_KEY);
        if (cached) {
          setWeeklyItems(JSON.parse(cached));
          console.log('Loaded cached weekly forecast');
        }

        if (latitude && longitude) {
          console.log("location fetching", latitude, longitude);
          const data = await fetchWeeklyForecast(latitude, longitude);
          console.log("daily data", data);

          const formatted = data.time.map((date: any, index: number) => ({
            date,
            maxTemp: data.temperature_2m_max[index],
            minTemp: data.temperature_2m_min[index],
            precipitation: data.precipitation_sum[index],
          }));

          setWeeklyItems(formatted);
          await AsyncStorage.setItem(WEEKLY_CACHE_KEY, JSON.stringify(formatted));
        }
      } catch (error) {
        console.error('Failed to load weekly forecast', error);
      }
    };

    getWeeklyData();
  }, [latitude, longitude]);



  return (
    <ScrollView contentContainerStyle={{ paddingBottom: '10%' }}>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Weekly Forecast</Text>
          <View style={styles.shadowLine} />
        </View>

        <View style={styles.rowContainer}>
          {showFallback ? (
            <Text style={{ textAlign: 'center', marginTop: 20, color: 'gray' }}>
              No forecast to show. Please enable location services.
            </Text>
          ) : (
            <FlatList
              data={weeklyItems}
              keyExtractor={(item) => item?.date}
              horizontal
              renderItem={({ item }) => <WeeklyForecastItem data={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              showsHorizontalScrollIndicator={false}
            />
          )}

        </View>


      </View>
    </ScrollView>
  )
}

export default WeeklyForecast

const styles = StyleSheet.create({

  titleContainer: {

    position: 'relative',
    paddingHorizontal: 10,
    paddingBottom: 10,

  },
  title: {
    fontFamily: 'SFPRODISPLAYBOLD',
    color: colors.labelColor,
    fontSize: 16,
    paddingHorizontal: 10,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: "#47364F"


  },
  shadowLine: {
    position: 'absolute',
    bottom: 9,
    left: 10,
    right: 10,
    height: 1,
    backgroundColor: '#C991DD',
    opacity: 0.5,
    borderRadius: 2,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
  }
})