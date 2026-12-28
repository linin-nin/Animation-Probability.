#!/bin/bash
# stills.sh <outdir> <scale> <seconds...>: bundle once, then render the stills four at a time
set -e; O=$1; Z=$2; shift 2; mkdir -p "$O"; B=$(mktemp -d)
npx remotion bundle src/index.ts --out-dir "$B" >/dev/null
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'npx remotion still "$0" NoRescueLong "$1/$(printf %06.2f {}).png" --frame=$(python3 -c "print(round({}*30))") --scale=$2 --browser-executable="$CHROME_PATH" >/dev/null 2>"$1/err.log" || cat "$1/err.log"' "$B" "$O" "$Z"
rm -rf "$B"
