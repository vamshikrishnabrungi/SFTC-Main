import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useQuery } from '@tanstack/react-query';
import { Calendar } from 'react-native-calendars';
import api from '../../utils/api';
import { format } from 'date-fns';

export default function Activity() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await api.get('/activities/stats');
      return response.data;
    },
  });

  const { data: activities } = useQuery({
    queryKey: ['activities'],
    queryFn: async () => {
      const response = await api.get('/activities');
      return response.data;
    },
  });

  const markedDates = activities?.reduce((acc: any, activity: any) => {
    const date = format(new Date(activity.completed_at), 'yyyy-MM-dd');
    acc[date] = { marked: true, dotColor: '#FFF' };
    return acc;
  }, {});

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>ACTIVITY</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={32} color="#FF6B00" />
            <Text style={styles.statValue}>{stats?.current_streak || 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="fitness" size={32} color="#00D4FF" />
            <Text style={styles.statValue}>{stats?.total_workouts || 0}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={32} color="#7CFC00" />
            <Text style={styles.statValue}>{stats?.total_minutes || 0}</Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="flash" size={32} color="#FFD700" />
            <Text style={styles.statValue}>{stats?.total_calories || 0}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
        </View>

        {/* Calendar */}
        <View style={styles.calendarContainer}>
          <Text style={styles.sectionTitle}>WORKOUT CALENDAR</Text>
          <Calendar
            markedDates={markedDates}
            theme={{
              calendarBackground: '#1A1A1A',
              dayTextColor: '#FFF',
              textDisabledColor: '#666',
              monthTextColor: '#FFF',
              textSectionTitleColor: '#999',
              todayTextColor: '#00D4FF',
              selectedDayBackgroundColor: '#FFF',
              selectedDayTextColor: '#000',
              arrowColor: '#FFF',
            }}
            style={styles.calendar}
          />
        </View>

        {/* Recent Activities */}
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>RECENT WORKOUTS</Text>
          {activities && activities.length > 0 ? (
            activities.slice(0, 5).map((activity: any) => (
              <View key={activity.id} style={styles.activityCard}>
                <View style={styles.activityIcon}>
                  <Ionicons name="checkmark-circle" size={40} color="#00D4FF" />
                </View>
                <View style={styles.activityDetails}>
                  <Text style={styles.activityTitle}>{activity.workout_title}</Text>
                  <View style={styles.activityMeta}>
                    <Text style={styles.activityMetaText}>
                      {activity.duration} min • {activity.calories_burned} cal
                    </Text>
                  </View>
                  <Text style={styles.activityDate}>
                    {format(new Date(activity.completed_at), 'MMM dd, yyyy')}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="fitness-outline" size={64} color="#333" />
              <Text style={styles.emptyStateText}>No workouts yet</Text>
              <Text style={styles.emptyStateSubtext}>Complete your first workout to see it here</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    width: '47%',
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  calendarContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: 1,
    marginBottom: 16,
  },
  calendar: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  recentSection: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 16,
  },
  activityIcon: {
    justifyContent: 'center',
  },
  activityDetails: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  activityMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityMetaText: {
    fontSize: 12,
    color: '#999',
  },
  activityDate: {
    fontSize: 12,
    color: '#666',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#666',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#444',
  },
});