import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const browser=await chromium.launch({headless:true});await fs.mkdir('rebuild-results',{recursive:true});
const fail=[],metrics=[];
for(const width of [390,1280])for(const view of ['side','front']){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});p.on('pageerror',e=>fail.push({width,view,error:e.message}));
 await p.goto('http://127.0.0.1:4173/rebuild.html?view='+view);await p.locator('.pick').first().waitFor();
 for(const n of [0,1,2])await p.locator('.pick').nth(n).click();
 await p.screenshot({path:'rebuild-results/'+width+'-'+view+'-draft.png',fullPage:true});await p.locator('#start').click();
 const initial=await p.evaluate(()=>({units:document.querySelectorAll('.fighter').length,overflow:document.documentElement.scrollWidth>innerWidth,phase,teams:teams.map(t=>t.map(u=>u.id))}));
 if(initial.units!==6||initial.overflow||initial.phase!=='battle'||initial.teams.flat().join()!=='0,1,2,3,4,5')fail.push({width,view,initial});
 await p.screenshot({path:'rebuild-results/'+width+'-'+view+'-battle.png',fullPage:true});
 await p.locator('[data-id="1"]').click();await p.locator('[data-id="3"]').click();await p.waitForFunction(()=>turn===2);
 const after=await p.evaluate(()=>({hp:find(3).hp,turn,enemyHit:teams[0].some(u=>u.hp<u.max),busy}));if(after.hp!==83||after.turn!==2||!after.enemyHit||after.busy)fail.push({width,view,after});
 await p.locator('[data-id="2"]').click();await p.locator('.choice').nth(2).click();await p.locator('[data-id="1"]').click();await p.waitForFunction(()=>turn===3);
 if(await p.evaluate(()=>find(2).charges!==1))fail.push({width,view,heal:true});
 let limit=40;while(await p.evaluate(()=>phase==='battle')&&limit--){const n=await p.evaluate(()=>live(1)[0].id);await p.locator('[data-id="'+n+'"]').click();await p.waitForFunction(()=>!busy)}
 if(!await p.locator('.result').count())fail.push({width,view,unfinished:true});else{await p.screenshot({path:'rebuild-results/'+width+'-'+view+'-result.png',fullPage:true});await p.locator('.result button').click();if(!await p.locator('.pick').count())fail.push({width,view,replay:true})}
 metrics.push({width,view,initial,after});await p.close();
}
await browser.close();await fs.writeFile('rebuild-results/report.json',JSON.stringify({fail,metrics},null,2));if(fail.length){console.log(fail);process.exitCode=1}
