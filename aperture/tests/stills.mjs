import { chromium } from 'playwright-core'
import sharp from 'sharp'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 const p=await browser.newPage({viewport:{width:1320,height:900},reducedMotion:'reduce'})
 p.on('pageerror',console.error)
 await p.goto(process.env.URL||'http://127.0.0.1:5177')
 await p.waitForSelector('canvas.loaded')
 await p.addStyleTag({content:'body, main{background:transparent!important} main>*:not(canvas){visibility:hidden!important}'})
 for(let i=0;i<5;i++){
 if(i>0)await p.keyboard.press('ArrowDown')
 for(let s=0;s<(i>0&&i<4?3:1);s++){
 if(s)await p.keyboard.press('ArrowRight')
 await p.waitForTimeout(180)
 await sharp(await p.screenshot({omitBackground:true,clip:{x:550,y:42,width:770,height:755}})).webp({quality:88}).toFile('public/still-'+i+'-'+s+'.webp')
 }
 }
}finally{await browser.close()}
