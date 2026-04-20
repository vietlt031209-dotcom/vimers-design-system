/**
 * ════════════════════════════════════════════════════════════
 *  VIMERS DESIGN TOKENS — Source
 *  Single source of truth for the entire Vimers ecosystem
 *  (CXM, Portal, Loyalty, DMS)
 * ════════════════════════════════════════════════════════════
 */

export const tokens = {
  /* ═══════════════ COLORS ═══════════════ */
  colors: {
    // Primary — Ocean (xanh nước biển nhạt, brand chính)
    ocean: {
      50: '#f0f7fa', 100: '#dceff5', 200: '#b8dfeb', 300: '#87c8dc',
      400: '#4fabc7', 500: '#2e8fb0', 600: '#237595', 700: '#1f5e7a',
      800: '#1e4f65', 900: '#1d4256', 950: '#0f2936',
    },

    // Neutrals — Mist (ấm hơn gray thuần)
    mist: {
      50: '#f7f9fa', 100: '#eef2f4', 200: '#dde4e8', 300: '#c1cdd3',
      400: '#94a5ae', 500: '#6b7d87', 600: '#52636d', 700: '#3f4d56',
      800: '#2a343a', 900: '#1a2126', 950: '#0d1316',
    },

    // Signal — Cam san hô (community moments, Loyalty rewards)
    signal: {
      50: '#fff4ed', 100: '#ffe6d5', 200: '#ffc9a8', 300: '#ffa372',
      400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c',
    },

    // Spirit — Đỏ cờ nhẹ (tự hào Việt Nam, trượng nghĩa anh em)
    spirit: {
      50: '#fff1f1', 100: '#ffdfdf', 200: '#ffc5c5', 300: '#ff9e9e',
      400: '#fb6767', 500: '#ed3a3a', 600: '#d91f1f', 700: '#b71717',
    },

    // Semantic
    success: { 50: '#ecfdf5', 500: '#10b981', 600: '#059669', 700: '#047857' },
    warning: { 50: '#fffbeb', 500: '#f59e0b', 600: '#d97706', 700: '#b45309' },
    danger:  { 50: '#fef2f2', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c' },
    info:    { 50: '#eff6ff', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
  },

  /* ═══════════════ TYPOGRAPHY ═══════════════ */
  fontFamily: {
    display: '"Fraunces", Georgia, serif',
    sans:    '"Inter", -apple-system, sans-serif',
    mono:    '"JetBrains Mono", Menlo, monospace',
  },

  fontSize: {
    xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem',
    xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem',
    '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem',
  },

  fontWeight: {
    normal: '400', medium: '500', semibold: '600', bold: '700',
  },

  lineHeight: {
    tight: '1.1', snug: '1.25', normal: '1.5', relaxed: '1.625',
  },

  /* ═══════════════ SPACING (4px base) ═══════════════ */
  spacing: {
    xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem',
    xl: '2rem', '2xl': '3rem', '3xl': '4rem', '4xl': '6rem',
  },

  /* ═══════════════ RADIUS ═══════════════ */
  radius: {
    none: '0', sm: '0.25rem', md: '0.5rem', lg: '0.75rem',
    xl: '1rem', full: '9999px',
  },

  /* ═══════════════ ELEVATION ═══════════════ */
  shadow: {
    sm:   '0 1px 2px 0 rgba(30, 79, 101, 0.05)',
    md:   '0 4px 12px -2px rgba(30, 79, 101, 0.08), 0 2px 4px -2px rgba(30, 79, 101, 0.04)',
    lg:   '0 12px 32px -8px rgba(30, 79, 101, 0.12), 0 4px 8px -4px rgba(30, 79, 101, 0.06)',
    xl:   '0 24px 48px -12px rgba(30, 79, 101, 0.18)',
    ring: '0 0 0 3px rgba(79, 171, 199, 0.25)',
  },

  /* ═══════════════ MOTION ═══════════════ */
  motion: {
    duration: { fast: '150ms', medium: '250ms', slow: '400ms' },
    easing: {
      standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
    },
  },

  /* ═══════════════ Z-INDEX ═══════════════ */
  zIndex: {
    dropdown: 1000, sticky: 1020, fixed: 1030, modalBackdrop: 1040,
    modal: 1050, popover: 1060, tooltip: 1070, toast: 1080,
  },
} as const;

export type VimersTokens = typeof tokens;
export default tokens;
