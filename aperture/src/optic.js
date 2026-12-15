import * as T from 'three'
import {V,pi,tau,material,white,black,steel,silver,copper,orange,rubber,led,hot,hole,lit,box,mesh,ring,barrel,disk,cable,radial,repeat,group,joint,bolt,paint,decal,marking,code,batch,easing,clamp} from './shop.js'

// Multi-coating, offset internal ghosts and curved strip-light reflections.
function glass(p){
 const lens=new T.ShaderMaterial({
 uniforms:{focus:{value:0}},
 vertexShader:`varying vec2 xy; varying vec3 viewDir;
 void main(){xy=position.xy/.865;vec4 v=modelViewMatrix*vec4(position,1.);viewDir=normalize((-v.xyz)*mat3(modelViewMatrix));gl_Position=projectionMatrix*v;}`,
 fragmentShader:`
 varying vec2 xy; varying vec3 viewDir;
 uniform float focus;
 float band(float x,float pos,float w){return 1.-smoothstep(w*.45,w,abs(x-pos));}
 float pane(vec2 pt,vec2 c,vec2 dim,float a){
 pt=mat2(cos(a),-sin(a),sin(a),cos(a))*(pt-c);
 return 1.-smoothstep(.94,1.,max(abs(pt.x)/dim.x,abs(pt.y)/dim.y));
 }
 void main(){
 vec2 p=xy; float r=length(p);
 vec2 v=viewDir.xy;
 vec2 q=p*1.25/(1.+sqrt(max(.001,1.-r*r)))+v*.41;
 float l=length(p-v*.15);
 vec3 sun=vec3(1.,.21,.02);
 vec3 col=vec3(.004,.007,.012)+vec3(.014,.028,.052)*pow(r,3.);
 float a=atan(p.y,p.x);
 col+=vec3(.08,.10,.14)*band(l,.52,.22)*(.53+.43*cos(a*2.+2.));
 col+=vec3(.03,.13,.17)*band(l,.44,.045)*(.55+.45*cos(a+1.));
 col+=vec3(.17,.07,.19)*band(l,.32,.07)*(.55+.45*cos(a-2.));
 col*=1.-.92*(1.-smoothstep(.25,.28,l));
 for(int i=0;i<7;i++){
 float f=float(i)/7.;
 col+=vec3(.12,.15,.2)*band(r,.65+.24*f,.006)*(.4+.4*sin(a*2.+f*3.));
 }
 float aperture=.255+.10*focus;
 float blade=fract(atan(p.y-v.y*.15,p.x-v.x*.15)*1.591549+focus*.11+l*.86);
 col+=vec3(.025,.036,.043)*blade*smoothstep(aperture,aperture+.016,l)*(1.-smoothstep(.41,.52,l));
 col+=vec3(.026,.034,.07)*smoothstep(.965,.996,blade)*smoothstep(aperture,aperture+.016,l)*(1.-smoothstep(.41,.52,l));
 col+=sun*(band(l,aperture,.012)*2.+.32*exp(-abs(l-aperture)*28.))*(.8+.2*cos(5.*a));
 col+=sun*band(r,.955,.018)*2.;
 col+=vec3(.28,.42,.60)*exp(-5.*length(q-vec2(-.32,.4)));
 col+=vec3(.73,.87,1.)*pane(q,vec2(-.34,.48),vec2(.33,.12),-.42)*.48;
 col+=vec3(.6,.83,1.)*pane(q,vec2(-.34,.64),vec2(.31,.009),-.42);
 col+=vec3(.7,.59,.48)*pane(q,vec2(.67,-.3),vec2(.041,.36),-.49)*.78;
 col+=vec3(.16,.26,.42)*pane(q,vec2(.58,-.31),vec2(.020,.41),-.49);
 col+=vec3(.09,.11,.2)*pane(q,vec2(-.025,.20),vec2(.105,.04),-.4);
 col+=sun*.24*exp(-42.*length(q+vec2(.11,.13)));
 col+=vec3(.17,.27,.39)*band(r,.995,.016);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 mesh(p,new T.CircleGeometry(.865,128),lens,0,0,.025)
 return lens
}
export function optic(root){
let body=joint(root,0,0,-.44),front=joint(root),rear=joint(root), mount=joint(root,0,0,.59),dial=joint(root,0,0,1.09),cap=joint(root,0,0,1.52)
box(body,black,3.66,2.89,1.52,0,0,-.12,.49)
box(body,white,3.76,2.98,1.31,0,0,.01,.42)
box(body,steel,3.69,2.91,.11,0,0,-.67,.05)
box(rear,rubber,3.64,2.86,.76,0,0,-1.48,.36)
box(rear,white,3.57,2.79,.72,0,0,-1.59,.35)
box(rear,black,2.92,2.01,.1,0,0,-1.95,.05)
let back=group(rear,0,0,-2.01);back.rotation.y=pi
marking(back,'MF    /    OPTICAL SYSTEMS',0,0,.01,2.4,.17,'white')
for(let i=-5;i<=5;i++)box(back,steel,1.5,.015,.013,0,-.66+i*.036,0)
box(front,rubber,3.715,2.94,.83,0,0,-.045,.37)
box(front,white,3.75,2.98,.716,0,0,.092,.34)
for(let x of [-1,1])for(let y of [-1,1])bolt(front,x*1.439,y*1.095,.45,.068)
for(let sign of [-1,1]){
 let side=group(body,sign*1.881,0,.05);side.rotation.y=sign*pi/2
 marking(side,'MF–01',0,.69,.001,.54,.15)
 code(side,0,.51,.002,.43,.07)
 for(let i=-4;i<=4;i++)box(side,hole,.49,.045,.014,0,-.55+i*.092,0,.007)
 for(let y of [-1,1])bolt(side,0,y*.99,0,.037)
 let hub=group(side,0,.13,0)
 disk(hub,black,.233,.06,.016);disk(hub,steel,.19,.1,.066);disk(hub,orange,.153,.12,.105)
 disk(hub,rubber,.112,.08,.15);bolt(hub,0,0,.19,.078)
}
let top=group(body,0,1.49,.05);top.rotation.x=-pi/2
box(top,rubber,1.72,.56,.09,0,0,0,.045)
for(let i=-7;i<=7;i++)box(top,steel,.044,.44,.051,i*.106,0,.054,.013)
disk(top,black,.221,.08,0,1.24);disk(top,orange,.175,.095,.061,1.24)
disk(top,steel,.161,.05,.02,-1.25)
let port=group(front,1.37,.39,.45)
box(port,rubber,.385,.76,.047,0,0,0,.022)
disk(port,steel,.127,.03,.026);disk(port,hole,.102,.04,.032);disk(port,led,.065,.042,.04)
for(let i=0;i<3;i++)box(port,silver,.19,.017,.01,0,-.19-i*.047,.025)
marking(front,'MF',1.393,-.63,.453,.43,.254)
marking(front,'OS   /   1',1.393,-.82,.454,.41,.075)
box(front,orange,.17,.7,.025,-1.52,0,.455,.011)
for(let x of [-1.02,1.02]){
let foot=group(rear,x,1.41,-1.42);foot.rotation.x=-pi/2
disk(foot,black,.18,.23,0);disk(foot,steel,.139,.26,.04)
for(let i=0;i<4;i++)disk(foot,rubber,.12,.035,.194+.043*i)
}
cable(rear,orange,[[-1.02,1.62,-1.42],[-1,1.95,-1.42],[-.73,2.12,-1.42],[.15,2.13,-1.42],[.85,2.065,-1.42],[1.02,1.91,-1.42],[1.02,1.62,-1.42]],.088)

// Optical cage, registration pins and internal baffles
for(let x of [-1,1])for(let y of [-1,1]){
 let k=group(body,x*1.322,y*1.019,.637)
 disk(k,black,.097,.09,.042);disk(k,silver,.065,.245,.123)
 disk(k,orange,.067,.022,.214)
}
let board=group(body,-.215,0,.67)
disk(board,black,1.22,.092,0)
radial(board,36,.97,.068,(a,i)=>{box(a,copper,.042,.35,.022);disk(a,silver,.053,.029,0,0,.15)})
box(board,steel,1.37,1.16,.09,0,0,.079,.04)
box(board,hole,1.22,1.04,.06,0,0,.13,.024)
box(board,material(0x225565,.85,.12),1.14,.93,.049,0,0,.155)
for(let g of [mount,dial,cap])g.position.x=-.215
disk(front,steel,1.29,.125,.478,-.215)
radial(mount,68,1.319,0,(g,i)=>box(g,i%4?steel:silver,.013,.013,i%4?.061:.117))
barrel(mount,rubber,1.32,.8,.21,0)
barrel(mount,silver,1.29,.84,.09,.12)
barrel(mount,orange,1.256,.91,.21,.248)
ring(mount,hot,1.24,.012,.31)
barrel(dial,black,1.248,.87,.417,.044)
barrel(dial,rubber,1.264,1.19,.31,.061)
radial(dial,152,1.269,.06,g=>box(g,black,.026,.026,.294))
barrel(dial,steel,1.244,1.14,.033,.241)
barrel(dial,black,1.23,1.12,.107,.307)
radial(dial,96,1.232,.3,(g,i)=>box(g,i%12===0?orange:white,.013,.009,i%4===0?.086:.04))
barrel(cap,black,1.223,.868,.196,0,.03)
ring(cap,silver,1.171,.011,.101)
ring(cap,rubber,.91,.031,.085)
ring(cap,orange,.879,.012,.08)
const map=paint(1536,1536,c=>{
c.translate(768,768);c.fillStyle='#edebe1';c.textAlign='center';c.font='bold 49px Arial'
for(let [line,a] of [['A P E R T U R E    •    M F – 0 1',0],['1 : 1 . 4     /     5 0 m m     A S P H .',pi]]){
 c.save();c.rotate(a-(line.length-1)*.027)
 for(let letter of line){c.fillText(letter,0,-627);c.rotate(.054)}c.restore()
}
for(let a of [pi*.5,-pi*.5]){
 c.save();c.rotate(a);for(let j=-9;j<=9;j++){c.save();c.rotate(j*.044);c.fillStyle=j?'#ccc':'#ff5200';c.fillRect(-3,-674,j?6:13,j%3===0?48:21);c.restore()}c.restore()}
})
decal(cap,0,0,.105,2.45,2.45,map)
let lens=glass(cap)
batch(root)
return (t,ex,sel,hit,value)=>{
 lens.uniforms.focus.value=hit*.6+.12*Math.sin(t)+(value-.4)*4.1
 cap.position.z=1.52+ex*1.48;cap.rotation.z=ex*.85
 dial.position.z=1.09+ex*.83;dial.rotation.z=Math.sin(t*.62)*.12+hit*1.3+value*3+ex*1.74
 mount.position.z=.59+ex*.37
 body.position.z=-.44-ex*.71
 rear.position.z=-ex*1.5
}
}
