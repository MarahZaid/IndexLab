import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {questions} from '../src/content';
const pages=['home','learn','visualizer','playground','challenges','quiz','cheat sheet','references'];
test('main journeys, builder, comparison, keyboard, persistence and reset',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{name:'Master composite indexes.'})).toBeVisible();
 await page.getByRole('link',{name:'Start learning',exact:true}).click();await expect(page.getByRole('heading',{name:'Build your intuition.'})).toBeVisible();await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0);await expect(page.locator('main')).toBeFocused();
 await page.getByRole('radio').last().check();await page.getByRole('button',{name:'Check answer',exact:true}).click();await expect(page.getByText('✓ Lesson completed')).toBeVisible();
 await page.reload();await expect(page.getByText('✓ Lesson completed')).toBeVisible();
 await page.getByRole('link',{name:'Playground',exact:false}).first().click();await page.getByLabel('Scenario',{exact:true}).selectOption('5');await expect(page.getByRole('status')).toContainText('1 prefix parts; 6 candidates; 3 returned');
 await page.getByRole('button',{name:'Compare indexes'}).click();await expect(page.getByLabel('Index B preset')).toBeVisible();
 await page.getByLabel('Move price up in Index A').focus();await page.keyboard.press('Enter');await expect(page.getByRole('status')).toContainText('2 prefix parts; 3 candidates');
 await page.getByLabel('Limit',{exact:true}).fill('1');await expect(page.getByRole('status')).toContainText('1 returned');
 await page.getByLabel('Switch to light theme').click();await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.getByRole('button',{name:'Reset progress',exact:true}).click();await page.getByRole('button',{name:'Keep progress'}).click();await expect(page.getByRole('dialog')).toHaveCount(0);
 await page.getByRole('button',{name:'Reset progress',exact:true}).click();await page.getByRole('button',{name:'Reset all progress'}).click();expect(await page.evaluate(()=>localStorage.getItem('indexlab-completed'))).toBe('[]');
});
test('visualizer playback and challenge feedback',async({page})=>{
 await page.goto('/#visualizer');await page.getByLabel('Next step',{exact:true}).click();await expect(page.getByRole('heading',{name:'2 / 8 · Analyze the query'})).toBeVisible();await page.getByRole('button',{name:'Run',exact:true}).click();await page.getByRole('button',{name:'Pause',exact:true}).click();await page.getByRole('button',{name:'Replay',exact:true}).click();await page.getByRole('button',{name:'Pause',exact:true}).click();await page.getByRole('button',{name:'Reset',exact:true}).click();await expect(page.getByRole('heading',{name:'1 / 8 · Read the index'})).toBeVisible();
 await page.goto('/#challenges');await page.getByLabel('price',{exact:true}).check();await page.getByRole('button',{name:'Check solution'}).click();await expect(page.getByRole('status')).toContainText('Not yet');await page.getByRole('button',{name:'Retry',exact:true}).click();await page.getByLabel('category',{exact:true}).check();await page.getByLabel('added_date',{exact:true}).check();await page.getByRole('button',{name:'Check solution'}).click();await expect(page.getByText('1 solved · 10 remaining')).toBeVisible();
});
test('complete quiz, results, review and retake',async({page})=>{
 await page.goto('/#quiz');for(let i=0;i<15;i++){await page.getByRole('radio').nth(questions[i].answer).check();if(i<14)await page.getByRole('button',{name:'Next question'}).click()}
 await page.getByRole('button',{name:'Submit quiz'}).click();await page.getByRole('button',{name:'Confirm submission'}).click();await expect(page.getByText('15 / 15 correct')).toBeVisible();await page.screenshot({path:'verification/final-ui/screenshots/results-dark.png',fullPage:true});await page.getByRole('button',{name:'Review answers'}).click();await expect(page.getByText('Correct answer:',{exact:false})).toHaveCount(15);await page.getByRole('button',{name:'Retake quiz'}).click();await expect(page.getByText('0 / 15 answered · 0 marked for review')).toBeVisible();
});
for(const width of [360,390,768,1024,1440,1920])test(`responsive navigation and all pages at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:900});const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const theme of ['dark','light'])for(const route of pages){await page.goto('/#'+route);await page.evaluate(t=>localStorage.setItem('indexlab-theme',JSON.stringify(t)),theme);await page.reload();await expect(page.locator('main h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);if(width===390||width===1440)await page.screenshot({path:`verification/final-ui/screenshots/${route.replace(' ','-')}-${width}-${theme}.png`,fullPage:true});}
 if(width===390){await page.getByLabel('Toggle navigation').click();await page.getByRole('link',{name:'Playground',exact:false}).first().click();await expect(page.getByLabel('Scenario',{exact:true})).toBeVisible()}
 expect(errors).toEqual([]);
});
test('both themes pass axe checks on all sections; reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});for(const theme of ['dark','light']){for(const route of pages){await page.goto('/#'+route);await page.evaluate(t=>{localStorage.setItem('indexlab-theme',JSON.stringify(t))},theme);await page.reload();const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(result.violations,JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);if(theme==='light'&&['home','playground'].includes(route))await page.screenshot({path:`verification/final-ui/screenshots/${route}-light.png`,fullPage:true})}}
 expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
});




