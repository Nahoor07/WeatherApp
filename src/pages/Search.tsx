import { ActivityIndicator, Alert, Dimensions, FlatList, Image, ImageBackground, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../constants/colors';
import { useNavigation } from '@react-navigation/native';
import { fetchCoordsFromCity, fetchWeatherByCoords } from '../services/weatherService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { toTitleCase } from '../utils/stringUtils';
import { getWeatherIcon } from '../utils/weatherIcon';

const SCREEN_WIDTH = Dimensions.get('window').width;

const convertToFahrenheit = (c: number) => (c * 9) / 5 + 32;


interface WeatherData {
    location: string;
    temp: number;
    tempMin: number;
    tempMax: number;
}

const Search = () => {

    const navigation = useNavigation();
    const [query, setQuery] = useState('');
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [recentSearches, setRecentSearches] = useState<any | null>([]);
    const [isFocused, setIsFocused] = useState(false);
    const [loading, setLoading] = useState(false);





    const loadRecentSearches = async () => {
        const saved = await AsyncStorage.getItem('recentSearches');
        if (saved) {
            const parsed = JSON.parse(saved);
            const onlyObjects = parsed.filter((item: any) => typeof item === 'object');
            setRecentSearches(onlyObjects);
            console.log('📦 Loaded Cleaned Recent Searches:', onlyObjects);
        }
    };



    const saveSearch = async (weatherInfo: any) => {
        try {
            const existing = await AsyncStorage.getItem('recentSearches');
            const parsed = existing ? JSON.parse(existing) : [];

            const filtered = parsed.filter((item: any) => item?.name !== weatherInfo?.name);

            const newEntry = { ...weatherInfo, timestamp: Date.now() };
            const updated = [newEntry, ...filtered].slice(0, 5);

            await AsyncStorage.setItem('recentSearches', JSON.stringify(updated));
            setRecentSearches(updated);

            console.log('✅ Recent searches updated:', updated);
        } catch (e) {
            console.log('❌ Error saving recent search:', e);
        }
    };


    const displayTemp = (c: number) => {
        const temp = unit === 'F' ? convertToFahrenheit(c) : c;
        return `${Math.round(temp)}°`;
    };






    const handleSearch = async (input?: string) => {
        const city = input || query;
        if (!city.trim()) return;

        setLoading(true);

        try {
            const { lat, lon } = await fetchCoordsFromCity(city);
            const weatherData = await fetchWeatherByCoords(lat, lon);
            setWeather(weatherData);
            saveSearch(weatherData);
            Keyboard.dismiss();
        } catch (err: any) {
            Alert.alert(err?.message || 'Error fetching weather');
        } finally {
            setLoading(false);
        }
    };

    





    useEffect(() => {
        loadRecentSearches();
    }, []);

    useEffect(() => {
        console.log('📦 Recent Searches:', recentSearches);
    }, [recentSearches]);

    return (

        <ImageBackground source={require('../assets/images/Add.png')} style={styles.background} resizeMode="cover">
            <View style={styles.centerContainer}>
                <View style={styles.row}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={30} color={colors.labelColor} />
                    </TouchableOpacity>
                    <Text style={styles.title}>Weather</Text>
                </View>

                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#b0b0b0" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Search for a city or airport"
                        placeholderTextColor="#b0b0b0"
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={() => handleSearch(query)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />

                    {loading &&
                        <ActivityIndicator
                            size="small"
                            color="#b0b0b0"
                            style={{ marginVertical: 20 }}
                        />


                    }

                </View>

                {isFocused && recentSearches.length > 0 && (
                    <View style={styles.recentContainer}>
                        {recentSearches.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => {
                                    setQuery(item.name);
                                    handleSearch(item.name);
                                    setIsFocused(false);
                                }}
                            >
                                <Text style={styles.recentItem}>{item.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}



                <FlatList
                    data={recentSearches}

                    keyExtractor={(item, index) => `${item.location}-${item.temp}-${item.timestamp || index}`}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.recentSearches}
                    renderItem={({ item }) => (

                        <TouchableOpacity onPress={() => navigation.navigate('DetailView', { weatherItem: item })} style={{ marginRight: 12 }}>
                            <View style={styles.weatherCheck}>
                                <Image source={require('../assets/images/Rectangle.png')} style={styles.backImg} resizeMode="cover" />
                                <View style={styles.overlayText}>
                                    <Text style={styles.tempTxt}>{Math.round(item?.main?.temp)}°</Text>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>H : {item?.main?.temp_max.toFixed(0)}°</Text>
                                        <Text style={styles.label}>L : {item?.main?.temp_min.toFixed(0)}°</Text>

                                    </View>
                                    <Text style={styles.labelTxt}>{item?.name} , {item?.sys?.country}</Text>
                                </View>
                                <Image
                                    source={getWeatherIcon(
                                        item.weatherItem?.weather?.[0]?.description || '',
                                        item.weatherItem?.weather?.[0]?.icon || ''
                                    )}
                                    style={styles.weatherImg}
                                    resizeMode="contain"
                                />
                                <Text style={styles.cloudTxt}>{toTitleCase(item?.weather?.[0]?.description || 'Mostly Clear')}</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />




            </View>
        </ImageBackground>
    )
}

export default Search;

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    centerContainer: {
        // flex: 1,
        height: Dimensions.get('screen').height,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        paddingTop: 60,
        paddingHorizontal: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6
    },
    title: {
        fontFamily: 'SFPRODISPLAYBOLD',
        color: colors.primary,
        fontSize: 24
    },
    searchContainer: {
        flexDirection: 'row',
        backgroundColor: '#1d1b33',
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 15,
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 16,


    },
    recentSearches: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 90,
        width: '100%',
    },
    backImg: {
        width: '100%',
        height: '90%',
        objectFit: "cover"

    },
    weatherCheck: {
        position: 'relative',
        width: SCREEN_WIDTH - 40,
        height: 200,
        justifyContent: 'center',
        marginTop: 40,
        alignItems: 'flex-start',
        borderRadius: 20,
        overflow: 'hidden',
    }
    ,

    overlayText: {
        position: 'absolute',
        top: 30,
        left: 20,

    },
    weatherImg: {
        position: 'absolute',
        right: 10,
        top: '2%',
        width: 130,
        height: 130,
    },
    tempTxt: {
        fontFamily: 'Poppins-Light',
        fontSize: 50,
        color: colors.primary,
    },
    label: {
        fontFamily: 'SFPRODISPLAYBOLD',
        color: colors.labelColor,
        fontSize: 20,
    },
    labelTxt: {
        fontFamily: 'SFPRODISPLAYBOLD',
        color: colors.primary,
        fontSize: 20,
    },
    cloudTxt: {
        fontFamily: 'SFPRODISPLAYBOLD',
        color: colors.primary,
        fontSize: 16,
        position: 'absolute',
        right: 20,
        bottom: '15%',
    },
    recentContainer: {
        marginTop: 10,
        backgroundColor: '#f5f5f5',
        padding: 10,
        marginLeft: 20,
        width: '90%',
        borderRadius: 8,
    },
    recentItem: {
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        fontSize: 16,
        color: '#333',
    }


})