import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../pages/Home';
import Search from '../pages/Search';
import DetailViewPage from '../pages/DetailViewPage';
import Favorite from '../pages/Favorite';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="Home"
                    component={Home}
                    options={{ headerShown: false, }}
                />
                <Stack.Screen
                    name="Search"
                    component={Search}
                    options={{ headerShown: false, }}
                />
                <Stack.Screen
                    name="DetailView"
                    component={DetailViewPage}
                    options={{ headerShown: false, }}
                />
                <Stack.Screen
                    name="Favorite"
                    component={Favorite}
                    options={{ headerShown: false, }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};


export default AppNavigator;
