#!/bin/bash
# Bündelt die Seite und kopiert alles nach zuli/ im Zielordner.   bau_fahrt.sh [Ziel]
# Vorher bei neuen Bildern: python3 packen_fahrt.py. Fehlt src/halle.js, kommt ein Platzhalter hinein, der sofort endet.
# Bei jeder Veröffentlichung V in src/seite.js und ?v= in seite.html hochzählen.
set -e
HIER="$(cd "$(dirname "$0")" && pwd)"; ZIEL="${1:-${ZIEL:-$HIER/repo}}"; mkdir -p "$ZIEL/zuli"; Z="$ZIEL/zuli"
cd "$HIER/web"
rm -rf js; cat > /tmp/bau_zuli.mjs <<'J'
import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const {build}=createRequire(path.resolve('package.json'))('esbuild');
const ersatz={name:'ersatz',setup(b){b.onResolve({filter:/^\.\/halle\.js$/},a=>{const p=path.resolve('src/halle.js');return fs.existsSync(p)&&!process.env.OHNE_HALLE?{path:p}:{path:'halle',namespace:'ersatz'}});b.onLoad({filter:/.*/,namespace:'ersatz'},()=>({contents:'export class Halle{async laden(f){f?.(1)}start(){setTimeout(()=>this.onEnde?.({kauf:[]}),300)}weg(){}}'}))}};
const da=f=>fs.existsSync('aus/'+f);
const r=await build({define:{__EXTRA__:JSON.stringify({hinten:da('hinten.webp'),film:da('michelle.mp4')})},entryPoints:['src/seite.js'],bundle:true,splitting:true,format:'esm',minify:true,outdir:'js',target:['es2022','safari16.4'],chunkNames:'[name]-[hash]',plugins:[ersatz],metafile:true,legalComments:'none',logLevel:'warning'});
for(const[k,v]of Object.entries(r.metafile.outputs))console.log(k,Math.round(v.bytes/1e3)+' kB');
J
node /tmp/bau_zuli.mjs
rm -f "$Z"/seite.js "$Z"/chunk-*.js "$Z"/halle-*.js
cp js/*.js "$Z/"; cp seite.html "$Z/index.html"
for f in strasse.webp wiese.webp rundum.webp baeume.webp innen_tag.webp innen_nacht.webp rad_tag.webp rad_nacht.webp fz.bin.gz klang.m4a musik.m4a weg.bin lauf.bin hinten.webp herr.webp gaggi.webp blick.webp bild.jpg michelle.mp4; do [ -f "aus/$f" ] && cp "aus/$f" "$Z/$f" || echo "fehlt: $f"; done
echo "Fahrt zusammen: $(cd "$Z" && cat index.html seite.js chunk-*.js strasse.webp wiese.webp rundum.webp baeume.webp innen_*.webp rad_*.webp fz.bin.gz klang.m4a musik.m4a weg.bin herr.webp gaggi.webp blick.webp bild.jpg lauf.bin hinten.webp michelle.mp4 2>/dev/null | wc -c) Bytes"
