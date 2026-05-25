import {
  BaudRate,
  DataBits,
  StopBits,
  Parity,
  FlowControl,
  LineEnding,
  DataFormat,
  SerialConfig,
} from '../types/serial';

export const BAUD_RATES: BaudRate[] = [9600, 19200, 38400, 57600, 115200];
export const DATA_BITS: DataBits[] = [7, 8];
export const STOP_BITS: StopBits[] = [1, 2];
export const PARITIES: Parity[] = ['None', 'Even', 'Odd'];
export const FLOW_CONTROLS: FlowControl[] = ['None', 'RTS/CTS', 'DTR/DSR', 'XON/XOFF'];
export const LINE_ENDINGS: LineEnding[] = ['None', 'CR', 'LF', 'CRLF'];
export const DATA_FORMATS: DataFormat[] = ['ASCII', 'HEX'];
export const ACK_TIMEOUTS = [
  { label: '500 ms', value: 500 },
  { label: '1000 ms', value: 1000 },
  { label: '2000 ms', value: 2000 },
  { label: '5000 ms', value: 5000 },
];

export const DEFAULT_SERIAL_CONFIG: SerialConfig = {
  baudRate: 115200,
  dataBits: 8,
  stopBits: 1,
  parity: 'None',
  flowControl: 'None',
  lineEnding: 'CRLF',
  sendFormat: 'ASCII',
  receiveFormat: 'ASCII',
  ackTimeout: 2000,
};
