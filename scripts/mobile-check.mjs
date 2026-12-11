import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
await fs.mkdir('ui-results',{recursive:true});
const failures=[], metrics=[];
for (const width of [320,375,390,430,768,1280]) {
 const page=await browser.newPage({viewport:{width,height:width<600?844:900},deviceScaleFactor:1});
 page.on('pageerror',e=>failures.push(width+': '+e.message));
 await page.goto('http://127.0.0.1:4173/?test=1',{waitUntil:'domcontentloaded'});await page.locator('.redhall85').waitFor({timeout:10000});
 await page.evaluate(()=>document.fonts.ready);
 const snap=async name=>{await page.screenshot({path:'ui-results/'+width+'-'+name+'.png',fullPage:true,timeout:15000});const m=await page.evaluate(()=>{const vw=innerWidth;return {scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,width:vw,height:innerHeight,primaryBottom:document.querySelector('.draft-select27,.asc-ready33>.play-button18,.fight85')?.getBoundingClientRect().bottom??null,oversized:[...document.querySelectorAll('button,section,main,article,select')].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&(r.right>vw+1||r.left<-1)}).slice(0,12).map(e=>({tag:e.tagName,class:e.className,text:e.textContent.slice(0,50)}))}});metrics.push({width,name,...m});if(m.scrollWidth>width+1)failures.push({width,name,overflow:m});};
 const motion=await page.evaluate(()=>units.slice(0,6).map(u=>{const art=document.createElement('div');art.innerHTML=portrait(u);const errors=[];for(const rate of [1,2,3]){const plan=speciesAttack78(motionPlan60(u.role,65,-120,rate,0,2),u.id,65,-120);for(const joint of art.querySelectorAll('.rig61')){const frames=jointFrames90(joint.dataset.joint,u.id,plan);if(!frames||frames[2].offset!==plan.attack[2].offset||frames[1].offset!==plan.attack[1].offset)errors.push(joint.dataset.joint+':'+rate)}}return {id:u.id,eyes:art.querySelectorAll('.blink90').length,errors}}));if(motion.some(m=>!m.eyes||m.errors.length))failures.push({width,name:'starter-motion',motion});
 const blink=await page.locator('.hall-fighter85 .blink90').first().evaluate(e=>getComputedStyle(e).animationName);if(blink!=='blink90')failures.push(width+' home blink animation missing');
 await page.emulateMedia({reducedMotion:'reduce'});const reduced=await page.locator('.hall-fighter85 .blink90').first().evaluate(e=>getComputedStyle(e).animationName);if(reduced!=='none')failures.push(width+' reduced motion not respected');await page.emulateMedia({reducedMotion:'no-preference'});
 const menu=page.locator('.dock26 > button');if(await menu.count()!==5||await page.locator('.dock-glyph91').count()!==5||await page.locator('.crest-glyph91').count()!==1)failures.push(width+' nav icons incomplete');
 for(const [i,scene] of [[0,'rolls'],[1,'deck'],[3,'missions'],[4,'collection'],[2,'home']]){await menu.nth(i).click();if(await page.evaluate(()=>document.body.dataset.scene)!==scene||await menu.nth(i).getAttribute('aria-current')!=='page')failures.push(width+' nav destination '+scene);if(i===3||i===4)await snap('nav-'+scene)}
 await page.evaluate(()=>setLang('ja'));if(await menu.nth(2).innerText()!=='対戦'||await page.evaluate(()=>document.documentElement.lang)!=='ja')failures.push(width+' Japanese navigation');await snap('home-ja');await page.evaluate(()=>setLang('en'));
 await snap('home');if(!await page.evaluate(()=>units.slice(0,6).every(u=>portrait(u).includes('starter86'))))failures.push(width+' incomplete starter art');if(await page.locator('.squad-line85 button').count()!==5)failures.push(width+' incorrect lineup');for(let i=0;i<5;i++){await page.locator('.squad-line85 button').nth(i).click();if(await page.locator('.hall-fighter85 .starter86').count()!==1)failures.push(width+' starter portrait '+i);if(i===1)await snap('starter-jackal');if(i===2)await snap('starter-wisp');if(i===3)await snap('starter-tortoise');if(i===4)await snap('starter-moth')}await page.locator('.squad-line85 button').first().click();await page.locator('.mode85 > button').click();await snap('mode');await page.locator('.mode-title37 button').click();
 await page.evaluate(()=>go17('deck'));await snap('deck');await page.locator('.slots46 button').first().click();await snap('deck-picker');await page.locator('.deck-picker46 .deck-choice46').first().click();await snap('deck-updated');
 await page.evaluate(()=>go17('lab'));await snap('lab');
 await page.evaluate(()=>openPicker36(0,0));await snap('picker');
 const flagship=await page.evaluate(()=>units.filter(u=>u.id>=6).map(({id})=>{const u=units[id],holder=document.createElement('div');holder.innerHTML=portrait(u)+portrait(u);const defs=[...holder.querySelectorAll('linearGradient')].map(e=>e.id),refs=[...holder.querySelectorAll('[fill^="url("]')].map(e=>e.getAttribute('fill').slice(5,-1));const errors=[];for(const rate of [1,2,3]){const plan=speciesAttack78(motionPlan60(u.role,35,-110,rate,0,2),id,35,-110);for(const joint of holder.querySelectorAll('.rig61')){const frames=jointFrames90(joint.dataset.joint,id,plan);if(!frames||frames[2].offset!==plan.attack[2].offset)errors.push(joint.dataset.joint+':'+rate)}}return {id,portraits:holder.querySelectorAll('.flagship92').length,joints:holder.querySelectorAll('.rig61').length,validRefs:refs.every(r=>defs.includes(r))&&new Set(defs).size===defs.length,errors}}));if(flagship.some(m=>m.portraits!==2||!m.joints||!m.validRefs||m.errors.length))failures.push({width,name:'flagship-art',flagship});
 for(const id of await page.evaluate(()=>units.filter(u=>u.id>=6).map(u=>u.id))){await page.evaluate(id=>{go17('collection');selected19=id;render()},id);if(await page.locator('.detail-stage19 > .flagship92').count()!==1)failures.push(width+' flagship gallery '+id);if(width===390||[6,11,14,17,40,46,59].includes(id))await snap('flagship-'+id);}
 await page.evaluate(()=>go17('events'));await snap('legend-banner');
 const recruit=await page.evaluate(()=>{const id=feature().id,before=p.gems,cost=price(1,true),wasOwned=p.owned.includes(id),rand=Math.random;try{Math.random=()=>0;roll(1,true)}finally{Math.random=rand}return {id,before,cost,wasOwned,after:p.gems,owned:p.owned.includes(id),newUnit:lastAcquisitions56[0]?.newUnit}});
 if(recruit.wasOwned||!recruit.owned||!recruit.newUnit||recruit.before-recruit.after!==recruit.cost)failures.push({width,name:'legend-accounting',recruit});
 if(await page.locator('.legend-new71.new-recruit89 .reveal-arch56').count()!==1)failures.push(width+' legend stage missing');
 await page.locator('#summonNext').waitFor();await snap('legend-reveal');await page.locator('#summonNext').click();await snap('legend-results');await page.locator('#revealClose').click();
 const duplicate=await page.evaluate(()=>{const coins=p.coins,rand=Math.random;try{Math.random=()=>0;roll(1,true)}finally{Math.random=rand}return {newUnit:lastAcquisitions56[0]?.newUnit,coins:p.coins-coins}});
 if(duplicate.newUnit||duplicate.coins!==1800)failures.push({width,name:'duplicate-accounting',duplicate});
 if(await page.locator('.duplicate89').count()!==1)failures.push(width+' duplicate stage missing');
 await snap('duplicate-reveal');await page.locator('#summonNext').click();await page.locator('#revealClose').click();
 await page.evaluate(()=>go17('rolls'));await page.locator('.summon-choices19 button').nth(1).click();await page.locator('#summonSkip').click();if(await page.locator('.reveal-tile56').count()!==10)failures.push(width+' ten-pull result missing');await snap('ten-pull-results');await page.locator('#revealClose').click();
 if(!await page.evaluate(()=>!revealBusy&&!document.querySelector('main').inert))failures.push(width+' reveal dialog did not restore navigation');
 await page.evaluate(()=>go17('home'));await page.locator('.mode85 > button').click();await page.locator('.mode-group37 button').nth(1).click();await page.locator('.fight85').click();await snap('draft');await page.locator('.draft-pick27').first().click();await snap('inspect');await page.locator('.draft-pick27').first().click();
 for(let i=0;i<6;i++){await page.locator('.draft-select27:not(:disabled)').first().click();if(i===0){const draft=await page.evaluate(()=>({event:draftEvent99,active:document.querySelectorAll('.draft-active99').length,confirmed:document.querySelectorAll('.draft-arrival99').length,details:document.querySelector('.draft-res99')?.open}));if(!draft.event||draft.active!==1||draft.confirmed!==1||draft.details!==false)failures.push({width,name:'draft-pick-feedback',draft});await snap('draft-pick-feedback');}}
 const ready=await page.evaluate(()=>({height:document.querySelector('.ready98').getBoundingClientRect().height,visible:document.querySelector('.ready98>.play-button18').getBoundingClientRect().bottom,viewport:innerHeight,panels:document.querySelectorAll('.formation-edit66').length}));
 if(ready.panels!==0||ready.height>ready.viewport*1.35)failures.push({width,name:'compact-ready',ready});
 await snap('ready');
 const order=page.locator('[data-ready-toggle="order0"]');
 if(await order.count()){
  await order.click();if(await order.getAttribute('aria-expanded')!=='true'||await page.locator('.formation-edit66').count()!==1)failures.push(width+' formation disclosure');
  const beforeKeys=await page.evaluate(()=>s.teams[0].map(u=>u.key));
  if(beforeKeys.length>1){await page.locator('.formation-edit66 .formation-row66 button:not(:disabled)').first().click();
  const afterKeys=await page.evaluate(()=>s.teams[0].map(u=>u.key));
  if(beforeKeys.join()===afterKeys.join()||await order.getAttribute('aria-expanded')!=='true')failures.push(width+' formation reorder or persistent disclosure');}else if(await page.locator('.formation-edit66 .formation-row66 button:not(:disabled)').count()!==0)failures.push(width+' single fighter reorder');
  await order.click();
 }
 const bonus=page.locator('.asc-panel33 .asc-choices33 button').first();await bonus.click();
 if(await bonus.getAttribute('aria-pressed')!=='true')failures.push(width+' bonus selection');
 const info=page.locator('[data-ready-toggle="info"]');await info.click();if(await page.locator('.ready-info98 .res-hud32').count()!==1)failures.push(width+' resonance disclosure');await info.click();
 await snap('ready-selected');
 await page.locator('.asc-ready33>.play-button18').click();await page.locator('.pause46').click();const before=await page.evaluate(()=>s.turn);await page.waitForTimeout(700);if(await page.evaluate(()=>s.turn)!==before)failures.push(width+' pause advanced');await snap('battle');
 const originalArena=await page.evaluate(()=>s.arena34);
 for(const id of ['royal','grove','forge','crystal','veil']){
  const result=await page.evaluate(id=>{s.arena34=id;paintKey28='';battleRender();const field=document.querySelector('.field29'),label=field.querySelector('.arena-name97');return {height:field.getBoundingClientRect().height,background:getComputedStyle(field).backgroundImage.includes('data:image/svg+xml'),correct:label?.textContent===t18(arena34().en,arena34().ja)}},id);
  if(result.height<290||!result.background||!result.correct)failures.push({width,name:'battle-arena-'+id,result});if(width===390||width===1280)await snap('battle-'+id);
 }
 await page.evaluate(id=>{s.arena34=id;paintKey28='';battleRender()},originalArena);
 await page.locator('.pause46').click();
 await page.evaluate(()=>{let limit=0;while(s.phase==='battle'&&limit++<81)tick()});await snap('round-result');
 const result=await page.evaluate(()=>({hero:!!document.querySelector('.result-hero100'),details:document.querySelector('.result-detail100')?.open,action:!!document.querySelector('.result28 .play-button18'),music:['lobby','draft','ready','battle','result'].map(scene=>({scene,beats:musicPlan63(0,scene).beat,valid:Array.from({length:32},(_,i)=>musicPlan63(i,scene)).every(p=>p.beat>0&&p.notes.every(n=>n[0]>0&&n[2]>0&&n[4]>0))}))}));if(!result.hero||result.details!==false||!result.action||result.music.some(m=>!m.valid)||new Set(result.music.map(m=>m.beats)).size!==5)failures.push({width,name:'result-and-music',result});
 await page.locator('.result-detail100 summary').click();if(!await page.locator('.result-detail100 .recap39').isVisible())failures.push(width+' recap inaccessible');await page.locator('.result-detail100 summary').click();
 await page.close();
 const normal=await browser.newPage({viewport:{width,height:width<600?844:900},deviceScaleFactor:1});await normal.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await normal.locator('.redhall85').waitFor({timeout:10000});const normalSize=await normal.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));if(normalSize.scroll>width+1)failures.push({width,name:'normal-home',overflow:normalSize});await normal.screenshot({path:'ui-results/'+width+'-normal-home.png',fullPage:true,timeout:15000});await normal.close();
}
await browser.close();await fs.writeFile('ui-results/report.json',JSON.stringify({failures,metrics},null,2));console.log(JSON.stringify(failures));if(failures.length)process.exitCode=1;
