import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useSerialStore } from '../services/store';
import { DeviceCard } from '../components/DeviceCard';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export const ConnectionScreen: React.FC = () => {
  const {
    devices,
    selectedDevice,
    isScanning,
    connectionStatus,
    scanDevices,
    selectDevice,
    connect,
    disconnect,
    mockMode,
  } = useSerialStore();

  useEffect(() => {
    // Proactively scan on mount
    scanDevices();
  }, []);

  const handleConnectToggle = () => {
    if (connectionStatus === 'Connected') {
      disconnect();
    } else {
      connect();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Panel */}
        <View style={styles.header}>
          <Text style={styles.title}>USB HARDWARE INTERFACE</Text>
          <Text style={styles.subtitle}>
            {mockMode
              ? '[MOCK CONTROLLER ACTIVE - SIMULATOR MODE]'
              : '[REAL HARDWARE ACTIVE - OTG HOST MODE]'}
          </Text>
        </View>

        {/* Device Scanner Box */}
        <View style={styles.scanRow}>
          <Text style={styles.sectionLabel}>DISCOVERED DEVICES ({devices.length})</Text>
          <TouchableOpacity
            style={[styles.scanBtn, isScanning && styles.scanBtnDisabled]}
            onPress={scanDevices}
            disabled={isScanning}
          >
            {isScanning ? (
              <ActivityIndicator size="small" color={colors.secondary} />
            ) : (
              <Text style={styles.scanBtnText}>RE-SCAN DEVICES</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Device List */}
        <View style={styles.listFrame}>
          {devices.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>[NO COMPORT INTERFACES DETECTED]</Text>
              <Text style={styles.emptySub}>
                {mockMode
                  ? 'Verify store initialization or trigger RE-SCAN.'
                  : 'Plug in OTG adapter and USB-to-Serial converter.'}
              </Text>
            </View>
          ) : (
            <FlatList
              data={devices}
              keyExtractor={(item) => item.deviceId}
              renderItem={({ item }) => {
                const isSelected = selectedDevice?.deviceId === item.deviceId;
                const isConnected = isSelected && connectionStatus === 'Connected';
                return (
                  <DeviceCard
                    device={item}
                    isSelected={isSelected}
                    isConnected={isConnected}
                    permissionGranted={true}
                    onSelect={() => selectDevice(isSelected ? null : item)}
                    onConnect={handleConnectToggle}
                  />
                );
              }}
              contentContainerStyle={styles.listContent}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.layout,
  },
  header: {
    marginBottom: spacing.lg,
    borderBottomWidth: spacing.borderWidth.thin,
    borderBottomColor: colors.border,
    paddingBottom: spacing.sm,
  },
  title: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
    fontWeight: typography.weights.bold,
  },
  subtitle: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.xs,
    color: colors.secondary,
    fontWeight: typography.weights.medium,
    marginTop: spacing.xxs,
  },
  scanRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionLabel: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: typography.weights.bold,
  },
  scanBtn: {
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.secondary,
    borderRadius: spacing.borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.glowSecondary,
    minWidth: 120,
    alignItems: 'center',
  },
  scanBtnDisabled: {
    borderColor: colors.border,
    backgroundColor: colors.transparent,
  },
  scanBtnText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
    color: colors.secondary,
    fontWeight: typography.weights.bold,
  },
  listFrame: {
    flex: 1,
  },
  listContent: {
    paddingBottom: spacing.md,
  },
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.border,
    borderRadius: spacing.borderRadius.md,
    backgroundColor: colors.surface,
    padding: spacing.xxl,
    opacity: 0.6,
  },
  emptyText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    color: colors.error,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.sm,
  },
  emptySub: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
  },
});
export default ConnectionScreen;
