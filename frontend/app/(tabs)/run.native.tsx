import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Pill, TextMuted } from '../ui/components';
import { colors, spacing, radii } from '../ui/tokens';

const { width, height } = Dimensions.get('window');

const filters = ['Length', 'Elevation', 'Surface', 'Difficulty'];
const routes = [
  { title: 'Bay Trail Loop', distance: '5.2 km', elevation: '120 m', difficulty: 'Moderate', time: '32 min' },
  { title: 'Marina Tempo', distance: '3.8 km', elevation: '45 m', difficulty: 'Easy', time: '21 min' },
];

export default function Run() {
  if (Platform.OS === 'web') {
    // Safe fallback to avoid native module import on web
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg, padding: spacing.l }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, textAlign: 'center' }}>
          Run tracking is available on mobile devices.
        </Text>
      </View>
    );
  }

  // Lazy-load react-native-maps only on native
  const MapModule = require('react-native-maps');
  const MapView = MapModule.default;
  const PROVIDER_GOOGLE = MapModule.PROVIDER_GOOGLE;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <MapView
        style={{ width, height }}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
      />

      <View style={styles.topFilters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.s }}>
          {filters.map((f) => (
            <TouchableOpacity key={f} style={styles.filterChip}>
              <Text style={styles.filterText}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.fabColumn}>
          <TouchableOpacity style={styles.fab}>
            <Ionicons name="layers-outline" size={18} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.fab}>
            <Ionicons name="bookmark-outline" size={18} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.fab}>
            <Ionicons name="navigate-outline" size={18} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        <View style={styles.segmentRow}>
          {['Routes', 'Territory', 'Clubs', 'History'].map((seg, idx) => (
            <TouchableOpacity key={seg} style={[styles.segment, idx === 0 && styles.segmentActive]}>
              <Text style={[styles.segmentText, idx === 0 && styles.segmentTextActive]}>{seg}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sheetHeader}>
          <View>
            <Text style={styles.sheetTitle}>Nearby Routes</Text>
            <TextMuted>2 curated picks</TextMuted>
          </View>
          <Pill label="Made for you" color="#E9F7DE" textColor="#1B5E20" />
        </View>

        <ScrollView contentContainerStyle={{ gap: spacing.m }} showsVerticalScrollIndicator={false}>
          {routes.map((route) => (
            <Card key={route.title}>
              <View style={styles.routeHeader}>
                <View>
                  <Text style={styles.routeTitle}>{route.title}</Text>
                  <TextMuted>{route.distance} · {route.elevation} · {route.difficulty}</TextMuted>
                </View>
                <Pill label={route.time} color="#F4F6F8" textColor={colors.text} />
              </View>
              <View style={styles.routeFooter}>
                <TouchableOpacity style={styles.useButton}>
                  <Text style={styles.useButtonText}>Use this route</Text>
                </TouchableOpacity>
                <View style={{ flexDirection: 'row', gap: spacing.s }}>
                  <TouchableOpacity style={styles.iconCircle}>
                    <Ionicons name="eye-outline" size={16} color={colors.text} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconCircle}>
                    <Ionicons name="share-outline" size={16} color={colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topFilters: {
    position: 'absolute',
    top: spacing.xl,
    left: spacing.l,
    right: spacing.l,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  filterChip: {
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.s,
    backgroundColor: '#F4F6F8',
    borderRadius: radii.pill,
  },
  filterText: {
    fontWeight: '700',
    color: colors.text,
  },
  fabColumn: {
    gap: spacing.s,
  },
  fab: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(0,0,0,0.12)',
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.bg,
    borderTopLeftRadius: radii.card,
    borderTopRightRadius: radii.card,
    padding: spacing.l,
    maxHeight: height * 0.55,
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
  },
  dragHandle: {
    alignSelf: 'center',
    width: 60,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#E5E7EB',
    marginBottom: spacing.m,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: spacing.s,
    marginBottom: spacing.m,
  },
  segment: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    borderRadius: radii.pill,
    backgroundColor: '#F4F6F8',
  },
  segmentActive: {
    backgroundColor: '#D5E9EF',
  },
  segmentText: {
    fontWeight: '700',
    color: colors.muted,
  },
  segmentTextActive: {
    color: colors.text,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  routeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.m,
  },
  useButton: {
    backgroundColor: colors.text,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
  },
  useButtonText: {
    color: colors.bg,
    fontWeight: '800',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F4F6F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
