import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TerminalMessage } from '../types/message';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { getFormattedTime } from '../utils/time';

interface MessageBubbleProps {
  message: TerminalMessage;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { direction, payload, timestamp, format, status, elapsedAckTime } = message;

  // Determine styling based on transaction direction
  const isTx = direction === 'TX';
  const isAck = direction === 'ACK';
  const isError = direction === 'ERROR' || status === 'timeout' || status === 'rejected';

  let borderColor = colors.border;
  let bgGlow = colors.surface;
  let titleColor = colors.textSecondary;
  let termColor = colors.textPrimary;
  let alignSelf: 'flex-start' | 'flex-end' = 'flex-start';

  if (isTx) {
    borderColor = colors.secondary;
    bgGlow = colors.glowSecondary;
    titleColor = colors.secondary;
    termColor = colors.textPrimary;
    alignSelf = 'flex-end';
  } else if (isAck) {
    borderColor = colors.primary;
    bgGlow = colors.glowPrimary;
    titleColor = colors.primary;
    termColor = colors.primary;
  } else if (isError) {
    borderColor = colors.error;
    bgGlow = colors.glowError;
    titleColor = colors.error;
    termColor = colors.error;
  }

  // Generate status badges
  let statusText = '';
  let statusColor = colors.textMuted;

  if (status === 'pending') {
    statusText = 'PENDING';
    statusColor = colors.warning;
  } else if (status === 'acknowledged') {
    statusText = 'ACK_OK';
    statusColor = colors.primary;
  } else if (status === 'timeout') {
    statusText = 'TIMEOUT_ERR';
    statusColor = colors.error;
  } else if (status === 'rejected') {
    statusText = 'NACK_REJ';
    statusColor = colors.error;
  }

  return (
    <View style={[styles.wrapper, { alignSelf }]}>
      <View style={[styles.container, { borderColor, backgroundColor: bgGlow }]}>
        
        {/* Monospace Tech Header */}
        <View style={styles.header}>
          <Text style={[styles.timestamp, { color: colors.textMuted }]}>
            {getFormattedTime(timestamp)}
          </Text>
          <View style={styles.metrics}>
            {format === 'HEX' && (
              <View style={styles.hexTag}>
                <Text style={styles.hexText}>HEX</Text>
              </View>
            )}
            <Text style={[styles.direction, { color: titleColor }]}>
              {direction} {isTx ? '►' : '◄'}
            </Text>
          </View>
        </View>

        {/* Console Payload Readout */}
        <View style={styles.payloadBox}>
          <Text style={[styles.payloadText, { color: termColor }]}>
            {payload}
          </Text>
        </View>

        {/* Transaction Latency and Status Info */}
        {(statusText || elapsedAckTime !== undefined) && (
          <View style={styles.footer}>
            {elapsedAckTime !== undefined && (
              <Text style={styles.latencyText}>
                LATENCY: <Text style={{ color: colors.primary }}>{elapsedAckTime}ms</Text>
              </Text>
            )}
            {statusText ? (
              <Text style={[styles.statusText, { color: statusColor }]}>
                [{statusText}]
              </Text>
            ) : null}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: spacing.xs,
    maxWidth: '90%',
    width: '100%',
  },
  container: {
    borderWidth: spacing.borderWidth.thin,
    borderRadius: spacing.borderRadius.sm,
    padding: spacing.sm,
    borderLeftWidth: 4, // Bold diagnostic tab indicator
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    paddingBottom: 2,
  },
  timestamp: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
  },
  metrics: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hexTag: {
    backgroundColor: colors.border,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
    marginRight: spacing.sm,
  },
  hexText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 8,
    color: colors.textSecondary,
    fontWeight: typography.weights.bold,
  },
  direction: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  payloadBox: {
    paddingVertical: spacing.xs,
  },
  payloadText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: 4,
  },
  latencyText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    color: colors.textSecondary,
  },
  statusText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    fontWeight: typography.weights.bold,
  },
});
