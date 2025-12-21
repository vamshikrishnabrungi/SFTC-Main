import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../../store/authStore';
import { useQuery } from '@tanstack/react-query';
import api from '../../utils/api';
import { colors, spacing, radii } from '../ui/tokens';
import { Card, Pill, Screen, TextMuted } from '../ui/components';

export default function Profile() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await api.get('/activities/stats');
      return response.data;
    },
  });

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  const rows = [
    { icon: 'person-outline', label: 'Edit Profile' },
    { icon: 'fitness-outline', label: 'My Goals' },
    { icon: 'scale-outline', label: 'Body Measurements' },
    { icon: 'settings-outline', label: 'Settings' },
    { icon: 'help-circle-outline', label: 'Help & Support' },
  ];

  return (
    <Screen scroll contentContainerStyle={{ gap: spacing.l }}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color={colors.text} />
        </View>
        <Text style={styles.name}>{user?.name || 'Athlete'}</Text>
        <TextMuted>{user?.email}</TextMuted>
      </View>

      <Card>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{stats?.total_workouts || 0}</Text>
            <TextMuted>Workouts</TextMuted>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{stats?.current_streak || 0}</Text>
            <TextMuted>Day Streak</TextMuted>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{Math.floor((stats?.total_minutes || 0) / 60)}</Text>
            <TextMuted>Hours</TextMuted>
          </View>
        </View>
      </Card>

      <Card style={{ paddingHorizontal: 0 }}>
        {rows.map((row) => (
          <TouchableOpacity key={row.label} style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name={row.icon as any} size={22} color={colors.text} />
              <Text style={styles.rowLabel}>{row.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.row} onPress={() => router.push('/trainer/dashboard')}>
          <View style={styles.rowLeft}>
            <Ionicons name="briefcase-outline" size={22} color={colors.text} />
            <Text style={styles.rowLabel}>Trainer Portal</Text>
          </View>
          <Pill label="Pro" color="#D5E9EF" textColor={colors.text} />
        </TouchableOpacity>
      </Card>

      <Card style={{ paddingHorizontal: 0 }}>
        <TouchableOpacity style={styles.row} onPress={handleLogout}>
          <View style={styles.rowLeft}>
            <Ionicons name="log-out-outline" size={22} color="#FF4444" />
            <Text style={[styles.rowLabel, { color: '#FF4444' }]}>Logout</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </TouchableOpacity>
      </Card>

      <View style={styles.version}>
        <TextMuted>Version 1.0.0</TextMuted>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: spacing.s,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F4F6F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.m,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  version: {
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
});
