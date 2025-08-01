import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import colors from '../constants/colors'



interface ForecastItemProps {
    data: {
        date: string;
        maxTemp: number;
        minTemp: number;
        precipitation: number;
    };
}

const WeeklyForecastItem = ({ data }: ForecastItemProps) => {

    console.log("data of weeklyforecastitem", data)


    const dateObj = new Date(data.date);
    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
    const shortDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    const hour = dateObj.getHours();
    const isDaytime = hour >= 6 && hour < 18;


    let icon;

    if (data.precipitation > 10) {
        icon = isDaytime
            ? require('../assets/images/weather/sun.png')
            : require('../assets/images/weather/Moon_rain.png');
    } else if (data.precipitation > 0) {
        icon = isDaytime
            ? require('../assets/images/weather/Suncloudrain.png')
            : require('../assets/images/weather/Moon_wind.png');
    } else {
        icon = require('../assets/images/weather/sun.png');
    }


    return (
        <LinearGradient
            colors={['#34305A', '#363460']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.pillContainer}
        >
            <Text style={styles.dayText}>{dayName}</Text>
            <Text style={styles.dateText}>{shortDate}</Text>
            <Image
                source={icon}
                style={styles.weatherIcon}
                resizeMode="cover"
            />
            <Text style={styles.temptxt}>{Math.round(data.maxTemp)}°</Text>
        </LinearGradient>
    )
}

export default WeeklyForecastItem

const styles = StyleSheet.create({
    pillContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 40,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
        alignSelf: 'flex-start',
        gap: 6,
        borderWidth: 1,
        borderColor: '#504B8B',
        marginRight: 5,
    },
    weatherIcon: {
        width: 32,
        height: 32,
        resizeMode: 'contain',

    },
    dayText: {
        fontFamily: 'SFPRODISPLAYBOLD',
        fontSize: 16,
        color: colors.primary,
    },
    dateText: {
        fontFamily: 'SFPRODISPLAYBOLD',
        fontSize: 10,
        textDecorationLine: 'underline',
        color: colors.primary,
    },
    temptxt: {
        fontFamily: 'SFPRODISPLAYBOLD',
        fontSize: 20,
        color: colors.primary,
    }



})