import { Dimensions, Image, ImageBackground, Platform, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef } from 'react'
import HomeWeather from '../component/HomeWeather'
import HomeTab from '../component/HomeTab'
import ExtendableModal from '../component/ExtendableModal'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import WeeklyForecast from '../component/WeeklyForecast'
import { useWeather } from '../hooks/useWeather'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'


const Home = () => {

    const { height: screenHeight } = Dimensions.get('window');
    const homeMapRef = useRef(null);
    const insets = useSafeAreaInsets();
    const weather = useSelector((state: RootState) => state.weather.weatherData);
    const showFallback = useSelector((state: RootState) => state.weatherLocation.showWeatherFallback);


    console.log("showFallback", showFallback)



    console.log("weather home", weather);


    let backgroundImage = require('../assets/images/backgroundHome.png');

    if (weather) {
        const { dt, sys, weather: weatherDetails } = weather;

        const description = weatherDetails?.[0]?.description?.toLowerCase() || '';

        // 🌞 Time-based: Day background if between sunrise and sunset
        if (dt >= sys.sunrise && dt < sys.sunset) {
            backgroundImage = require('../assets/images/sunBackground.jpg');
        }

        // ☁️ Weather-based: Cloudy
        if (
            description.includes('cloud') ||
            description.includes('overcast')
        ) {
            backgroundImage = require('../assets/images/cloudy.jpg');
        }

        // 🌧️ Weather-based: Rain/Thunderstorm
        if (
            description.includes('rain') ||
            description.includes('drizzle') ||
            description.includes('thunderstorm')
        ) {
            backgroundImage = require('../assets/images/darkCloud.png');
        }
    }




    const panelRef = useRef<any>(null);
    const extendableModalRef = useRef<{ _setParentHeight: (height: number) => void }>(null);

    const getParentHeight = () => {
        if (panelRef.current) {
            panelRef.current.measure((x: any, y: any, width: any, height: number, pageX: any, pageY: any) => {
                console.log('Measured Home Page height:', height, ' : ', insets.top);
                extendableModalRef.current?._setParentHeight(
                    height
                    - (Platform.OS === 'ios' ? insets.top : 0)
                );
            });
        }
    };

    const setMapAvailableArea = (area: 'FULL' | 'HALF') => {
        if (homeMapRef?.current) {
            homeMapRef?.current?._setMapAvailableArea(area);
        }
    }


    useEffect(() => {
        getParentHeight();
        console.log("is sheet modal ")
    }, [])

    return (

        <ImageBackground
            source={backgroundImage}
            style={styles.background}
            resizeMode='cover'

        >
            <View style={styles.centerContainer} ref={panelRef}>
                <HomeWeather />
                <Image
                    source={require("../assets/images/House.png")}
                    style={[
                        styles.house,
                        { top: showFallback ? 0 : '-17%' }
                    ]}
                    
                    resizeMode='cover'
                />
            </View>
            <ExtendableModal setMapAvailableArea={setMapAvailableArea} ref={extendableModalRef}
            >
                <WeeklyForecast />

                <HomeTab />
            </ExtendableModal>

        </ImageBackground>
    )
}

export default Home

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    centerContainer: {
        // flex: 1,
        height: Dimensions.get('screen').height,
        justifyContent: 'center',
        alignItems: 'center',
    },
    house: {
        width: '100%',
        height: '50%',
        // top: '-17%',
        marginLeft: 5,

    },

})