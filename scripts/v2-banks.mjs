import fs from 'node:fs';
let s=fs.readFileSync('src/content.ts','utf8');const start=s.indexOf('const q=');const end=s.indexOf('export const lessons=');s=s.slice(0,start)+"import {questions} from './quizQuestions';\nexport {questions};\n"+s.slice(end);fs.writeFileSync('src/content.ts',s);
// Preserve the generic knowledge-check card; give each teaching mode its own component.
s=fs.readFileSync('src/Learning.tsx','utf8');const card=s.slice(s.indexOf('export function QuestionCard'),s.indexOf('export function Learn'));fs.writeFileSync('src/QuestionCard.tsx',"import {useState} from 'react';\nimport type {Question} from './content';\nimport {Button} from './ui';\n"+card);
fs.writeFileSync('src/Learning.tsx',"export {QuestionCard} from './QuestionCard';\nexport {Learn} from './Lessons';\nexport {Challenges} from './Challenges';\nexport {Quiz} from './Quiz';\n");
