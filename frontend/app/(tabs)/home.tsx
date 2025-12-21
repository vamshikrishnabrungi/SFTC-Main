import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Pill, SectionHeader, ProgressBar, TextMuted, H1 } from '../ui/components';
import { colors, radii, spacing } from '../ui/tokens';

const { width } = Dimensions.get('window');

const todayWorkout = {
  title: 'Upper Body Power + Boxing Conditioning',
  focus: 'Hypertrophy',
  meta: ['45 min', 'Intermediate', 'Dumbbells'],
};

const trainingLoad = {
  today: 62,
  yesterday: 89,
  status: 'Load • Adaptive',
  tag: 'Moderate',
  recovery: 'Recovery: Good',
  progress: 0.6,
};

const activity = {
  distance: '3.2 km',
  fatigue: 'Moderate',
  consistency: '72%',
  pace: "Pace 6'40",
};

const nutrition = {
  goal: 'Eat 3,100 Cal',
  macros: [
    { label: 'Protein', value: 34 },
    { label: 'Fats', value: 29 },
    { label: 'Carbs', value: 44 },
    { label: 'Fibre', value: 64 },
  ],
  balance: { current: 741, goal: 3100 },
  helper: 'You are low on protein today.',
};

const logs = [
  {
    time: '08:00 PM',
    title: 'Dinner',
    calories: 411,
    total: 775,
    foods: 'Roti · Rice',
    status: 'Low Protein',
    statusColor: colors.accentOrange,
  },
  {
    time: '01:30 PM',
    title: 'Lunch',
    calories: 330,
    total: 775,
    foods: 'Sambar · Chicken Curry',
    status: 'Balanced',
    statusColor: colors.accentMint,
  },
];

const program = {
  title: 'Week 2 / 4 — Hypertrophy + Boxing Cycle',
  tomorrow: 'Legs + Footwork Conditioning',
  progress: 0.52,
  weekLabel: 'Week 2 / 4',
};

const lessons = [
  { title: 'Footwork Basics', meta: '2 min · Beginner' },
  { title: 'Slip + Counter Drill', meta: '7 min · Intermediate' },
];

