import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Colors, Layout } from '../constants/Colors';
import { GlassCard } from './GlassCard';
import { Ionicons } from '@expo/vector-icons';

interface DayPlan {
    day: number;
    workout_title: string;
    focus: string;
    duration: number;
    exercises: string[];
}

interface WeeklyPlanProps {
    plan: {
        program_title: string;
        description: string;
        weekly_plan: DayPlan[];
    };
    onStartWorkout: (day: DayPlan) => void;
}

export const WeeklyPlan: React.FC<WeeklyPlanProps> = ({ plan, onStartWorkout }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{plan.program_title}</Text>
                <Text style={styles.description}>{plan.description}</Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {plan.weekly_plan.map((day, index) => (
                    <TouchableOpacity key={index} onPress={() => onStartWorkout(day)} activeOpacity={0.8}>
                        <GlassCard style={styles.card}>
                            <View style={styles.dayHeader}>
                                <Text style={styles.dayText}>Day {day.day}</Text>
                                <Ionicons name="chevron-forward" size={16} color={Colors.dark.textSecondary} />
                            </View>

                            <Text style={styles.workoutTitle} numberOfLines={2}>
                                {day.workout_title}
                            </Text>

                            <View style={styles.metaRow}>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{day.focus}</Text>
                                </View>
                                <Text style={styles.duration}>{day.duration} min</Text>
                            </View>

                            <View style={styles.exercisesList}>
                                {day.exercises.slice(0, 3).map((ex, i) => (
                                    <Text key={i} style={styles.exerciseText} numberOfLines={1}>
                                        • {ex}
                                    </Text>
                                ))}
                                {day.exercises.length > 3 && (
                                    <Text style={styles.moreText}>+{day.exercises.length - 3} more</Text>
                                )}
                            </View>
                        </GlassCard>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: Layout.spacing.l,
    },
    header: {
        paddingHorizontal: Layout.spacing.l,
        marginBottom: Layout.spacing.m,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.dark.text,
        marginBottom: 4,
    },
    description: {
        fontSize: 14,
        color: Colors.dark.textSecondary,
    },
    scrollContent: {
        paddingHorizontal: Layout.spacing.l,
        gap: Layout.spacing.m,
    },
    card: {
        width: 200,
        height: 220,
        backgroundColor: Colors.dark.surface,
    },
    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Layout.spacing.s,
    },
    dayText: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.dark.accent,
        textTransform: 'uppercase',
    },
    workoutTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.dark.text,
        marginBottom: Layout.spacing.s,
        height: 44,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Layout.spacing.m,
    },
    badge: {
        backgroundColor: Colors.dark.surfaceHighlight,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    badgeText: {
        fontSize: 10,
        color: Colors.dark.text,
        fontWeight: '600',
    },
    duration: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
    },
    exercisesList: {
        gap: 4,
    },
    exerciseText: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
    },
    moreText: {
        fontSize: 12,
        color: Colors.dark.textTertiary,
        fontStyle: 'italic',
    },
});
