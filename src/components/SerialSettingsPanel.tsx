import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useSerialStore } from '../services/store';
import {
  BAUD_RATES,
  DATA_BITS,
  STOP_BITS,
  PARITIES,
  LINE_ENDINGS,
  DATA_FORMATS,
  ACK_TIMEOUTS,
} from '../constants/serialOptions';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export const SerialSettingsPanel: React.FC = () => {
  const { config, updateConfig, connectionStatus } = useSerialStore();
  const disabled = connectionStatus === 'Connected';

  const renderSelector = <T extends string | number>(
    label: string,
    currentVal: T,
    options: T[],
    onSelect: (val: T) => void
  ) => {
    return (
      <View style={styles.settingBlock}>
        <Text style={styles.blockLabel}>{label.toUpperCase()}</Text>
        <View style={styles.gridRow}>
          {options.map((opt) => {
            const active = opt === currentVal;
            return (
              <TouchableOpacity
                key={opt.toString()}
                style={[
                  styles.optionBtn,
                  active && styles.optionBtnActive,
                  disabled && styles.optionBtnDisabled,
                ]}
                onPress={() => !disabled && onSelect(opt)}
                disabled={disabled}
              >
                <Text
                  style={[
                    styles.optionText,
                    active && styles.optionTextActive,
                    disabled && styles.optionTextDisabled,
                  ]}
                >
                  {opt.toString()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {disabled && (
        <View style={styles.warnBanner}>
          <Text style={styles.warnText}>[PORT ACTIVE] DISCONNECT PORT TO MODIFY PARAMETERS</Text>
        </View>
      )}

      {/* Baudrate - wrap selector */}
      <View style={styles.settingBlock}>
        <Text style={styles.blockLabel}>BAUD RATE (BPS)</Text>
        <View style={[styles.gridRow, { flexWrap: 'wrap' }]}>
          {BAUD_RATES.map((rate) => {
            const active = rate === config.baudRate;
            return (
              <TouchableOpacity
                key={rate}
                style={[
                  styles.optionBtn,
                  { width: '31%' },
                  active && styles.optionBtnActive,
                  disabled && styles.optionBtnDisabled,
                ]}
                onPress={() => !disabled && updateConfig({ baudRate: rate })}
                disabled={disabled}
              >
                <Text
                  style={[
                    styles.optionText,
                    active && styles.optionTextActive,
                    disabled && styles.optionTextDisabled,
                  ]}
                >
                  {rate}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Frame parameters */}
      <View style={styles.twoColumnGrid}>
        <View style={styles.col}>
          {renderSelector('DATA BITS', config.dataBits, DATA_BITS, (val) =>
            updateConfig({ dataBits: val })
          )}
        </View>
        <View style={styles.col}>
          {renderSelector('STOP BITS', config.stopBits, STOP_BITS, (val) =>
            updateConfig({ stopBits: val })
          )}
        </View>
      </View>

      <View style={styles.twoColumnGrid}>
        <View style={styles.col}>
          {renderSelector('PARITY', config.parity, PARITIES, (val) =>
            updateConfig({ parity: val })
          )}
        </View>
        <View style={styles.col}>
          {renderSelector('LINE TERMINATION', config.lineEnding, LINE_ENDINGS, (val) =>
            updateConfig({ lineEnding: val })
          )}
        </View>
      </View>

      {/* Format Options */}
      <View style={styles.twoColumnGrid}>
        <View style={styles.col}>
          {renderSelector('TX FORMAT', config.sendFormat, DATA_FORMATS, (val) =>
            updateConfig({ sendFormat: val })
          )}
        </View>
        <View style={styles.col}>
          {renderSelector('RX FORMAT', config.receiveFormat, DATA_FORMATS, (val) =>
            updateConfig({ receiveFormat: val })
          )}
        </View>
      </View>

      {/* ACK Timeout Selection */}
      <View style={styles.settingBlock}>
        <Text style={styles.blockLabel}>ACK TIMEOUT WINDOW</Text>
        <View style={styles.gridRow}>
          {ACK_TIMEOUTS.map((opt) => {
            const active = opt.value === config.ackTimeout;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.optionBtn,
                  { width: '23%' },
                  active && styles.optionBtnActive,
                  disabled && styles.optionBtnDisabled,
                ]}
                onPress={() => !disabled && updateConfig({ ackTimeout: opt.value })}
                disabled={disabled}
              >
                <Text
                  style={[
                    styles.optionText,
                    active && styles.optionTextActive,
                    disabled && styles.optionTextDisabled,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  warnBanner: {
    backgroundColor: colors.glowWarning,
    borderColor: colors.warning,
    borderWidth: spacing.borderWidth.thin,
    borderRadius: spacing.borderRadius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  warnText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
    color: colors.warning,
    fontWeight: typography.weights.bold,
  },
  settingBlock: {
    marginBottom: spacing.md,
  },
  blockLabel: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.xs + 2,
    letterSpacing: 0.5,
  },
  gridRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
  },
  twoColumnGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
  },
  col: {
    flex: 1,
  },
  optionBtn: {
    flex: 1,
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.border,
    borderRadius: spacing.borderRadius.sm,
    paddingVertical: spacing.sm - 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  optionBtnActive: {
    borderColor: colors.secondary,
    backgroundColor: colors.glowSecondary,
  },
  optionBtnDisabled: {
    opacity: 0.5,
  },
  optionText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontWeight: typography.weights.semibold,
  },
  optionTextActive: {
    color: colors.secondary,
    fontWeight: typography.weights.bold,
  },
  optionTextDisabled: {
    color: colors.textMuted,
  },
});
export default SerialSettingsPanel;
