#!/bin/bash
# itchdl.sh <game-slug> <outdir> : download every upload of a free quaternius itch.io page
G=$1; O=$2; mkdir -p "$O"; J=jar_$G.txt; rm -f $J
curl -s -c $J -b $J --max-time 30 -o p_$G.html https://quaternius.itch.io/$G
TOK=$(grep -oE 'name="csrf_token" value="[^"]+"' p_$G.html | head -1 | sed 's/.*value="//;s/"$//')
DU=$(curl -s -c $J -b $J --max-time 30 -X POST --data-urlencode "csrf_token=$TOK" https://quaternius.itch.io/$G/download_url | python3 -c "import json,sys;print(json.load(sys.stdin)['url'])")
curl -s -c $J -b $J --max-time 30 -o d_$G.html "$DU"
TOK=$(grep -oE 'name="csrf_token" value="[^"]+"' d_$G.html | head -1 | sed 's/.*value="//;s/"$//')
python3 - "$G" <<'PY' > ups_$G.txt
import re,sys,html
s=open(f'd_{sys.argv[1]}.html').read()
for m in re.finditer(r'data-upload_id="(\d+)".*?title="([^"]+)"', s, re.S): print(m.group(1), html.unescape(m.group(2)).replace(' ','_'))
PY
cat ups_$G.txt
while read UPID NAME; do
  URL=$(curl -s -c $J -b $J --max-time 30 -X POST --data-urlencode "csrf_token=$TOK" "https://quaternius.itch.io/$G/file/$UPID?source=view_game&as_props=1&after_download_lightbox=true" | python3 -c "import json,sys;print(json.load(sys.stdin)['url'])")
  curl -s -L --max-time 600 -o "$O/$NAME" "$URL" -w "$NAME %{http_code} %{size_download}\n"
done < ups_$G.txt
