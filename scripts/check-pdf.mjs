import fs from 'node:fs/promises';
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
import {createCanvas} from '@napi-rs/canvas';
const p=await getDocument({data:new Uint8Array(await fs.readFile('output/pdf/References-and-Verification.pdf'))}).promise;
const page=await p.getPage(1);console.log((await page.getTextContent()).items.slice(0,8).map(x=>x.str));const viewport=page.getViewport({scale:1.5});const canvas=createCanvas(viewport.width,viewport.height);await page.render({canvasContext:canvas.getContext('2d'),viewport,canvas}).promise;await fs.writeFile('verification/pdf-previews/reference-independent.png',canvas.toBuffer('image/png'));
