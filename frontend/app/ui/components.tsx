import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadowStyle, spacing } from './tokens';

type CardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  padded?: boolean;
  gradient?: React.ReactNode;
};

export const Screen = ({
  children,
  scroll,
  contentContainerStyle,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  contentContainerStyle?: ViewStyle;
}) => {
  const insets = useSafeAreaInsets();
  if (scroll) {
    return (
      <ScrollView
        style={[styles.screen, { paddingTop: insets.top + spacing.s }]}
        contentContainerStyle={[{ paddingBottom: insets.bottom + spacing.xl }, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }
  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.s }]}>{children}</View>
  );
};

export const Card = ({ children, style, padded = true }: CardProps) => {
  return (
    <View style={[styles.card, padded && styles.cardPadded, style]}>
      {children}
    </View>
  );
};

export const Pill = ({
  label,
  color = colors.pillGray,
  textColor = colors.text,
  icon,
}: {
  label: string;
  color?: string;
  textColor?: string;
  icon?: React.ReactNode;
}) => (
  <View style={[styles.pill, { backgroundColor: color }]}>
    {icon ? <View style={styles.pillIcon}>{icon}</View> : null}
    <Text style={[styles.pillText, { color: textColor }]}>{label}</Text>
  </View>
);

export const H1 = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => (
  <Text style={[styles.h1, style]}>{children}</Text>
);

export const H2 = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => (
  <Text style={[styles.h2, style]}>{children}</Text>
);

export const TextMuted = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => (
  <Text style={[styles.muted, style]}>{children}</Text>
);

export const SectionHeader = ({
  title,
  actionLabel,
  onPressAction,
}: {
  title: string;
  actionLabel?: string;
  onPressAction?: () => void;
}) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {actionLabel && onPressAction ? (
      <TouchableOpacity onPress={onPressAction}>
        <Text style={styles.sectionAction}>{actionLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

export const PrimaryButton = ({
  label,
  onPress,
  variant = 'dark',
  icon,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: 'dark' | 'mint';
  icon?: React.ReactNode;
  style?: ViewStyle;
}) => {
  const bg = variant === 'dark' ? colors.text : colors.accentMint;
  const fg = variant === 'dark' ? colors.bg : colors.text;
  return (
    <TouchableOpacity onPress={onPress} style={[styles.primaryButton, { backgroundColor: bg }, style]}>
      <Text style={[styles.primaryButtonText, { color: fg }]}>{label}</Text>
      {icon ? <View style={{ marginLeft: 8 }}>{icon}</View> : null}
    </TouchableOpacity>
  );
};

export const IconButton = ({
  icon,
  onPress,
  style,
}: {
  icon: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
}) => (
  <TouchableOpacity onPress={onPress} style={[styles.iconButton, style]}>
    {icon}
  </TouchableOpacity>
);

export const ProgressBar = ({
  value,
  trackColor = '#E5E7EB',
  fillColor = colors.accentGreen,
}: {
  value: number; // 0..1
  trackColor?: string;
  fillColor?: string;
}) => (
  <View style={[styles.progressTrack, { backgroundColor: trackColor }]}>
    <View style={[styles.progressFill, { width: `${Math.min(Math.max(value, 0), 1) * 100}%`, backgroundColor: fillColor }]} />
  </View>
);

export const MetaRow = ({ items }: { items: string[] }) => (
  <View style={styles.metaRow}>
    {items.map((item, idx) => (
      <React.Fragment key={item + idx}>
        <Text style={styles.metaText}>{item}</Text>
        {idx < items.length - 1 ? <Text style={styles.metaDot}>•</Text> : null}
      </React.Fragment>
    ))}
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: spacing.l,
  },
  card: {
    backgroundColor: colors.bg,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: colors.cardStroke,
    ...shadowStyle,
  },
  cardPadded: {
    padding: spacing.l,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    borderRadius: radii.pill,
  },
  pillIcon: {
    marginRight: 8,
  },
  pillText: {
    fontWeight: '700',
    letterSpacing: 0.2,
    fontSize: 13,
  },
  h1: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 0.2,
  },
  h2: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: 0.1,
  },
  muted: {
    color: colors.muted,
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.s,
    paddingHorizontal: spacing.xs,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  sectionAction: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.muted,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.pillGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  metaDot: {
    color: colors.muted,
    fontSize: 14,
  },
});
