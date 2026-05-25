import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { SerialSettingsPanel } from '../components/SerialSettingsPanel';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export const SettingsScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Panel */}
        <View style={styles.header}>
          <Text style={styles.title}>HARDWARE FRAME SETTINGS</Text>
          <Text style={styles.subtitle}>CONVERT UART LOGIC SIGNALS & BIT PARITY</Text>
        </View>

        {/* Tactical Parameters Panel */}
        <View style={styles.panelFrame}>
          <SerialSettingsPanel />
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
  panelFrame: {
    flex: 1,
  },
});
export default SettingsScreen;
