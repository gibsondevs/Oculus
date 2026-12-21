import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
const path=resolve('dist')
for(const url of ['https://axiom.trade/meme/test','https://gmgn.ai/sol/token/test']){
const ctx=await chromium.launchPersistentContext('',{channel:'chromium',args:['--disable-extensions-except='+path,'--load-extension='+path,'--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
try{
const worker=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker')
const page=ctx.pages()[0]
await ctx.route('https://**/*',r=>r.fulfill({contentType:'text/html',body:'<button onclick="window.clicks++">Buy</button><button>Sell</button><button>25%</button><button>25%</button><input value="1"><script>window.clicks=0</script>'}))

 await page.goto(url)
 const tab=await worker.evaluate(async()=> (await chrome.tabs.query({active:true,lastFocusedWindow:true}))[0].id)
 const panel=await ctx.newPage()
 panel.on('pageerror',console.error)
 panel.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
 await panel.goto(new URL('panel.html?tab='+tab,worker.url()).href)
 await panel.waitForTimeout(500)
 console.log(await panel.locator('#target').innerText(),await panel.locator('#status').innerText())
 const send=(op,args={})=>panel.evaluate(({tab,op,args})=>chrome.tabs.sendMessage(tab,{op,...args}),{tab,op,args})
 const data=await send('list')
 assert.deepEqual(data.names,['Buy','Sell','25%','25%'])
 assert.ok(!(await send('arm',{data,index:2})).id)
 const arm=()=>send('arm',{data,index:0})
 const fire=({id})=>send('fire',{id})
 assert.equal((await fire(await arm())).sent,false)
 const stale=await arm()
 await page.evaluate(()=>document.querySelector('input').value='2')
 await panel.waitForTimeout(1900)
 assert.equal((await fire(stale)).sent,false)
 await page.evaluate(()=>document.querySelector('input').value='1')
 await panel.waitForTimeout(1900)
 await panel.close()
 await page.bringToFront()
 const popup=ctx.waitForEvent('page')
 await worker.evaluate(tab=>chrome.windows.create({url:chrome.runtime.getURL('panel.html?tab='+tab),type:'popup'}),tab)
 const p=await popup
 p.on('pageerror',console.error)
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
 await p.waitForLoadState()
 await p.locator('#start').click({timeout:5000})
 await p.waitForTimeout(3500)
 console.log(await p.locator('#status').innerText())
 assert.ok(await p.locator('video').evaluate(v=>v.currentTime>0))
 await p.locator('#stop').click()
 await p.evaluate(async tab=>{
 const send=(op,args)=>chrome.tabs.sendMessage(tab,{op,...args})
 const data=await send('list')
 const {id}=await send('arm',{data,index:0})
 await new Promise(r=>setTimeout(r,2000))
 if(!(await send('fire',{id})).sent||(await send('fire',{id})).sent)throw Error('one-shot failed')
 },tab)
 assert.equal(await page.evaluate(()=>window.clicks),1)
 await p.close()
 console.log('PASS',url)
}finally{await ctx.close()}
}

