/**
 * ══════════════════════════════════════════════════════════════
 *  VIMERS VEX LAYOUT CONFIG
 *  Drop-in replacement for Vex's default config
 *
 *  Usage in your app's src/app/app.config.ts:
 *    import { provideVex } from '@vex/config/vex.provider';
 *    import { vimersVexConfig } from '@vimers/vex-theme/vex-config';
 *
 *    export const appConfig = {
 *      providers: [provideVex({ config: vimersVexConfig })]
 *    };
 * ══════════════════════════════════════════════════════════════
 */

// Type shape khớp với Vex's VexConfig (copy để không phụ thuộc vex package types trong DS)
export interface VimersVexConfig {
  id: string;
  name: string;
  style: {
    colorScheme: 'light' | 'dark';
    borderRadius: { value: number; unit: 'rem' | 'px' };
    button: { borderRadius?: { value: number; unit: 'rem' | 'px' } };
  };
  direction: 'ltr' | 'rtl';
  imgSrc: string;
  layout: 'vertical' | 'horizontal';
  boxed: boolean;
  sidenav: {
    title: string;
    imageUrl: string;
    showCollapsePin: boolean;
    user: { visible: boolean };
    search: { visible: boolean };
    state: 'expanded' | 'collapsed';
  };
  toolbar: {
    fixed: boolean;
    user: { visible: boolean };
  };
  navbar: { position: 'below-toolbar' | 'in-toolbar' };
  footer: { visible: boolean; fixed: boolean };
}

export const vimersVexConfig: VimersVexConfig = {
  id: 'vimers-ocean',
  name: 'Vimers Ocean',
  style: {
    colorScheme: 'light',
    borderRadius: { value: 0.5, unit: 'rem' },
    button: { borderRadius: { value: 0.5, unit: 'rem' } },
  },
  direction: 'ltr',
  imgSrc: '/assets/img/vimers-logo.svg',
  layout: 'vertical',
  boxed: false,
  sidenav: {
    title: 'Vimers',
    imageUrl: '/assets/img/vimers-logo.svg',
    showCollapsePin: true,
    user: { visible: true },
    search: { visible: true },
    state: 'expanded',
  },
  toolbar: {
    fixed: true,
    user: { visible: true },
  },
  navbar: { position: 'below-toolbar' },
  footer: { visible: true, fixed: false },
};

/**
 * Preset colors cho Vimers ecosystem.
 * Các app khác nhau có thể chọn accent khác nhau:
 *  - CXM, Portal, DMS → ocean (professional)
 *  - Loyalty → signal (community warmth)
 */
export const vimersColorPresets = {
  ocean: { name: 'Ocean', primary: '#2e8fb0', contrast: '#ffffff' },
  signal: { name: 'Signal', primary: '#f97316', contrast: '#ffffff' },
  spirit: { name: 'Spirit', primary: '#ed3a3a', contrast: '#ffffff' },
} as const;
