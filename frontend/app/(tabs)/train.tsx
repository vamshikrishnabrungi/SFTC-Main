import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, SectionHeader, Pill, ProgressBar, TextMuted } from '../ui/components';
import { colors, spacing, radii } from '../ui/tokens';

const week = [
  { day: 'Mon', title: 'Upper Power', duration: '45 min', focus: 'Hypertrophy', active: true },
  { day: 'Tue', title: 'Footwork + Conditioning', duration: '35 min', focus: 'Boxing', active: false },
  { day: 'Wed', title: 'Lower Strength', duration: '50 min', focus: 'Strength', active: false },
  { day: 'Thu', title: 'Mobility + Core', duration: '25 min', focus: 'Recovery', active: false },
];

export default function Train() {
  return (
    <Screen scroll contentContainerStyle={{ gap: spacing.l }}>
      <SectionHeader title="Train" />

      <Card>
        <View style={styles.aiHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>AI S&C Coach</Text>
            <TextMuted>Generate or update your program anytime.</TextMuted>
          </View>
          <Pill label="Hypertrophy" color="#D7E7AB" textColor={colors.text} icon={<Ionicons name="barbell" size={14} color={colors.text} />} />
        </View>
        <TouchableOpacity style={styles.generateButton}>
          <Text style={styles.generateText}>Generate My Plan</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.text} />
        </TouchableOpacity>
      </Card>

      <SectionHeader title="This Week" />
      <Card>
        {week.map((item, idx) => (
          <TouchableOpacity key={item.day} style={[styles.dayRow, idx < week.length - 1 && styles.divider]}>
            <View style={styles.dayLeft}>
              <View style={[styles.dayDot, item.active && { backgroundColor: colors.accentGreen }]} />
              <View>
                <Text style={styles.dayLabel}>{item.day}</Text>
                <Text style={styles.dayTitle}>{item.title}</Text>
                <TextMuted>{item.duration} · {item.focus}</TextMuted>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </TouchableOpacity>
        ))}
      </Card>

      <SectionHeader title="Progress" />
      <Card>
        <Text style={styles.progressTitle}>Week 2 / 4 — Hypertrophy + Boxing Cycle</Text>
        <TextMuted>Tomorrow: Legs + Footwork Conditioning</TextMuted>
        <View style={{ marginVertical: spacing.m }}>
          <ProgressBar value={0.52} trackColor="#E5E7EB" fillColor={colors.accentMint} />
          <View style={styles.progressFooter}>
            <TextMuted>Week 2 / 4</TextMuted>
          </View>
        </View>
        <TouchableOpacity style={styles.mintButton}>
          <Text style={{ fontWeight: '700', color: colors.text }}>View Plan</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.text} />
        </TouchableOpacity>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m,
  },
  generateButton: {
    marginTop: spacing.m,
    backgroundColor: colors.text,
    borderRadius: radii.pill,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.s,
  },
  generateText: {
    color: colors.bg,
    fontWeight: '800',
    fontSize: 15,
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.s,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
  },
  dayLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m,
  },
  dayDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.border,
  },
  dayLabel: {
    fontSize: 13,
    color: colors.muted,
    fontWeight: '700',
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  progressFooter: {
    marginTop: spacing.s,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mintButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#D5E9EF',
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s,
  },
});
