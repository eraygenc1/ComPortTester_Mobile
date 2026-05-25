import React, { useRef } from 'react';
import { View, StyleSheet, FlatList, Text, SafeAreaView } from 'react-native';
import { useSerialStore } from '../services/store';
import { LogToolbar } from '../components/LogToolbar';
import { MessageBubble } from '../components/MessageBubble';
import { DummyCommandBar } from '../components/DummyCommandBar';
import { TerminalInput } from '../components/TerminalInput';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { DummyCommand } from '../types/message';

export const TerminalScreen: React.FC = () => {
  const { messages, connectionStatus, config, sendMessage } = useSerialStore();
  const listRef = useRef<FlatList>(null);

  const isConnected = connectionStatus === 'Connected';

  const handleSendCustom = (payload: string) => {
    sendMessage(payload);
  };

  const handleSendPreset = (dummy: DummyCommand) => {
    sendMessage(dummy.command, dummy);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Upper diagnostics controls */}
        <LogToolbar />

        {/* Console Message Log */}
        <View style={styles.consoleFrame}>
          {messages.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyPrompt}>[CONSOLE IDLE]</Text>
              <Text style={styles.emptySub}>AWAITING RX/TX TRANSACTIONS</Text>
            </View>
          ) : (
            <FlatList
              ref={listRef}
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <MessageBubble message={item} />}
              contentContainerStyle={styles.listContent}
              onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
              onLayout={() => listRef.current?.scrollToEnd({ animated: true })}
            />
          )}
        </View>

        {/* Command Presets Chipbar */}
        <DummyCommandBar
          onCommandSelect={handleSendPreset}
          disabled={!isConnected}
        />

        {/* Tech Prompt Input line */}
        <TerminalInput
          onSend={handleSendCustom}
          disabled={!isConnected}
          format={config.sendFormat}
        />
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
    backgroundColor: colors.background,
  },
  consoleFrame: {
    flex: 1,
    paddingHorizontal: spacing.layout,
  },
  listContent: {
    paddingVertical: spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.3,
  },
  emptyPrompt: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.md,
    color: colors.primary,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.xs,
  },
  emptySub: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
});
export default TerminalScreen;
