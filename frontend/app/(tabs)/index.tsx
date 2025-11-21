import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, RefreshControl } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useQuery } from '@tanstack/react-query';
import api from '../../utils/api';
import { useAuthStore } from '../../store/authStore';

export default function Home() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);

  const { data: workouts, refetch: refetchWorkouts } = useQuery({
    queryKey: ['workouts'],
    queryFn: async () => {
      const response = await api.get('/workouts');
      return response.data;
    },
  });

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await api.get('/activities/stats');
      return response.data;
    },
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchWorkouts();
    setRefreshing(false);
  };

  const featuredWorkout = workouts?.[0];
  const quickWorkouts = workouts?.slice(1, 4) || [];

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            tintColor="#000"
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>HELLO,</Text>
            <Text style={styles.userName}>{user?.name?.toUpperCase() || 'ATHLETE'}</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
            <Ionicons name="person-circle" size={40} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Stats Bar */}
        {stats && (
          <View style={styles.statsBar}>
            <View style={styles.statItem}>
              <Ionicons name="flame" size={20} color="#FF6B00" />
              <Text style={styles.statValue}>{stats.current_streak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="fitness" size={20} color="#00D4FF" />
              <Text style={styles.statValue}>{stats.total_workouts}</Text>
              <Text style={styles.statLabel}>Workouts</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="time" size={20} color="#7CFC00" />
              <Text style={styles.statValue}>{stats.total_minutes}</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </View>
          </View>
        )}

        {/* Featured Workout */}
        {featuredWorkout && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>FEATURED</Text>
            <TouchableOpacity 
              style={styles.featuredCard}
              onPress={() => router.push(`/workout/${featuredWorkout.id}`)}
            >
              <View style={styles.featuredOverlay}>
                <View style={styles.featuredBadge}>
                  <Text style={styles.featuredBadgeText}>{featuredWorkout.category}</Text>
                </View>
                <View style={styles.featuredContent}>
                  <Text style={styles.featuredTitle}>{featuredWorkout.title.toUpperCase()}</Text>
                  <View style={styles.featuredMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color="#000" />
              <Text style={styles.metaText}>{featuredWorkout.duration} min</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={16} color="#000" />
              <Text style={styles.metaText}>{featuredWorkout.total_calories} cal</Text>
            </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Workouts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>QUICK WORKOUTS</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/workouts')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {quickWorkouts.map((workout: any) => (
              <TouchableOpacity 
                key={workout.id}
                style={styles.quickCard}
                onPress={() => router.push(`/workout/${workout.id}`)}
              >
                <View style={styles.quickCardOverlay}>
                  <View style={styles.quickBadge}>
                    <Text style={styles.quickBadgeText}>{workout.difficulty}</Text>
                  </View>
                  <View style={styles.quickContent}>
                    <Text style={styles.quickTitle}>{workout.title}</Text>
                    <Text style={styles.quickMeta}>{workout.duration} min</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* AI Recommendations Button */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.aiButton}
            onPress={() => router.push('/(tabs)/workouts?tab=ai')}
          >
            <View style={styles.aiButtonContent}>
              <Ionicons name="sparkles" size={24} color="#000" />
              <View style={styles.aiButtonText}>
                <Text style={styles.aiButtonTitle}>Get AI Recommendations</Text>
                <Text style={styles.aiButtonSubtitle}>Personalized workouts for your goals</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#000" />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
  },
  userName: {
    fontSize: 32,
    fontWeight: '900',
    color: '#000',
    marginTop: 4,
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
    fontWeight: '400',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    letterSpacing: 1,
  },
  viewAll: {
    fontSize: 14,
    color: '#666',
    fontWeight: '400',
  },
  featuredCard: {
    height: 280,
    marginHorizontal: 24,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F5F5F5',
  },
  featuredOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    padding: 24,
    justifyContent: 'space-between',
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  featuredBadgeText: {
    color: '#000',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  featuredContent: {
    gap: 12,
  },
  featuredTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#000',
    lineHeight: 36,
  },
  featuredMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '400',
  },
  horizontalScroll: {
    paddingLeft: 24,
  },
  quickCard: {
    width: 200,
    height: 150,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F5F5F5',
  },
  quickCardOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    padding: 16,
    justifyContent: 'space-between',
  },
  quickBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  quickBadgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  quickContent: {
    gap: 4,
  },
  quickTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  quickMeta: {
    fontSize: 12,
    color: '#666',
    fontWeight: '400',
  },
  aiButton: {
    marginHorizontal: 24,
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  aiButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  aiButtonText: {
    flex: 1,
  },
  aiButtonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  aiButtonSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontWeight: '400',
  },
});