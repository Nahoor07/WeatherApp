export const getWeatherIcon = (description: string, iconCode: string) => {
        const lowerDesc = description.toLowerCase();
        const isDay = iconCode.includes('d');

        if (lowerDesc.includes('rain')) {
            return isDay
                ? require('../assets/images/Search/Sun_rain.png')
                : require('../assets/images/Search/Moon_rain.png');
        }

        if (lowerDesc.includes('cloud') || lowerDesc.includes('overcast')) {
            return isDay
                ? require('../assets/images/Search/Sun_cloud.png')
                : require('../assets/images/Search/Moon_cloud.png');
        }

        return isDay
            ? require('../assets/images/Search/sun.png')
            : require('../assets/images/Search/Moon_cloud.png');
    };