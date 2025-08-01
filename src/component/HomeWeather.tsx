import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import colors from '../constants/colors'
import { useWeather } from '../hooks/useWeather';
import { toTitleCase } from '../utils/stringUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { setShowWeatherFallback } from '../redux/Slices/weatherLocationSlice';


const convertToFahrenheit = (c: number) => (c * 9) / 5 + 32;
const WEATHER_CACHE_KEY = 'cached_weather';

type HomeWeatherProps = {
    weatherItem?: any; // Replace `any` with a more specific type if possible
};


const HomeWeather: React.FC<HomeWeatherProps> = ({ weatherItem }) => {

    const { weather, loading, error, refetch } = useWeather();
    const [refreshing, setRefreshing] = useState(false);
    const [unit, setUnit] = useState<'C' | 'F'>('C');
    const [cachedWeather, setCachedWeather] = useState<any>(null);
    const dispatch = useDispatch();

    console.log("weather Item ", weatherItem);


    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        refetch();
        setRefreshing(false);
    }, []);



    useEffect(() => {
        const loadCachedWeather = async () => {
            try {
                const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
                if (cached) {
                    setCachedWeather(JSON.parse(cached));
                }
            } catch (e) {
                console.warn('Failed to load cached weather:', e);
            }
        };
        loadCachedWeather();
    }, []);


    useEffect(() => {
        if (!weatherItem && !weather && !cachedWeather) {
            dispatch(setShowWeatherFallback(true));
        } else {
            dispatch(setShowWeatherFallback(false));
        }
    }, [weatherItem, weather, cachedWeather, dispatch]);


    useEffect(() => {
        if (weather && !loading && !error) {
            AsyncStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(weather));
            setCachedWeather(weather); // update immediately for offline fallback
        }
    }, [weather, loading, error]);



    const currentWeather = weatherItem || weather || cachedWeather;










    const displayTemp = (c: number) => {
        const temp = unit === 'F' ? convertToFahrenheit(c) : c;
        return `${Math.round(temp)}°`;
    };









    return (
        <ScrollView
            contentContainerStyle={{ paddingTop: '50%', justifyContent: 'center', alignItems: 'center' }}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >

            {
                error && !cachedWeather && (
                    <Text style={[styles.label, { color: '#FF6B6B', marginTop: 8 }]}>
                        {error}
                    </Text>
                )
            }
            {
                !error && currentWeather && (
                    <>
                        <Text style={styles.title}>{currentWeather?.name || 'Montreal'}</Text>
                        <View style={styles.row}>
                            <Text style={styles.temptxt}>{displayTemp(currentWeather?.main?.temp ?? 19)}</Text>
                            <View style={{ flexDirection: 'column', marginLeft: 8 }}>
                                <TouchableOpacity onPress={() => setUnit('C')} hitSlop={{ left: 20, top: 20, right: 20 }}>
                                    <Text style={{
                                        color: unit === 'C' ? '#fff' : '#888',
                                        fontWeight: 'bold',
                                        fontSize: 16,
                                        paddingVertical: 2,
                                        textAlign: 'center'
                                    }}>
                                        C
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => setUnit('F')} hitSlop={{ left: 20, bottom: 20, right: 20 }}>
                                    <Text style={{
                                        color: unit === 'F' ? '#fff' : '#888',
                                        fontWeight: 'bold',
                                        fontSize: 16,
                                        paddingVertical: 2,
                                        textAlign: 'center'
                                    }}>
                                        F
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                        <Text style={[styles.label, { color: 'rgba(255,255,255,0.6)' }]}>{toTitleCase(currentWeather?.weather?.[0]?.description || 'Mostly Clear')}</Text>
                        <View style={styles.row}>
                            <Text style={styles.label}>
                                H:{Math.round(currentWeather?.main?.temp_max ?? 17)}°
                            </Text>
                            <Text style={styles.label}>
                                L:{Math.round(currentWeather?.main?.temp_min ?? 27)}°
                            </Text>

                        </View>
                    </>
                )

            }

        </ScrollView >
    )
}

export default HomeWeather

const styles = StyleSheet.create({

    title: {
        fontFamily: 'SFPRODISPLAYBOLD',
        fontSize: 32,
        color: colors.primary,

    },
    temptxt: {
        // fontFamily: 'Poppins-Light',
        fontSize: 80,
        color: colors.primary,
        fontWeight: 200,
        lineHeight: 70,
        marginLeft: 10,
        marginTop: 4,
    },
    row: {
        flexDirection: 'row',
        gap: 10,
        marginTop: -2,
        alignItems: 'center',

    },
    label: {
        fontFamily: 'SFPRODISPLAYBOLD',
        color: colors.primary,
        fontSize: 20,
    },
    shareLocationBtnText: {
        fontFamily: 'SFPRODISPLAYBOLD',
        fontSize: 12,
        color: colors.primary,
    }
})