import { SerialDevice, SerialConfig } from '../types/serial';
import { delay } from '../utils/time';

export class MockSerialService {
  private dataCallback: ((data: string) => void) | null = null;
  private errorCallback: ((error: string) => void) | null = null;
  private isConnectedFlag = false;
  private echoMode: 'ECHO' | 'NACK' = 'ECHO';

  private mockDevices: SerialDevice[] = [
    {
      deviceId: 'usb-dev-0',
      name: 'Silicon Labs CP210x USB to UART Bridge',
      vendorId: '10C4',
      productId: 'EA60',
    },
    {
      deviceId: 'usb-dev-1',
      name: 'FTDI FT232R USB UART',
      vendorId: '0403',
      productId: '6001',
    },
    {
      deviceId: 'usb-dev-2',
      name: 'Qinheng Electronics CH340 Serial',
      vendorId: '1A86',
      productId: '7523',
    },
  ];

  /**
   * Simulates finding available USB-to-Serial devices
   */
  public async listDevices(): Promise<SerialDevice[]> {
    await delay(600); // Simulate scanning delay
    return this.mockDevices;
  }

  /**
   * Simulates USB authorization request
   */
  public async requestPermission(deviceId: string): Promise<boolean> {
    await delay(800);
    // Always grant permission in mock mode
    return true;
  }

  /**
   * Connect to simulated serial port
   */
  public async connect(deviceId: string, config: SerialConfig): Promise<boolean> {
    await delay(1000);
    this.isConnectedFlag = true;
    return true;
  }

  /**
   * Disconnect simulated port
   */
  public async disconnect(): Promise<void> {
    await delay(300);
    this.isConnectedFlag = false;
  }

  /**
   * Set custom message response behavior
   */
  public setEchoMode(mode: 'ECHO' | 'NACK'): void {
    this.echoMode = mode;
  }

  /**
   * Write data to simulated device, triggering asynchronous responses
   */
  public async write(data: string): Promise<boolean> {
    if (!this.isConnectedFlag) {
      if (this.errorCallback) {
        this.errorCallback('TX_ERROR: Port is not connected.');
      }
      return false;
    }

    const command = data.trim();

    // Trigger simulation latency (100 - 800 ms)
    const processingDelay = Math.floor(Math.random() * 700) + 100;
    
    // Asynchronously dispatch reply
    setTimeout(() => {
      this.generateReply(command);
    }, processingDelay);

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

  /**
   * Simulates external board responses for target commands
   */
  private generateReply(command: string): void {
    if (!this.dataCallback) return;

    // Timeout simulation: does not reply
    if (command === 'SIMULATE_TIMEOUT') {
      return;
    }

    let reply = '';

    switch (command) {
      case 'PING':
        reply = 'ACK:PONG';
        break;
      case 'STATUS?':
        reply = 'ACK:STATUS:OK';
        break;
      case 'START_TEST':
        reply = 'ACK:STARTED';
        break;
      case 'STOP_TEST':
        reply = 'ACK:STOPPED';
        break;
      case 'RESET':
        reply = 'ACK:RESET_OK';
        break;
      case 'READ_TEMP': {
        const temp = (Math.random() * 8 + 22.0).toFixed(1);
        reply = `ACK:TEMP:${temp}`;
        break;
      }
      case 'READ_VOLTAGE': {
        const voltage = (Math.random() * 1.3 + 11.5).toFixed(2);
        reply = `ACK:VOLTAGE:${voltage}`;
        break;
      }
      case 'DEVICE_ID?':
        reply = 'ACK:DEVICE:COMPORT_TESTER_DUMMY';
        break;
      case 'ERROR_TEST':
        reply = 'NACK:INVALID_COMMAND';
        break;
      default:
        // Dynamic echo behavior
        if (this.echoMode === 'ECHO') {
          reply = `ACK:ECHO:${command}`;
        } else {
          reply = `NACK:UNKNOWN_COMMAND`;
        }
        break;
    }

    this.dataCallback(reply);
  }
}
