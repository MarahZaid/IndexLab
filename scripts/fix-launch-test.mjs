import fs from 'node:fs';
let s=fs.readFileSync('scripts/validate-package.mjs','utf8').replace("['/d','/c','Start-IndexLab.cmd']","['/d','/c',path.join(production,'Start-IndexLab.cmd')]");fs.writeFileSync('scripts/validate-package.mjs',s);
