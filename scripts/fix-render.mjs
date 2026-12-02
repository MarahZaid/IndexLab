import fs from 'node:fs';
let s=fs.readFileSync('scripts/make-pdfs.mjs','utf8').replace("import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';\nimport {createCanvas} from '@napi-rs/canvas';","import {execFileSync} from 'node:child_process';");
s=s.replace(/ const pdf=await getDocument[\s\S]*?canvas.toBuffer\('image\/png'\)\)}/,' execFileSync(process.execPath,["scripts/render-pdf.mjs",name],{stdio:"inherit"});');fs.writeFileSync('scripts/make-pdfs.mjs',s);
