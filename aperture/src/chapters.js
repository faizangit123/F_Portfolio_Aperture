import * as T from 'three'
import {V,pi,tau,material,white,black,steel,silver,copper,orange,rubber,led,hot,hole,lit,box,mesh,ring,barrel,disk,cable,radial,repeat,group,joint,bolt,paint,decal,marking,code,batch,easing,clamp} from './shop.js'

export function archive(root){
let racks=[]
for(let i=0;i<3;i++){
 let g=joint(root);racks.push(g)
 box(g,black,4.55,2.89,.39,0,0,0,.17)
 box(g,steel,4.48,2.78,.26,0,0,.091,.12)
 box(g,rubber,4.37,2.66,.22,0,0,.137,.1)
 box(g,hole,3.91,2.28,.11,-.11,0,.219,.05)
 const map=paint(1200,680,(c,w,h)=>{
 let bg=['#fe5215','#94bad2','#d9ff56'][i],fg='#101013'
 c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.strokeStyle=fg
 c.save();c.translate(796,324)
 for(let j=0;j<54;j++){
 c.beginPath();let f=j/54
 if(!i)c.ellipse(0,0,100+f*237,320-f*243,f*3.1,0,tau)
 if(i===1){for(let x=-480;x<=470;x+=4)c.lineTo(x,-296+f*500+Math.cos(x/81+j*.1)*86*Math.cos(x/302))}
 if(i===2){c.rotate(.127);c.rect(-200+f*100,-200+f*100,370,370)}
 c.lineWidth=3;c.stroke()
 }
 c.restore()
 c.font='bold 214px Arial';c.fillText('0'+(i+1),39,202)
 c.font='bold 68px Arial';c.fillText(['LearnVanta','Remote Monitor','SkillSync'][i],52,559)
 c.font='28px monospace';c.fillText('MF   /   SOFTWARE ARCHIVE                     REEL  0'+(i+1)+'   +',58,632)
 for(let j=0;j<12;j++)c.fillRect(55+j*10,241,4,57)
 })
 decal(g,-.11,0,.279,3.83,2.19,map,true)
 for(let x of [-1,1])for(let y of [-1,1])bolt(g,x*2.064,y*1.209,.248)
 box(g,orange,.105,1.23,.087,2.007,-.36,.265,.04)
 for(let k=0;k<8;k++)box(g,k===i?hot:steel,.131,.042,.041,2,.98-.08*k,.251)
 for(let k=0;k<60;k++)box(g,k%10===0?orange:steel,.025,.07,.03,k*.061-1.9,-1.238,.25)
 box(g,orange,.9,.18,.29,-1.24,1.44,0,.04)
 box(g,steel,4.28,2.56,.06,0,0,-.19,.03)
 let rear=group(g,0,0,-.23);rear.rotation.y=pi
 marking(rear,'DATA   //   0'+(i+1),0,.1,0,2.7,.36,'white')
 }
 batch(root)
 return (t,e,s,h,value)=>racks.forEach((g,i)=>{let d=i-s;g.position.set((value*.37+.04)*d,(e*.45+.11+value*.8)*-d,-Math.abs(d)*.74);g.rotation.set(d*-.13,d*.12+Math.sin(t*.5+i)*.027,d*.064);if(Math.abs(d)<1)g.position.z+=.31*(1-Math.abs(d))+h*.22})
}
// Separate index for the feed position avoids discontinuities on reverse seeks.

