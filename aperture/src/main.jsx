import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
import {setup} from './world'
import {sound} from './sound'

const names=['Overview','Work','Stack','Experience','Contact']
const projects=[
 ['LearnVanta','A video classroom for grades 8–12 with playlists, lesson notes and progress tracking.','React   /   Django REST   /   PostgreSQL','LearnVanta-Platform'],
 ['Remote Monitor','A dashboard for Windows machines that streams live system metrics over WebSockets.','React   /   FastAPI   /   Python','Remote-Monitoring-Portal'],
 ['SkillSync','A full-stack workspace for tracking skills and projects, with a containerized deployment pipeline.','TypeScript   /   Django   /   Docker','SkillSync']
]
const stack=[
 ['Interface','React, JavaScript, TypeScript, Vite, Tailwind CSS, SCSS and Framer Motion.','01   /   Frontend'],
 ['Services','Node.js, Express, Python and Django REST Framework for APIs, authentication and payments.','02   /   Backend'],
 ['Data & Ops','MySQL, MongoDB and PostgreSQL. Deployments with Docker, GitHub Actions, Hostinger, Vercel and Render.','03   /   Infrastructure']
]
const jobs=[
 ['XL Management','Full Stack Developer at XL Management Services. Led an eight-person team on Eternam Wellness, from client requirements to release.','Sep 2026 — Present'],
 ['Logix Infotech','Software Developer Intern. Built React components for HR workflows and ran over 30 manual tests across payroll and quality management.','Jul — Aug 2026'],
 ['WebsOrbit','Full Stack Developer Intern at WebsOrbit Solutions. Tested third-party APIs and improved load times for responsive web applications.','Mar — Jun 2026']
]
const github='https://github.com/faizangit123',email='faizanrock705@gmail.com'
function Arrow({rotate=0}){return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{transform:'rotate('+rotate+'deg)'}} aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>}
function Heading({text}){return <h1 aria-label={text.replace('|',' ')}>{text.split('|').map((line,j)=><span className="line" key={line} aria-hidden="true">{[...line].map((ch,i)=><span key={i} style={{'--n':i+j*2}}>{ch===' '?' ':ch}</span>)}{j===text.split('|').length-1&&<b/>}</span>)}</h1>}
function App(){
 const data=useRef({index:0,selection:0,inspect:false,value:.4,x:0,y:0,yaw:0,pitch:0,hit:0,open:false,start:-3000,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches})
 const canvas=useRef(null), menuButton=useRef(null), chapterNav=useRef(null),st=data.current
 const [index,show]=useState(0),[selection,select]=useState(0),[open,explode]=useState(false),[mute,toggle]=useState(true),[menu,nav]=useState(false),[failed,fail]=useState(false),[running,run]=useState(false),[reduced,reduce]=useState(st.reduced),[copied,copy]=useState(false)
 const [inspecting,inspect]=useState(false),[value,setValue]=useState(40)
 function closeUp(on){inspect(st.inspect=on);st.pitch=st.yaw=0;st.value=.4;setValue(40);sound.tap()}
 const item=[null,projects,stack,jobs][index]?.[selection],dark=index%2
 function go(i){
 i=(i+5)%5;nav(false);if(st.inspect)closeUp(false);if(st.index===i||performance.now()-st.start<1540)return
 st.index=i;st.start=st.reduced?-3000:performance.now()
 st.yaw=st.pitch=st.selection=st.hit=0;st.open=false
 sound.move(i)
 function reveal(){show(i);select(0);explode(false);copy(false)}
 if(st.reduced)reveal()
 else{run(true);setTimeout(reveal,745);setTimeout(()=>run(false),1540)}
 }
 function pick(i){if(running)return;select(st.selection=(i+3)%3);sound.tap()}
 function expand(){if(running)return;explode(st.open=!st.open);sound.tap()}
 useEffect(()=>setup(canvas.current,data,()=>{inspect(st.inspect=false);fail(true)}),[])
 useEffect(()=>{
 const mq=matchMedia('(prefers-reduced-motion: reduce)')
 function preference(){reduce(st.reduced=mq.matches)}
 mq.addEventListener('change',preference)
 return ()=>mq.removeEventListener('change',preference)
 },[])
 useEffect(()=>{
 if(!menu)return
 const first=chapterNav.current.querySelector('[aria-current]')||chapterNav.current.querySelector('button')
 first.focus()
 function outside(e){if(!e.target.closest('nav,.mobile'))nav(false)}
 function resize(){if(getComputedStyle(menuButton.current).display==='none')nav(false)}
 document.addEventListener('pointerdown',outside)
 window.addEventListener('resize',resize)
 return ()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('resize',resize)}
 },[menu])
 useEffect(()=>{
 let lastWheel=-2000,distance=0,touch
 function wheel(e){
 const section=e.target.closest?.('section')
 if(menu||e.ctrlKey||st.inspect||(section&&section.scrollHeight>section.clientHeight+1))return
 let now=performance.now(),gap=now-lastWheel;lastWheel=now
 if(gap>160)distance=0
 if(now-st.start<1540){distance=0;return}
 distance+=e.deltaY
 if(Math.abs(distance)>34){let d=Math.sign(distance);distance=0;if(index+d>=0&&index+d<=4)go(index+d)}
 }
 function key(e){
 if(e.key==='Escape'){if(menu)menuButton.current.focus();nav(false);if(st.inspect)closeUp(false);return}
 if(e.target.tagName==='INPUT'||menu||e.altKey||e.metaKey||e.ctrlKey)return
 if(['ArrowDown','PageDown','ArrowUp','PageUp','Home','End'].includes(e.key)){
 e.preventDefault();go(e.key==='Home'?0:e.key==='End'?4:Math.min(4,Math.max(0,index+(/Down/.test(e.key)?1:-1))))}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){let diff=e.key==='ArrowLeft'?-1:1;if(item)pick(selection+diff);else st.yaw+=diff*.45}
 }
 function start(e){
 const section=e.target.closest('section')
 touch=e.touches.length===1&&(!section||section.scrollHeight<=section.clientHeight+1)?e.touches[0]:null
 }
 function end(e){let pt=e.changedTouches[0];if(!touch||menu||st.inspect||e.touches.length)return;let dx=pt.clientX-touch.clientX,dy=pt.clientY-touch.clientY
 if(Math.abs(dy)>64&&Math.abs(dy)>Math.abs(dx)*1.4)go(Math.max(0,Math.min(4,index-Math.sign(dy))))
 else if(item&&Math.abs(dx)>60&&!e.target.closest('.stage'))pick(selection-Math.sign(dx))}
 let ev={wheel,keydown:key,touchstart:start,touchend:end}
 for(let e in ev)window.addEventListener(e,ev[e],{passive:e!='keydown'})
 return()=>{for(let e in ev)window.removeEventListener(e,ev[e])}
 },[index,selection,menu,running])
 function pointer(e){
 st.x=e.clientX/innerWidth*2-1;st.y=e.clientY/innerHeight*2-1
 if(st.drag){
 const dx=e.clientX-st.drag.x,dy=e.clientY-st.drag.y
 st.yaw=st.drag.yaw+dx*.009;st.pitch=Math.max(-1.32,Math.min(1.32,st.drag.pitch+dy*.007))
 if(Math.abs(dx)+Math.abs(dy)>5)st.drag.moved=true
 }}
 let heading=item?.[0]||(!index?'Md|Faizan':'Let’s|talk')
 return <main className={'scene s'+index+(dark?' dark':'')+(running?' moving':'')+(reduced?' reduced':'')+(inspecting?' inspect':'')} onPointerMove={pointer}>
 <div className="grid"/><div className="shadow"/>
 {!failed?<canvas ref={canvas} aria-hidden="true"/>:<img className="fallback" src={'./still-'+index+'-'+selection+'.webp'} alt=""/>}
 <div className="veil"/><div className="shutter"/>
 <header>
 <button className="logo" aria-label="Md Faizan home" onClick={()=>go(0)}><img src="./mf.svg" alt=""/></button>
 <nav id="chapters" aria-label="Chapters" ref={chapterNav} className={menu?'shown':''} onBlur={e=>{if(menu&&e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget)&&e.relatedTarget!==menuButton.current)nav(false)}}>{names.map((name,i)=><button key={i} aria-current={index===i?'page':undefined} onClick={()=>{if(menu)menuButton.current.focus();go(i)}}>{name}</button>)}</nav>
 <button className="audio" aria-pressed={!mute} onClick={async()=>{const on=await sound.switch(mute);toggle(!on)}}><span className="bars">{[6,13,21,11,17,8,4].map((h,i)=><i key={i} style={{height:h,animationDelay:-i*.21+'s'}}/>)}</span>Sound {mute?'off':'on'}</button>
 <button ref={menuButton} aria-controls="chapters" className="mobile" aria-label="Menu" aria-expanded={menu} onClick={()=>nav(!menu)}>{menu?'×':'☰'}</button>
 </header>
 <div className="stage" onPointerDown={e=>{if(running||menu||failed||!e.isPrimary)return;e.currentTarget.setPointerCapture(e.pointerId);st.hit=1;st.drag={x:e.clientX,y:e.clientY,yaw:st.yaw,pitch:st.pitch}}}
 onPointerCancel={()=>{st.drag=null;st.hit=0}}
 onPointerUp={()=>{if(st.drag&&!st.drag.moved&&!failed){if(item)pick(selection+1);else expand()}st.drag=null;st.hit=0}}/>
 <div className="caption" inert={inspecting||menu}><section key={index+'-'+selection} aria-live="polite">
 <div className="eyebrow"><i/>{['Portfolio  /  2026','Selected work','Technology stack','Experience','Get in touch'][index]}</div>
 <Heading text={heading}/>
 {!index?<><h2>Full Stack Developer</h2><button className="primary" onClick={()=>go(1)}>Explore work <Arrow rotate={90}/></button></>:item?
 <><p>{item[1]}</p><small>{item[2]}</small>
 <div className="pick"><button aria-label="Previous entry" onClick={()=>pick(selection-1)}><Arrow rotate={180}/></button><span>0{selection+1} / 03</span><button aria-label="Next entry" onClick={()=>pick(selection+1)}><Arrow/></button>
 {index===1&&<a href={github+'/'+item[3]} target="_blank" rel="noreferrer">View code <Arrow rotate={-45}/></a>}</div></>:
 <><a className="mail" href={'mailto:'+email}>{email} <Arrow rotate={-45}/></a>
 <div className="links"><a href={github}>GitHub</a><a href="https://in.linkedin.com/in/md-faizan-a90744238">LinkedIn</a><button onClick={async()=>{try{await navigator.clipboard.writeText(email);copy(true)}catch{location.href='mailto:'+email}}}>{copied?'Copied':'Copy email'}</button></div><a className="credit" href="./NOTICES.txt">© 2026 Md Faizan · Credits & licenses</a></>}
 </section></div>
 {inspecting&&<div className="adjust">
 <label htmlFor="control">{['Iris diameter','Magazine spacing','Layer rotation','Reel speed','Signal frequency'][index]}</label>
 <input id="control" type="range" min="0" max="100" value={value} onChange={e=>{setValue(+e.target.value);st.value=e.target.value/100}}/><output>{value}%</output>
 </div>}
 {!failed&&<div className="tools" inert={menu}><span><svg width="23" height="20" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M11 15C0 15 -3 5 12 5S26 15 15 15m2-3-3 3 3 3M12 2v9"/></svg>Drag to rotate</span><button aria-pressed={open} onClick={expand}><svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.35" fill="none"><path d="m2 6 8-4 8 4-8 4zM2 10l8 4 8-4M2 14l8 4 8-4"/></svg>{open?'Reassemble':['Explode','Spread','Separate','Lift reels','Fold dish'][index]}</button><button aria-label={inspecting?'Exit close-up':'Inspect mechanism'} title={inspecting?'Exit close-up':'Inspect mechanism'} onClick={()=>closeUp(!inspecting)}>{inspecting?'Close':<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M1 6V1h5m6 0h5v5m0 6v5h-5m-6 0H1v-5"/></svg>}</button></div>}
 <footer inert={menu}>
 <button className="scroll" onClick={()=>go(index+1)}><Arrow rotate={index===4?-90:90}/>{index===4?'Back to start':'Scroll to explore'}</button>
 <button className="motion" aria-label="Reduce motion" title={reduced?'Resume motion':'Reduce motion'} aria-pressed={reduced} onClick={()=>reduce(st.reduced=!reduced)}>{reduced?'▶':'Ⅱ'}</button>
 <div className="pages"><strong>0{index+1}</strong><div className="track"><div style={{width:(index+1)*20+'%'}}/></div>05</div>
 <button className="round" aria-label="Previous chapter" onClick={()=>go(index-1)}><Arrow rotate={180}/></button><button className="round" aria-label="Next chapter" onClick={()=>go(index+1)}><Arrow/></button>
 </footer>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)

