import { DummyCommand } from '../types/message';

export const DUMMY_COMMANDS: DummyCommand[] = [
  {
    label: 'PING',
    command: 'PING',
    expectedAck: 'ACK:PONG',
  },
  {
    label: 'STATUS?',
    command: 'STATUS?',
    expectedAck: 'ACK:STATUS:OK',
  },
  {
    label: 'START TEST',
    command: 'START_TEST',
    expectedAck: 'ACK:STARTED',
  },
  {
    label: 'STOP TEST',
    command: 'STOP_TEST',
    expectedAck: 'ACK:STOPPED',
  },
  {
    label: 'RESET',
    command: 'RESET',
    expectedAck: 'ACK:RESET_OK',
  },
  {
    label: 'READ TEMP',
    command: 'READ_TEMP',
    expectedAck: 'ACK:TEMP:',
  },
  {
    label: 'READ VOLTAGE',
    command: 'READ_VOLTAGE',
    expectedAck: 'ACK:VOLTAGE:',
  },
  {
    label: 'DEVICE ID?',
    command: 'DEVICE_ID?',
    expectedAck: 'ACK:DEVICE:COMPORT_TESTER_DUMMY',
  },
  {
    label: 'ERROR TEST',
    command: 'ERROR_TEST',
    expectedAck: 'NACK:INVALID_COMMAND',
  },
  {
    label: 'SIMULATE TIMEOUT',
    command: 'SIMULATE_TIMEOUT',
    expectedAck: 'ACK:NEVER_ARRIVES', // Will never be replied to, simulating timeout
  },
];
