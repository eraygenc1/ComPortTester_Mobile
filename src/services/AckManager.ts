import { TerminalMessage } from '../types/message';
import { calculateElapsed } from '../utils/time';

interface PendingTransaction {
  txId: string;
  command: string;
  expectedAck: string;
  startTime: Date;
  timeoutMs: number;
}

export class AckManager {
  private pendingTx = new Map<string, PendingTransaction>();
  private activeTimeouts = new Map<string, NodeJS.Timeout>();

  constructor(
    private onTimeout: (txId: string, elapsedMs: number) => void,
    private onAckMatched: (txId: string, rxId: string, elapsedMs: number) => void,
    private onNackReceived: (txId: string, rxPayload: string) => void
  ) {}

  /**
   * Registers a newly sent TX message to track its acknowledgement transaction
   */
  public registerTx(message: TerminalMessage, timeoutMs: number): void {
    if (!message.expectedAck) return;

    const txId = message.id;
    const pending: PendingTransaction = {
      txId,
      command: message.payload,
      expectedAck: message.expectedAck,
      startTime: message.timestamp,
      timeoutMs,
    };

    this.pendingTx.set(txId, pending);

    // Start high-precision timer
    const timer = setTimeout(() => {
      this.handleTimeout(txId);
    }, timeoutMs);

    this.activeTimeouts.set(txId, timer);
  }

  /**
   * Processes an incoming RX message payload, checking for ACK matching
   * Returns true if it matched an active transaction
   */
  public processRx(rxMessage: TerminalMessage): boolean {
    const rxPayload = rxMessage.payload.trim();

    // Check for NACK rejections first (starts with NACK: or is NACK)
    if (rxPayload.startsWith('NACK:') || rxPayload === 'NACK') {
      // Find the first pending transaction and reject it
      const firstPending = Array.from(this.pendingTx.values())[0];
      if (firstPending) {
        this.handleNack(firstPending.txId, rxPayload);
        return true;
      }
    }

    // Attempt to match expected ACK string or dynamic prefix (e.g. ACK:TEMP:)
    for (const [txId, pending] of this.pendingTx.entries()) {
      const matchPattern = pending.expectedAck;
      
      // Exact match or dynamic prefix match (e.g., expected "ACK:TEMP:" matches "ACK:TEMP:24.5")
      const isMatch = 
        rxPayload === matchPattern || 
        (matchPattern.endsWith(':') && rxPayload.startsWith(matchPattern));

      if (isMatch) {
        this.handleAckSuccess(txId, rxMessage.id);
        return true;
      }
    }

    return false;
  }

  /**
   * Cleans up all pending timers and transactions (e.g., on disconnect)
   */
  public reset(): void {
    for (const timer of this.activeTimeouts.values()) {
      clearTimeout(timer);
    }
    this.activeTimeouts.clear();
    this.pendingTx.clear();
  }

  private handleTimeout(txId: string): void {
    const pending = this.pendingTx.get(txId);
    if (!pending) return;

    this.pendingTx.delete(txId);
    this.activeTimeouts.delete(txId);

    const elapsed = calculateElapsed(pending.startTime, new Date());
    this.onTimeout(txId, elapsed);
  }

  private handleAckSuccess(txId: string, rxId: string): void {
    const pending = this.pendingTx.get(txId);
    const timer = this.activeTimeouts.get(txId);

    if (timer) {
      clearTimeout(timer);
      this.activeTimeouts.delete(txId);
    }

    if (pending) {
      this.pendingTx.delete(txId);
      const elapsed = calculateElapsed(pending.startTime, new Date());
      this.onAckMatched(txId, rxId, elapsed);
    }
  }

  private handleNack(txId: string, rxPayload: string): void {
    const timer = this.activeTimeouts.get(txId);
    if (timer) {
      clearTimeout(timer);
      this.activeTimeouts.delete(txId);
    }
    this.pendingTx.delete(txId);
    this.onNackReceived(txId, rxPayload);
  }
}
