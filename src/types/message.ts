export type MessageDirection = 'TX' | 'RX' | 'ACK' | 'ERROR';

export type MessageStatus =
  | 'pending'
  | 'acknowledged'
  | 'timeout'
  | 'rejected'
  | 'unmatched';

export interface TerminalMessage {
  id: string;
  timestamp: Date;
  direction: MessageDirection;
  payload: string;
  format: 'ASCII' | 'HEX';
  status: MessageStatus;
  elapsedAckTime?: number; // latency in ms
  expectedAck?: string;     // payload of the expected ACK
  parentId?: string;        // links RX/ACK to original TX message
}

export interface DummyCommand {
  label: string;
  command: string;
  expectedAck: string;
}

export interface AckRule {
  command: string;
  expectedAck: string;
}
