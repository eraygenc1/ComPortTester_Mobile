import { LineEnding } from '../types/serial';

/**
 * Converts an ASCII string to its hex representation (e.g. "ABC" -> "41 42 43")
 */
export function asciiToHex(str: string): string {
  const hexArr: string[] = [];
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    const hex = code.toString(16).toUpperCase().padStart(2, '0');
    hexArr.push(hex);
  }
  return hexArr.join(' ');
}

/**
 * Converts a hex string (e.g. "41 42 43" or "414243") back to an ASCII string
 */
export function hexToAscii(hex: string): string {
  // Strip spaces, dashes, or colons
  const cleanHex = hex.replace(/[^0-9A-Fa-f]/g, '');
  let str = '';
  for (let i = 0; i < cleanHex.length; i += 2) {
    const byteHex = cleanHex.substring(i, i + 2);
    if (byteHex) {
      str += String.fromCharCode(parseInt(byteHex, 16));
    }
  }
  return str;
}

/**
 * Strips out invalid hex characters and formats the output into pairs (e.g. "aabb12" -> "AA BB 12")
 */
export function normalizeHexInput(hex: string): string {
  const cleanHex = hex.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();
  const chunks: string[] = [];
  for (let i = 0; i < cleanHex.length; i += 2) {
    const chunk = cleanHex.substring(i, i + 2);
    if (chunk) {
      chunks.push(chunk);
    }
  }
  return chunks.join(' ');
}

/**
 * Appends standard line endings to a command string
 */
export function appendLineEnding(data: string, ending: LineEnding): string {
  switch (ending) {
    case 'CR':
      return data + '\r';
    case 'LF':
      return data + '\n';
    case 'CRLF':
      return data + '\r\n';
    case 'None':
    default:
      return data;
  }
}
