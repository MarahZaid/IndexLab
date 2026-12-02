import fs from 'node:fs';
let s=fs.readFileSync('src/visuals.tsx','utf8');s=s.replace("const tokens=text.split(/('(?>[^']*)')/);void tokens;",'');fs.writeFileSync('src/visuals.tsx',s);
s=fs.readFileSync('src/ui.tsx','utf8').replaceAll('ChevronLeft','ChevronUp').replaceAll('ChevronRight','ChevronDown').replaceAll(' left in ',' up in ').replaceAll(' right in ',' down in ');fs.writeFileSync('src/ui.tsx',s);
