import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
import {spawn} from 'node:child_process';
import AxeBuilder from '@axe-core/playwright';
const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'pipe',windowsHide:true});let own=true;server.on('exit',()=>{own=false});
for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:4173')).ok)break}catch{/* Server may still be starting. */}await new Promise(r=>setTimeout(r,100))}
const browser=await chromium.launch({channel:'chrome',headless:true});const context=await browser.newContext({viewport:{width:1440,height:1000}});const page=await context.newPage();
try{
for(const theme of ['dark','light']){await page.goto('http://127.0.0.1:4173');await page.evaluate(t=>localStorage.setItem('indexlab-theme',JSON.stringify(t)),theme);await page.reload();await page.locator('main').click({position:{x:1,y:1}});await page.screenshot({path:`verification/screenshots/home-${theme}-final.png`,fullPage:true});await page.goto('http://127.0.0.1:4173/#playground');await page.getByLabel('Scenario',{exact:true}).selectOption('7');await page.getByRole('button',{name:'Compare indexes'}).click();await page.locator('.comparison').screenshot({path:`verification/screenshots/comparison-${theme}.png`});}
await page.setViewportSize({width:390,height:900});await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo(0,0)});await page.waitForTimeout(250);await page.screenshot({path:'verification/screenshots/playground-mobile-light-final.png',fullPage:true});
const checks=[];for(const route of ['playground','learn','cheat sheet','quiz']){await page.goto('http://127.0.0.1:4173/#'+route);const r=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();checks.push({route,width:390,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))})}await fs.writeFile('verification/mobile-accessibility.json',JSON.stringify(checks,null,2));if(checks.some(c=>c.violations.length))throw Error(JSON.stringify(checks));
await page.goto('http://127.0.0.1:4173/#visualizer');await page.getByLabel('Animation speed').selectOption('2');await page.getByRole('button',{name:'Run',exact:true}).click();await page.getByRole('heading',{name:'8 / 8 · Explain the result'}).waitFor();await page.getByRole('button',{name:'Run',exact:true}).waitFor();console.log('Mobile accessibility and full automatic playback passed');
}finally{await browser.close();if(own)server.kill()}


