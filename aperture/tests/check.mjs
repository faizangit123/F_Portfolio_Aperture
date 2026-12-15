import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
const url=process.env.URL||'http://127.0.0.1:5177'
fs.mkdirSync('dist-review',{recursive:true})
let errors=[],results=[]
const names=['Overview','Work','Stack','Experience','Contact']
const shot=async(p,n)=>p.screenshot({path:'dist-review/'+n+'.png'})
const check=async(p,i)=>{
 await p.waitForSelector('.s'+i+':not(.moving)')
 await p.waitForTimeout(250)
 const issues=await p.evaluate(()=>{
 const r=s=>document.querySelector(s)?.getBoundingClientRect(), f=r('footer'),c=r('section'),t=r('.tools'),a=r('.adjust')
 const bad=[]
 if(t&&a&&t.bottom>a.top+1)bad.push('slider overlaps controls')
 if(!a&&t&&t.right>innerWidth+1)bad.push('tool strip overflow')
 if(c.bottom>f.y+1||c.y<r('header').bottom-1)bad.push('content bounds')
 if(t&&matchMedia("(max-aspect-ratio: 1/1)").matches&&t.bottom>c.y&&!a)bad.push('tools overlap')
 if(a&&a.bottom>f.y+1)bad.push('range overlaps footer')
 for(let el of document.querySelectorAll('button,a,.line,small,p')){
 let box=el.getBoundingClientRect()
 if(box.right>innerWidth+1||box.left< -1||box.bottom>innerHeight+1)bad.push(el.textContent)
 }
 return bad
 })
 if(issues.length)errors.push([p.viewportSize(),i,...issues])
}
async function tab(options){
 const ctx=await b.newContext(options)
 const p=await ctx.newPage()
 p.on('pageerror',err=>errors.push(String(err)))
 p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('WebGL context')) errors.push(m.text().slice(0,160))})
 return p
}
try{
let p=await tab({viewport:{width:1440,height:900}})
await p.goto(url)
await p.waitForSelector('canvas.loaded')
await p.waitForTimeout(950)
await shot(p,'desktop')
await p.getByRole('button',{name:'Sound'}).click()
assert.equal(await p.locator('.audio').getAttribute('aria-pressed'),'true')
await p.mouse.move(958,400);await p.mouse.down();await p.mouse.move(1093,385,{steps:5});await p.mouse.up()
await p.getByRole('button',{name:'Explode'}).click()
await p.waitForTimeout(950)
await shot(p,'assembly')
for(let i=1;i<=5;i++){
 if(i===1)await p.locator('.primary').click()
 else if(i===2)await p.mouse.wheel(0,185)
 else if(i===3)await p.keyboard.press('ArrowDown')
 else if(i===4)await p.locator('nav button').last().click()
 else await p.locator('.scroll').click()
 await check(p,i%5)
 await p.waitForTimeout(530)
 await shot(p,'chapter'+(i%5))
}
await p.locator('.audio').click()
await p.locator('.motion').click()
for(let i=0;i<5;i++){
 await p.locator('nav button').nth(i).click()
 await check(p,i)
 if(i>0&&i<4){
 let entries=new Set()
 for(let j=0;j<3;j++){
 entries.add(await p.locator('h1').innerText())
 if(i===1)assert.match(await p.locator('.pick a').getAttribute('href'),/github.com\/faizangit123\//)
 await p.getByLabel('Next entry').click()
 }
 assert.equal(entries.size,3)
 }
 await p.getByLabel('Inspect mechanism').click()
 await p.locator('input').fill('82')
 await p.locator('.tools button').first().click()
 await check(p,i)
 await shot(p,'close'+i)
 await p.keyboard.press('Escape')
 await p.getByText('Reassemble',{exact:true}).click()
 const audit=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
 const violations=audit.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])
 results.push({chapter:names[i],passes:audit.passes.length,violations})
}
await p.context().close()
p=await tab({hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'})
await p.goto(url);await p.waitForSelector('canvas.loaded')
await p.getByLabel('Menu').tap()
await p.locator('nav button').nth(1).tap()
await check(p,1)
const session=await p.context().newCDPSession(p)
for(let [type,y] of [['touchStart',680],['touchMove',446],['touchEnd',446]])await session.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:158,y}]})
await check(p,2)
for(let [width,height] of [[390,844],[320,568],[360,640],[568,320],[667,375],[720,720],[820,820],[540,720],[768,1024],[844,390],[1024,768],[2560,1080]]){
 await p.setViewportSize({width,height})
 await p.keyboard.press('Home')
 for(let i=0;i<5;i++){
 if(i)await p.keyboard.press('ArrowDown')
 await check(p,i)
 if(width===390||width===568||width===320||width===720)await shot(p,'mobile'+width+'-'+i)
 if(i>0&&i<4){for(let j=0;j<2;j++){await p.keyboard.press('ArrowRight');await check(p,i)}}
 if(i===1){await p.getByLabel('Inspect mechanism').click();await check(p,i);await p.keyboard.press("Escape")}
 }
}
await p.context().close()
p=await tab({viewport:{width:1280,height:720},reducedMotion:'reduce'})
await p.addInitScript(()=>{let get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl2'?null:get.call(this,k,...a)}})
await p.goto(url)
for(let i=0;i<5;i++){
 if(i)await p.keyboard.press('ArrowDown')
 await check(p,i)
 assert.ok(await p.locator('.fallback').evaluate(img=>img.decode().then(()=>img.naturalWidth>0)))
 if(i===0)await shot(p,'fallback')
}
console.log(JSON.stringify({errors,results}))
fs.writeFileSync('dist-review/report.json',JSON.stringify({browser:b.version(),errors,results},null,2))
assert.equal(errors.length,0)
assert.ok(results.every(r=>r.violations.length===0))
}finally{await b.close()}
