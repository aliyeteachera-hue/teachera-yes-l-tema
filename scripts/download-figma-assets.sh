#!/bin/bash
# ============================================================
# Teachera — Figma Gorsel Export Rehberi
# ============================================================
#
# Bu script, Figma Make preview'dan gorselleri indirmeyi otomatize eder.
# Gorseller public/images/ klasorune kaydedilir.
#
# KULLANIM:
#   chmod +x scripts/download-figma-assets.sh
#   ./scripts/download-figma-assets.sh
#
# MANUEL ALTERNATIF:
#   Figma Make preview'da gorsel uzerine sag tik > "Save image as..."
#   ve asagidaki hash isimleriyle public/images/ icine kaydet.
# ============================================================

OUTPUT_DIR="public/images"
mkdir -p "$OUTPUT_DIR"

# ─── Gorsel hash'leri ve aciklamalari ─────────────────────
declare -A ASSETS
ASSETS=(
  ["fc31d891571779da1d514055d08ebb51d4ccb03e.png"]="Karanlik arkaplan (AuthPage, ContactPage, FreeTrialModal, LevelAssessment)"
  ["884befb1e78a75b64de1fe6d23317da411da15ba.png"]="Hero + MobileMenu arkaplan gorseli"
  ["d0efa1d17e60c4d8b427e8eb1d1c0847176f4733.png"]="Online egitim — Sokrates maskotu"
  ["a19966e147653c1fee9a9f7ba65cb5ae8ce7ae7f.png"]="Yuz yuze egitim — Sokrates + Kitap"
  ["9694b181704f98419b88c2856e9838e3f6edf1aa.png"]="WhatsApp destek profil gorseli"
)

echo "=============================================="
echo " Teachera — Figma Gorsel Export Rehberi"
echo "=============================================="
echo ""
echo "Asagidaki gorselleri Figma'dan export edip"
echo "$OUTPUT_DIR/ klasorune koyun:"
echo ""

MISSING=0
for hash in "${!ASSETS[@]}"; do
  desc="${ASSETS[$hash]}"
  TARGET="$OUTPUT_DIR/$hash"

  if [ -f "$TARGET" ]; then
    echo "  [OK]     $hash"
    echo "           $desc"
  else
    echo "  [EKSIK]  $hash"
    echo "           $desc"
    MISSING=$((MISSING + 1))
  fi
  echo ""
done

echo "=============================================="
if [ "$MISSING" -eq 0 ]; then
  echo "Tum gorseller mevcut! pnpm build calistirabilirsiniz."
else
  echo "$MISSING gorsel eksik."
  echo ""
  echo "Gorselleri almak icin:"
  echo "  1. Figma Make preview'i ac"
  echo "  2. Her gorsele sag tik > Save image as..."
  echo "  3. $OUTPUT_DIR/ icine hash ismiyle kaydet"
  echo "  4. pnpm build"
fi
