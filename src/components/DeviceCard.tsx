import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SerialDevice } from '../types/serial';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface DeviceCardProps {
  device: SerialDevice;
  isSelected: boolean;
  onSelect: () => void;
  onConnect: () => void;
  isConnected: boolean;
  permissionGranted: boolean;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({
  device,
  isSelected,
  onSelect,
  onConnect,
  isConnected,
  permissionGranted,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isSelected && styles.selectedContainer,
        isConnected && styles.connectedContainer,
      ]}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={[styles.name, isSelected && { color: colors.secondary }, isConnected && { color: colors.primary }]}>
          {device.name || 'UNKNOWN USB SERIAL CONTROLLER'}
        </Text>
        <View style={[styles.statusIndicator, isConnected ? styles.dotConnected : isSelected ? styles.dotSelected : styles.dotIdle]} />
      </View>

      <View style={styles.grid}>
        <View style={styles.gridItem}>
          <Text style={styles.label}>PORT ID:</Text>
          <Text style={styles.value}>{device.deviceId}</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.label}>VENDOR ID (VID):</Text>
          <Text style={styles.value}>0x{device.vendorId}</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.label}>PRODUCT ID (PID):</Text>
          <Text style={styles.value}>0x{device.productId}</Text>
        </View>
      </View>

      {isSelected && (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              isConnected ? { borderColor: colors.error } : { borderColor: colors.primary },
            ]}
            onPress={onConnect}
          >
            <Text
              style={[
                styles.actionBtnText,
                isConnected ? { color: colors.error } : { color: colors.primary },
              ]}
            >
              {isConnected ? 'HALT PORT (DISCONNECT)' : 'INITIALIZE LINK (CONNECT)'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.border,
    borderRadius: spacing.borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  selectedContainer: {
    borderColor: colors.secondary,
  },
  connectedContainer: {
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    paddingBottom: spacing.xs,
  },
  name: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    flex: 1,
    paddingRight: spacing.sm,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotIdle: {
    backgroundColor: colors.muted,
  },
  dotSelected: {
    backgroundColor: colors.secondary,
  },
  dotConnected: {
    backgroundColor: colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  gridItem: {
    width: '48%',
  },
  label: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    color: colors.textMuted,
    fontWeight: typography.weights.bold,
  },
  value: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  actionRow: {
    marginTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: spacing.md,
  },
  actionBtn: {
    borderWidth: spacing.borderWidth.thin,
    borderRadius: spacing.borderRadius.sm,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  actionBtnText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    letterSpacing: 0.5,
  },
});
export default DeviceCard;
