import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useQuery, useMutation } from '@tanstack/react-query';
import api from '../../utils/api';
import { Colors, Layout } from '../../constants/Colors';
import { GradientButton } from '../../components/GradientButton';
import { WeeklyPlan } from '../../components/WeeklyPlan';
import { useAuthStore } from '../../store/authStore';

const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'grid' as const },
  { id: 'strength', label: 'Strength', icon: 'barbell' as const },
  { id: 'hiit', label: 'HIIT', icon: 'flame' as const },
  { id: 'yoga', label: 'Yoga', icon: 'leaf' as const },
  { id: 'cardio', label: 'Cardio', icon: 'heart' as const },
];

export default function Workouts() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const { data: workouts, isLoading } = useQuery({
    queryKey: ['workouts', selectedCategory],
    queryFn: async () => {
      const params = selectedCategory !== 'all' ? `?category=${selectedCategory}` : '';
      const response = await api.get(`/workouts${params}`);
      return response.data;
    },
  });

  const generatePlanMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post('/recommendations', {
        fitness_level: user?.fitness_level || 'beginner',
        goals: user?.goals || ['general_fitness'],
        available_time: 45,
        equipment_available: ['dumbbells', 'bodyweight'],
      });
      return response.data;
    },
    onSuccess: (data) => {
      setGeneratedPlan(data.recommendation);
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to generate plan. Please try again.');
      console.error(error);
    },
  });

  const filteredWorkouts = workouts?.filter((workout: any) =>
    workout.title.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const renderWorkoutCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.workoutCard}
      onPress={() => router.push(`/workout/${item.id}`)}
      activeOpacity={0.9}
    >
      <View style={styles.workoutCardOverlay}>
        <View style={styles.workoutCardTop}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{item.category}</Text>
          </View>
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyBadgeText}>{item.difficulty}</Text>
          </View>
        </View>
        <View style={styles.workoutCardBottom}>
          <Text style={styles.workoutTitle}>{item.title}</Text>
          <View style={styles.workoutMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={Colors.dark.textSecondary} />
              <Text style={styles.metaText}>{item.duration} min</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={14} color={Colors.dark.textSecondary} />
              <Text style={styles.metaText}>{item.total_calories} cal</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>WORKOUTS</Text>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={32} color={Colors.dark.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* AI Coach Section */}
        <View style={styles.aiSection}>
          {!generatedPlan ? (
            <View style={styles.aiPromo}>
              <Text style={styles.aiTitle}>AI S&C Coach</Text>
              <Text style={styles.aiDescription}>
                Get a personalized weekly plan based on your sport ({user?.sport || 'General'}) and goals.
              </Text>
              <GradientButton
                title="Generate My Plan"
                onPress={() => generatePlanMutation.mutate()}
                isLoading={generatePlanMutation.isPending}
                icon={<Ionicons name="sparkles" size={20} color="#000" />}
              />
            </View>
          ) : (
            <WeeklyPlan
              plan={JSON.parse(generatedPlan)}
              onStartWorkout={(day) => Alert.alert('Start Workout', `Starting ${day.workout_title}`)}
            />
          )}
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.dark.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workouts..."
            placeholderTextColor={Colors.dark.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon}
                size={20}
                color={selectedCategory === category.id ? '#000' : '#FFF'}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category.id && styles.categoryButtonTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Workouts List */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading workouts...</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filteredWorkouts.map((item: any) => (
              <View key={item.id} style={styles.gridItem}>
                {renderWorkoutCard({ item })}
              </View>
            ))}
          </View>
        )}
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
  profileButton: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  aiSection: {
    marginBottom: Layout.spacing.xl,
  },
  aiPromo: {
    marginHorizontal: Layout.spacing.l,
    padding: Layout.spacing.l,
    backgroundColor: Colors.dark.surface,
    borderRadius: Layout.borderRadius.l,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  aiTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: Layout.spacing.s,
  },
  aiDescription: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
    marginBottom: Layout.spacing.l,
    lineHeight: 24,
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
  categoriesScroll: {
    marginBottom: Layout.spacing.l,
  },
  categoriesContent: {
    paddingHorizontal: Layout.spacing.l,
    gap: 12,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  categoryButtonActive: {
    backgroundColor: Colors.dark.accent,
    borderColor: Colors.dark.accent,
  },
  categoryButtonText: {
    color: Colors.dark.text,
    fontSize: 14,
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: '#000',
  },
  loadingContainer: {
    padding: Layout.spacing.xl,
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.dark.textSecondary,
    fontSize: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Layout.spacing.l,
    gap: Layout.spacing.m,
  },
  gridItem: {
    width: '47%',
  },
  workoutCard: {
    height: 200,
    backgroundColor: Colors.dark.surface,
    borderRadius: Layout.borderRadius.l,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  workoutCardOverlay: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  workoutCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryBadgeText: {
    color: Colors.dark.text,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  difficultyBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyBadgeText: {
    color: Colors.dark.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  workoutCardBottom: {
    gap: 8,
  },
  workoutTitle: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: '700',
  },
  workoutMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: Colors.dark.textSecondary,
    fontSize: 12,
    fontWeight: '400',
  },
});