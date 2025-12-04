import React from "react";
import { View, StyleSheet, FlatList, Text, ActivityIndicator, TextInput, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useStarWars } from "../hooks/useStarWars";
import { StarWarsCard } from "../components/StarWarsCard";




export const HomeStarWars = () => {
    const navigation = useNavigation<any>();
    const { LoadStarWars, filteredList, isLoading, searchQuery, setSearchQuery } = useStarWars();
    
    return (
        <View style={styles.contenedor}>
            <View style={styles.raiz}>
            
                <View style={styles.encabezado}>
                    <View style={styles.encabezadoContenido}>
                        <View>
                            <Text style={styles.titulo}>STAR WARS</Text>
                            <Text style={styles.subtitulo}>Personajes</Text>
                        </View>
                        <TouchableOpacity 
                            style={styles.botonLocalizacion}
                            onPress={() => navigation.navigate('LocationScreen')}
                        >    
                            <Text style={styles.iconoLocalizacion}>🗺️</Text>
                        </TouchableOpacity>
                    </View>
                </View>

              
                <View style={styles.contenedorBusqueda}>
                    
                    <TextInput
                        style={styles.inputBusqueda}
                        placeholder="Buscar personaje..."
                        placeholderTextColor="#94A3B8"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

         
                <View style={styles.infoResultados}>
                    <Text style={styles.textoResultado}>
                        {filteredList.length} personaje{filteredList.length !== 1 ? 's' : ''} encontrados
                    </Text>
                </View>

              
                <FlatList
                    data={filteredList}
                    keyExtractor={(character, index) => `${character.id}${index}`}
                    showsVerticalScrollIndicator={false}
                    numColumns={2}
                    columnWrapperStyle={styles.fila}
                    renderItem={({ item }) => (
                        <StarWarsCard {...item} />
                    )}
                    onEndReached={LoadStarWars}
                    onEndReachedThreshold={0.2}
                    ListEmptyComponent={
                        <View style={styles.contenedorVacio}>
                            <Text style={styles.textoVacio}>No characters found</Text>
                            <Text style={styles.subtextoVacio}>Try a different search</Text>
                        </View>
                    }
                    ListFooterComponent={
                        isLoading ? (
                            <ActivityIndicator
                                style={styles.cargador}
                                size={60}
                                color="#FFD700"
                            />
                        ) : null
                    }
                    scrollEnabled={true}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    raiz: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    encabezado: {
        marginBottom: 24,
        paddingTop: 16,
    },
    encabezadoContenido: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    titulo: {
        fontSize: 48,
        fontWeight: '900',
        color: '#FFD700',
        letterSpacing: 3,
        marginBottom: 4,
        textShadowColor: 'rgba(255, 215, 0, 0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 8,
    },
    subtitulo: {
        fontSize: 14,
        color: '#CBD5E1',
        fontWeight: '500',
        letterSpacing: 2,
    },
    botonLocalizacion: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255, 215, 0, 0.15)',
        borderWidth: 2,
        borderColor: 'rgba(255, 215, 0, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconoLocalizacion: {
        fontSize: 24,
    },
    contenedorBusqueda: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderRadius: 14,
        paddingHorizontal: 14,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
        height: 50,
    },
    iconoBusqueda: {
        fontSize: 20,
        marginRight: 12,
    },
    inputBusqueda: {
        flex: 1,
        color: '#F1F5F9',
        fontSize: 16,
        fontWeight: '500',
    },
    infoResultados: {
        marginBottom: 16,
        paddingHorizontal: 4,
    },
    textoResultado: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    fila: {
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    cargador: {
        height: 120,
        marginVertical: 30,
    },
    contenedorVacio: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    textoVacio: {
        fontSize: 18,
        color: '#E2E8F0',
        fontWeight: '600',
        marginBottom: 8,
    },
    subtextoVacio: {
        fontSize: 14,
        color: '#94A3B8',
    },
});