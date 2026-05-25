export const colors = {
  // Base backgrounds
  background: '#090D16',       // Deep obsidian terminal black
  surface: '#111827',          // Slate console panel surface
  surfaceCard: '#1E293B',      // Elevated sub-panels
  border: '#1F2E4D',           // Dark blue-gray technical border
  borderActive: '#00FF66',     // Neon Green active focus border

  // Diagnostic phosphor palette
  primary: '#00FF66',          // Classic CRT Neon Green (RX success / ACK)
  secondary: '#00E5FF',        // Electric Cyber Cyan (TX data)
  warning: '#FFB300',          // High-visibility caution Amber (Timeout / Pending)
  error: '#FF3355',            // Incident Response Neon Red (NACK / Error)
  muted: '#475569',            // Steel Blue-gray (Inactive / Subtitle)

  // Typography
  textPrimary: '#F1F5F9',      // Crisp console light gray
  textSecondary: '#94A3B8',    // Muted parameter gray
  textMuted: '#64748B',        // Technical shadow gray
  textOnPrimary: '#022C11',    // Dark obsidian text for solid green tags
  textOnError: '#2D060F',      // Dark obsidian text for solid red tags

  // Terminal background glows (for cards and status panels)
  glowPrimary: 'rgba(0, 255, 102, 0.12)',
  glowSecondary: 'rgba(0, 229, 255, 0.12)',
  glowWarning: 'rgba(255, 179, 0, 0.12)',
  glowError: 'rgba(255, 51, 85, 0.12)',
  transparent: 'transparent',
};
