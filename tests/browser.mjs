// Browser smoke test for the production build. Development-only Playwright dependency.
import { chromium } from 'playwright';
import {spawn} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const port=8123;
const child=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:String(port)},stdio:'inherit'});
let browser;
const url='http://127.0.0.1:'+port+'/zss-christmas/';
try {
  for(let attempt=0;attempt<50;attempt++){
    try {if((await fetch(url)).ok) break;}catch{}
    await new Promise(r=>setTimeout(r,400));
  }
  browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-webgl']});
  mkdirSync('test-screenshots',{recursive:true});
  for(const size of [{width:1000,height:640},{width:390,height:844}]){
    const page=await browser.newPage({viewport:size,deviceScaleFactor:1,hasTouch:size.width<500,isMobile:size.width<500});
    const errors=[];
    page.on('pageerror',e=>{errors.push(e.message);console.log('PAGE ERROR STACK',e.stack);});
    page.on('console',msg=>{if(['warning','error'].includes(msg.type())) console.log('browser',msg.type(),msg.text().slice(0,600));});
    await page.goto(url,{waitUntil:'load',timeout:60000});
    await page.locator('xmas-tree[data-ready]').waitFor({timeout:60000});
    await page.mouse.click(size.width/2,size.height/2);
    try{
      await page.waitForFunction(()=>typeof globalThis.__ZSS_CARD_COUNT==='function'&&globalThis.__ZSS_CARD_COUNT()===33,null,{timeout:90000,polling:1000});
    } catch(e) {
      const diagnostic=await page.evaluate(async()=>{
        const fixed=await Promise.race([globalThis.__ZSS_FIXED?.then(x=>x.cards.length).catch(e=>e.message),new Promise(r=>setTimeout(()=>r('pending'),2000))]);
        return {fixed,count:typeof globalThis.__ZSS_CARD_COUNT==='function'?globalThis.__ZSS_CARD_COUNT():null,tree:document.querySelector('xmas-tree')?.outerHTML.slice(0,600)};
      });
      console.log('CARD LOAD DIAGNOSTIC',JSON.stringify(diagnostic),'errors',errors);
      await page.screenshot({path:'test-screenshots/failure-'+size.width+'.png'});
      throw e;
    }
    const counts=await page.evaluate(async()=>({configured:(await globalThis.__ZSS_FIXED).cards.length,rendered:globalThis.__ZSS_CARD_COUNT()}));
    assert.deepEqual(counts,{configured:33,rendered:33});
    const assets=await page.evaluate(async()=>{
      const fixed=await globalThis.__ZSS_FIXED;
      return {
        photos:fixed.cards.filter(c=>c.id.startsWith('photo-944-') && c.blob.type==='image/webp' && c.blob.size>0).length,
        greetings:fixed.cards.filter(c=>c.id.startsWith('greeting-944-') && c.blob.type==='image/png' && c.blob.size>0).length,
        music:fixed.track?.size || 0
      };
    });
    assert.equal(assets.photos,24);
    assert.equal(assets.greetings,9);
    assert(assets.music>0,'background music loaded');
    assert.equal(await page.locator('[data-action="upload"]').isVisible(),false);
    assert.equal(await page.locator('[data-action="share"]').isVisible(),false);
    assert.equal(await page.locator('[data-action="greeting"]').isVisible(),false);
    await page.locator('[data-action="mode"]').click({timeout:30000});
    await page.waitForTimeout(1500);
    await page.screenshot({path:'test-screenshots/galaxy-'+size.width+'.png'});
    await page.locator('[data-action="mode"]').click();
    await page.waitForTimeout(2200);
    await page.screenshot({path:'test-screenshots/tree-'+size.width+'.png'});
    assert.equal(await page.locator('.signature-944').textContent(),'944');
    console.log('BROWSER OK',size,counts,'page errors:',errors);
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {
  await browser?.close();
  child.kill();
}
