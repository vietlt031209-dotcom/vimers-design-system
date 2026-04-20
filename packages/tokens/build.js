/**
 * ════════════════════════════════════════════════════════════
 *  Tokens Build Script
 *  Input:  src/index.ts
 *  Output: dist/*.js, *.mjs, *.d.ts, *.scss, *.css, *.json, tailwind.js
 * ════════════════════════════════════════════════════════════
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const DIST = path.join(__dirname, 'dist');
if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

// ─── 1. Compile TypeScript ───────────────────────────────────
console.log('📦 Compiling TypeScript...');
execSync('npx tsc src/index.ts --outDir dist --module commonjs --declaration --target ES2022 --moduleResolution node', { stdio: 'inherit' });
// Also emit ESM
execSync('npx tsc src/index.ts --outDir dist --module esnext --target ES2022 --moduleResolution node --declaration false', { stdio: 'inherit' });
fs.renameSync(path.join(DIST, 'index.js'), path.join(DIST, 'index.cjs.tmp'));
// The second pass overwrote with ESM — rename accordingly
// Simpler approach: just require and re-generate
const { tokens } = require('./dist/index.cjs.tmp');
fs.unlinkSync(path.join(DIST, 'index.cjs.tmp'));

// Emit proper CJS + ESM
const cjsContent = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokens = ${JSON.stringify(tokens, null, 2)};
exports.default = exports.tokens;
`;
const mjsContent = `export const tokens = ${JSON.stringify(tokens, null, 2)};
export default tokens;
`;
fs.writeFileSync(path.join(DIST, 'index.js'), cjsContent);
fs.writeFileSync(path.join(DIST, 'index.mjs'), mjsContent);

// ─── 2. JSON output ──────────────────────────────────────────
console.log('📄 Writing tokens.json...');
fs.writeFileSync(path.join(DIST, 'tokens.json'), JSON.stringify(tokens, null, 2));

// ─── 3. SCSS variables ───────────────────────────────────────
console.log('🎨 Generating tokens.scss...');
let scss = `// ══════════════════════════════════════════════════════════
// VIMERS DESIGN TOKENS — SCSS Variables
// AUTO-GENERATED. Do not edit directly.
// Source: @vimers/design-tokens
// ══════════════════════════════════════════════════════════

`;

// Colors
for (const [name, shades] of Object.entries(tokens.colors)) {
  scss += `// ${name.toUpperCase()}\n`;
  for (const [shade, value] of Object.entries(shades)) {
    scss += `$vm-${name}-${shade}: ${value};\n`;
  }
  scss += '\n';
}

// Typography
scss += `// TYPOGRAPHY\n`;
for (const [key, value] of Object.entries(tokens.fontFamily)) {
  scss += `$vm-font-${key}: ${value};\n`;
}
scss += '\n';
for (const [key, value] of Object.entries(tokens.fontSize)) {
  scss += `$vm-text-${key}: ${value};\n`;
}
scss += '\n';

// Spacing
scss += `// SPACING\n`;
for (const [key, value] of Object.entries(tokens.spacing)) {
  scss += `$vm-space-${key}: ${value};\n`;
}
scss += '\n';

// Radius
scss += `// RADIUS\n`;
for (const [key, value] of Object.entries(tokens.radius)) {
  scss += `$vm-radius-${key}: ${value};\n`;
}
scss += '\n';

// Shadow
scss += `// SHADOW\n`;
for (const [key, value] of Object.entries(tokens.shadow)) {
  scss += `$vm-shadow-${key}: ${value};\n`;
}

fs.writeFileSync(path.join(DIST, 'tokens.scss'), scss);

// ─── 4. CSS Custom Properties ────────────────────────────────
console.log('🎨 Generating tokens.css...');
let css = `/* ══════════════════════════════════════════════════════════
 * VIMERS DESIGN TOKENS — CSS Custom Properties
 * AUTO-GENERATED. Do not edit directly.
 * ══════════════════════════════════════════════════════════ */

:root {
`;

for (const [name, shades] of Object.entries(tokens.colors)) {
  for (const [shade, value] of Object.entries(shades)) {
    css += `  --vm-${name}-${shade}: ${value};\n`;
  }
}
for (const [key, value] of Object.entries(tokens.spacing)) {
  css += `  --vm-space-${key}: ${value};\n`;
}
for (const [key, value] of Object.entries(tokens.radius)) {
  css += `  --vm-radius-${key}: ${value};\n`;
}
for (const [key, value] of Object.entries(tokens.shadow)) {
  css += `  --vm-shadow-${key}: ${value};\n`;
}

css += `}\n`;
fs.writeFileSync(path.join(DIST, 'tokens.css'), css);

// ─── 5. Tailwind preset ──────────────────────────────────────
console.log('🌬️  Generating tailwind.js preset...');
const tailwindPreset = `/**
 * Vimers Tailwind Preset
 * Usage in tailwind.config.js:
 *   presets: [require('@vimers/design-tokens/tailwind')]
 */
module.exports = {
  theme: {
    extend: {
      colors: ${JSON.stringify(tokens.colors, null, 6)},
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      spacing: ${JSON.stringify(tokens.spacing, null, 6)},
      borderRadius: ${JSON.stringify(tokens.radius, null, 6)},
      boxShadow: {
        'vm-sm': '${tokens.shadow.sm}',
        'vm-md': '${tokens.shadow.md}',
        'vm-lg': '${tokens.shadow.lg}',
        'vm-xl': '${tokens.shadow.xl}',
        'vm-ring': '${tokens.shadow.ring}',
      },
    },
  },
};
`;
fs.writeFileSync(path.join(DIST, 'tailwind.js'), tailwindPreset);

// ─── 6. Type declarations ────────────────────────────────────
console.log('📝 Generating index.d.ts...');
const dts = `export declare const tokens: {
  readonly colors: Record<string, Record<string | number, string>>;
  readonly fontFamily: Record<string, string>;
  readonly fontSize: Record<string, string>;
  readonly fontWeight: Record<string, string>;
  readonly lineHeight: Record<string, string>;
  readonly spacing: Record<string, string>;
  readonly radius: Record<string, string>;
  readonly shadow: Record<string, string>;
  readonly motion: {
    duration: Record<string, string>;
    easing: Record<string, string>;
  };
  readonly zIndex: Record<string, number>;
};
export type VimersTokens = typeof tokens;
export default tokens;
`;
fs.writeFileSync(path.join(DIST, 'index.d.ts'), dts);

console.log('✅ Build complete!');
console.log('   Output files in dist/:');
fs.readdirSync(DIST).forEach(f => console.log(`   • ${f}`));
