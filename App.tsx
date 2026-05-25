import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useSerialStore } from './src/services/store';
import { ConnectionScreen } from './src/screens/ConnectionScreen';
import { TerminalScreen } from './src/screens/TerminalScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { colors } from './src/theme/colors';
import { spacing } from './src/theme/spacing';
import { typography } from './src/theme/typography';

type ActiveTab = 'PORTS' | 'TERMINAL' | 'SETTINGS';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('PORTS');
  
  const {
    connectionStatus,
    selectedDevice,
    config,
    mockMode,
  } = useSerialStore();

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'PORTS':
        return <ConnectionScreen />;
      case 'TERMINAL':
        return <TerminalScreen />;
      case 'SETTINGS':
        return <SettingsScreen />;
      default:
        return <ConnectionScreen />;
    }
  };

  // Determine active status colors
  let statusText = 'OFFLINE';
  let statusColor = colors.textSecondary;
  
  if (connectionStatus === 'Connected') {
    statusText = 'ONLINE';
    statusColor = colors.primary;
  } else if (connectionStatus === 'Connecting') {
    statusText = 'LINKING';
    statusColor = colors.warning;
  } else if (connectionStatus === 'Error') {
    statusText = 'FAILURE';
    statusColor = colors.error;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Top telemetry board */}
      <View style={styles.topTelemetry}>
        <View style={styles.telemetryItem}>
          <Text style={styles.telemetryLabel}>PORT_LINK:</Text>
          <Text style={[styles.telemetryVal, selectedDevice && { color: colors.secondary }]}>
            {selectedDevice ? selectedDevice.deviceId.toUpperCase() : 'NONE'}
          </Text>
        </View>

        <View style={styles.telemetryItem}>
          <Text style={styles.telemetryLabel}>BAUD:</Text>
          <Text style={[styles.telemetryVal, { color: colors.secondary }]}>
            {config.baudRate}
          </Text>
        </View>

        <View style={styles.telemetryItem}>
          <Text style={styles.telemetryLabel}>DRIVER:</Text>
          <Text style={[styles.telemetryVal, { color: colors.secondary }]}>
            {mockMode ? 'MOCK' : 'USB'}
          </Text>
        </View>

        <View style={styles.telemetryItem}>
          <Text style={styles.telemetryLabel}>STATUS:</Text>
          <Text style={[styles.telemetryVal, { color: statusColor, fontWeight: 'bold' }]}>
            {statusText}
          </Text>
        </View>
      </View>

      {/* Screen container */}
      <View style={styles.screenFrame}>
        {renderActiveScreen()}
      </View>

      {/* Industrial Phosphor Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'PORTS' && styles.tabActive]}
          onPress={() => setActiveTab('PORTS')}
        >
          <Text style={[styles.tabText, activeTab === 'PORTS' && styles.tabTextActive]}>
            [F1] PORTS
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'TERMINAL' && styles.tabActive]}
          onPress={() => setActiveTab('TERMINAL')}
        >
          <Text style={[styles.tabText, activeTab === 'TERMINAL' && styles.tabTextActive]}>
            [F2] CONSOLE
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'SETTINGS' && styles.tabActive]}
          onPress={() => setActiveTab('SETTINGS')}
        >
          <Text style={[styles.tabText, activeTab === 'SETTINGS' && styles.tabTextActive]}>
            [F3] PROTOCOL
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topTelemetry: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderBottomWidth: spacing.borderWidth.thin,
    paddingHorizontal: spacing.layout,
    paddingVertical: spacing.sm - 2,
  },
  telemetryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  telemetryLabel: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    color: colors.textMuted,
    marginRight: 4,
    fontWeight: typography.weights.bold,
  },
  telemetryVal: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: 9,
    color: colors.textSecondary,
    fontWeight: typography.weights.bold,
  },
  screenFrame: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderTopWidth: spacing.borderWidth.medium,
    height: 52,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: 'rgba(255, 255, 255, 0.08)',
  },
  tabActive: {
    backgroundColor: colors.glowPrimary,
    borderTopWidth: 2,
    borderTopColor: colors.primary,
  },
  tabText: {
    fontFamily: typography.fontFamilies.terminal,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
  tabTextActive: {
    color: colors.primary,
  },
});

export default App;
