import React from 'react';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/StarWarsNavigator';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator, ScrollView, Animated } from 'react-native';
import { useStarWarsDetails } from '../hooks/UseStarWarsDetails';
import { StarWarsDetail } from '../components/StarWarsDetail';



interface Props extends StackScreenProps<RootStackParams, 'StarWarsDetails'> { };

export const StarWarsDetailsScreen = ({ route, navigation }: Props) => {
    const { id, name, img, url } = route.params;
    const { isLoadingCharacter, character, description } = useStarWarsDetails(url);
    const scrollY = new Animated.Value(0);

    const headerHeight = scrollY.interpolate({
        inputRange: [0, 250],
        outputRange: [280, 120],
        extrapolate: 'clamp',
    });

    const headerOpacity = scrollY.interpolate({
        inputRange: [0, 150],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    const infoOpacity = scrollY.interpolate({
        inputRange: [0, 150],
        outputRange: [1, 0.3],
        extrapolate: 'clamp',
    });

    return(
        <View
            style={{ flex:1 }} 
        >
            <ScrollView
                scrollEventThrottle={16}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: false }
                )}
                style={{ flex: 1 }}
            >
              
                <Animated.View
                    style={[
                        style.headerContenedor,
                        {
                            height: headerHeight,
                        }
                    ]}
                >
                    <Animated.View
                        style={{
                            opacity: headerOpacity,
                        }}
                    >
                        <TouchableOpacity
                            onPress={ () => navigation.goBack() }
                            style={ style.botonAtras }
                        >
                            <Text style={ style.iconoAtras }>←</Text>
                        </TouchableOpacity>
                        
                        <View style={ style.contenedorFoto }>
                            <Image
                                source={ {uri:img} }
                                style={ style.fotoPrincipal }
                            />
                        </View>
                    </Animated.View>

                    <Animated.View 
                        style={[
                            style.infoPersonaje,
                            {
                                opacity: infoOpacity,
                            }
                        ]}
                    >
                        <Text style={ style.nombrePrincipal }>{ name }</Text>
                        <Text style={ style.numeroID }>#{id}</Text>
                    </Animated.View>
                </Animated.View>

           
                {
                    (isLoadingCharacter || !character.name)
                    ? (
                        <View>
                            <ActivityIndicator
                                color="#FFD700"
                                size={ 60 }
                                style={{ height: 100 }}
                            />
                        </View>        
                    )
                    :
                        <StarWarsDetail
                            character={character}
                            description={description}
                        />
                }
            </ScrollView>
        </View>
    );
}








const style = StyleSheet.create({
    headerContenedor: {
        backgroundColor: '#0F172A',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 215, 0, 0.2)',
    },
    botonAtras: {
        marginBottom: 16,
    },
    iconoAtras: {
        fontSize: 32,
        color: '#FFD700',
        fontWeight: '700',
    },
    contenedorFoto: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 280,
        backgroundColor: 'rgba(30, 41, 59, 0.6)',
        borderRadius: 16,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: 'rgba(255, 215, 0, 0.2)',
        overflow: 'hidden',
    },
    fotoPrincipal: {
        height: 280,
        width: 280,
        resizeMode: 'cover',
        borderRadius: 14,
    },
    infoPersonaje: {
        alignItems: 'center',
    },
    nombrePrincipal: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFD700',
        letterSpacing: 1.5,
        marginBottom: 6,
        textShadowColor: 'rgba(255, 215, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 4,
    },
    numeroID: {
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: '600',
        letterSpacing: 1,
    },
});

