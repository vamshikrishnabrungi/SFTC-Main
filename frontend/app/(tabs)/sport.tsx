import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, SectionHeader, TextMuted } from '../ui/components';
import { colors, spacing, radii } from '../ui/tokens';

const categories = ['Technique', 'Tactics', 'Nutrition', 'Recovery'];
const lessons = [
  { title: 'Footwork Basics', meta: '2 min · Beginner' },
  { title: 'Slip + Counter Drill', meta: '7 min · Intermediate' },
  { title: 'Ring Control 101', meta: '5 min · Intermediate' },
];

export default function Sport() {
  const [active, setActive] = useState('Technique');

  return (
    <Screen scroll contentContainerStyle={{ gap: spacing.l }}>
      <SectionHeader title="Sport" />

      <Card>
        <Text style={styles.title}>Sport IQ</Text>
        <TextMuted>Recommended for boxing today</TextMuted>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.s, marginTop: spacing.m }}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, active === cat && styles.chipActive]}
              onPress={() => setActive(cat)}
            >
              <Text style={[styles.chipText, active === cat && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.m, marginTop: spacing.m }}
        >
          {lessons.map((lesson) => (
            <View key={lesson.title} style={styles.lessonCard}>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <TextMuted>{lesson.meta}</TextMuted>
            </View>
          ))}
        </ScrollView>

        <View style={{ marginTop: spacing.m }}>
          <TouchableOpacity style={styles.mintButton}>
            <Text style={{ fontWeight: '700', color: colors.text }}>View All Lessons</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.s,
    borderRadius: radii.pill,
    backgroundColor: '#F4F6F8',
  },
  chipActive: {
    backgroundColor: '#D5E9EF',
  },
  chipText: {
    fontWeight: '700',
    color: colors.muted,
  },
  chipTextActive: {
    color: colors.text,
  },
  lessonCard: {
    width: 180,
    padding: spacing.m,
    borderRadius: radii.inner,
    backgroundColor: '#F9FBFD',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: '#E7EEF3',
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.s,
  },
  mintButton: {
    backgroundColor: '#D5E9EF',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.m,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s,
  },
});
