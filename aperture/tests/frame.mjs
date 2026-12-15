import {chromium} from 'playwright-core'
import sharp from 'sharp'
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
const p=await b.newPage({viewport:{width:1440,height:900}})
p.on('pageerror',console.error)
await p.goto(process.env.URL||'http://127.0.0.1:5177')
await p.waitForSelector('canvas.loaded')
await p.waitForTimeout(700)
let shot=async n=>{let a=await p.screenshot();await sharp(a).resize({width:960}).jpeg({quality:95}).toFile('proof/'+n+'.jpg')}
await shot('cover')
await p.getByLabel('Inspect mechanism').click()
await p.waitForTimeout(1000)
await shot('inspect')
await p.locator('input').fill('90')
await p.locator('.tools button').first().click()
await p.waitForTimeout(1100)
await shot('split')
await p.keyboard.press('Escape')
await p.waitForTimeout(850)
await p.clock.install({time:new Date('2025-01-01T12:00:00')})
await p.clock.pauseAt(new Date('2025-01-01T12:00:04'))
await p.keyboard.press('ArrowDown')
for(let j=0;j<9;j++){
 await p.clock.fastForward(166)
 await shot('f'+j)
}
}finally{await b.close()}
