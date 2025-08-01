import { Animated, StyleSheet, Dimensions, PanResponder, View, Platform } from 'react-native';

import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import LinearGradient from 'react-native-linear-gradient';


const { height: SCREEN_HEIGHT } = Dimensions.get('window');


interface IExtendableModal {

    children: React.ReactNode;
    setMapAvailableArea: (val: "FULL" | "HALF") => void
    customHalfHeight?: number
    customCloseHeight?: number

}
const ExtendableModal = forwardRef<any, IExtendableModal>(({ children, setMapAvailableArea, customHalfHeight, customCloseHeight, }, ref) => {
    const HALF_HEIGHT = SCREEN_HEIGHT / (customHalfHeight ? customHalfHeight : 2);
    const QUARTER_HEIGHT = SCREEN_HEIGHT / 3.5;
    const modalState = useRef<'QUARTER' | 'HALF'>('HALF');
    const animatedHeight = useRef(new Animated.Value(HALF_HEIGHT)).current;
    const lastGestureHeight = useRef(HALF_HEIGHT);

    useImperativeHandle(ref, () => ({
        _setParentHeight: (height: number) => {
            console.log('Height from parent:', height);
        },
    }));

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gestureState) => {
                return Math.abs(gestureState.dy) > 5;
            },
            onPanResponderGrant: () => {
                animatedHeight.stopAnimation((value) => {
                    lastGestureHeight.current = value;
                });
            },
            onPanResponderMove: (_, gestureState) => {
                let newHeight = lastGestureHeight.current - gestureState.dy;
                newHeight = Math.max(QUARTER_HEIGHT, Math.min(HALF_HEIGHT, newHeight));
                animatedHeight.setValue(newHeight);
            },
            onPanResponderRelease: (_, gestureState) => {
                const shouldExpand = gestureState.dy < -50;
                const shouldCollapse = gestureState.dy > 50;

                let newModalHeight = lastGestureHeight.current;

                if (shouldExpand) {
                    modalState.current = 'HALF';
                    newModalHeight = HALF_HEIGHT;
                    setMapAvailableArea?.('HALF');
                } else if (shouldCollapse) {
                    modalState.current = 'QUARTER';
                    newModalHeight = QUARTER_HEIGHT;
                    setMapAvailableArea?.('QUARTER');
                }

                Animated.spring(animatedHeight, {
                    toValue: newModalHeight,
                    useNativeDriver: false,
                }).start(() => {
                    lastGestureHeight.current = newModalHeight;
                });
            },
        })
    ).current;



    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.modal,
                    {
                        height: animatedHeight,
                        borderWidth: 2,
                        borderColor: '#7B75C7',
                    },
                ]}
            >
                <LinearGradient
                    colors={['#373B59', '#633873', '#423B6C']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={[
                        StyleSheet.absoluteFillObject,
                        {
                            borderTopLeftRadius: 50,
                            borderTopRightRadius: 50,
                        },
                    ]}
                />

                <View style={styles.modalHeader} {...panResponder.panHandlers}>
                    <View style={styles.handleBar} />
                </View>

                {children}
            </Animated.View>
        </View>

    );
});


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modal: {
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? -50 : 0,
        width: '100%',
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        padding: 16,
        paddingTop: 0,
        overflow: 'hidden',
    },
    modalHeader: {
        paddingTop: 10,
        paddingBottom: 10,
    },
    handleBar: {
        width: 40,
        height: 5,
        backgroundColor: '#492762',
        borderRadius: 2.5,
        alignSelf: 'center',
        marginVertical: 8,
    },
    modalText: {
        textAlign: 'center',
        marginTop: 10,
    },

});


export default ExtendableModal;





