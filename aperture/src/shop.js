import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
export const pi=Math.PI, tau=pi*2
export const V=(...args)=>new T.Vector3(...args)
export const material=(color,metalness=.1,roughness=.35,params={})=>new T.MeshStandardMaterial({color,metalness,roughness,...params})
export const white=material(0xeeeae0,.18,.29), rubber=material(0x141518,.09,.55), black=material(0x242529,.65,.31),steel=material(0x80848a,.92,.26),silver=material(0xdedede,.92,.18),orange=material(0xff5005,.2,.27,{emissive:0x531100}), copper=material(0xf49349,.85,.25),hole=material(0x060606,0,.85)
export const lit=(c)=>new T.MeshBasicMaterial({color:c,toneMapped:false})
export const led=lit(0xff590e),hot=lit(0xffcb85)
export function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(p,...pos)=>add(p,new T.Group(),...pos)
export function joint(p,...pos){let g=group(p,...pos);g.userData.joint=true;return g}
export const mesh=(p,g,m,...pos)=>add(p,new T.Mesh(g,m),...pos)
export const box=(p,m,w,h,d,x=0,y=0,z=0,r=0)=>mesh(p,r?new RoundedBoxGeometry(w,h,d,r>.18?6:r>.04?2:1,r):new T.BoxGeometry(w,h,d),m,x,y,z)
export function disk(p,m,r,d,z,x=0,y=0,n=r>.6?96:r>.1?48:16){
let o=mesh(p,new T.CylinderGeometry(r,r,d,n),m,x,y,z);o.rotation.x=pi/2;return o}
export function ring(p,m,r,t,z,x=0,y=0,a=tau){return mesh(p,new T.TorusGeometry(r,t,10,r>.3?100:32,a),m,x,y,z)}
export function barrel(p,m,outer,inner,depth,z,bevel=.01){
let a=depth/2,b=Math.min(bevel,a*.9,(outer-inner)*.45),w=outer,v=inner
let outline=[[v,-a+b],[v,a-b],[v+b,a],[w-b,a],[w,a-b],[w,-a+b],[w-b,-a],[v+b,-a],[v,-a+b]]
let geo=new T.LatheGeometry(outline.reverse().map(q=>new T.Vector2(...q)),112)
geo.rotateX(pi/2);return mesh(p,geo,m,0,0,z)}
export function cable(p,m,pts,r){let path=new T.CatmullRomCurve3(pts.map(v=>V(...v)));return mesh(p,new T.TubeGeometry(path,pts.length>10?128:54,r,12,false),m)}
export function repeat(n,f){for(let i=0;i<n;i++) f(i,i*tau/n)}
export function radial(p,n,r,z,fn){repeat(n,(i,a)=>{let g=group(p,-Math.sin(a)*r,Math.cos(a)*r,z);g.rotation.z=a;fn(g,i)})}
export function bolt(p,x,y,z,r=.052){
disk(p,hole,r*1.23,.012,z,x,y)
disk(p,steel,r,.019,z+.003,x,y)
disk(p,hole,r*.56,.004,z+.014,x,y,6)}
export function paint(w,h,draw){
let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;let ctx=canvas.getContext('2d')
draw(ctx,w,h)
let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map}
export function decal(p,x,y,z,w,h,map,emission=false){
let mat=emission?new T.MeshBasicMaterial({map,toneMapped:false}):material(0xffffff,.12,.4,{map,alphaTest:.24})
return mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z)}
export function marking(p,text,x,y,z,w,h,col='#161619'){
let s=1024,t=Math.ceil(s*h/w)
return decal(p,x,y,z,w,h,paint(s,t,c=>{
c.fillStyle=col;c.font='bold '+t*.97+'px Arial';c.textBaseline='middle';c.textAlign='center';c.fillText(text,s/2,t*.54,s)
}))}
export function code(p,x,y,z,w,h){decal(p,x,y,z,w,h,paint(512,90,c=>{c.fillStyle='#151515';for(let i=0;i<508;i+=8)c.fillRect(i,0,2+((i*7)%5),90)}))}
// Bake fixed parts into a batch per surface finish. Moving joints keep their own coordinate space.
export function batch(root){
root.updateWorldMatrix(true,true)
let inv=root.matrixWorld.clone().invert(),bins=new Map(),remove=[]
function collect(o){
 for(let child of [...o.children]){
 if(child.userData.joint){batch(child);continue}
 if(child.isMesh&&!child.material.map&&!child.isShaderMaterial&&!child.material.isShaderMaterial){
 let list=bins.get(child.material)||[]
 let g=child.geometry.index?child.geometry.toNonIndexed():child.geometry.clone()
 g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,child.matrixWorld))
 list.push(g);bins.set(child.material,list);remove.push(child)
 }else collect(child)
 }}
collect(root)
for(let o of remove){o.removeFromParent();o.geometry.dispose()}
for(let [m,geos] of bins){mesh(root,mergeGeometries(geos),m);geos.forEach(g=>g.dispose())}
}
export const easing=x=>x*x*(3-2*x)
export const clamp=x=>Math.min(1,Math.max(0,x))

