import React from "react";
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParams } from "../navigator/StarWarsNavigator";



interface Props {
    name: string;
    id: number|string;
    url: string;
    img: string;
}

export const StarWarsCard = ({name,id,img,url}: Props) => {
    const widthDimension = Dimensions.get('window').width;
    const cardWidth = (widthDimension - 48) / 2;
    
    type StarWarsCardNavigationProp = StackNavigationProp<RootStackParams, 'StarWarsDetails'>;
    const navigation = useNavigation<StarWarsCardNavigationProp>();

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate("StarWarsDetails", { id, name, img, url })}
            activeOpacity={0.7}
            style={{ width: cardWidth }}
        >
            <View style={[style.cardContainer, { width: cardWidth }]}>
                <View style={style.Effecto} />
                
                <View style={style.ImagenEfect}>
                    <Image
                        style={style.ImagenPersonaje}
                        source={{ uri: img }}
                        resizeMode="cover"
                    />
                    
                    <View style={style.idPers}>
                        <Text style={style.idText}>#{id}</Text>
                    </View>
                </View>

                <View style={style.ContenedorNombre}>
                    <Text style={style.NOmbrePersonaje} numberOfLines={2}>
                        {name}
                    </Text>
                </View>

                <View style={style.Barra} />
            </View>
        </TouchableOpacity>
    );
}


const style = StyleSheet.create({
    cardContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 215, 0, 0.2)',
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        marginHorizontal: 0.5,
        marginBottom: 16,
        elevation: 8,
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },
    Effecto: {
        position: 'absolute',
        top: -50,
        right: -50,
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255, 215, 0, 0.05)',
        zIndex: 0,
    },
    ImagenEfect: {
        position: 'relative',
        height: 180,
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 215, 0, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ImagenPersonaje: {
        width: '100%',
        height: '100%',
    },
    idPers: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(255, 215, 0, 0.9)',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 20,
        elevation: 5,
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    idText: {
        color: '#0F172A',
        fontWeight: '700',
        fontSize: 12,
        letterSpacing: 0.5,
    },
    ContenedorNombre: {
        paddingVertical: 14,
        paddingHorizontal: 12,
    },
    NOmbrePersonaje: {
        color: '#F1F5F9',
        fontSize: 15,
        fontWeight: '600',
        letterSpacing: 0.3,
        lineHeight: 20,
    },
    Barra: {
        height: 3,
        width: '100%',
        backgroundColor: '#FFD700',
    },
});

