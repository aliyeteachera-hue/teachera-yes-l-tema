/**
 * Teachera — Marka Görsel Sabitleri
 *
 * Figma Make preview'da figma:asset/ importları orijinal Teachera
 * marka görsellerini (Socrates maskotu, arkaplanlar vb.) sunar.
 *
 * LOKAL BUILD ICIN:
 *   vite.config.ts'teki figmaAssetPlugin() bu importları
 *   /images/HASH.png yoluna çevirir. Yapmanız gereken:
 *     1. public/images/ klasörü oluştur
 *     2. Figma'dan export ettiğin görselleri hash isimleriyle koy
 *     3. pnpm build
 */

// ─── Arkaplan görseli (AuthPage, ContactPage, FreeTrialModal, LevelAssessment) ───
import imgBgDark from "figma:asset/fc31d891571779da1d514055d08ebb51d4ccb03e.png";
export { imgBgDark as IMG_BG_DARK };

// ─── Hero bölümü + MobileMenu arkaplanı ───
import imgHero from "figma:asset/884befb1e78a75b64de1fe6d23317da411da15ba.png";
export { imgHero as IMG_HERO };

// ─── Online eğitim görseli — DeliveryOptions (Sokrates) ───
import imgOnlineEducation from "figma:asset/d0efa1d17e60c4d8b427e8eb1d1c0847176f4733.png";
export { imgOnlineEducation as IMG_ONLINE_EDUCATION };

// ─── Yüz yüze eğitim görseli — DeliveryOptions (Sokrates + Kitap) ───
import imgFaceToFace from "figma:asset/a19966e147653c1fee9a9f7ba65cb5ae8ce7ae7f.png";
export { imgFaceToFace as IMG_FACE_TO_FACE };

// ─── WhatsApp destek profil görseli ───
import imgWhatsApp from "figma:asset/9694b181704f98419b88c2856e9838e3f6edf1aa.png";
export { imgWhatsApp as IMG_WHATSAPP_AVATAR };
