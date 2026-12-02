import fs from 'node:fs/promises';import path from 'node:path';
const root=path.resolve('.'),stage=path.join(root,'IndexLab-Submission');
try{await fs.access(stage);throw Error('Staging exists; inspect before replacement')}catch(e){if(e.code!=='ENOENT')throw e}
const source=path.join(stage,'01-Learning-Tool/Source'),production=path.join(stage,'01-Learning-Tool/Production'),evidence=path.join(stage,'Supporting-Evidence');
for(const d of [source,production,evidence,path.join(source,'scripts'),path.join(source,'verification')])await fs.mkdir(d,{recursive:true});
for(const item of ['src','public','tests','docs','dist','output','package.json','package-lock.json','tsconfig.json','vite.config.ts','eslint.config.js','playwright.config.ts','index.html','vercel.json','README.md','STATUS.md','.gitignore'])await fs.cp(path.join(root,item),path.join(source,item),{recursive:true});
for(const item of ['serve.mjs','make-pdfs.mjs','render-pdf.mjs','sync-documents.mjs','package.mjs','validate-package.mjs'])await fs.copyFile(path.join(root,'scripts',item),path.join(source,'scripts',item));
for(const item of ['setup.sql','test-cases.sql','README.md','expected-behavior.md','actual-results.md','AI-verification-log.md','TEST-RESULTS.md','browser-results.json','mobile-accessibility.json','pdf-validation.json','package-validation.json','v2','v1-baseline']){await fs.cp(path.join(root,'verification',item),path.join(evidence,item),{recursive:true});await fs.cp(path.join(root,'verification',item),path.join(source,'verification',item),{recursive:true})}
await fs.cp(path.join(root,'verification/pdf-previews'),path.join(evidence,'pdf-previews'),{recursive:true});
for(const item of ['AI-MASTER-PROMPT.md','AI-V2-REFINEMENT-PROMPT.md','AI-PROMPTS-LOG.md','REFERENCES.md','DEMO-GUIDE.md','VIVA-QUESTIONS.md','STUDENT-VERIFICATION-CHECKLIST.md','V2-REFINEMENT-CHECKLIST.md','V2-COMPLETION-REPORT.md'])await fs.copyFile(path.join(root,'docs',item),path.join(evidence,item));
await fs.cp(path.join(root,'dist'),path.join(production,'build'),{recursive:true});await fs.copyFile(path.join(root,'scripts/serve.mjs'),path.join(production,'server.mjs'));
await fs.copyFile(path.join(root,'output/pdf/Cheat-Sheet.pdf'),path.join(stage,'04-Cheat-Sheet.pdf'));
await fs.copyFile(path.join(root,'output/pdf/One-Page-Guide.pdf'),path.join(stage,'02-One-Page-Guide.pdf'));await fs.copyFile(path.join(root,'output/pdf/References-and-Verification.pdf'),path.join(stage,'03-References-and-Verification.pdf'));
await fs.writeFile(path.join(production,'Start-IndexLab.cmd'),`@echo off\r\ncd /d "%~dp0"\r\nwhere node >nul 2>nul\r\nif errorlevel 1 (\r\n echo Node.js is required. Install Node.js 22.20 or a compatible newer release.\r\n pause\r\n exit /b 1\r\n)\r\necho Open http://127.0.0.1:4173 in your browser.\r\necho Keep this window open. Press Ctrl+C to stop IndexLab.\r\nnode server.mjs build\r\n`);
await fs.writeFile(path.join(stage,'START-HERE.md'),`# Start here - IndexLab V2 / DB102 / Topic #11

All three mandatory deliverables are included.

1. Learning tool: open 01-Learning-Tool/Production and double-click Start-IndexLab.cmd on Windows. Node.js 22.20 or a compatible newer release must be installed. Open http://127.0.0.1:4173. No npm install, internet, account, database or API key is needed for this bundled build. Keep the terminal open. On macOS/Linux, run node server.mjs build from Production. Do not double-click build/index.html.
2. Read 02-One-Page-Guide.pdf (exactly one A4 page).
3. Read 03-References-and-Verification.pdf; Supporting-Evidence includes SQL, the actual AI prompt, verification notes and screenshots.

Source code and developer instructions are under 01-Learning-Tool/Source. Use npm ci there only if developing/rebuilding. The demo script and 31 viva answers are in Source/docs and Supporting-Evidence.

MySQL 8.4 experiments remain pending. Source verification used official MySQL documentation and supplied course slides; no experimental plans/timings are invented. No shared database was changed. Course slides are cited, not redistributed.

No public deployment exists. Student name/ID were not supplied; add them if required. The tool and guide identify DB102 Topic #11.
`);
console.log('Staged:',stage);


