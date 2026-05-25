/**
 * Generates a short, fast, highly unique transaction/message ID
 */
export function generateId(): string {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 7);
  return `tx-${timestamp}-${randomStr}`;
}