export function chip(root){
let layers=[]
for(let i=0;i<3;i++){
 let g=joint(root);layers.push(g)
 g.rotation.x=-pi/2
 box(g,black,3.35,3.35,.178,0,0,0,.08)
 box(g,i===1?orange:silver,3.31,3.31,.035,0,0,.08,.017)
 box(g,rubber,3.19,3.19,.05,0,0,.12,.024)
 for(let x of [-1,1])for(let y of [-1,1]){bolt(g,x*1.49,y*1.49,.143,.081);disk(g,silver,.074,.261,-.108,x*1.49,y*1.49)}
 radial(g,4,0,.15,(a,k)=>{
 for(let n=-11;n<=11;n++){
 let x=n*.105,b=Math.abs(x)*.27
 box(a,n%3===0?orange:copper,.021,.77-b,.016,x,1.07+b*.5,0)
 disk(a,silver,.026,.018,0,x,1.465,8)
 box(a,steel,.055,.11,.021,x,1.59,-.05)
 }
 for(let n=-2;n<=2;n++){
 box(a,hole,.31,.18,.081,.394*n,1.28,.041,.013)
 for(let j=-2;j<3;j++)box(a,silver,.026,.27,.036,.394*n+j*.057,1.28,.019)
 }
 })
 box(g,steel,1.94,1.94,.09,0,0,.18,.04)
 box(g,orange,1.84,1.84,.11,0,0,.216,.045)
 box(g,black,1.79,1.79,.15,0,0,.264,.06)
 marking(g,['UI','API','DB'][i],0,.065,.343,1.06,.61,'#fdf9eb')
 marking(g,'MF–03    /    0'+(i+1),0,-.486,.344,1.2,.121,'#ff6721')
 for(let j=0;j<3;j++)box(g,led,.046,.094,.015,j*.091-.091,.616,.339)
}
batch(root)
return(t,e,s,h,value)=>layers.forEach((g,i)=>{
let f=Math.max(0,1-Math.abs(i-s));g.position.set(-.42*f,(1-i)*(.94+.38*e)+.04*Math.sin(t*1.2+i),.38*f)
g.rotation.z=(i-1)*(.12+.26*e+(value-.4)*1.75)+.08*Math.sin(t*.54+i)+f*h*.41})
}
export function deck(root){
 const reels=[]
 box(root,rubber,4.66,2.89,.93,0,0,0,.23)
 box(root,steel,4.58,2.84,.31,0,0,.4,.147)
 box(root,white,4.51,2.79,.34,0,0,.434,.143)
 box(root,black,4.23,1.98,.1,0,.235,.6,.05)
 for(let x of [-1.066,1.066]){
 let g=joint(root,x,.242,.7);reels.push(g)
 disk(g,hole,.956,.12,0);disk(g,copper,.889,.14,.02)
 for(let j=0;j<16;j++)ring(g,black,.52+j*.022,.008,.092)
 barrel(g,silver,.938,.815,.066,.138)
 barrel(g,steel,.83,.779,.076,.138)
 radial(g,6,.54,.137,a=>{box(a,white,.205,.64,.061,0,0,0,.029);bolt(a,0,.15,.032,.042)})
 disk(g,black,.39,.14,.13);disk(g,orange,.297,.16,.142);disk(g,silver,.185,.179,.16);bolt(g,0,0,.25,.113)
 radial(g,54,.889,.177,(a,i)=>box(a,i%9===0?led:black,.022,.066,.014))
 }
 marking(root,'MF    /    04',-1.55,-1.018,.61,.94,.158)
 box(root,rubber,2.07,.36,.1,0,-1.036,.62,.04)
 let lights=[]
 for(let i=0;i<23;i++){let light=joint(root,i*.08-.88,-1.135,.673);box(light,led,.055,.172,.007,0,.086,0);lights.push(light)}
 for(let i=0;i<3;i++)disk(root,i===2?orange:black,.147,.189,.645,1.324+i*.32,-1.028)
 for(let x of [-1,1])for(let y of [-1,1])bolt(root,x*2.094,y*1.236,.608,.044)
 batch(root)
 let spin=0
 return(t,e,s,h,value,dt,reduced)=>{
 if(!reduced)spin+=dt*value*2.5
 reels.forEach((g,i)=>{g.rotation.z=-spin*(i?.43:.57)-s*pi-h*3;g.position.z=.7+e*(.51+.29*i)})
 lights.forEach((g,i)=>g.scale.y=.19+.98*Math.abs(Math.sin(i*.39+spin*3+s)*Math.cos(i*.8+spin)))}
}
export function signal(root){
let wings=[],waves=[]
disk(root,black,.73,1.14,-.64)
for(let i=0;i<14;i++)disk(root,steel,.79,.04,-.3-.063*i)
barrel(root,orange,.84,.5,.17,-.236)
radial(root,16,.55,-.097,(r,i)=>{
let g=joint(r);wings.push(g)
let v=[],indices=[]
for(let j=0;j<=14;j++){
 let f=j/14,y=f*1.62,z=f*f*.76
 for(let s of [-1,1])v.push(s*(.092+y*.184),y,z)
 let k=j*2;if(j)indices.push(k-2,k-1,k,k,k-1,k+1)
}
let geo=new T.BufferGeometry()
geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(indices);geo.computeVertexNormals()
let m=(i%4===0?silver:white).clone();m.side=T.DoubleSide
mesh(g,geo,m)
cable(g,steel,[[0,0,-.02],[0,.54,.064],[0,1.08,.32],[0,1.62,.73]],.03)
box(g,black,.69,.08,.084,0,1.61,.749,.03)
box(g,led,.47,.015,.013,0,1.65,.787)
})
radial(root,3,0,0,g=>cable(g,black,[[0,1.78,.427],[0,1.67,.65],[0,.22,1.504],[0,0,1.51]],.035))
disk(root,steel,.545,.17,.012)
disk(root,rubber,.457,.17,.082)
radial(root,12,.394,.184,g=>bolt(g,0,0,0,.034))
ring(root,led,.32,.019,.175)
disk(root,orange,.245,.218,.124)
disk(root,black,.282,.42,1.52);disk(root,silver,.219,.47,1.52);disk(root,led,.151,.48,1.536)
for(let i=0;i<4;i++){
let g=joint(root);ring(g,lit(0xffffff),1,.007,0);waves.push(g)}
batch(root)
let phase=0
return(t,e,s,h,value,dt,reduced)=>{
if(!reduced)phase+=dt*(.05+value*.675)
wings.forEach((g,i)=>g.rotation.x=.045*Math.sin(t+i*.4)+.72*e+.24*(value-.4))
waves.forEach((g,i)=>{let f=(phase+i/4+h*.19)%1;g.position.z=1.69+f*1.19;g.scale.setScalar(.11+f*1.24)})}
}

