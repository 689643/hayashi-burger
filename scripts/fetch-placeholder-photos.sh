#!/usr/bin/env bash
# 仮素材（Unsplash / Unsplash License）を public/images/ に保存します。
# 既に存在するファイルはスキップ。オリジナル写真に差し替え済みのファイルは上書きしません。
#   bash scripts/fetch-placeholder-photos.sh
cd "$(dirname "$0")/.."
mkdir -p public/images
WIDE=" hero brandNight pageMenu pageQuality pageGallery shopStools craftKitchen "
grep -oE '^  [A-Za-z0-9]+: photo\("[A-Za-z0-9]+", "[0-9a-f-]+"' data/images.ts \
 | sed -E 's/^  [A-Za-z0-9]+: photo\("([A-Za-z0-9]+)", "([0-9a-f-]+)"/\1 \2/' \
 | while read -r key id; do
     [ -f "public/images/$key.jpg" ] && continue
     case "$WIDE" in *" $key "*) w=2000 ;; *) w=1400 ;; esac
     echo "$key $id $w"
   done \
 | xargs -r -P 8 -L 1 bash -c '
     key=$0; id=$1; w=$2; out="public/images/$key.jpg"
     for i in 1 2 3 4 5 6; do
       curl -sS -C - --connect-timeout 30 --max-time 900 -o "$out.part" "https://images.unsplash.com/photo-$id?fm=jpg&fit=crop&w=$w&q=75" && { mv "$out.part" "$out"; echo "ok $key"; exit 0; }
       sleep 2
     done
     echo "FAILED $key"'
echo DONE
