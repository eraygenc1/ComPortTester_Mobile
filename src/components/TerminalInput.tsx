import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { normalizeHexInput } from '../utils/hex';

interface TerminalInputProps {
  onSend: (payload: string) => void;
  disabled: boolean;
  format: 'ASCII' | 'HEX';
}

export const TerminalInput: React.FC<TerminalInputProps> = ({
  onSend,
  disabled,
  format,
}) => {
  const [text, setText] = useState('');

  const handleTextChange = (val: string) => {
    if (format === 'HEX') {
      // Auto normalize HEX inputs as they type (only allow valid hex characters and spaces)
      const cleanHexInput = val.replace(/[^0-9A-Fa-f\s]/g, '');
      setText(cleanHexInput);
    } else {
      setText(val);
    }
  };

  const handleSend = () => {
    if (!text.trim()) return;
    
    let payload = text;
    if (format === 'HEX') {
      // Final normalization of HEX string
      payload = normalizeHexInput(text);
    }
    
    onSend(payload);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.prompt, { color: disabled ? colors.muted : colors.secondary }]}>
        SYS_TX&gt;
      </Text>
      
      <TextInput
        style={[
          styles.input,
          {
            color: disabled ? colors.textMuted : colors.textPrimary,
            fontFamily: typography.fontFamilies.terminal,
          },
        ]}
        value={text}
        onChangeText={handleTextChange}
        placeholder={disabled ? 'CONNECT PORT TO START TRANSLATION' : `TYPE ${format} COMMAND PAYLOAD...`}
        placeholderTextColor={colors.textMuted}
        editable={!disabled}
        onSubmitEditing={handleSend}
        autoCapitalize={format === 'HEX' ? 'characters' : 'none'}
        autoCorrect={false}
        returnKeyType="send"
      />

      <TouchableOpacity
        style={[
          styles.sendBtn,
          {
            borderColor: disabled || !text.trim() ? colors.border : colors.secondary,
            backgroundColor: disabled || !text.trim() ? colors.transparent : colors.glowSecondary,
          },
        ]}
        onPress={handleSend}
        disabled={disabled || !text.trim()}
      >
        <Text
          style={[
            styles.btnText,
            { color: disabled || !text.trim() ? colors.textMuted : colors.secondary },
          ]}
        >
          EXEC
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.layout,
    paddingVertical: spacing.sm,
    borderTopWidth: spacing.borderWidth.thin,
    borderTopColor: colors.border,
  },
  prompt: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: typography.sizes.base,
    padding: spacing.none,
  },
  sendBtn: {
    borderWidth: spacing.borderWidth.thin,
    borderRadius: spacing.borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  btnText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
});