export default function Home() {
  return (
    <Screen scroll contentContainerStyle={{ gap: spacing.l }}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.overline}>HELLO,</Text>
          <Text style={styles.athlete}>ATHLETE</Text>
          <TextMuted>Daily plan tuned by SFTC AI</TextMuted>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={32} color={colors.text} />
        </TouchableOpacity>
      </View>

      <SectionHeader title="Today’s Workout" />
      <Card style={styles.heroCard} padded={false}>
        <LinearGradient
          colors={['#8D9094', '#6E7277']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroGradient}
        >
          <Pill
            label={todayWorkout.focus.toUpperCase()}
            color="#D7E7AB"
            textColor="#0B0B0B"
            icon={<Ionicons name="barbell" size={16} color="#0B0B0B" />}
          />
          <Text style={styles.heroTitle}>{todayWorkout.title.toUpperCase()}</Text>
          <TextMuted style={styles.heroMeta}>{todayWorkout.meta.join(' • ')}</TextMuted>
        </LinearGradient>
      </Card>

      <SectionHeader title="Training Load" />
      <Card style={styles.trainingCard}>
        <View style={styles.trainingTop}>
          <View>
            <Text style={styles.trainingLabel}>Today</Text>
            <H1 style={{ marginBottom: 4 }}>62 AU</H1>
            <TextMuted>{trainingLoad.status}</TextMuted>
          </View>
          <View style={styles.trainingPills}>
            <Pill label={trainingLoad.tag} color="#D7E7AB" textColor="#0B0B0B" icon={<Ionicons name="pulse" size={16} color="#0B0B0B" />} />
            <Pill label={trainingLoad.recovery} color="#D5E9EF" textColor="#0B0B0B" />
          </View>
        </View>
        <View style={{ marginVertical: spacing.m }}>
          <ProgressBar value={trainingLoad.progress} trackColor="#E5E7EB" fillColor={colors.accentGreen} />
        </View>
        <TextMuted style={{ marginBottom: 4 }}>Yesterday: {trainingLoad.yesterday} AU</TextMuted>
        <TextMuted>Yesterday was hard. Today is moderate. Tomorrow scales automatically.</TextMuted>
      </Card>

      <SectionHeader title="Activity" />
      <Card style={styles.activityCard}>
        <View style={styles.activityHeader}>
          <View>
            <Text style={styles.activityTitle}>Run</Text>
          </View>
          <Pill label={activity.pace} color="#E9F7DE" textColor="#1B5E20" icon={<Ionicons name="time-outline" size={14} color="#1B5E20" />} />
        </View>
        <View style={styles.activityRow}>
          <View style={styles.activityStat}>
            <Text style={styles.activityStatValue}>{activity.distance}</Text>
            <TextMuted>Distance</TextMuted>
          </View>
          <View style={styles.activityStat}>
            <Text style={styles.activityStatValue}>{activity.fatigue}</Text>
            <TextMuted>Fatigue</TextMuted>
          </View>
          <View style={styles.activityStat}>
            <Text style={styles.activityStatValue}>{activity.consistency}</Text>
            <TextMuted>Consistency</TextMuted>
          </View>
        </View>
        <View style={styles.barChart}>
          {[5, 7, 6, 8, 9, 7, 5].map((h, i) => (
            <View key={i} style={[styles.bar, { height: h * 4 }]} />
          ))}
        </View>
        <TextMuted style={{ marginTop: spacing.s }}>Keep steady; next run picks up intensity.</TextMuted>
        <Ionicons name="chevron-forward" size={20} color={colors.muted} style={styles.activityChevron} />
      </Card>

      <SectionHeader title="Nutrition" />
      <Card style={styles.nutritionCard}>
        <View style={styles.nutritionHeader}>
          <View>
            <Text style={styles.nutritionTitle}>Track Food</Text>
            <TextMuted>{nutrition.goal}</TextMuted>
          </View>
          <View style={{ flexDirection: 'row', gap: spacing.s }}>
            <TouchableOpacity style={styles.iconCircle}>
              <Ionicons name="camera-outline" size={18} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconCircle}>
              <Ionicons name="add" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.macroGrid}>
          {nutrition.macros.map((macro) => (
            <View key={macro.label} style={styles.macroItem}>
              <View style={styles.ringOuter}>
                <View style={[styles.ringInner, { borderColor: '#E5E7EB' }]} />
                <View style={[styles.ringProgress, { transform: [{ rotateZ: `${macro.value * 3.6}deg` }] }]} />
              </View>
              <Text style={styles.macroValue}>{macro.value}%</Text>
              <TextMuted>{macro.label}</TextMuted>
            </View>
          ))}
        </View>
        <View style={{ marginTop: spacing.m }}>
          <Text style={styles.calorieLabel}>Calorie Balance</Text>
          <ProgressBar
            value={nutrition.balance.current / nutrition.balance.goal}
            trackColor="#E5E7EB"
            fillColor={colors.accentOrange}
          />
          <View style={styles.calorieRow}>
            <TextMuted>
              {nutrition.balance.current} / {nutrition.balance.goal} kcal
            </TextMuted>
          </View>
          <TextMuted style={{ marginTop: spacing.s }}>{nutrition.helper}</TextMuted>
        </View>
      </Card>

      <SectionHeader title="Today’s Logs" />
      <View style={{ gap: spacing.m }}>
        {logs.map((log) => (
          <Card key={log.title + log.time} style={styles.logCard}>
            <View style={styles.logTimeBlock}>
              <Text style={styles.logTime}>{log.time}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.logHeader}>
                <Text style={styles.logTitle}>{log.title}</Text>
                <Pill label={log.status} color={`${log.statusColor}33`} textColor={colors.text} />
              </View>
              <Text style={styles.logCalories}>
                {log.calories} / {log.total} Cal Eaten
              </Text>
              <TextMuted>{log.foods}</TextMuted>
            </View>
          </Card>
        ))}
      </View>

      <SectionHeader title="Your Program" />
      <Card style={styles.programCard}>
        <Text style={styles.programTitle}>Your Program</Text>
        <Text style={styles.programSubtitle}>{program.title}</Text>
        <TextMuted>Tomorrow: {program.tomorrow}</TextMuted>
        <View style={{ marginVertical: spacing.m }}>
          <ProgressBar value={program.progress} trackColor="#E5E7EB" fillColor={colors.accentMint} />
          <View style={styles.programFooterRow}>
            <TextMuted>{program.weekLabel}</TextMuted>
          </View>
        </View>
        <TextMuted>AI updates weekly based on training load.</TextMuted>
        <View style={{ marginTop: spacing.m, alignItems: 'flex-start' }}>
          <TouchableOpacity style={[styles.iconCircle, { backgroundColor: colors.accentMint, paddingHorizontal: spacing.l + 6 }]}>
            <Text style={{ fontWeight: '700', color: colors.text }}>View Plan</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.text} style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>
      </Card>

      <SectionHeader title="Sport IQ" />
      <Card style={styles.sportCard}>
        <View style={styles.sportHeader}>
          <View>
            <Text style={styles.sportTitle}>Sport IQ</Text>
            <TextMuted>Recommended for boxing today</TextMuted>
          </View>
          <TouchableOpacity>
            <Text style={styles.sectionAction}>Open</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.m }}
          style={{ marginTop: spacing.m }}
        >
          {lessons.map((lesson) => (
            <View key={lesson.title} style={styles.lessonCard}>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <TextMuted>{lesson.meta}</TextMuted>
            </View>
          ))}
        </ScrollView>
        <View style={{ marginTop: spacing.m }}>
          <TouchableOpacity style={[styles.iconCircle, { backgroundColor: '#D5E9EF', paddingHorizontal: spacing.l + 6 }]}>
            <Text style={{ fontWeight: '700', color: colors.text }}>View All Lessons</Text>
          </TouchableOpacity>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overline: {
    fontSize: 12,
    color: colors.muted,
    letterSpacing: 0.6,
  },
  athlete: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0.5,
    color: colors.text,
    marginBottom: 6,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F6F8',
  },
  heroCard: {
    overflow: 'hidden',
  },
  heroGradient: {
    padding: spacing.l,
    borderRadius: radii.card,
    minHeight: width * 0.45,
    justifyContent: 'space-between',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.bg,
    lineHeight: 28,
  },
  heroMeta: {
    color: 'rgba(255,255,255,0.86)',
    marginTop: spacing.s,
  },
  trainingCard: {
    backgroundColor: '#F4F9EC',
  },
  trainingTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trainingLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  trainingPills: {
    gap: spacing.s,
  },
  activityCard: {},
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  activityRow: {
    flexDirection: 'row',
    marginTop: spacing.m,
    justifyContent: 'space-between',
  },
  activityStat: {
    flex: 1,
  },
  activityStatValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    marginTop: spacing.m,
  },
  bar: {
    width: 10,
    borderRadius: 999,
    backgroundColor: '#7DB7F5',
  },
  activityChevron: {
    position: 'absolute',
    right: 0,
    bottom: -spacing.m,
  },
  nutritionCard: {
    backgroundColor: '#F8FBFF',
  },
  nutritionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nutritionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  iconCircle: {
    backgroundColor: '#EFF2F5',
    borderRadius: 999,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  macroGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginTop: spacing.m,
    gap: spacing.m,
  },
  macroItem: {
    width: '22%',
    alignItems: 'center',
  },
  ringOuter: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 10,
    borderColor: '#EF956633',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringInner: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 6,
  },
  ringProgress: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 6,
    borderColor: colors.accentOrange,
    borderStyle: 'solid',
  },
  macroValue: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: spacing.s,
    color: colors.text,
  },
  calorieLabel: {
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.s,
  },
  calorieRow: {
    marginTop: spacing.s,
  },
  logCard: {
    flexDirection: 'row',
    gap: spacing.m,
    alignItems: 'center',
  },
  logTimeBlock: {
    width: 68,
  },
  logTime: {
    fontSize: 13,
    color: colors.muted,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.s,
  },
  logTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  logCalories: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  programCard: {},
  programTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  programSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.s,
  },
  programFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.s,
  },
  sportCard: {},
  sportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sportTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  sectionAction: {
    fontWeight: '700',
    color: colors.muted,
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
});
