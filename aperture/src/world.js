import * as T from 'three'
import {add,V,pi,tau,material,white,black,steel,silver,copper,orange,rubber,led,hot,hole,lit,box,mesh,ring,barrel,disk,cable,radial,repeat,group,joint,bolt,paint,decal,marking,code,batch,easing,clamp} from './shop.js'

import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {optic} from './optic.js'
import {archive,chip,deck,signal} from './chapters.js'
const constructors=[optic,archive,chip,deck,signal]
const angles=[[.235,-.62,-.242],[.18,-.49,-.09],[.54,-.58,0],[.25,-.39,-.17],[.13,-.61,.2]]
function hangar(scene,i){
let env=group(scene,0,0,-4),dark=i%2,contact=i===4
const tint=lit(dark?0x45454a:contact?0xff9064:0xcdccc6),detail=lit(dark?0x303137:contact?0xd9400a:0xd5d4cf)
let wheel=joint(env)
if(i===0){
 // Segmented ceramic tracks around the optical axis
 let frame=group(env,0,0,-1.9)
 frame.rotation.y=-.28
 let pearl=material(0xe3e3df,.52,.35)
 barrel(frame,pearl,6.44,5.94,.75,-.61,.085)
 barrel(frame,white,6.3,6.09,.74,-.50,.045)
 ring(frame,silver,6.07,.017,-.186)
 ring(frame,orange,5.98,.014,-.21,0,0,0.95*pi).rotation.z=-.85
 radial(frame,64,6.19,-.122,(g,k)=>{box(g,k%8?steel:rubber,k%8?.01:.04,.18,.013);if(k%8===0)bolt(g,.12,0,.012,.037)})
}

if(!dark){
 ring(wheel,tint,4.55,.008,0)
 ring(wheel,tint,4.61,.007,0,0,0,pi*.64)
 radial(wheel,180,4.48,0,(g,k)=>box(g,k%15?detail:orange,k%15?.012:.024,k%15?.072:.23,.012))
 radial(wheel,12,4.91,0,g=>{box(g,tint,.145,.012,.01);box(g,tint,.012,.145,.01)})
}
let pieces=[]
if(i===1){
 for(let j=0;j<9;j++){
 let row=joint(env,0,0,-j*2)
 radial(row,12,5.6,0,(g,k)=>{
 box(g,black,2.68,.4,1.91)
 box(g,black,2.38,.08,1.73,0,-.2,0)
 box(g,(k+j)%4?hole:led,2.16,.09,.04,0,-.22,.76)
 })
 pieces.push(row)}
}
if(i===2){
for(let k=0;k<34;k++){
 let x=(k%17-8)*.79,z=-Math.floor(k/17)*3-1
 let g=joint(env,x,-8,z)
 box(g,tint,.012,14,.014)
 box(g,led,.029,.79,.016,0,7,0);pieces.push(g)
}}
if(i===3){
 for(let j=0;j<24;j++){
 let curve=[]
 for(let k=-18;k<=18;k++)curve.push([k*.75,Math.sin(k*.39+j*.09)*1.3+Math.cos(k*.6)*.82+j*.119-1.2,k*.19])
 let g=joint(env);cable(g,j%6===0?led:tint,curve,.009);pieces.push(g)
 }}
if(contact){
 for(let j=0;j<9;j++){let g=joint(env);ring(g,tint,5,.012,0);pieces.push(g)}
}
if(i===2){
 const traces=group(env,0,-2.92,-1.78)
 traces.rotation.x=-pi/2
 for(let s of [-1,1])for(let k=0;k<19;k++){
 let x=(k*.19+.45)*s
 cable(traces,k%6===0?orange:detail,[[x,-12,0],[x,-2,0],[x,-1,0],[x+s*1.7,1,0],[x+s*1.7,7,0]],.015)
 disk(traces,tint,.079,.021,.01,x+s*1.7,1+k%3)
 }}
 batch(env)
return {env,animate(t,px,py,s){
 wheel.rotation.z=t*.037
 env.rotation.set(py*.06,px*.12,.07)
 pieces.forEach((g,k)=>{
 if(i===1){g.rotation.z=.16*Math.sin(t*.28+k*.43)+s*.34;g.position.z=-2*k+Math.sin(t*.43)}
 if(i===2)g.position.y=-9+Math.sin(t*.8+k*.13)*3
 if(i===3)g.rotation.z=.12*Math.cos(t*.62+k*.09)+s*.22
 if(i===4)g.scale.setScalar(.2+((t*.13+k/9)%1)*2.1)
 })
}}
}
function passage(scene){
 let tube=group(scene)
 for(let i=0;i<11;i++){
 let g=group(tube,0,0,-i*1.95)
 g.rotation.z=i*.168
 barrel(g,black,4.2,3.61,1.99,0)
 barrel(g,steel,3.75,3.46,.12,.91)
 ring(g,i%3?led:hot,3.51,.026,.815)
 radial(g,16,3.49,0,(a,k)=>{
 box(a,black,1.19,.24,1.65)
 box(a,k%4?steel:hot,.16,.11,1.42,0,-.126,0)
 box(a,orange,.29,.071,.09,.31,-.157,.44)
 })
 }
 disk(tube,hole,4,.22,-20.75)
 for(let j=0;j<8;j++)ring(tube,j===7?hot:led,3.22-j*.385,.028,-20.61)
 batch(tube);return tube
}
export function setup(canvas,state,fail){
 let renderer
 try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})}catch{fail();return}
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.08,80)
 let pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),target=pmrem.fromScene(room,.025)
 scene.environment=target.texture;scene.environmentIntensity=.89
 room.dispose();pmrem.dispose()
 const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info')
 const software=info&&/SwiftShader|llvmpipe|Basic Render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
 renderer.shadowMap.enabled=!software
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.03
 let key=add(scene,new T.DirectionalLight(0xfff6e9,2.17),-3,6,4)
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.015;key.shadow.bias=-.0004;key.shadow.radius=3.4
 add(scene,new T.DirectionalLight(0xe7f1ff,2.71),3,3,-4)
 let bounce=add(scene,new T.PointLight(0xff550d,5,11),3,-2,2)
 let tunnel,worlds=[]
 function build(i){
 if(worlds[i])return worlds[i]
 const root=group(scene),update=constructors[i](root),bg=hangar(scene,i)
 root.traverse(o=>{if(o.isMesh&&!o.material.map){o.receiveShadow=true;o.castShadow=true}})
 root.visible=bg.env.visible=false
 return worlds[i]={root,update,...bg}
 }
 build(0)
 let w,h,ratio=1,limit=software?860000:1920000
 function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight
 ratio=Math.min(devicePixelRatio,2,Math.sqrt(limit/(w*h)))
 renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
 }
 resize();window.addEventListener('resize',resize)
 let zoom=0,value=.4,cacheKey='',id,last=0,t=0,ex=0,yaw=0,pitch=0,px=0,py=0,index=0,sel=0,hit=0,slow=0,frames=0
 function loop(now){
 id=requestAnimationFrame(loop)
 let st=state.current
 if(document.hidden||!w||!h)return
 const reduced=st.reduced
 if(reduced){
 let snapshot=[w,h,st.index,st.pitch,st.yaw,st.selection,st.open,st.hit,st.inspect,st.value].join(':')
 if(cacheKey===snapshot&&frames>2)return
 cacheKey=snapshot
 }else cacheKey=''
 const dt=Math.max(0,Math.min(.09,(now-last)*.001));last=now
 if(!reduced)t+=dt
 let a=reduced?1:1-Math.exp(-dt*9)
 zoom+=(Number(st.inspect)-zoom)*(reduced?1:a*.65)
 value+=(st.value-value)*a
 let f=reduced?1:clamp((now-st.start)/1540),flight=Math.sin(pi*f)
 if(f>=.5&&index!==st.index){
 let old=worlds[index];old.root.visible=old.env.visible=false
 index=st.index;ex=yaw=pitch=sel=0
 }
 let {root,update,env,animate}=build(index)
 if(!tunnel&&f<1)tunnel=passage(scene)
 if(tunnel){
 tunnel.visible=f>=.293&&f<=.707
 tunnel.position.z=7.5+(f-.293)*38
 tunnel.rotation.z=f*2.78
 tunnel.position.x=Math.sin(f*6.28)*.58
 tunnel.position.y=Math.cos(f*6.28)*.31
 if(tunnel.visible){bounce.position.set(.72,-.42,3);bounce.intensity=43+Math.sin(f*57)*19;scene.environmentIntensity=.32;key.intensity=.5}
 else bounce.position.set(3,-2,2)
 }
 canvas.parentElement.style.setProperty('--flare',String(Math.max(0,1-Math.abs(Math.min(f,1-f)-.293)*14)))
 let visible=f<.293||f>.707
 root.visible=env.visible=visible
 if(visible){
 px+=((reduced?0:st.x)-px)*a;py+=((reduced?0:st.y)-py)*a
 ex+=(Number(st.open)-ex)*a*(reduced?1:.77);hit+=(st.hit-hit)*a;sel+=(st.selection-sel)*a*(reduced?1:.83)
 yaw+=(st.yaw-yaw)*a;pitch+=(st.pitch-pitch)*a
 let [x,y,z]=angles[index]
 let transit=easing(clamp(Math.min(f,1-f)*2.6))
 root.rotation.set((x+pitch+py*.088+Math.sin(t*.72)*.024)*(1-transit),(y+yaw+px*.137+Math.sin(t*.46)*.057-ex*(index===0?.48:0))*(1-transit),z+Math.sin(t*.63)*.036+transit*.89,'YXZ')
 root.position.y=Math.sin(t*1.14)*.068+(index===1?.27*(1-sel):0)+(index===4?.26:0)
 root.position.x=.22*transit
 root.scale.setScalar(1-(index===0?.22:.09)*ex)
 env.visible=flight<.78
 update(t,ex,sel,hit,value,dt,reduced)
 animate(t,px,py,sel)
 scene.environmentRotation.y=Math.sin(t*.42)*.28+transit
 scene.environmentIntensity=index%2?.68:.91
 key.intensity=index%2?1.6:2.15
 bounce.intensity=(index%2?14:4)+hit*24+4*flight
 }
 let mobile=w<=h,aspect=w/h
 let height=mobile?Math.max(12,6.35/aspect):Math.max(7.42,9.91/aspect)
 if(aspect>2)height=7.5
 if(mobile&&h<700)height=Math.max(height,14.3)
 let center=mobile?.5:Math.min(.71,.5+.32/aspect)
 let vert=mobile?(h<700?.258:.302):.467
 center+=(.5-center)*zoom
 vert+=((mobile?.418:.446)-vert)*zoom
 height+=((mobile?Math.max(8.6,(5.47+ex*1.24)/aspect):Math.max(6.42,(6.5+ex)/aspect))-height)*zoom
 let fade=easing(clamp((flight-.35)/.52))
 cam.fov=33+30*fade
 cam.setViewOffset(w,h,(.5-center)*w*(1-fade),(.5-vert)*h*(1-fade),w,h)
 cam.position.z=height/(2*Math.tan(pi*33/360))*(1-fade)+4.4*fade
 cam.rotation.z=.17*flight
 if(f!==1){cam.rotation.y=.062*Math.sin(tau*f)*fade}else cam.rotation.y=0
 renderer.render(scene,cam)
 if(frames++===0)canvas.classList.add('loaded')
 if(dt>.036&&f===1&&frames>35)slow++;else slow=Math.max(0,slow-1)
 if(slow>26&&limit>620000){limit*=.68;slow=0;resize()}
 }
 id=requestAnimationFrame(loop)
 function lost(){
 cancelAnimationFrame(id)
 window.removeEventListener('resize',resize)
 fail()
 }
 canvas.addEventListener('webglcontextlost',lost)
 return ()=>{cancelAnimationFrame(id);window.removeEventListener('resize',resize);canvas.removeEventListener('webglcontextlost',lost);target.dispose();renderer.dispose()}
}

