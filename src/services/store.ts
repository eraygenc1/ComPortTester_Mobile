import { create } from 'zustand';
import {
  SerialDevice,
  SerialConfig,
  SerialConnectionStatus,
} from '../types/serial';
import { TerminalMessage, MessageDirection, DummyCommand } from '../types/message';
import { DEFAULT_SERIAL_CONFIG } from '../constants/serialOptions';
import { MockSerialService } from './MockSerialService';
import { AckManager } from './AckManager';
import { generateId } from '../utils/id';
import { appendLineEnding, asciiToHex, hexToAscii, normalizeHexInput } from '../utils/hex';

// Initialize mock driver
const mockSerial = new MockSerialService();

interface SerialStore {
  // State
  devices: SerialDevice[];
  selectedDevice: SerialDevice | null;
  config: SerialConfig;
  connectionStatus: SerialConnectionStatus;
  messages: TerminalMessage[];
  mockMode: boolean;
  isScanning: boolean;
  echoBehavior: 'ECHO' | 'NACK';

  // Actions
  setMockMode: (enabled: boolean) => void;
  setEchoBehavior: (behavior: 'ECHO' | 'NACK') => void;
  updateConfig: (updates: Partial<SerialConfig>) => void;
  scanDevices: () => Promise<void>;
  selectDevice: (device: SerialDevice | null) => void;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  sendMessage: (payload: string, dummyInfo?: DummyCommand) => Promise<void>;
  clearLogs: () => void;
  addSystemMessage: (text: string, type: 'RX' | 'TX' | 'ACK' | 'ERROR') => void;

  // Internal hooks
  handleIncomingData: (raw: string) => void;
}

// Native Service Hook Placeholder (Phase 6 binding)
let nativeSerialService: any = null;
export function registerNativeSerialService(service: any) {
  nativeSerialService = service;
}

