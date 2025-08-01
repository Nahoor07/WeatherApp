import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const HomeTab = () => {

    const navigation= useNavigation();
        const insets = useSafeAreaInsets();



    return (
        <View style={[styles.container, {paddingBottom:insets.bottom +10}]}>
            <Image
                source={require("../assets/images/Back.png")}
                style={styles.backImg}
                resizeMode='cover'
            />
            <TouchableOpacity style={styles.bookIcon} hitSlop={{ left: 20, top: 20, right: 20 }} onPress={()=>navigation.navigate("Favorite")} >
                  <Ionicons name="bookmarks-outline" size={24} color="#ffff" />
            </TouchableOpacity>
            <View style={[styles.centerImgWrapper,{paddingBottom:insets.bottom +10}]}>
                <Image
                    source={require('../assets/images/Subtract.png')}
                    style={styles.centerImg}
                />
                <TouchableOpacity style={styles.searchButton} onPress={()=>navigation.navigate("Search")}>
                   <Ionicons name="search-sharp" size={30} color="#48319D" />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default HomeTab

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
        height: 120,
    },
    backImg: {
        width: '100%',
        height: '100%',
        resizeMode: "cover",
    },
    centerImgWrapper: {
        position: 'absolute',
        bottom: 25,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
    },
    centerImg: {
        width: 300,
        height: 120,
        resizeMode: 'contain',

    },
    searchButton: {
        position: 'absolute',
        width: 70,
        height: 70,
        borderRadius: 40,
        backgroundColor: '#ffff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bookIcon:{
        position: 'absolute',
        top:32,
        left: 20,
        right: 0,

    }
})