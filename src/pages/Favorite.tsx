import { StyleSheet, Text, View, } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScrollView } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ImageBackground } from 'react-native';
import { Image } from 'react-native';
import { Dimensions } from 'react-native';
import colors from '../constants/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getWeatherIcon } from '../utils/weatherIcon';


const SCREEN_WIDTH = Dimensions.get('window').width;


const Favorite = () => {
    const [favorites, setFavorites] = useState<any[]>([]);
    const navigation = useNavigation();

    useEffect(() => {
        const loadFavorites = async () => {
            const data = await AsyncStorage.getItem('favorites');
            if (data) {
                setFavorites(JSON.parse(data));
                console.log("fav data", data)
            }
        };

        loadFavorites();
    }, []);

    return (
        <ImageBackground source={require('../assets/images/Add.png')} style={styles.background} resizeMode="cover">
            <View style={[styles.row, { marginTop: 40, marginHorizontal: 20, }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={30} color={colors.labelColor} />
                </TouchableOpacity>
                <Text style={styles.title}>Home</Text>
            </View>
            <ScrollView>
                {favorites.map((fav, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => {
                            navigation.navigate('DetailView', {
                                weatherItem: fav.weatherItem,
                                fromFavorite: true
                            });
                        }}
                        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
                    >
                        <View style={styles.weatherCheck}>
                            <Image
                                source={require('../assets/images/Rectangle.png')}
                                style={styles.backImg}
                                resizeMode="cover"
                            />

                            <View style={styles.overlayText}>
                                <Text style={styles.tempTxt}>
                                    {Math.round(fav.weatherItem?.main?.temp)}°
                                </Text>

                                <View style={styles.row}>
                                    <Text style={styles.label}>
                                        H: {fav.weatherItem?.main?.temp_max.toFixed(0)}°
                                    </Text>
                                    <Text style={styles.label}>
                                        L: {fav.weatherItem?.main?.temp_min.toFixed(0)}°
                                    </Text>
                                </View>

                                <Text style={styles.labelTxt}>
                                    {fav.weatherItem?.name}, {fav.weatherItem?.sys?.country}
                                </Text>
                            </View>

                            <Image
                                source={getWeatherIcon(
                                    fav.weatherItem?.weather?.[0]?.description || '',
                                    fav.weatherItem?.weather?.[0]?.icon || ''
                                )}
                                style={styles.weatherImg}
                                resizeMode="contain"
                            />

                            <Text style={styles.cloudTxt}>
                                {fav.weatherItem?.weather?.[0]?.description || 'Cloudy'}
                            </Text>
                        </View>
                    </TouchableOpacity>

                ))}

            </ScrollView>
        </ImageBackground>
    );
};


export default Favorite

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