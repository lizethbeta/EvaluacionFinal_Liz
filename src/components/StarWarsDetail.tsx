import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Result } from '../interfaces/starWarsInterfaces';

interface Props {
    character: Result;
    description: string;
}

export const StarWarsDetail = ({ character, description }: Props) => {

    return (
        <ScrollView style={styles.contenedor}>
            
          
            <View style={styles.encabezado}>
                <Text style={styles.nombrePersonaje}>{character.name.toUpperCase()}</Text>
                <View style={styles.separador} />
            </View>

            <View style={styles.seccionDescripcion}>
                <Text style={styles.etiquetaSeccion}>Descripción</Text>
                <Text style={styles.textoDescripcion}>
                    {description || 'Descripción no disponible.'}
                </Text>
            </View>

          
            <View style={styles.seccionDatos}>
                <Text style={styles.etiquetaSeccion}>Características Físicas</Text>
                <View style={styles.fila}>
                    <View style={styles.datoItem}>
                        <Text style={styles.datoEtiqueta}>Altura</Text>
                        <Text style={styles.datoValor}>{character.height || 'N/A'}</Text>
                    </View>
                    <View style={styles.datoItem}>
                        <Text style={styles.datoEtiqueta}>Peso</Text>
                        <Text style={styles.datoValor}>{character.mass || 'N/A'}</Text>
                    </View>
                </View>
                <View style={styles.fila}>
                    <View style={styles.datoItem}>
                        <Text style={styles.datoEtiqueta}>Cabello</Text>
                        <Text style={styles.datoValor}>{character.hair_color || 'N/A'}</Text>
                    </View>
                    <View style={styles.datoItem}>
                        <Text style={styles.datoEtiqueta}>Piel</Text>
                        <Text style={styles.datoValor}>{character.skin_color || 'N/A'}</Text>
                    </View>
                </View>
                <View style={styles.fila}>
                    <View style={styles.datoItem}>
                        <Text style={styles.datoEtiqueta}>Ojos</Text>
                        <Text style={styles.datoValor}>{character.eye_color || 'N/A'}</Text>
                    </View>
                    <View style={styles.datoItem}>
                        <Text style={styles.datoEtiqueta}>Género</Text>
                        <Text style={styles.datoValor}>{character.gender || 'N/A'}</Text>
                    </View>
                </View>
                <View style={styles.filaCompleta}>
                    <Text style={styles.datoEtiqueta}>Año de Nacimiento</Text>
                    <Text style={styles.datoValor}>{character.birth_year || 'N/A'}</Text>
                </View>
            </View>

       
            <View style={styles.seccionPeliculas}>
                <Text style={styles.etiquetaSeccion}>Películas</Text>
                {character.films && character.films.length > 0 ? (
                    <View style={styles.listaContenedor}>
                        {character.films.map((film, idx) => (
                            <View key={idx} style={styles.badge}>
                                <Text style={styles.badgeTexto}>Película {idx + 1}</Text>
                            </View>
                        ))}
                    </View>
                ) : (
                    <Text style={styles.textoVacio}>No disponible</Text>
                )}
            </View>

    
            <View style={styles.seccionVehiculos}>
                <Text style={styles.etiquetaSeccion}>Vehículos</Text>
                {character.vehicles && character.vehicles.length > 0 ? (
                    <View style={styles.listaContenedor}>
                        {character.vehicles.map((vehicle, idx) => (
                            <View key={idx} style={styles.badge}>
                                <Text style={styles.badgeTexto}>Vehículo {idx + 1}</Text>
                            </View>
                        ))}
                    </View>
                ) : (
                    <Text style={styles.textoVacio}>No disponible</Text>
                )}
            </View>

      
            <View style={styles.seccionNaves}>
                <Text style={styles.etiquetaSeccion}>Naves Estelares</Text>
                {character.starships && character.starships.length > 0 ? (
                    <View style={styles.listaContenedor}>
                        {character.starships.map((starship, idx) => (
                            <View key={idx} style={styles.badge}>
                                <Text style={styles.badgeTexto}>Nave {idx + 1}</Text>
                            </View>
                        ))}
                    </View>
                ) : (
                    <Text style={styles.textoVacio}>No disponible</Text>
                )}
            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    encabezado: {
        paddingHorizontal: 16,
        paddingTop: 24,
        paddingBottom: 20,
    },
    nombrePersonaje: {
        fontSize: 36,
        fontWeight: '900',
        color: '#FFD700',
        letterSpacing: 2,
        marginBottom: 12,
        textShadowColor: 'rgba(255, 215, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 4,
    },
    separador: {
        height: 2,
        backgroundColor: 'rgba(255, 215, 0, 0.3)',
        borderRadius: 1,
    },
    seccionDescripcion: {
        marginHorizontal: 16,
        marginBottom: 24,
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
    },
    seccionDatos: {
        marginHorizontal: 16,
        marginBottom: 24,
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
    },
    seccionPeliculas: {
        marginHorizontal: 16,
        marginBottom: 24,
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
    },
    seccionVehiculos: {
        marginHorizontal: 16,
        marginBottom: 24,
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
    },
    seccionNaves: {
        marginHorizontal: 16,
        marginBottom: 40,
        backgroundColor: 'rgba(30, 41, 59, 0.8)',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
    },
    etiquetaSeccion: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFD700',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    textoDescripcion: {
        fontSize: 14,
        color: '#CBD5E1',
        lineHeight: 22,
        fontWeight: '400',
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    filaCompleta: {
        marginBottom: 0,
    },
    datoItem: {
        flex: 1,
        marginRight: 12,
    },
    datoEtiqueta: {
        fontSize: 12,
        color: '#94A3B8',
        fontWeight: '600',
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    datoValor: {
        fontSize: 14,
        color: '#FFD700',
        fontWeight: '600',
    },
    listaContenedor: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    badge: {
        backgroundColor: 'rgba(255, 215, 0, 0.15)',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
    },
    badgeTexto: {
        color: '#FFD700',
        fontSize: 12,
        fontWeight: '600',
    },
    textoVacio: {
        color: '#94A3B8',
        fontSize: 14,
        fontStyle: 'italic',
    },
});
