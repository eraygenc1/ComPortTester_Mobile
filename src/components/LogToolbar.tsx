import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { useSerialStore } from '../services/store';
import { StatusBadge } from './StatusBadge';
import { LogService } from '../services/LogService';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export const LogToolbar: React.FC = () => {
  const {
    connectionStatus,
    mockMode,
    echoBehavior,
    messages,
    clearLogs,
    setMockMode,
    setEchoBehavior,
  } = useSerialStore();

  const handleExport = async (format: 'CSV' | 'JSON') => {
    if (messages.length === 0) return;
    
    try {
      const dataStr =
        format === 'CSV'
          ? LogService.exportToCSV(messages)
          : LogService.exportToJSON(messages);
          
      await Share.share({
        title: `ComPortTester Log (${format})`,
        message: dataStr,
      });
    } catch (error) {
      console.warn('Share log failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Line 1: Status & Actions */}
      <View style={styles.row}>
        <StatusBadge status={connectionStatus} />
        
        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={[styles.actionBtn, messages.length === 0 && styles.disabledBtn]}
            onPress={() => handleExport('CSV')}
            disabled={messages.length === 0}
          >
            <Text style={styles.btnText}>CSV</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, messages.length === 0 && styles.disabledBtn]}
            onPress={() => handleExport('JSON')}
            disabled={messages.length === 0}
          >
            <Text style={styles.btnText}>JSON</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, { borderColor: colors.error }]}
            onPress={clearLogs}
          >
            <Text style={[styles.btnText, { color: colors.error }]}>CLS</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Line 2: Mock & Echo Behavior Controls */}
      <View style={[styles.row, styles.divider]}>
        <View style={styles.toggleRow}>
          <Text style={styles.controlLabel}>MOCK MODE:</Text>
          <TouchableOpacity
            style={[
              styles.toggleBtn,
              mockMode ? styles.toggleActive : styles.toggleInactive,
            ]}
            onPress={() => setMockMode(!mockMode)}
          >
            <Text style={[styles.toggleText, { color: mockMode ? colors.textOnPrimary : colors.textSecondary }]}>
              {mockMode ? 'SIMULATOR' : 'HARDWARE'}
            </Text>
          </TouchableOpacity>
        </View>

        {mockMode && (
          <View style={styles.toggleRow}>
            <Text style={styles.controlLabel}>ECHO MODE:</Text>
            <TouchableOpacity
              style={[
                styles.toggleBtn,
                echoBehavior === 'ECHO' ? styles.echoActive : styles.echoInactive,
              ]}
              onPress={() => setEchoBehavior(echoBehavior === 'ECHO' ? 'NACK' : 'ECHO')}
            >
              <Text style={[styles.toggleText, { color: echoBehavior === 'ECHO' ? colors.textOnPrimary : colors.textSecondary }]}>
                {echoBehavior === 'ECHO' ? 'AUTO_ECHO' : 'AUTO_NACK'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderBottomWidth: spacing.borderWidth.thin,
    borderBottomColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  divider: {
    marginTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: spacing.sm,
  },
  btnGroup: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.border,
    borderRadius: spacing.borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs - 1,
  },
  disabledBtn: {
    opacity: 0.4,
  },
  btnText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
    fontWeight: typography.weights.bold,
    color: colors.textSecondary,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlLabel: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    color: colors.textMuted,
    marginRight: spacing.sm,
    fontWeight: typography.weights.bold,
  },
  toggleBtn: {
    borderWidth: spacing.borderWidth.thin,
    borderRadius: spacing.borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  toggleActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  toggleInactive: {
    borderColor: colors.border,
    backgroundColor: colors.transparent,
  },
  echoActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  echoInactive: {
    borderColor: colors.border,
    backgroundColor: colors.transparent,
  },
  toggleText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    fontWeight: typography.weights.bold,
  },
});
