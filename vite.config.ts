import { defineConfig } from 'vite'
import path from 'path'
import fs from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

/**
 * figma:asset/ sanal import semasini cozen Vite plugin'i.
 *
 * Figma Make ortaminda "figma:asset/HASH.png" seklinde import edilen
 * gorseller, lokal build'de cozumlenemez. Bu plugin:
 *   1. public/images/HASH.png varsa → /images/HASH.png yolunu kullanir
 *   2. Yoksa → Unsplash fallback URL'sine duser (build HICBIR ZAMAN kirilmaz)
 *
 * Teachera marka gorsellerini eklemek icin:
 *   public/images/ klasorune hash isimleriyle koy → otomatik devreye girer
 */

// Unsplash fallback URL haritasi — lokal gorsel yoksa bunlar kullanilir
const FALLBACK_URLS: Record<string, string> = {
  'fc31d891571779da1d514055d08ebb51d4ccb03e.png':
    'https://images.unsplash.com/photo-1758685848001-0396a85ba84f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwY2xhc3Nyb29tJTIwZWR1Y2F0aW9uJTIwYmFja2dyb3VuZCUyMG1vb2R5fGVufDF8fHx8MTc3MjA5NDI3OXww&ixlib=rb-4.1.0&q=80&w=1080',
  '884befb1e78a75b64de1fe6d23317da411da15ba.png':
    'https://images.unsplash.com/photo-1673515334717-da4d85aaf38b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGxlYXJuaW5nJTIwY2xhc3Nyb29tJTIwcHJlbWl1bSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NzIwOTQyNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'd0efa1d17e60c4d8b427e8eb1d1c0847176f4733.png':
    'https://images.unsplash.com/photo-1758874573117-66e1143be91d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBsYXB0b3AlMjB2aWRlbyUyMGNhbGwlMjBsZWFybmluZ3xlbnwxfHx8fDE3NzIwOTM2MTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'a19966e147653c1fee9a9f7ba65cb5ae8ce7ae7f.png':
    'https://images.unsplash.com/photo-1740818576337-774016913c01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIwdG8lMjBmYWNlJTIwdHV0b3JpbmclMjB0ZWFjaGVyJTIwc3R1ZGVudCUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NzIwOTQyODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  '9694b181704f98419b88c2856e9838e3f6edf1aa.png':
    'https://images.unsplash.com/photo-1758599543111-36ce5c34fceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGN1c3RvbWVyJTIwc2VydmljZSUyMGhlYWRzZXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzIwOTM2MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
};

function figmaAssetPlugin() {
  return {
    name: 'figma-asset-resolver',
    enforce: 'pre' as const,
    resolveId(source: string) {
      if (source.startsWith('figma:asset/')) {
        return '\0' + source;
      }
    },
    load(id: string) {
      if (id.startsWith('\0figma:asset/')) {
        const filename = id.replace('\0figma:asset/', '');
        const localPath = path.resolve(__dirname, 'public', 'images', filename);

        // Lokal dosya varsa onu kullan
        if (fs.existsSync(localPath)) {
          console.log(`  ✅ figma:asset → lokal: /images/${filename}`);
          return `export default "/images/${filename}";`;
        }

        // Yoksa Unsplash fallback
        const fallback = FALLBACK_URLS[filename];
        if (fallback) {
          console.log(`  ⚠️  figma:asset → fallback: ${filename.slice(0, 12)}...`);
          return `export default "${fallback}";`;
        }

        // Bilinmeyen hash — yine de kirilmasin
        console.warn(`  ❌ figma:asset bilinmeyen hash: ${filename}`);
        return `export default "/images/${filename}";`;
      }
    },
  };
}

export default defineConfig({
  // teach-era.com root domain'e deploy — base '/' olmalı
  base: '/',

  plugins: [// figma:asset/ import'larini cozen custom plugin (EN USTTE olmali)
  figmaAssetPlugin(), // The React and Tailwind plugins are both required for Make, even if
  // Tailwind is not being actively used – do not remove them
  react(), tailwindcss(), cloudflare()],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  build: {
    // Build çıktı dizini (varsayılan: dist)
    outDir: 'dist',
    // Kaynak haritaları (debug için — production'da false yapılabilir)
    sourcemap: false,
    // Asset dosya boyut uyarı limiti (kB)
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Vendor chunk'ları ayırarak cache verimliliği artır
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router'],
          'vendor-motion': ['motion'],
          'vendor-ui': ['lucide-react'],
        },
      },
    },
  },
})