export const useSerialStore = create<SerialStore>((set, get) => {
  // Initialize transactional ACK Manager
  const ackManager = new AckManager(
    // onTimeout
    (txId, elapsedMs) => {
      set((state) => ({
        messages: state.messages.map((m) =>
          m.id === txId ? { ...m, status: 'timeout' as const } : m
        ),
      }));
      get().addSystemMessage(`[TIMEOUT] Command did not respond in ${get().config.ackTimeout}ms`, 'ERROR');
    },
    // onAckMatched
    (txId, rxId, elapsedMs) => {
      set((state) => ({
        messages: state.messages.map((m) => {
          if (m.id === txId) {
            return {
              ...m,
              status: 'acknowledged' as const,
              elapsedAckTime: elapsedMs,
            };
          }
          if (m.id === rxId) {
            return {
              ...m,
              direction: 'ACK' as const,
              parentId: txId,
              status: 'acknowledged' as const,
              elapsedAckTime: elapsedMs,
            };
          }
          return m;
        }),
      }));
    },
    // onNackReceived
    (txId, rxPayload) => {
      set((state) => ({
        messages: state.messages.map((m) =>
          m.id === txId ? { ...m, status: 'rejected' as const } : m
        ),
      }));
    }
  );

  // Set up mock event subscribers
  mockSerial.onData((data) => {
    get().handleIncomingData(data);
  });

  mockSerial.onError((err) => {
    get().addSystemMessage(`[DRIVER ERROR] ${err}`, 'ERROR');
    set({ connectionStatus: 'Error' });
  });

  return {
    // Initial State
    devices: [],
    selectedDevice: null,
    config: DEFAULT_SERIAL_CONFIG,
    connectionStatus: 'Disconnected',
    messages: [],
    mockMode: true, // Default to true for simulated safety
    isScanning: false,
    echoBehavior: 'ECHO',

    // Actions
    setMockMode: (enabled) => {
      const { connectionStatus } = get();
      if (connectionStatus !== 'Disconnected') {
        get().disconnect();
      }
      set({ mockMode: enabled });
      get().addSystemMessage(`Mock Serial Mode ${enabled ? 'ENABLED' : 'DISABLED'}`, 'ACK');
    },

    setEchoBehavior: (behavior) => {
      set({ echoBehavior: behavior });
      mockSerial.setEchoMode(behavior);
      get().addSystemMessage(`Mock echo response set to: ${behavior === 'ECHO' ? 'ECHO_REPLY' : 'NACK_REPLY'}`, 'ACK');
    },

    updateConfig: (updates) => {
      set((state) => ({
        config: { ...state.config, ...updates },
      }));
    },

    scanDevices: async () => {
      set({ isScanning: true });
      try {
        if (get().mockMode) {
          const list = await mockSerial.listDevices();
          set({ devices: list, isScanning: false });
        } else if (nativeSerialService) {
          const list = await nativeSerialService.listDevices();
          set({ devices: list, isScanning: false });
        } else {
          // Native library fallback
          set({ devices: [], isScanning: false });
        }
      } catch (err) {
        set({ isScanning: false });
        get().addSystemMessage(`[SCAN ERROR] Discovery failed.`, 'ERROR');
      }
    },

    selectDevice: (device) => {
      set({ selectedDevice: device });
    },

    connect: async () => {
      const { selectedDevice, config, mockMode } = get();
      if (!selectedDevice) {
        get().addSystemMessage('Connection Failed: No device selected', 'ERROR');
        return;
      }

      set({ connectionStatus: 'Connecting' });
      get().addSystemMessage(`Opening Port with Baud: ${config.baudRate}...`, 'TX');

      try {
        if (mockMode) {
          const permission = await mockSerial.requestPermission(selectedDevice.deviceId);
          if (!permission) {
            set({ connectionStatus: 'Permission Required' });
            get().addSystemMessage('Access Denied: USB permission rejected', 'ERROR');
            return;
          }

          const success = await mockSerial.connect(selectedDevice.deviceId, config);
          if (success) {
            set({ connectionStatus: 'Connected' });
            get().addSystemMessage('CONSOLE ONLINE: Mock Serial connection established.', 'ACK');
          } else {
            set({ connectionStatus: 'Error' });
            get().addSystemMessage('Connection Failed: Unknown mock serial error.', 'ERROR');
          }
        } else if (nativeSerialService) {
          const permission = await nativeSerialService.requestPermission(selectedDevice.deviceId);
          if (!permission) {
            set({ connectionStatus: 'Permission Required' });
            get().addSystemMessage('Access Denied: USB permission rejected', 'ERROR');
            return;
          }

          const success = await nativeSerialService.connect(selectedDevice.deviceId, config);
          if (success) {
            set({ connectionStatus: 'Connected' });
            get().addSystemMessage(`CONSOLE ONLINE: USB Port active at ${config.baudRate} bps.`, 'ACK');

            // Wire up real-time listener
            nativeSerialService.onData((data: string) => {
              get().handleIncomingData(data);
            });
            nativeSerialService.onError((err: string) => {
              get().addSystemMessage(`[USB ERROR] ${err}`, 'ERROR');
              set({ connectionStatus: 'Error' });
            });
          }
        } else {
          throw new Error('Native Serial driver is not registered.');
        }
      } catch (err: any) {
        set({ connectionStatus: 'Error' });
        get().addSystemMessage(`[INIT FAILURE] ${err.message || err}`, 'ERROR');
      }
    },

    disconnect: async () => {
      const { mockMode } = get();
      try {
        if (mockMode) {
          await mockSerial.disconnect();
        } else if (nativeSerialService) {
          await nativeSerialService.disconnect();
        }
        ackManager.reset();
        set({ connectionStatus: 'Disconnected' });
        get().addSystemMessage('PORT RELEASED: Console connection offline.', 'ERROR');
      } catch (err) {
        set({ connectionStatus: 'Error' });
        get().addSystemMessage('Error closing connection.', 'ERROR');
      }
    },

    sendMessage: async (payload, dummyInfo) => {
      const { connectionStatus, config, mockMode } = get();
      if (connectionStatus !== 'Connected') {
        get().addSystemMessage('Transmission Error: Interface offline.', 'ERROR');
        return;
      }

      let formattedPayload = payload;
      let rawToWrite = payload;

      // Handle custom Hex formatting
      if (config.sendFormat === 'HEX') {
        const cleanHex = normalizeHexInput(payload);
        formattedPayload = cleanHex;
        rawToWrite = hexToAscii(cleanHex);
      }

      // Append serial termination chars (CR, LF, CRLF)
      const dataWithLineEndings = appendLineEnding(rawToWrite, config.lineEnding);

      const txMsg: TerminalMessage = {
        id: generateId(),
        timestamp: new Date(),
        direction: 'TX',
        payload: formattedPayload,
        format: config.sendFormat,
        status: dummyInfo ? 'pending' : 'unmatched',
        expectedAck: dummyInfo?.expectedAck,
      };

      set((state) => ({
        messages: [...state.messages, txMsg],
      }));

      // Register ACK/NACK timer tracker
      if (dummyInfo) {
        ackManager.registerTx(txMsg, config.ackTimeout);
      }

      // Write payload to hardware serial buffer
      try {
        let success = false;
        if (mockMode) {
          success = await mockSerial.write(rawToWrite);
        } else if (nativeSerialService) {
          success = await nativeSerialService.write(rawToWrite, config.sendFormat);
        }

        if (!success) {
          set((state) => ({
            messages: state.messages.map((m) =>
              m.id === txMsg.id ? { ...m, status: 'rejected' as const } : m
            ),
          }));
        }
      } catch (err) {
        get().addSystemMessage('TX Failure: Serial buffer write failed.', 'ERROR');
      }
    },

    clearLogs: () => {
      set({ messages: [] });
      ackManager.reset();
      get().addSystemMessage('Diagnostic logs cleared.', 'ACK');
    },

    addSystemMessage: (text, type) => {
      const sysMsg: TerminalMessage = {
        id: generateId(),
        timestamp: new Date(),
        direction: type,
        payload: text,
        format: 'ASCII',
        status: 'unmatched',
      };
      set((state) => ({
        messages: [...state.messages, sysMsg],
      }));
    },

    handleIncomingData: (raw) => {
      const { config } = get();
      let displayPayload = raw;

      // Format to Hex if specified in settings
      if (config.receiveFormat === 'HEX') {
        displayPayload = asciiToHex(raw);
      }

      const rxMsg: TerminalMessage = {
        id: generateId(),
        timestamp: new Date(),
        direction: 'RX',
        payload: displayPayload,
        format: config.receiveFormat,
        status: 'unmatched',
      };

      // Add to layout list
      set((state) => ({
        messages: [...state.messages, rxMsg],
      }));

      // Submit to transactional matcher
      ackManager.processRx(rxMsg);
    },
  };
});
