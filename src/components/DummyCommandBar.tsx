import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { DUMMY_COMMANDS } from '../constants/dummyCommands';
import { DummyCommand } from '../types/message';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface DummyCommandBarProps {
  onCommandSelect: (command: DummyCommand) => void;
  disabled: boolean;
}

export const DummyCommandBar: React.FC<DummyCommandBarProps> = ({
  onCommandSelect,
  disabled,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>QUICK TRANSMIT PRESETS:</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {DUMMY_COMMANDS.map((cmd) => {
          const isTimeoutCmd = cmd.command === 'SIMULATE_TIMEOUT';
          const isErrorCmd = cmd.command === 'ERROR_TEST';
          
          let chipBorder = colors.border;
          let textCol = colors.textSecondary;
          let activeGlow = colors.surfaceCard;

          if (!disabled) {
            if (isTimeoutCmd) {
              chipBorder = colors.warning;
              textCol = colors.warning;
            } else if (isErrorCmd) {
              chipBorder = colors.error;
              textCol = colors.error;
            } else {
              chipBorder = colors.secondary;
              textCol = colors.secondary;
            }
          }

          return (
            <TouchableOpacity
              key={cmd.label}
              style={[
                styles.chip,
                { borderColor: chipBorder, backgroundColor: colors.background },
              ]}
              onPress={() => onCommandSelect(cmd)}
              disabled={disabled}
            >
              <Text style={[styles.chipText, { color: textCol }]}>
                {cmd.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: spacing.borderWidth.thin,
    borderTopColor: colors.border,
  },
  title: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    color: colors.textMuted,
    paddingHorizontal: spacing.layout,
    marginBottom: spacing.xs,
    fontWeight: typography.weights.bold,
  },
  scrollContent: {
    paddingHorizontal: spacing.layout,
    gap: spacing.sm,
  },
  chip: {
    borderWidth: spacing.borderWidth.thin,
    borderRadius: spacing.borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
});
