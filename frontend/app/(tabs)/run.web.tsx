import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Layout } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';

export default function Run() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <View style={styles.content}>
                <Ionicons name="map" size={64} color={Colors.dark.accent} />
                <Text style={styles.title}>Run Club</Text>
                <Text style={styles.subtitle}>
                    The interactive map and territory features are optimized for the mobile app.
                    Please use the SFTC app on iOS or Android to access the Running Club.
                </Text>

                <GlassCard style={styles.statsCard}>
                    <Text style={styles.statLabel}>Your Stats</Text>
                    <View style={styles.statRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>0</Text>
                            <Text style={styles.statSub}>Territories</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>0.0</Text>
                            <Text style={styles.statSub}>km Run</Text>
                        </View>
                    </View>
                </GlassCard>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        padding: Layout.spacing.xl,
        maxWidth: 500,
        width: '100%',
    },
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: Colors.dark.text,
        marginTop: Layout.spacing.m,
        marginBottom: Layout.spacing.s,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.dark.textSecondary,
        textAlign: 'center',
        marginBottom: Layout.spacing.xl,
        lineHeight: 24,
    },
    statsCard: {
        width: '100%',
        padding: Layout.spacing.l,
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 14,
        color: Colors.dark.textSecondary,
        marginBottom: Layout.spacing.m,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.dark.text,
    },
    statSub: {
        fontSize: 12,
        color: Colors.dark.textTertiary,
        marginTop: 4,
    },
});
