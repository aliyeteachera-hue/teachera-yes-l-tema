#!/usr/bin/env node
/**
 * ============================================================
 * Teachera — Figma Make Görsel İndirme Script'i
 * ============================================================
 *
 * Bu script, Figma Make ortamındaki figma:asset görselleri
 * public/images/ klasörüne indirir.
 *
 * KULLANIM:
 *   node scripts/download-figma-assets.mjs
 *
 * NASIL ÇALIŞIR:
 *   1. Figma Make preview URL'nizi PREVIEW_BASE_URL'e yapıştırın
 *      (Figma Make preview'ı açtığınızda tarayıcı adres çubuğundaki URL)
 *   2. Script her hash için /figma-asset/HASH.png endpoint'ini dener
 *   3. Başarılı olanları public/images/ altına kaydeder
 *
 * ALTERNATİF YÖNTEM (Manuel):
 *   Figma Make preview'da DevTools > Network sekmesini açın,
 *   sayfayı yenileyin, PNG dosyalarını bulun ve "Save as..." yapın.
 * ============================================================
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, '..', 'public', 'images');

// ─── YAPILANDIRMA ───────────────────────────────────────────
// Figma Make preview URL'nizi buraya yapıştırın
// Örnek: "https://abcdef.figma.cool" veya "http://localhost:5173"
const PREVIEW_BASE_URL = process.env.FIGMA_PREVIEW_URL || '';

// ─── Görsel hash listesi ────────────────────────────────────
const ASSETS = [
  {
    hash: 'fc31d891571779da1d514055d08ebb51d4ccb03e.png',
    description: 'Karanlık arkaplan (AuthPage, ContactPage, FreeTrialModal, LevelAssessment)',
  },
  {
    hash: '884befb1e78a75b64de1fe6d23317da411da15ba.png',
    description: 'Hero + MobileMenu arkaplan görseli',
  },
  {
    hash: 'd0efa1d17e60c4d8b427e8eb1d1c0847176f4733.png',
    description: 'Online eğitim — Sokrates maskotu',
  },
  {
    hash: 'a19966e147653c1fee9a9f7ba65cb5ae8ce7ae7f.png',
    description: 'Yüz yüze eğitim — Sokrates + Kitap',
  },
  {
    hash: '9694b181704f98419b88c2856e9838e3f6edf1aa.png',
    description: 'WhatsApp destek profil görseli',
  },
];

// ─── ANA FONKSİYON ──────────────────────────────────────────
async function main() {
  console.log('==============================================');
  console.log(' Teachera — Figma Görsel İndirme');
  console.log('==============================================\n');

  // Klasörü oluştur
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`📁 Klasör oluşturuldu: ${OUTPUT_DIR}\n`);
  }

  // Zaten mevcut olanları kontrol et
  const missing = [];
  const existing = [];

  for (const asset of ASSETS) {
    const filePath = join(OUTPUT_DIR, asset.hash);
    if (existsSync(filePath)) {
      existing.push(asset);
    } else {
      missing.push(asset);
    }
  }

  if (existing.length > 0) {
    console.log(`✅ ${existing.length} görsel zaten mevcut:`);
    for (const a of existing) {
      console.log(`   ${a.hash.slice(0, 12)}... — ${a.description}`);
    }
    console.log('');
  }

  if (missing.length === 0) {
    console.log('🎉 Tüm görseller mevcut! pnpm build çalıştırabilirsiniz.\n');
    return;
  }

  console.log(`⏳ ${missing.length} görsel eksik:`);
  for (const a of missing) {
    console.log(`   ${a.hash.slice(0, 12)}... — ${a.description}`);
  }
  console.log('');

  // Preview URL kontrolü
  if (!PREVIEW_BASE_URL) {
    console.log('─────────────────────────────────────────────');
    console.log('⚠️  PREVIEW_BASE_URL ayarlanmamış!\n');
    console.log('Görselleri otomatik indirmek için:\n');
    console.log('  FIGMA_PREVIEW_URL="https://your-preview.figma.cool" \\');
    console.log('    node scripts/download-figma-assets.mjs\n');
    console.log('VEYA script içindeki PREVIEW_BASE_URL değişkenini düzenleyin.\n');
    console.log('─────────────────────────────────────────────');
    console.log('\n📋 MANUEL YÖNTEM:');
    console.log('   Figma Make preview\'da tarayıcı DevTools açın (F12)');
    console.log('   Network > Img filtresi > sayfayı yenileyin');
    console.log('   PNG dosyalarını bulun > sağ tık > Save as...');
    console.log(`   Dosyaları ${OUTPUT_DIR}/ klasörüne hash isimleriyle kaydedin.\n`);
    return;
  }

  // İndirme
  console.log(`🌐 Preview URL: ${PREVIEW_BASE_URL}\n`);
  let downloaded = 0;
  let failed = 0;

  for (const asset of missing) {
    // Figma Make'in figma:asset çözümleme yollarını dene
    const urls = [
      `${PREVIEW_BASE_URL}/figma-asset/${asset.hash}`,
      `${PREVIEW_BASE_URL}/figma-assets/${asset.hash}`,
      `${PREVIEW_BASE_URL}/images/${asset.hash}`,
      `${PREVIEW_BASE_URL}/@figma-asset/${asset.hash}`,
    ];

    let success = false;
    for (const url of urls) {
      try {
        const res = await fetch(url, { redirect: 'follow' });
        if (res.ok && res.headers.get('content-type')?.includes('image')) {
          const buffer = Buffer.from(await res.arrayBuffer());
          const filePath = join(OUTPUT_DIR, asset.hash);
          writeFileSync(filePath, buffer);
          console.log(`   ✅ ${asset.hash.slice(0, 12)}... — ${asset.description}`);
          downloaded++;
          success = true;
          break;
        }
      } catch {
        // devam et
      }
    }

    if (!success) {
      console.log(`   ❌ ${asset.hash.slice(0, 12)}... — İndirilemedi`);
      failed++;
    }
  }

  console.log(`\n──────────────────────────────────────────────`);
  console.log(`✅ İndirilen: ${downloaded}  ❌ Başarısız: ${failed}`);

  if (failed > 0) {
    console.log(`\nBaşarısız görselleri manuel olarak Figma Make preview'dan`);
    console.log(`indirip ${OUTPUT_DIR}/ klasörüne koyun.`);
    console.log(`\nİPUCU: Figma Make preview'da bir görsele sağ tıklayıp`);
    console.log(`"Resmi farklı kaydet..." seçeneğini kullanın.`);
  } else {
    console.log(`\n🎉 Tüm görseller indirildi! pnpm build çalıştırabilirsiniz.`);
  }
}

main().catch(console.error);
