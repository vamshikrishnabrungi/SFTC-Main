import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Layout } from '../../constants/Colors';
import { GradientButton } from '../../components/GradientButton';
import { Ionicons } from '@expo/vector-icons';

const SPORTS = [
    { id: 'basketball', name: 'Basketball', icon: 'basketball' },
    { id: 'boxing', name: 'Boxing', icon: 'hand-left' }, // using hand-left as proxy for glove
    { id: 'running', name: 'Running', icon: 'walk' },
    { id: 'football', name: 'Football', icon: 'football' },
    { id: 'tennis', name: 'Tennis', icon: 'tennisball' },
    { id: 'general', name: 'General Fitness', icon: 'fitness' },
];

export default function SportSelection() {
    const router = useRouter();
    const [selectedSport, setSelectedSport] = useState<string | null>(null);

    const handleContinue = () => {
        if (selectedSport) {
            // TODO: Save to store
            router.push({ pathname: '/onboarding/goals', params: { sport: selectedSport } });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Choose Your Sport</Text>
                <Text style={styles.subtitle}>
                    We'll tailor your training plan to match the demands of your game.
                </Text>
            </View>

            <ScrollView contentContainerStyle={styles.grid}>
                {SPORTS.map((sport) => (
                    <TouchableOpacity
                        key={sport.id}
                        style={[
                            styles.card,
                            selectedSport === sport.id && styles.cardSelected,
                        ]}
                        onPress={() => setSelectedSport(sport.id)}
                        activeOpacity={0.8}
                    >
                        <View style={[
                            styles.iconContainer,
                            selectedSport === sport.id && styles.iconContainerSelected
                        ]}>
                            <Ionicons
                                name={sport.icon as any}
                                size={32}
                                color={selectedSport === sport.id ? '#000' : '#fff'}
                            />
                        </View>
                        <Text style={[
                            styles.sportName,
                            selectedSport === sport.id && styles.sportNameSelected
                        ]}>
                            {sport.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <GradientButton
                    title="Continue"
                    onPress={handleContinue}
                    variant={selectedSport ? 'primary' : 'secondary'}
                    style={{ opacity: selectedSport ? 1 : 0.5 }}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    header: {
        padding: Layout.spacing.l,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: Colors.dark.text,
        marginBottom: Layout.spacing.s,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.dark.textSecondary,
        lineHeight: 24,
    },
    grid: {
        padding: Layout.spacing.l,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Layout.spacing.m,
        justifyContent: 'space-between',
    },
    card: {
        width: '47%',
        aspectRatio: 1,
        backgroundColor: Colors.dark.surface,
        borderRadius: Layout.borderRadius.l,
        padding: Layout.spacing.m,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    cardSelected: {
        borderColor: Colors.dark.accent,
        backgroundColor: 'rgba(180, 244, 0, 0.1)',
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: Colors.dark.surfaceHighlight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Layout.spacing.m,
    },
    iconContainerSelected: {
        backgroundColor: Colors.dark.accent,
    },
    sportName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    sportNameSelected: {
        color: Colors.dark.accent,
    },
    footer: {
        padding: Layout.spacing.l,
    },
});
