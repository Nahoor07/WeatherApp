import { Dimensions, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import HomeWeather from '../component/HomeWeather';
import colors from '../constants/colors';
import { fetchWeeklyForecast } from '../services/weatherService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveToFavorites } from '../utils/favorites';


type DetailViewRouteProp = RouteProp<{
    DetailView: { weatherItem: any };
}, 'DetailView'>;


const DetailViewPage = () => {
    const route = useRoute<DetailViewRouteProp>();
    const { weatherItem } = route.params;
    const navigation = useNavigation();
    const [weeklyItems, setWeeklyItems] = useState<any>([]);
    const [isFavorite, setIsFavorite] = useState(false);


    console.log("weater detail view ", weatherItem)

    let backgroundImage = require('../assets/images/backgroundHome.png');

    if (weatherItem) {
        const { dt, sys, weather: weatherDetails } = weatherItem;

        const description = weatherDetails?.[0]?.description?.toLowerCase() || '';

        if (dt >= sys.sunrise && dt < sys.sunset) {
            backgroundImage = require('../assets/images/sunBackground.jpg');
        }

        if (
            description.includes('cloud') ||
            description.includes('overcast')
        ) {
            backgroundImage = require('../assets/images/cloudy.jpg');
        }

        if (
            description.includes('rain') ||
            description.includes('drizzle') ||
            description.includes('thunderstorm')
        ) {
            backgroundImage = require('../assets/images/darkCloud.png');
        }
    }



    useEffect(() => {
        const getWeeklyData = async () => {
            const latitude = weatherItem?.coord?.lat ?? "";
            const longitude = weatherItem?.coord?.lon ?? "";
            const cacheKey = `forecast_${latitude}_${longitude}`;

            try {
                const cachedData = await AsyncStorage.getItem(cacheKey);
                if (cachedData) {
                    const parsed = JSON.parse(cachedData);
                    setWeeklyItems(parsed);
                    console.log("Loaded from cache immediately", parsed);
                }

                const data = await fetchWeeklyForecast(latitude, longitude);
                console.log("Fresh forecast data", data);

                const formatted = data.time.map((date: any, index: number) => ({
                    date,
                    maxTemp: data.temperature_2m_max[index],
                    minTemp: data.temperature_2m_min[index],
                    precipitation: data.precipitation_sum[index],
                }));

                setWeeklyItems(formatted);
                await AsyncStorage.setItem(cacheKey, JSON.stringify(formatted));
            } catch (error) {
                console.error("Error fetching weekly data or caching it", error);
            }
        };

        getWeeklyData();
    }, [weatherItem?.coord?.lat, weatherItem?.coord?.lon]);


    useEffect(() => {
        const checkIfFavorite = async () => {
            try {
                const existing = await AsyncStorage.getItem('favorites');
                const parsed = existing ? JSON.parse(existing) : [];

                const exists = parsed.some((item: any) =>
                    item.weatherItem.coord.lat === weatherItem.coord.lat &&
                    item.weatherItem.coord.lon === weatherItem.coord.lon
                );

                setIsFavorite(exists);
            } catch (err) {
                console.error('Error checking favorites:', err);
            }
        };

        if (weatherItem?.coord?.lat && weatherItem?.coord?.lon) {
            checkIfFavorite();
        }
    }, [weatherItem]);


    return (
        <ImageBackground
            source={backgroundImage}
            style={styles.background}
            resizeMode='cover'

        >
            <TouchableOpacity
                onPress={async () => {
                    if (!isFavorite) {
                        await saveToFavorites('favorites', {
                            weatherItem,
                            weeklyItems,
                            timestamp: new Date().toISOString(),
                        });
                        setIsFavorite(true);
                    }
                }}
            >
                <FontAwesome
                    name={isFavorite ? "star" : "star-o"}
                    size={30}
                    color={isFavorite ? "#FFFFFF" : colors.labelColor}
                    style={styles.iconStyle}
                />
            </TouchableOpacity>


            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={30} color={colors.labelColor} />
                </TouchableOpacity>
                <Text style={styles.title}>Search</Text>

            </View>
            <View style={styles.centerContainer} >

                <HomeWeather weatherItem={weatherItem} />


                <View style={styles.card}>

                    <View style={styles.rowContainer}>
                        {weeklyItems.map((item: { date: string | number | Date; precipitation: number; maxTemp: number; minTemp: number; }, index: any) => {
                            const dayName = new Date(item?.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                            });

                            const dateObj = new Date(item?.date);
                            const hour = dateObj.getHours();
                            const isDaytime = hour >= 6 && hour < 18;

                            let icon;
                            if (item?.precipitation > 10) {
                                icon = isDaytime
                                    ? require('../assets/images/weather/sun.png')
                                    : require('../assets/images/weather/Moon_rain.png');
                            } else if (item?.precipitation > 0) {
                                icon = isDaytime
                                    ? require('../assets/images/weather/Suncloudrain.png')
                                    : require('../assets/images/weather/Moon_wind.png');
                            } else {
                                icon = require('../assets/images/weather/sun.png');
                            }

                            return (
                                <View key={`row-${index}`} style={styles.row}>
                                    {/* Day Column */}
                                    <Text style={styles.dayText}>{dayName}</Text>

                                    {/* Weather Icon + Temperatures */}
                                    <View style={styles.tempContainer}>
                                        <Image source={icon} style={styles.weatherIcon} resizeMode="cover" />
                                        <Text style={styles.tempText}>{Math.round(item?.maxTemp)}°</Text>
                                        <Text style={styles.tempText}>{Math.round(item?.minTemp)}°</Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                </View>

            </View>

        </ImageBackground>
    )
}

export default DetailViewPage

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        position: 'absolute',
        top: 20,
        left: 10,
    },

    iconStyle: {
        position: 'absolute',
        right: 20,
        top: 20,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    title: {
        fontFamily: 'SFPRODISPLAYBOLD',
        color: colors.primary,
        fontSize: 24
    },
    card: {
        width: '90%',
        borderRadius: 20,
        overflow: 'hidden',
        alignSelf: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        marginBottom: '20%',
        paddingVertical: 15,

    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    rowContainer: {
        flexDirection: 'column',
        paddingHorizontal: 16,
    },
    dayRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 4,
    },
    dayText: {
        width: 50,
        fontSize: 16,
        color: colors.primary,
        fontFamily: 'SFPRODISPLAYBOLD',

    },
    tempText: {
        color: colors.primary,
        fontFamily: 'SFPRODISPLAYBOLD',
        fontSize: 16,
    },
    dayColumn: {
        flexDirection: 'row',
    },
    tempContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    column: {
        marginHorizontal: 12,
    },
    weatherIcon: {
        width: 32,
        height: 32,
        resizeMode: 'contain',

    },

})