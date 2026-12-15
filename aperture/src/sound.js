let ctx,master,tones=[]
function note(f,d,v){
 if(!ctx)return
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.00001,t+d)
 o.connect(g).connect(master);o.start();o.stop(t+d)
}
export const sound={
 switch(on){
 if(!ctx){ctx=new AudioContext();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination)
 tones=[55,82.41,110.4,164.81].map((f,i)=>{let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=.06/(i+1);o.connect(g).connect(master);o.start();return o})}
 ctx.resume();master.gain.setTargetAtTime(on?1:0,ctx.currentTime,.08);note(440,.72,.09)
 },
 tap(){note(860,.053,.064);note(182,.14,.09)},
 move(i){if(!ctx)return;note(88,1.27,.15);note(131.8,1.63,.1);tones.forEach((o,j)=>o.frequency.setTargetAtTime([55,65.41,49,61.74,73.42][i]*[1,1.5,2.01,3][j],ctx.currentTime,.35))}
}
