export interface SerialDevice {
  deviceId: string;
  name: string;
  vendorId: string;
  productId: string;
}

export type BaudRate = 9600 | 19200 | 38400 | 57600 | 115200;
export type DataBits = 7 | 8;
export type StopBits = 1 | 2;
export type Parity = 'None' | 'Even' | 'Odd';
export type FlowControl = 'None' | 'RTS/CTS' | 'DTR/DSR' | 'XON/XOFF';
export type LineEnding = 'None' | 'CR' | 'LF' | 'CRLF';
export type DataFormat = 'ASCII' | 'HEX';

export interface SerialConfig {
  baudRate: BaudRate;
  dataBits: DataBits;
  stopBits: StopBits;
  parity: Parity;
  flowControl: FlowControl;
  lineEnding: LineEnding;
  sendFormat: DataFormat;
  receiveFormat: DataFormat;
  ackTimeout: number; // in ms (500, 1000, 2000, 5000)
}

export type SerialConnectionStatus =
  | 'Disconnected'
  | 'Permission Required'
  | 'Connecting'
  | 'Connected'
  | 'Error';
