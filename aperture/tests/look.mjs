import {chromium} from 'playwright-core'
import sharp from 'sharp'
const b=await chromium.launch({channel:'msedge'})
try{
let page=await b.newPage({viewport:{width:1440,height:900}})
page.on('console',m=>console.log(m.type(),m.text().slice(0,1400)))
page.on('pageerror',console.error)
await page.goto('http://127.0.0.1:5177')
await page.waitForTimeout(2000)
async function shot(name){
let path='proof/'+name+'.png'
await page.screenshot({path})
await sharp(path).resize({width:950,withoutEnlargement:true}).jpeg({quality:92}).toFile('proof/'+name+'.jpg')
}
await shot('intro')
await page.getByText('Explode',{exact:true}).click({timeout:5000})
await page.waitForTimeout(1200)
await shot('open')
for(let i=1;i<5;i++){
await page.keyboard.press('ArrowDown')
await page.waitForTimeout(2500);await shot('shot'+i)
}
}finally{await b.close()}
