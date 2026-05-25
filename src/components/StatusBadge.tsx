import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SerialConnectionStatus } from '../types/serial';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface StatusBadgeProps {
  status: SerialConnectionStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let badgeColor = colors.muted;
  let glowColor = colors.transparent;
  let textColor = colors.textPrimary;
  let label = status.toUpperCase();

  switch (status) {
    case 'Connected':
      badgeColor = colors.primary;
      glowColor = colors.glowPrimary;
      textColor = colors.textOnPrimary;
      label = 'ONLINE / CONNECTED';
      break;
    case 'Connecting':
      badgeColor = colors.warning;
      glowColor = colors.glowWarning;
      textColor = colors.textOnPrimary;
      label = 'ESTABLISHING PORT...';
      break;
    case 'Permission Required':
      badgeColor = colors.warning;
      glowColor = colors.glowWarning;
      textColor = colors.textOnPrimary;
      label = 'ACCESS PENDING';
      break;
    case 'Error':
      badgeColor = colors.error;
      glowColor = colors.glowError;
      textColor = colors.textOnError;
      label = 'HARDWARE ERR / OFFLINE';
      break;
    case 'Disconnected':
    default:
      badgeColor = colors.muted;
      glowColor = colors.transparent;
      textColor = colors.textSecondary;
      label = 'CONSOLE OFFLINE';
      break;
  }

  return (
    <View style={[styles.container, { borderColor: badgeColor, backgroundColor: glowColor }]}>
      <View style={[styles.dot, { backgroundColor: badgeColor }]} />
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: spacing.borderRadius.sm,
    borderWidth: spacing.borderWidth.thin,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: spacing.sm,
  },
  text: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    letterSpacing: 0.8,
  },
});
