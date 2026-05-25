import { SerialDevice, SerialConfig } from '../types/serial';

export interface ISerialService {
  listDevices(): Promise<SerialDevice[]>;
  requestPermission(deviceId: string): Promise<boolean>;
  connect(deviceId: string, config: SerialConfig): Promise<boolean>;
  disconnect(): Promise<void>;
  write(data: string, format: 'ASCII' | 'HEX'): Promise<boolean>;
  onData(callback: (data: string) => void): () => void;
  onError(callback: (error: string) => void): () => void;
  isConnected(): boolean;
}

/**
 * Placeholder Android USB Serial implementation.
 * This will be populated in Phase 6 with the native package react-native-usb-serialport-for-android.
 */
export class AndroidUsbSerialService implements ISerialService {
  private isConnectedFlag = false;
  private dataCallback: ((data: string) => void) | null = null;
  private errorCallback: ((error: string) => void) | null = null;

  public async listDevices(): Promise<SerialDevice[]> {
    // TODO: Phase 6 Native list implementation
    return [];
  }

  public async requestPermission(deviceId: string): Promise<boolean> {
    // TODO: Phase 6 Native permission implementation
    return false;
  }

  public async connect(deviceId: string, config: SerialConfig): Promise<boolean> {
    // TODO: Phase 6 Native connect implementation
    this.isConnectedFlag = true;
    return true;
  }

  public async disconnect(): Promise<void> {
    // TODO: Phase 6 Native disconnect implementation
    this.isConnectedFlag = false;
  }

  public async write(data: string, format: 'ASCII' | 'HEX'): Promise<boolean> {
    // TODO: Phase 6 Native write implementation
    return true;
  }

  public onData(callback: (data: string) => void): () => void {
    this.dataCallback = callback;
    return () => {
      this.dataCallback = null;
    };
  }

  public onError(callback: (error: string) => void): () => void {
    this.errorCallback = callback;
    return () => {
      this.errorCallback = null;
    };
  }

  public isConnected(): boolean {
    return this.isConnectedFlag;
  }
}
