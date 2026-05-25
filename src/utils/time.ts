/**
 * Formats a Date object as HH:MM:SS.mmm for high precision logging
 */
export function getFormattedTime(date: Date = new Date()): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  const ms = date.getMilliseconds().toString().padStart(3, '0');
  return `${hours}:${minutes}:${seconds}.${ms}`;
}

/**
 * Technical delay helper for simulated serial command responses
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Calculates latency in milliseconds between two timestamps
 */
export function calculateElapsed(start: Date, end: Date): number {
  return end.getTime() - start.getTime();
}
