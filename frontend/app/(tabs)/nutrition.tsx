import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Layout } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { StatRing } from '../../components/StatRing';
import { GradientButton } from '../../components/GradientButton';

export default function Nutrition() {
    const [searchQuery, setSearchQuery] = useState('');

    // Mock data for now
    const dailyGoal = 2500;
    const consumed = 1250;
    const remaining = dailyGoal - consumed;
    const progress = consumed / dailyGoal;

    const macros = [
        { label: 'Protein', current: 90, goal: 180, color: '#FF453A' },
        { label: 'Carbs', current: 150, goal: 300, color: '#32D74B' },
        { label: 'Fats', current: 45, goal: 80, color: '#FFD60A' },
    ];

    const meals = [
        { id: 1, name: 'Breakfast', calories: 450, items: ['Oatmeal', 'Banana', 'Protein Shake'] },
        { id: 2, name: 'Lunch', calories: 800, items: ['Chicken Breast', 'Rice', 'Broccoli'] },
    ];

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.header}>
                <Text style={styles.headerTitle}>NUTRITION</Text>
                <TouchableOpacity style={styles.addButton}>
                    <Ionicons name="add" size={28} color={Colors.dark.text} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Calorie Ring */}
                <View style={styles.ringContainer}>
                    <StatRing
                        progress={progress}
                        size={200}
                        strokeWidth={16}
                        color={Colors.dark.accent}
                        icon={
                            <View style={styles.ringCenter}>
                                <Text style={styles.caloriesValue}>{remaining}</Text>
                                <Text style={styles.caloriesLabel}>kcal left</Text>
                            </View>
                        }
                    />
                </View>

                {/* Macros */}
                <View style={styles.macrosContainer}>
                    {macros.map((macro, index) => (
                        <View key={index} style={styles.macroItem}>
                            <Text style={styles.macroLabel}>{macro.label}</Text>
                            <View style={styles.macroBarBg}>
                                <View
                                    style={[
                                        styles.macroBarFill,
                                        { width: `${(macro.current / macro.goal) * 100}%`, backgroundColor: macro.color }
                                    ]}
                                />
                            </View>
                            <Text style={styles.macroValue}>{macro.current} / {macro.goal}g</Text>
                        </View>
                    ))}
                </View>

                {/* Search Food */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={Colors.dark.textSecondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Log food..."
                        placeholderTextColor={Colors.dark.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* Meals Log */}
                <View style={styles.mealsContainer}>
                    <Text style={styles.sectionTitle}>Today's Meals</Text>
                    {meals.map((meal) => (
                        <GlassCard key={meal.id} style={styles.mealCard}>
                            <View style={styles.mealHeader}>
                                <Text style={styles.mealName}>{meal.name}</Text>
                                <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
                            </View>
                            <Text style={styles.mealItems}>{meal.items.join(', ')}</Text>
                        </GlassCard>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    header: {
        paddingHorizontal: Layout.spacing.l,
        paddingTop: 60,
        paddingBottom: Layout.spacing.m,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: Colors.dark.text,
        letterSpacing: 1,
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.dark.surfaceHighlight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    ringContainer: {
        alignItems: 'center',
        marginVertical: Layout.spacing.l,
    },
    ringCenter: {
        alignItems: 'center',
    },
    caloriesValue: {
        fontSize: 32,
        fontWeight: '700',
        color: Colors.dark.text,
    },
    caloriesLabel: {
        fontSize: 14,
        color: Colors.dark.textSecondary,
    },
    macrosContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Layout.spacing.l,
        marginBottom: Layout.spacing.xl,
    },
    macroItem: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 4,
    },
    macroLabel: {
        fontSize: 14,
        color: Colors.dark.textSecondary,
        marginBottom: 8,
    },
    macroBarBg: {
        width: '100%',
        height: 6,
        backgroundColor: Colors.dark.surfaceHighlight,
        borderRadius: 3,
        marginBottom: 8,
        overflow: 'hidden',
    },
    macroBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    macroValue: {
        fontSize: 12,
        color: Colors.dark.text,
        fontWeight: '600',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.dark.surface,
        marginHorizontal: Layout.spacing.l,
        marginBottom: Layout.spacing.l,
        paddingHorizontal: Layout.spacing.m,
        paddingVertical: 12,
        borderRadius: Layout.borderRadius.m,
        gap: 12,
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.dark.text,
    },
    mealsContainer: {
        paddingHorizontal: Layout.spacing.l,
        gap: Layout.spacing.m,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.dark.text,
        marginBottom: Layout.spacing.s,
    },
    mealCard: {
        backgroundColor: Colors.dark.surface,
    },
    mealHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    mealName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    mealCalories: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark.accent,
    },
    mealItems: {
        fontSize: 14,
        color: Colors.dark.textSecondary,
    },
});
