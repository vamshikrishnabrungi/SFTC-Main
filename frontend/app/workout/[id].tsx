import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../utils/api';

export default function WorkoutDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const queryClient = useQueryClient();
  const [isStarted, setIsStarted] = useState(false);

  const { data: workout, isLoading } = useQuery({
    queryKey: ['workout', id],
    queryFn: async () => {
      const response = await api.get(`/workouts/${id}`);
      return response.data;
    },
  });

  const logActivityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await api.post('/activities', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      Alert.alert(
        'Workout Complete!',
        'Great job! Keep up the momentum.',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    },
  });

  const handleStartWorkout = () => {
    setIsStarted(true);
  };

  const handleCompleteWorkout = () => {
    Alert.alert(
      'Complete Workout',
      'Did you complete the full workout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Complete',
          onPress: () => {
            logActivityMutation.mutate({
              workout_id: workout.id,
              workout_title: workout.title,
              duration: workout.duration,
              calories_burned: workout.total_calories || 0,
            });
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading workout...</Text>
        </View>
      </View>
    );
  }

  if (!workout) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Workout not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header Image */}
      <View style={styles.heroImage}>
        <View style={styles.heroOverlay}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.heroBadges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{workout.category}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{workout.difficulty}</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{workout.title.toUpperCase()}</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={20} color="#999" />
              <Text style={styles.metaText}>{workout.duration} min</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={20} color="#999" />
              <Text style={styles.metaText}>{workout.total_calories} cal</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="person-outline" size={20} color="#999" />
              <Text style={styles.metaText}>{workout.trainer_name}</Text>
            </View>
          </View>
          <Text style={styles.description}>{workout.description}</Text>
        </View>

        {/* Exercises Section */}
        <View style={styles.exercisesSection}>
          <Text style={styles.sectionTitle}>EXERCISES ({workout.exercises?.length || 0})</Text>
          {workout.exercises && workout.exercises.length > 0 ? (
            workout.exercises.map((exercise: any, index: number) => (
              <View key={index} style={styles.exerciseCard}>
                <View style={styles.exerciseNumber}>
                  <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.exerciseDetails}>
                  <Text style={styles.exerciseTitle}>Exercise {index + 1}</Text>
                  <View style={styles.exerciseMeta}>
                    {exercise.sets && (
                      <Text style={styles.exerciseMetaText}>{exercise.sets} sets</Text>
                    )}
                    {exercise.reps && (
                      <Text style={styles.exerciseMetaText}> • {exercise.reps} reps</Text>
                    )}
                    {exercise.duration && (
                      <Text style={styles.exerciseMetaText}> • {exercise.duration}s</Text>
                    )}
                    {exercise.rest_time && (
                      <Text style={styles.exerciseMetaText}> • {exercise.rest_time}s rest</Text>
                    )}
                  </View>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.noExercisesText}>No exercises available for this workout</Text>
          )}
        </View>
      </ScrollView>

      {/* Bottom Action Button */}
      <View style={styles.bottomContainer}>
        {!isStarted ? (
          <TouchableOpacity style={styles.startButton} onPress={handleStartWorkout}>
            <Text style={styles.startButtonText}>START WORKOUT</Text>
            <Ionicons name="arrow-forward" size={24} color="#000" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={styles.completeButton} 
            onPress={handleCompleteWorkout}
            disabled={logActivityMutation.isPending}
          >
            <Text style={styles.completeButtonText}>
              {logActivityMutation.isPending ? 'SAVING...' : 'COMPLETE WORKOUT'}
            </Text>
            <Ionicons name="checkmark" size={24} color="#FFF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  heroImage: {
    height: 280,
    backgroundColor: '#1A1A1A',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 24,
    paddingTop: 60,
    justifyContent: 'space-between',
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  heroBadges: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  content: {
    flex: 1,
  },
  titleSection: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: 16,
    lineHeight: 36,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    color: '#CCC',
    lineHeight: 24,
  },
  exercisesSection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: 1,
    marginBottom: 16,
  },
  exerciseCard: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 16,
  },
  exerciseNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseNumberText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000',
  },
  exerciseDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  exerciseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  exerciseMeta: {
    flexDirection: 'row',
  },
  exerciseMetaText: {
    fontSize: 12,
    color: '#999',
  },
  noExercisesText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 24,
  },
  bottomContainer: {
    padding: 24,
    paddingBottom: 32,
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderTopColor: '#1A1A1A',
  },
  startButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 18,
    borderRadius: 30,
    gap: 12,
  },
  startButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  completeButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00D4FF',
    paddingVertical: 18,
    borderRadius: 30,
    gap: 12,
  },
  completeButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#666',
    fontSize: 16,
  },
});