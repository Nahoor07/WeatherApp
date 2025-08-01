import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveToFavorites = async (key: string, data: any) => {
    try {
        const existing = await AsyncStorage.getItem('favorites');
        const parsed = existing ? JSON.parse(existing) : [];

        const isAlreadySaved = parsed.some((item: any) => item.weatherItem.coord.lat === data.weatherItem.coord.lat && item.weatherItem.coord.lon === data.weatherItem.coord.lon);
        if (!isAlreadySaved) {
            const updated = [...parsed, data];
            await AsyncStorage.setItem('favorites', JSON.stringify(updated));
        }
    } catch (err) {
        console.error('Error saving to favorites:', err);
    }
};
