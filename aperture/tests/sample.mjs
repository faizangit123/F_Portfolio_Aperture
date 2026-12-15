import { chromium } from 'playwright-core'
import sharp from 'sharp'
let browser=await chromium.launch({channel:'msedge'})
const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
p.on('pageerror',console.error)
await p.goto('http://127.0.0.1:5177')
await p.waitForSelector('canvas.loaded')
console.log(await p.evaluate(()=>{let gl=document.querySelector('canvas').getContext('webgl2');return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}))
async function shot(n){
 await p.waitForTimeout(250);let a=await p.screenshot();await sharp(a).resize({width:900,withoutEnlargement:true}).jpeg({quality:94}).toFile('proof/'+n+'.jpg')
}
await shot('wide')
for(let [w,h] of [[390,844],[320,568],[768,1024],[844,390],[2560,1080]]){
 await p.setViewportSize({width:w,height:h})
 for(let i=0;i<5;i++){
 await p.keyboard.press('Home')
 if(i===4)await p.keyboard.press('End')
 else for(let k=0;k<i;k++)await p.keyboard.press('ArrowDown')
 if(i===1)await p.keyboard.press('ArrowRight')
 await shot('w'+w+'-'+i)
 }
}
await browser.close()
