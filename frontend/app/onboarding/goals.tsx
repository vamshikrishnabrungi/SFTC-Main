import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Layout } from '../../constants/Colors';
import { GradientButton } from '../../components/GradientButton';
import { Ionicons } from '@expo/vector-icons';

const GOALS = [
    { id: 'muscle_gain', name: 'Build Muscle', icon: 'barbell' },
    { id: 'endurance', name: 'Improve Endurance', icon: 'pulse' },
    { id: 'general_fitness', name: 'Sport Skills', icon: 'trophy' },
    { id: 'weight_loss', name: 'Lose Weight', icon: 'flame' },
    { id: 'flexibility', name: 'Flexibility', icon: 'body' },
];

export default function GoalSelection() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

    const toggleGoal = (id: string) => {
        if (selectedGoals.includes(id)) {
            setSelectedGoals(selectedGoals.filter(g => g !== id));
        } else {
            setSelectedGoals([...selectedGoals, id]);
        }
    };

    const handleContinue = () => {
        if (selectedGoals.length > 0) {
            router.push({
                pathname: '/onboarding/stats',
                params: { ...params, goals: selectedGoals.join(',') }
            });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>What's your focus?</Text>
                <Text style={styles.subtitle}>
                    Select all that apply. We'll prioritize these in your program.
                </Text>
            </View>

            <ScrollView contentContainerStyle={styles.list}>
                {GOALS.map((goal) => (
                    <TouchableOpacity
                        key={goal.id}
                        style={[
                            styles.card,
                            selectedGoals.includes(goal.id) && styles.cardSelected,
                        ]}
                        onPress={() => toggleGoal(goal.id)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.cardContent}>
                            <View style={[
                                styles.iconContainer,
                                selectedGoals.includes(goal.id) && styles.iconContainerSelected
                            ]}>
                                <Ionicons
                                    name={goal.icon as any}
                                    size={24}
                                    color={selectedGoals.includes(goal.id) ? '#000' : '#fff'}
                                />
                            </View>
                            <Text style={[
                                styles.goalName,
                                selectedGoals.includes(goal.id) && styles.goalNameSelected
                            ]}>
                                {goal.name}
                            </Text>
                        </View>
                        {selectedGoals.includes(goal.id) && (
                            <Ionicons name="checkmark-circle" size={24} color={Colors.dark.accent} />
                        )}
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <GradientButton
                    title="Continue"
                    onPress={handleContinue}
                    variant={selectedGoals.length > 0 ? 'primary' : 'secondary'}
                    style={{ opacity: selectedGoals.length > 0 ? 1 : 0.5 }}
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
    backButton: {
        marginBottom: Layout.spacing.m,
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
    list: {
        padding: Layout.spacing.l,
        gap: Layout.spacing.m,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.dark.surface,
        borderRadius: Layout.borderRadius.l,
        padding: Layout.spacing.m,
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    cardSelected: {
        borderColor: Colors.dark.accent,
        backgroundColor: 'rgba(180, 244, 0, 0.1)',
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Layout.spacing.m,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.dark.surfaceHighlight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainerSelected: {
        backgroundColor: Colors.dark.accent,
    },
    goalName: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    goalNameSelected: {
        color: Colors.dark.accent,
    },
    footer: {
        padding: Layout.spacing.l,
    },
});
