import { TerminalMessage } from '../types/message';
import { getFormattedTime } from '../utils/time';

export class LogService {
  /**
   * Converts terminal messages to CSV string
   */
  public static exportToCSV(messages: TerminalMessage[]): string {
    const headers = ['ID', 'Timestamp', 'Direction', 'Payload', 'Format', 'Status', 'Latency(ms)'];
    const rows = messages.map((m) => [
      m.id,
      getFormattedTime(m.timestamp),
      m.direction,
      `"${m.payload.replace(/"/g, '""')}"`,
      m.format,
      m.status,
      m.elapsedAckTime !== undefined ? m.elapsedAckTime : '',
    ]);

    return [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  }

  /**
   * Converts terminal messages to formatted JSON string
   */
  public static exportToJSON(messages: TerminalMessage[]): string {
    return JSON.stringify(messages, null, 2);
  }
}
