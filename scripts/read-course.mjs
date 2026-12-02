import fs from 'node:fs/promises';
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
const pdf=await getDocument({data:new Uint8Array(await fs.readFile('course-materials/Database-Indexing.pdf'))}).promise;
let text='';for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);const c=await p.getTextContent();text+=`\n\n## PDF page ${i}\n`+c.items.map(x=>x.str||'').join(' ')}
await fs.writeFile('verification/course-slides-extracted.txt',text);console.log('Pages:',pdf.numPages);console.log(text);
