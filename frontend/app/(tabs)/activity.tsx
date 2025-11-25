import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useQuery } from '@tanstack/react-query';
import { Calendar } from 'react-native-calendars';
import api from '../../utils/api';
import { format } from 'date-fns';
import { Colors, Layout } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { StatRing } from '../../components/StatRing';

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
    acc[date] = { marked: true, dotColor: Colors.dark.accent };
    return acc;
  }, {});

  // Mock data for Daily Activity
  const steps = 8432;
  const stepGoal = 10000;
  const sleepHours = 7.5;
  const sleepGoal = 8;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>ACTIVITY</Text>
        </View>

        {/* Daily Activity Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DAILY TRACKING</Text>
          <View style={styles.dailyGrid}>
            {/* Steps */}
            <GlassCard style={styles.dailyCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="footsteps" size={24} color={Colors.dark.accent} />
                <Text style={styles.cardTitle}>Steps</Text>
              </View>
              <View style={styles.ringContainer}>
                <StatRing
                  progress={steps / stepGoal}
                  size={100}
                  strokeWidth={8}
                  color={Colors.dark.accent}
                  icon={
                    <View style={styles.ringCenter}>
                      <Text style={styles.ringValue}>{steps}</Text>
                      <Text style={styles.ringLabel}>/ {stepGoal}</Text>
                    </View>
                  }
                />
              </View>
            </GlassCard>

            {/* Sleep */}
            <GlassCard style={styles.dailyCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="moon" size={24} color="#5E5CE6" />
                <Text style={styles.cardTitle}>Sleep</Text>
              </View>
              <View style={styles.sleepContainer}>
                <Text style={styles.sleepValue}>{sleepHours}h</Text>
                <Text style={styles.sleepLabel}>/ {sleepGoal}h Goal</Text>
                <View style={styles.sleepBarBg}>
                  <View
                    style={[
                      styles.sleepBarFill,
                      { width: `${(sleepHours / sleepGoal) * 100}%` }
                    ]}
                  />
                </View>
              </View>
            </GlassCard>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>LIFETIME STATS</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="flame" size={28} color="#FF6B00" />
              <Text style={styles.statValue}>{stats?.current_streak || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="fitness" size={28} color="#00D4FF" />
              <Text style={styles.statValue}>{stats?.total_workouts || 0}</Text>
              <Text style={styles.statLabel}>Workouts</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="time" size={28} color="#7CFC00" />
              <Text style={styles.statValue}>{stats?.total_minutes || 0}</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="flash" size={28} color="#FFD700" />
              <Text style={styles.statValue}>{stats?.total_calories || 0}</Text>
              <Text style={styles.statLabel}>Calories</Text>
            </View>
          </View>
        </View>

        {/* Calendar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HISTORY</Text>
          <Calendar
            markedDates={markedDates}
            theme={{
              calendarBackground: Colors.dark.surface,
              dayTextColor: Colors.dark.text,
              textDisabledColor: Colors.dark.textTertiary,
              monthTextColor: Colors.dark.text,
              textSectionTitleColor: Colors.dark.textSecondary,
              todayTextColor: Colors.dark.accent,
              selectedDayBackgroundColor: Colors.dark.text,
              selectedDayTextColor: Colors.dark.background,
              arrowColor: Colors.dark.text,
              dotColor: Colors.dark.accent,
            }}
            style={styles.calendar}
          />
        </View>

        {/* Recent Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>RECENT WORKOUTS</Text>
          {activities && activities.length > 0 ? (
            activities.slice(0, 5).map((activity: any) => (
              <View key={activity.id} style={styles.activityCard}>
                <View style={styles.activityIcon}>
                  <Ionicons name="checkmark-circle" size={40} color={Colors.dark.accent} />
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
              <Ionicons name="fitness-outline" size={64} color={Colors.dark.textTertiary} />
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
    backgroundColor: Colors.dark.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Layout.spacing.l,
    paddingTop: 60,
    paddingBottom: Layout.spacing.m,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.dark.text,
    letterSpacing: 1,
  },
  section: {
    marginBottom: Layout.spacing.xl,
    paddingHorizontal: Layout.spacing.l,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    letterSpacing: 1,
    marginBottom: Layout.spacing.m,
    textTransform: 'uppercase',
  },
  dailyGrid: {
    flexDirection: 'row',
    gap: Layout.spacing.m,
  },
  dailyCard: {
    flex: 1,
    padding: Layout.spacing.m,
    backgroundColor: Colors.dark.surface,
    height: 180,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: Layout.spacing.m,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.dark.text,
  },
  ringContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  ringCenter: {
    alignItems: 'center',
  },
  ringValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  ringLabel: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
  },
  sleepContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sleepValue: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: 4,
  },
  sleepLabel: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginBottom: 12,
  },
  sleepBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: Colors.dark.surfaceHighlight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  sleepBarFill: {
    height: '100%',
    backgroundColor: '#5E5CE6',
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Layout.spacing.m,
  },
  statCard: {
    width: '47%',
    backgroundColor: Colors.dark.surface,
    padding: Layout.spacing.m,
    borderRadius: Layout.borderRadius.l,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.dark.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    fontWeight: '600',
  },
  calendar: {
    borderRadius: Layout.borderRadius.l,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: Colors.dark.surface,
    padding: Layout.spacing.m,
    borderRadius: Layout.borderRadius.l,
    marginBottom: Layout.spacing.s,
    gap: Layout.spacing.m,
    borderWidth: 1,
    borderColor: Colors.dark.border,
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
    color: Colors.dark.text,
  },
  activityMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityMetaText: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
  },
  activityDate: {
    fontSize: 12,
    color: Colors.dark.textTertiary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: Colors.dark.textTertiary,
  },
});