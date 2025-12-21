import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Layout } from '../../constants/Colors';
import { GradientButton } from '../../components/GradientButton';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { updateProfile } from '../../utils/api';

export default function StatsInput() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { user, setUser } = useAuthStore();
    const selectedSport = typeof params.sport === 'string' ? params.sport : user?.sport || null;
    const goalParam = typeof params.goals === 'string' ? params.goals : '';

    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleFinish = async () => {
        if (!height || !weight || !age) {
            Alert.alert('Missing Info', 'Please fill in all fields');
            return;
        }

        setIsLoading(true);
        try {
            const profileData = {
                height: parseFloat(height),
                weight: parseFloat(weight),
                age: parseInt(age),
                sport: selectedSport,
                goals: goalParam ? goalParam.split(',') : user?.goals || [],
                fitness_level: 'intermediate', // Default for now, could be another screen
                onboarding_completed: true,
            };

            const updatedUser = await updateProfile(profileData);
            setUser(updatedUser);

            // Navigate to main app
            router.replace('/(tabs)');
        } catch (error) {
            Alert.alert('Error', 'Failed to save profile');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>Your Stats</Text>
                <Text style={styles.subtitle}>
                    This helps us calculate your calorie needs and workout intensity.
                </Text>
            </View>

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Height (cm)</Text>
                    <TextInput
                        style={styles.input}
                        value={height}
                        onChangeText={setHeight}
                        keyboardType="numeric"
                        placeholder="175"
                        placeholderTextColor={Colors.dark.textTertiary}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Weight (kg)</Text>
                    <TextInput
                        style={styles.input}
                        value={weight}
                        onChangeText={setWeight}
                        keyboardType="numeric"
                        placeholder="70"
                        placeholderTextColor={Colors.dark.textTertiary}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Age</Text>
                    <TextInput
                        style={styles.input}
                        value={age}
                        onChangeText={setAge}
                        keyboardType="numeric"
                        placeholder="25"
                        placeholderTextColor={Colors.dark.textTertiary}
                    />
                </View>
            </View>

            <View style={styles.footer}>
                <GradientButton
                    title="Finish Setup"
                    onPress={handleFinish}
                    isLoading={isLoading}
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
    form: {
        padding: Layout.spacing.l,
        gap: Layout.spacing.xl,
    },
    inputGroup: {
        gap: Layout.spacing.s,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark.textSecondary,
    },
    input: {
        backgroundColor: Colors.dark.surface,
        borderRadius: Layout.borderRadius.m,
        padding: Layout.spacing.m,
        fontSize: 18,
        color: Colors.dark.text,
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    footer: {
        padding: Layout.spacing.l,
        marginTop: 'auto',
    },
});
