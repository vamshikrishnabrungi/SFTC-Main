import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Polygon, PROVIDER_GOOGLE } from 'react-native-maps';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Layout } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { GradientButton } from '../../components/GradientButton';

const { width, height } = Dimensions.get('window');

// Mock Territory Grid
const GRID_SIZE = 0.005; // Approx 500m
const START_LAT = 37.78825;
const START_LONG = -122.4324;

const generateGrid = () => {
    const grid = [];
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            grid.push({
                id: `${i}-${j}`,
                coordinates: [
                    { latitude: START_LAT + i * GRID_SIZE, longitude: START_LONG + j * GRID_SIZE },
                    { latitude: START_LAT + (i + 1) * GRID_SIZE, longitude: START_LONG + j * GRID_SIZE },
                    { latitude: START_LAT + (i + 1) * GRID_SIZE, longitude: START_LONG + (j + 1) * GRID_SIZE },
                    { latitude: START_LAT + i * GRID_SIZE, longitude: START_LONG + (j + 1) * GRID_SIZE },
                ],
                owner: Math.random() > 0.7 ? 'You' : Math.random() > 0.5 ? 'Rival' : null,
                color: Math.random() > 0.7 ? 'rgba(180, 244, 0, 0.3)' : Math.random() > 0.5 ? 'rgba(255, 69, 58, 0.3)' : 'rgba(255, 255, 255, 0.05)',
            });
        }
    }
    return grid;
};

const TERRITORIES = generateGrid();

export default function Run() {
    const [isTracking, setIsTracking] = useState(false);
    const [stats, setStats] = useState({ distance: 0.0, time: '00:00', pace: '0:00' });

    const toggleTracking = () => {
        setIsTracking(!isTracking);
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <MapView
                style={styles.map}
                provider={PROVIDER_GOOGLE}
                initialRegion={{
                    latitude: START_LAT + 2 * GRID_SIZE,
                    longitude: START_LONG + 2 * GRID_SIZE,
                    latitudeDelta: 0.04,
                    longitudeDelta: 0.04,
                }}
                customMapStyle={mapStyle}
            >
                {TERRITORIES.map((zone) => (
                    <Polygon
                        key={zone.id}
                        coordinates={zone.coordinates}
                        fillColor={zone.color}
                        strokeColor="rgba(255, 255, 255, 0.2)"
                        strokeWidth={1}
                    />
                ))}
            </MapView>

            {/* Overlay UI */}
            <View style={styles.overlay} pointerEvents="box-none">
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>RUN CLUB</Text>
                    <View style={styles.territoryBadge}>
                        <Ionicons name="map" size={16} color={Colors.dark.accent} />
                        <Text style={styles.territoryText}>5 Territories Owned</Text>
                    </View>
                </View>

                <View style={styles.bottomContainer}>
                    <GlassCard style={styles.statsCard}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{stats.distance}</Text>
                            <Text style={styles.statLabel}>km</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{stats.time}</Text>
                            <Text style={styles.statLabel}>Time</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{stats.pace}</Text>
                            <Text style={styles.statLabel}>Pace</Text>
                        </View>
                    </GlassCard>

                    <GradientButton
                        title={isTracking ? "PAUSE RUN" : "START RUN"}
                        onPress={toggleTracking}
                        icon={<Ionicons name={isTracking ? "pause" : "play"} size={24} color="#000" />}
                        style={styles.actionButton}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    map: {
        width: width,
        height: height,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'space-between',
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: Layout.spacing.l,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: Colors.dark.text,
        letterSpacing: 1,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    territoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 6,
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    territoryText: {
        color: Colors.dark.text,
        fontSize: 12,
        fontWeight: '600',
    },
    bottomContainer: {
        gap: Layout.spacing.l,
    },
    statsCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 20,
        paddingHorizontal: 10,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 32,
        fontWeight: '700',
        color: Colors.dark.text,
        fontVariant: ['tabular-nums'],
    },
    statLabel: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
        textTransform: 'uppercase',
        marginTop: 4,
    },
    divider: {
        width: 1,
        height: '60%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignSelf: 'center',
    },
    actionButton: {
        height: 64,
        borderRadius: 32,
    },
});

const mapStyle = [
    {
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#212121"
            }
        ]
    },
    {
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#757575"
            }
        ]
    },
    {
        "elementType": "labels.text.stroke",
        "stylers": [
            {
                "color": "#212121"
            }
        ]
    },
    {
        "featureType": "administrative",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#757575"
            }
        ]
    },
    {
        "featureType": "administrative.country",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#9e9e9e"
            }
        ]
    },
    {
        "featureType": "administrative.land_parcel",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "administrative.locality",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#bdbdbd"
            }
        ]
    },
    {
        "featureType": "poi",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#757575"
            }
        ]
    },
    {
        "featureType": "poi.park",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#181818"
            }
        ]
    },
    {
        "featureType": "poi.park",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#616161"
            }
        ]
    },
    {
        "featureType": "poi.park",
        "elementType": "labels.text.stroke",
        "stylers": [
            {
                "color": "#1b1b1b"
            }
        ]
    },
    {
        "featureType": "road",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#2c2c2c"
            }
        ]
    },
    {
        "featureType": "road",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#8a8a8a"
            }
        ]
    },
    {
        "featureType": "road.arterial",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#373737"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#3c3c3c"
            }
        ]
    },
    {
        "featureType": "road.highway.controlled_access",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#4e4e4e"
            }
        ]
    },
    {
        "featureType": "road.local",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#616161"
            }
        ]
    },
    {
        "featureType": "transit",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#757575"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "#000000"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#3d3d3d"
            }
        ]
    }
];
