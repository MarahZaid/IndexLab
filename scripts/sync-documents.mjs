import fs from 'node:fs/promises';
await fs.mkdir('public/documents',{recursive:true});
for(const name of ['One-Page-Guide.pdf','References-and-Verification.pdf','Cheat-Sheet.pdf'])await fs.copyFile(`output/pdf/${name}`,`public/documents/${name}`);
for(const name of ['setup.sql','test-cases.sql','AI-verification-log.md','actual-results.md','expected-behavior.md'])await fs.copyFile(`verification/${name}`,`public/documents/${name}`);
await fs.copyFile('verification/README.md','public/documents/Verification-README.md');
for(const name of ['AI-PROMPTS-LOG.md','AI-MASTER-PROMPT.md','AI-V2-REFINEMENT-PROMPT.md','STUDENT-VERIFICATION-CHECKLIST.md'])await fs.copyFile(`docs/${name}`,`public/documents/${name}`);
console.log('Synchronized public documents.');
