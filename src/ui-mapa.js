/* ---------- map ---------- */
const wrap=$('#wrap'),cv=$('#map'),ctx0=cv.getContext('2d');let ctx=ctx0,cw=0,ch=0,dpr=1,stacks=[],hov=null;
const SP={};for(const k in SHIP)SP[k]=new Path2D(SHIP[k]);
let stars=[],neb=[];
const tcv=document.createElement('canvas'),tctx=tcv.getContext('2d');let tKey='';
const TSTEP=3,TINF=165,TPAD=180;
// zona de sensores: se pinta opaca en un lienzo propio y el mapa y el minimapa la copian con transparencia.
// render() pone senDirty; solo se repinta si de verdad cambió algún círculo.
const scv=document.createElement('canvas'),sctx=scv.getContext('2d');let senKey='',senQ='',senG=null,senDirty=true,senB=[0,0,1,1];
function ensureSens(){const q=G.turn+'|'+G.ships.length+'|'+OWNV+'|'+col(0);if(!senDirty&&senG===G&&q===senQ)return;senDirty=false;senG=G;senQ=q;
 const m=new Map();for(const [x,y,r] of sensors(0))m.set(Math.round(x*2)+','+Math.round(y*2)+','+Math.round(r*2),[x,y,r]);
 const k=col(0)+'|'+[...m.keys()].join(';');if(k===senKey)return;senKey=k;
 let x0=0,y0=0,x1=W,y1=H;for(const [x,y,r] of m.values()){x0=Math.min(x0,x-r);y0=Math.min(y0,y-r);x1=Math.max(x1,x+r);y1=Math.max(y1,y+r)}
 const sc=Math.min(1.5,2560/Math.max(x1-x0,y1-y0));scv.width=Math.ceil((x1-x0)*sc);scv.height=Math.ceil((y1-y0)*sc);senB=[x0,y0,scv.width/sc,scv.height/sc];
 sctx.setTransform(sc,0,0,sc,-x0*sc,-y0*sc);sctx.fillStyle=col(0);for(const [x,y,r] of m.values()){sctx.beginPath();sctx.arc(x,y,r,0,7);sctx.fill()}}
function ensureTerr(){
 const tstep=W>1500?4:TSTEP,k=W+'x'+H+'|'+G.planets.map(p=>p.owner===0?0:(G.known[p.id]?G.known[p.id].o:-1)).join(',')+(lens==='dip'?G.f.map(f=>relCol(f.id)).join():'');
 if(k===tKey)return;tKey=k;
 const tw=Math.ceil((W+TPAD*2)/tstep),th=Math.ceil((H+TPAD*2)/tstep);
 if(tcv.width!==tw||tcv.height!==th){tcv.width=tw;tcv.height=th}
 const pts=[];
 for(const p of G.planets){const o=p.owner===0?0:(G.known[p.id]?G.known[p.id].o:-1);if(o>=0)pts.push({x:p.x,y:p.y,o})}
 tctx.clearRect(0,0,tw,th);if(!pts.length)return;
 const grid=new Int8Array(tw*th).fill(-1),maxD2=TINF*TINF;
 for(let gy=0;gy<th;gy++){const wy=gy*tstep-TPAD+tstep*.5;for(let gx=0;gx<tw;gx++){const wx=gx*tstep-TPAD+tstep*.5;
  let bo=-1,bd=maxD2;for(let i=0;i<pts.length;i++){const dx=wx-pts[i].x,dy=wy-pts[i].y,d2=dx*dx+dy*dy;if(d2<bd){bd=d2;bo=pts[i].o}}
  if(bo>=0)grid[gy*tw+gx]=bo}}
 const img=tctx.createImageData(tw,th),d=img.data;
 const pal=G.f.map(f=>{const h=lens==='dip'?relCol(f.id):col(f.id);return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]});
 for(let gy=0;gy<th;gy++)for(let gx=0;gx<tw;gx++){
  const idx=gy*tw+gx,o=grid[idx];if(o<0)continue;
  const edge=gx===0||gy===0||gx===tw-1||gy===th-1||grid[idx-1]!==o||grid[idx+1]!==o||grid[idx-tw]!==o||grid[idx+tw]!==o;
  const c=pal[o],p4=idx*4;d[p4]=c[0];d[p4+1]=c[1];d[p4+2]=c[2];d[p4+3]=edge?132:26}
 tctx.putImageData(img,0,0)}
const fxList=[];let fxRaf=0,fxHold=0;
function addFx(k,x,y,c1,c2){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 fxList.push({k,x,y,c1:c1||'#fff',c2:c2||'#ff9340',t0:Math.max(performance.now(),fxHold),dur:k==='bat'?1150:950});
 if(!fxRaf){const step=()=>{fxRaf=0;if(G)draw();if(fxList.length)fxRaf=requestAnimationFrame(step)};fxRaf=requestAnimationFrame(step)}}
function drawFx(){if(!fxList.length)return;const now=performance.now();
 for(let i=fxList.length-1;i>=0;i--){const f=fxList[i],u=(now-f.t0)/f.dur;if(u>=1){fxList.splice(i,1);continue}if(u<0)continue;
  const [x,y]=w2s(f.x,f.y);
  if(f.k==='pulse'){
   for(const off of [0,.25]){const v=Math.max(0,Math.min(1,(u-off)/(1-off)));if(!v)continue;
    ctx.strokeStyle=rgba(f.c1,(1-v)*.85);ctx.lineWidth=2.4*(1-v)+.6;ctx.beginPath();ctx.arc(x,y,(10+v*46)*Math.sqrt(cam.z),0,7);ctx.stroke()}
  }else if(f.k==='bat'){
   const sc=Math.sqrt(cam.z),hi=UOPT.fx==='alta';
   if(hi){ctx.save();ctx.globalCompositeOperation='lighter';
    const g=ctx.createRadialGradient(x,y,0,x,y,26*sc);g.addColorStop(0,rgba('#fff',(1-u)*.65));g.addColorStop(.4,rgba(f.c2,(1-u)*.55));g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,26*sc,0,7);ctx.fill();ctx.restore()}
   ctx.strokeStyle=rgba(f.c2,(1-u)*.75);ctx.lineWidth=(hi?2.6:2)*(1-u)+.5;ctx.beginPath();ctx.arc(x,y,(8+u*38)*sc,0,7);ctx.stroke();
   if(u<.75){const bu=u/.75;ctx.lineWidth=hi?2.1:1.8;
    for(let b=0;b<(hi?8:6);b++){const a=b*.85+bu*.9,r1=(4+((b*7)%10))*sc,r2=(16+((b*11)%16))*sc;
     ctx.strokeStyle=rgba(b%2?f.c1:f.c2,(1-bu)*.95);ctx.beginPath();
     ctx.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);ctx.lineTo(x+Math.cos(a+.6)*r2,y+Math.sin(a+.6)*r2);ctx.stroke()}}
   const spN=hi?16:8,eu=1-(1-u)*(1-u);
   for(let s=0;s<spN;s++){const a=s*(6.283/spN)+u*.35,rr=(5+eu*(24+((s*7)%18)))*sc,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;
    ctx.fillStyle=rgba(s%3===0?'#fff':s%2?f.c1:'#ffd27d',(1-u)*.95);ctx.beginPath();ctx.arc(px,py,Math.max(.9,(hi?2.8:2.5)*(1-u)),0,7);ctx.fill();
    if(hi){ctx.strokeStyle=rgba(f.c2,(1-u)*.45);ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x+Math.cos(a)*Math.max(0,rr-6*sc),y+Math.sin(a)*Math.max(0,rr-6*sc));ctx.stroke()}}}}}
let galBgC=null,galBgK='';
function buildGalBg(){const c=document.createElement('canvas'),w=c.width=Math.round(cw*1.15*dpr),h=c.height=Math.round(ch*1.15*dpr),g=c.getContext('2d'),R_=seedRng((G.opt.seed||'g')+'|galbg'),hi=UOPT.fx==='alta';
 const tones=['38,95,165','78,52,155','24,115,135','125,45,105','45,80,150'],N=hi?8:4;
 g.globalCompositeOperation='lighter';
 for(let i=0;i<N;i++){const x=R_()*w,y=R_()*h,r=(.22+R_()*.38)*Math.max(w,h),t=tones[i%tones.length],gr=g.createRadialGradient(x,y,0,x,y,r);
  gr.addColorStop(0,`rgba(${t},${(.08+R_()*.06).toFixed(3)})`);gr.addColorStop(.55,`rgba(${t},.025)`);gr.addColorStop(1,`rgba(${t},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 const sc=['255,255,255','200,222,255','255,235,205','255,212,192','180,210,255'],M=Math.round(w*h/(hi?2100:3800));
 for(let i=0;i<M;i++){const x=Math.floor(R_()*w),y=Math.floor(R_()*h),q=R_(),a=(.22+R_()*.68).toFixed(2),cc=sc[i%5];
  if(q<.014&&hi){const r=2.5+R_()*3.5*dpr,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${cc},.85)`);gr.addColorStop(.28,`rgba(${cc},.22)`);gr.addColorStop(1,`rgba(${cc},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
  else{g.fillStyle=`rgba(${cc},${a})`;const z=q<.12?2:1;g.fillRect(x,y,z,z)}}
 return c}
function drawGalBg(){const k=cw+'x'+ch+'|'+dpr+'|'+UOPT.fx+'|'+(G.opt.seed||'');if(k!==galBgK){galBgK=k;galBgC=buildGalBg()}
 const ox=Math.max(-cw*.075,Math.min(cw*.075,-(cam.x-W/2)*cam.z*.04)),oy=Math.max(-ch*.075,Math.min(ch*.075,-(cam.y-H/2)*cam.z*.04));
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(galBgC,Math.round((-cw*.075+ox)*dpr),Math.round((-ch*.075+oy)*dpr));ctx.restore()}
// brillo suave: un degradado aditivo dibujado directamente, sin lienzo aparte ni desenfoque
function glow(x,y,r,c,a){if(x<-r||y<-r||x>cw+r||y>ch+r)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(c,a));g.addColorStop(.35,rgba(c,a*.35));g.addColorStop(1,rgba(c,0));ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
const ATMOS={oceanico:'#4fb8ff',continental:'#6fc8ff',helado:'#9fe6ff',tundra:'#8cb8d8',arido:'#e8a864',volcanico:'#ff6b42',gaseoso:'#5fd6b0'};
function genBg(){tKey='';galBgK=''}
// perspectiva opcional (UOPT.incl): el plano de la galaxia y el de cada sistema se ven inclinados (eje y comprimido)
const tlt=()=>!UOPT.incl?1:SYSM!=null?.56:.8;
const w2s=(x,y)=>[(x-cam.x)*cam.z+cw/2,(y-cam.y)*cam.z*tlt()+ch/2];
const s2w=(sx,sy)=>[(sx-cw/2)/cam.z+cam.x,(sy-ch/2)/(cam.z*tlt())+cam.y];
const pr=p=>SYSM!=null?Math.max(5,p.size*cam.z*.2):Math.max(2.5,p.size*Math.sqrt(cam.z)*.62);
const rgba=(h,a)=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return `rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};
const habCol=h=>h>=.6?'#7be08f':h>=.3?'#f4c14e':'#ff7b6b';
const ICP={};for(const k of ['ore','fuel'])ICP[k]=new Path2D(ICON[k].match(/d="([^"]+)"/)[1]);
const fk=v=>v>=1000?(v/1000).toFixed(1).replace('.',',')+'k':String(Math.round(v));
// fila de recursos bajo el nombre del planeta: icono con su color y cantidad
function resRow(cx,y,items){ctx.font='600 11px "IBM Plex Sans",sans-serif';const ts=items.map(([k,v])=>fk(v)),ws=ts.map(t=>ctx.measureText(t).width),gap=9,iw=14;
 let x=cx-(ws.reduce((a,w)=>a+w+iw+3,0)+gap*(items.length-1))/2;ctx.textAlign='left';
 items.forEach(([k],i)=>{const im=RESART[k]&&IMG[RESART[k]];
  if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,x,y-11,iw,iw);
  else{ctx.save();ctx.translate(x,y-10);ctx.scale(.8,.8);ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(4,6,14,.9)';ctx.stroke(ICP[k]);ctx.fillStyle=rgba(RESC[k],.35);ctx.fill(ICP[k]);ctx.lineWidth=1.8;ctx.strokeStyle=RESC[k];ctx.stroke(ICP[k]);ctx.restore()}
  label(ts[i],x+iw+3,y,RESC[k]);x+=iw+3+ws[i]+gap});ctx.textAlign='center'}
function specGlyph(sp,x,y){const c=SPECS[sp].col;ctx.save();ctx.translate(x,y);
 ctx.fillStyle='#060a16';ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();
 ctx.strokeStyle=c;ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle=c;ctx.beginPath();
 if(sp==='minero'){ctx.moveTo(0,-3.2);ctx.lineTo(3.2,0);ctx.lineTo(0,3.2);ctx.lineTo(-3.2,0);ctx.closePath();ctx.fill()}
 else if(sp==='industrial'){ctx.fillRect(-2.6,-2.6,5.2,5.2)}
 else if(sp==='cientifico'){ctx.arc(0,0,1.6,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,0,3.8,1.5,.6,0,7);ctx.stroke()}
 else if(sp==='fortaleza'){ctx.moveTo(-2.8,-2.8);ctx.lineTo(2.8,-2.8);ctx.lineTo(2.8,.2);ctx.lineTo(0,3.5);ctx.lineTo(-2.8,.2);ctx.closePath();ctx.fill()}
 else if(sp==='astillero'){ctx.moveTo(3.4,0);ctx.lineTo(-2.6,2.8);ctx.lineTo(-1.2,0);ctx.lineTo(-2.6,-2.8);ctx.closePath();ctx.fill()}
 ctx.restore()}
function label(t,x,y,c){t=tr(t);ctx.lineWidth=3;ctx.strokeStyle='rgba(4,6,14,.85)';ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}
/* ---------- sistemas estelares en el mapa ---------- */
const starPx=S=>Math.max(3,(2.6+2*STARS[S.cls].r)*Math.sqrt(Math.max(.45,Math.min(cam.z,ZSYS))));
const lerpPath=(pts,k)=>{let L=0;const sg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);sg.push(d);L+=d}
 if(!L)return pts[pts.length-1];let t=k*L;for(let i=0;i<sg.length;i++){if(t<=sg[i]||i===sg.length-1){const u=sg[i]?Math.min(1,t/sg[i]):1;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}t-=sg[i]}return pts[pts.length-1]};
// lo que sabes de un sistema: su dueño aparente y si lo has explorado
function sysSum(S){const ps=S.pl.map(P);let o=-1,bp=-1,known=false,mine=false;
 for(const p of ps){const k=G.known[p.id],ow=p.owner===0?0:k?k.o:-1,pop=p.owner===0?p.pop:k?k.pop:0;if(p.owner===0||k)known=true;if(ow===0)mine=true;if(ow>=0&&pop>bp){bp=pop;o=ow}}
 if(o<0){const st=G.ships.find(s=>isSta(s)&&s.at!=null&&P(s.at).sys===S.id&&visS.has(s.id));if(st)o=st.owner}
 return{ps,o,known,mine}}
const relCol=o=>o===0?col(0):o>0?(G.dip[o].met?(G.dip[o].state==='war'?'#ff6b5b':sameFed(0,o)?'#7fa8ff':'#7be08f'):'#6d7894'):'#ff9340';
// semilla determinista para el cielo de cada sistema
function seedRng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
let vigC=null,vigK='';
function drawVignette(){const k=cw+'x'+ch;if(k!==vigK){vigK=k;vigC=document.createElement('canvas');vigC.width=Math.ceil(cw/2);vigC.height=Math.ceil(ch/2);const g=vigC.getContext('2d'),w=vigC.width,h=vigC.height,gr=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.hypot(w,h)*.55);gr.addColorStop(0,'rgba(2,4,10,0)');gr.addColorStop(1,'rgba(2,4,10,.62)');g.fillStyle=gr;g.fillRect(0,0,w,h)}
 ctx.drawImage(vigC,0,0,cw,ch)}
function starGlyph(x,y,r,c,dim){const g=ctx.createRadialGradient(x,y,0,x,y,r*3.4);g.addColorStop(0,rgba(c,dim?.16:.5));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3.4,0,7);ctx.fill();
 const g2=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g2.addColorStop(0,'#fff');g2.addColorStop(1,dim?'#4a5470':c);ctx.fillStyle=g2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function selMarks(x,y,rr,isSel){ctx.save();const a0=isSel?(performance.now()/2400)%(Math.PI*2):0;ctx.strokeStyle=isSel?col(0):'rgba(255,255,255,.55)';ctx.lineWidth=isSel?2:1.4;
 for(let q=0;q<4;q++){const a=a0+q*Math.PI/2;ctx.beginPath();ctx.arc(x,y,rr,a-.38,a+.38);ctx.stroke()}ctx.restore()}
// vista galáctica: una estrella por sistema, con un punto por cada cuerpo
// top: solo el sistema elegido y el que está bajo el ratón, que van por encima de la capa fija; si no, todos los demás
function drawGal(top){const tn=lens==='trade'?tradeNet(0):null,hi=UOPT.fx==='alta';
 for(const S of G.sys){const selHere=!!sel&&sel.k==='p'&&P(sel.id).sys===S.id,isHov=!!hov&&hov.k==='sys'&&hov.id===S.id;if((selHere||isHov)!==top)continue;
  const [x,y]=w2s(S.x,S.y);if(x<-80||y<-80||x>cw+80||y>ch+80)continue;
  const v=sysSum(S),st=STARS[S.cls],r=starPx(S);if(hi&&v.known)glow(x,y,r*5.5,st.c,.2);
  starGlyph(x,y,r,v.known?st.c:'#5c6d91',!v.known);
  if(!v.known){
   ctx.strokeStyle='rgba(145,160,192,.35)';ctx.lineWidth=1;ctx.setLineDash([2,3]);ctx.beginPath();ctx.arc(x,y,r+6,0,7);ctx.stroke();ctx.setLineDash([]);
   if(selHere||isHov)selMarks(x,y,r+14,selHere);
   if(cam.z>.36||selHere||isHov){ctx.font='700 12px Oxanium,sans-serif';label('?',x,y+r+21,selHere?'#fff':'rgba(165,180,210,.78)')}
   continue}
  let rc=null,rw=2,lt=S.name,lc=v.known?'rgba(205,214,236,.82)':'rgba(145,160,192,.55)';
  if(lens==='pol'||lens==='dip'){if(v.o>=0){rc=lens==='pol'?col(v.o):relCol(v.o);lc=rc}}
  else if(lens==='hab'){let b=-1;for(const p of v.ps)if((p.owner===0||G.known[p.id])&&!isGas(p)&&p.owner<=0)b=Math.max(b,hab(p,0));if(b>=0){rc=habCol(b);lc=rc;lt+=' · '+Math.round(b*100)+'%'}}
  else if(lens==='res'){const o=v.ps.filter(p=>(p.owner===0||G.known[p.id])&&!isGas(p)).reduce((a,p)=>a+Math.max(0,p.dOre),0);if(o>0){rc=RESC.ore;rw=1+Math.min(6,o/700);lt+=' · '+fk(o)}}
  else if(lens==='feat'){const w=wormOf(S.id)!=null&&v.known,kf=v.ps.some(p=>knownFeats(p).length),hf=v.ps.some(p=>G.known[p.id]&&hiddenFeats(p).length);rc=w?'#b68cff':kf?'#7be08f':hf?'#f4c14e':null;if(rc)lc=rc}
  else if(tn){const hb=tn.hubs.filter(h=>h.p.sys===S.id);if(hb.length){rc='#f4c14e';lc=rc;lt+=' · +'+fmt(hb.reduce((a,h)=>a+h.v,0))}}
  if(rc&&lens!=='pol'&&lens!=='dip'){const hr=lens==='res'?22+rw*7:44,gr=ctx.createRadialGradient(x,y,r,x,y,hr);gr.addColorStop(0,rgba(rc,.42));gr.addColorStop(1,rgba(rc,0));ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,hr,0,7);ctx.fill()}
  if(rc){ctx.strokeStyle=rc;ctx.lineWidth=rw;ctx.beginPath();ctx.arc(x,y,r+5+rw/2,0,7);ctx.stroke()}
  const n=v.ps.length;v.ps.forEach((p,i)=>{const a=Math.PI*.5+(i-(n-1)/2)*.48,rr=r+10,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr,k=G.known[p.id],ow=p.owner===0?0:k?k.o:-2;
   ctx.fillStyle=ow>=0?col(ow):ow===-1?(isGas(p)?'#8f9bb8':'#d2dbef'):'#3a4460';ctx.beginPath();ctx.arc(px,py,ow>=0?2.7:1.9,0,7);ctx.fill();
   if(sel&&sel.k==='p'&&sel.id===p.id){ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(px,py,4.5,0,7);ctx.stroke()}});
  if(v.ps.some(p=>p.owner===0&&p.yard)){ctx.fillStyle=col(0);ctx.fillRect(x+r+5,y-r-9,5,5)}
  if(v.ps.some(p=>p.gb&&(p.owner===0||p.gb.o===0||inR.has(p.id)))){ctx.strokeStyle='#ffb347';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+15,0,7);ctx.stroke()}
  if(v.ps.some(p=>p.owner>=0&&(p.owner===0||inR.has(p.id))&&besieged(p))){ctx.strokeStyle='#ff5a4a';ctx.lineWidth=2;ctx.setLineDash([2,4]);ctx.beginPath();ctx.arc(x,y,r+12,0,7);ctx.stroke();ctx.setLineDash([])}
  if(maqHeld(S.id)&&(v.known||S.id===P(G.mid.p).sys)){const f=()=>maqRing(...w2s(S.x,S.y),starPx(S)+13);top?f():galAnim.push(f)}
  drawMegGal(S,x,y,r,selHere||isHov);
  let tag=null,tc=null;
  if(G.crisis&&G.crisis.active&&G.crisis.p!=null&&P(G.crisis.p).sys===S.id){tag='Nexo de la Crisis';tc=col(CRI)}
  else if(G.pirates&&G.pirates.base!=null&&P(G.pirates.base).sys===S.id&&!midIs('cau')&&G.known[G.pirates.base]&&G.ships.some(s=>s.type==='pbase'&&s.at===G.pirates.base)){tag='Base pirata';tc=col(PIR)}
  else if(sitTag(S.id)){const q=sitTag(S.id);tag=q[0];tc=q[1]}
  else if(typeof preTag==='function'){const q=preTag(S.id);if(q){tag=q[0];tc=q[1];{const c=tc,f=()=>{const [X,Y]=w2s(S.x,S.y);preMark(X,Y-starPx(S)-47,c)};top?f():galAnim.push(f)}ctx.font='700 11px "IBM Plex Sans",sans-serif';label(tag,x,y-r-31,tc);tag=null}}
  if(tag){ctx.font='700 11px "IBM Plex Sans",sans-serif';label(tag,x,y-r-16,tc)}
  if(selHere||isHov)selMarks(x,y,r+16,selHere);
  if((cam.z>.5&&(UOPT.labels==='todas'||v.o>=0))||v.mine||selHere||isHov){ctx.font=(selHere?'600 ':'')+'12px "IBM Plex Sans",sans-serif';label(lt,x,y+r+24,lc)}}}
/* ---------- capa fija de la galaxia ----------
   Territorio, rutas, sensores, estrellas y nombres no cambian al arrastrar: se pintan una vez en un lienzo mayor que la pantalla (galC)
   y cada fotograma solo copia el trozo que se ve. Encima van las flotas, las rutas de tus naves, la selección y lo animado.
   render() sube galV y obliga a repintarla; si algo fijo cambia sin pasar por render(), sube galV también. */
let galV=0,galC=null,galX=null,galK='',galP={x:0,y:0,m:0},galZ=0,galAnim=[];
function galStatic(){
 ctx.fillStyle='rgba(120,150,210,.06)';for(let gx=0;gx<=W;gx+=100){const [a,b]=w2s(gx,0),[,d]=w2s(gx,H);ctx.fillRect(Math.round(a),b,1,d-b)}for(let gy=0;gy<=H;gy+=100){const [a,b]=w2s(0,gy),[c]=w2s(W,gy);ctx.fillRect(a,Math.round(b),c-a,1)}
 if(lens==='pol'||lens==='dip'){ensureTerr();const [tx0,ty0]=w2s(-TPAD,-TPAD);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(tcv,tx0,ty0,(W+TPAD*2)*cam.z,(H+TPAD*2)*cam.z*tlt());ctx.restore()}
 // rutas estelares, una a una: juntas en un solo trazo son mucho más lentas para la gráfica
 if(isLanes())for(const [w,c] of UOPT.fx==='alta'?[[5,'rgba(107,168,239,.07)'],[1.4,'rgba(125,178,240,.4)']]:[[1.3,'rgba(115,155,225,.26)']]){ctx.strokeStyle=c;ctx.lineWidth=w;
  for(const [a,b] of G.lanes){if(!sysKnown(a)&&!sysKnown(b))continue;const A=SY(a),B=SY(b),[x1,y1]=w2s(A.x,A.y),[x2,y2]=w2s(B.x,B.y);if(Math.max(x1,x2)<-9||Math.min(x1,x2)>cw+9||Math.max(y1,y2)<-9||Math.min(y1,y2)>ch+9)continue;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}}
 // agujeros de gusano (visibles al descubrir al menos uno de sus sistemas)
 for(const [a,b] of G.worms||[]){if(!sysKnown(a)&&!sysKnown(b))continue;const A=SY(a),B=SY(b),[x1,y1]=w2s(A.x,A.y),[x2,y2]=w2s(B.x,B.y);
  ctx.save();ctx.strokeStyle='rgba(182,140,255,.45)';ctx.lineWidth=1.6;ctx.setLineDash([6,6]);
  const mx=(x1+x2)/2-(y2-y1)*.12,my=(y1+y2)/2+(x2-x1)*.12;
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo(mx,my,x2,y2);ctx.stroke();ctx.setLineDash([]);
  for(const [px,py,q] of [[x1,y1,a],[x2,y2,b]])if(sysKnown(q)){ctx.strokeStyle='#b68cff';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(px,py,starPx(SY(q))+10,0,7);ctx.stroke()}
  ctx.restore()}
 ensureSens();const [sx,sy]=w2s(senB[0],senB[1]);ctx.save();ctx.globalAlpha=.05;ctx.imageSmoothingEnabled=true;ctx.drawImage(scv,sx,sy,senB[2]*cam.z,senB[3]*cam.z*tlt());ctx.restore();
 ctx.font='600 12px "IBM Plex Sans",sans-serif';ctx.textAlign='center';
 if(lens==='trade'&&!(view==='mkt'&&mktTab==='co')){const tn=tradeNet(0);ctx.save();ctx.lineCap='round';
  for(const r of tn.routes){if(!r.hub||r.ids.length<2)continue;ctx.strokeStyle=r.cut?'rgba(255,107,91,.85)':col(0);ctx.globalAlpha=r.cut?1:.75;ctx.lineWidth=r.cut?2:1.5+Math.min(4,r.v/4);ctx.setLineDash(r.cut?[6,5]:[]);
   ctx.beginPath();r.ids.forEach((id,i)=>{const q=P(id),[x,y]=w2s(q.x,q.y);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()}
  ctx.setLineDash([]);ctx.globalAlpha=1;for(const h of tn.hubs){const [x,y]=w2s(h.p.x,h.p.y);ctx.strokeStyle='#f4c14e';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.ellipse(x,y,TRADE_R*cam.z,TRADE_R*cam.z*tlt(),0,0,7);ctx.stroke()}
  ctx.restore()}
 drawMegBridges();galAnim=[];drawGal(false)}
function galLayer(){const hs=hov&&hov.k==='sys'?hov.id:-1,ss=sel&&sel.k==='p'?P(sel.id).sys:-1,z=cam.z,t=tlt();
 // acercando o alejando cambia todo: se dibuja directo, y la capa se rehace al parar
 if(z!==galZ){galZ=z;galK='';galStatic()}
 else{const k=[galV,G.turn,OWNV,z,t,cw,ch,dpr,lens,hs,ss,UOPT.fx,UOPT.labels,view==='mkt'&&mktTab==='co'].join('|'),dx=(cam.x-galP.x)*z*dpr,dy=(cam.y-galP.y)*z*t*dpr;
  if(k!==galK||Math.abs(dx)>galP.m||Math.abs(dy)>galP.m){galK=k;const w=Math.round(cw*dpr),h=Math.round(ch*dpr),m=w*h>5e6?160:Math.round(Math.min(w,h)*.3),c0=ctx,w0=cw,h0=ch;
   if(!galC){galC=document.createElement('canvas');galX=galC.getContext('2d')}if(galC.width!==w+2*m||galC.height!==h+2*m){galC.width=w+2*m;galC.height=h+2*m}
   galP={x:cam.x,y:cam.y,m};ctx=galX;cw=galC.width/dpr;ch=galC.height/dpr;
   try{ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,galC.width,galC.height);ctx.setTransform(dpr,0,0,dpr,0,0);galStatic()}finally{ctx=c0;cw=w0;ch=h0}}
  // la cámara se ajusta al píxel para que la capa y las naves se muevan a la vez y los nombres no se emborronen
  const ox=Math.round((cam.x-galP.x)*z*dpr),oy=Math.round((cam.y-galP.y)*z*t*dpr);cam.x=galP.x+ox/(z*dpr);cam.y=galP.y+oy/(z*t*dpr);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(galC,galP.m+ox,galP.m+oy,cv.width,cv.height,0,0,cv.width,cv.height);ctx.restore()}
 ctx.textAlign='center';for(const f of galAnim)f();drawGal(true)}
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>{galV++;if(G)qDraw()});
// al arrastrar o hacer zoom llegan muchos avisos del ratón: se dibuja una sola vez por fotograma
let qRaf=0,lastDraw=0;function qDraw(){if(!qRaf)qRaf=requestAnimationFrame(()=>{qRaf=0;draw();drawMini()})}
// nave visible en el mapa del sistema abierto (también la que sale de él durante la animación del turno)
function inSysV(s,gk){const S=SY(SYSM);if(shSys(s)===SYSM)return true;if(gk<1){const fr=glide.from.get(s.id);if(fr&&Math.hypot(fr[0]-S.x,fr[1]-S.y)<RJ+6)return true}return false}
// vista de sistema: estrella, órbitas, límite del sistema y puntos de salto
const jumpList=sid=>{const out=[];if(isLanes())for(const n of sysNeighbors(sid))if(wormOf(sid)!==n)out.push({id:n,w:false,pt:jumpPt(sid,n)});const w=wormOf(sid);if(w!=null&&sysKnown(sid))out.push({id:w,w:true,pt:wormPt(sid)});return out};
const sunR=S=>Math.max(12,RJ*cam.z*.072*(.75+.35*STARS[S.cls].r));
// etiqueta en placa oscura con una barra del color del dueño
function plate(t,x,y,c,bar,hl){t=tr(t);if(!bar){ctx.font=(hl?'600 ':'500 ')+'11.5px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label(t,x,y,c);return}
 ctx.font=(hl?'600 ':'500 ')+'11.5px "IBM Plex Sans",sans-serif';const w=ctx.measureText(t).width+(bar?16:12),h=17,x0=x-w/2,y0=y-12;
 ctx.fillStyle=hl?'rgba(10,18,36,.9)':'rgba(4,8,18,.72)';ctx.beginPath();ctx.roundRect?ctx.roundRect(x0,y0,w,h,2):ctx.rect(x0,y0,w,h);ctx.fill();
 ctx.strokeStyle=hl?'rgba(255,255,255,.45)':'rgba(140,170,230,.16)';ctx.lineWidth=1;ctx.stroke();
 if(bar){ctx.fillStyle=bar;ctx.fillRect(x0,y0,3,h)}
 ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(t,x+(bar?2:0),y+1)}
// ---------- motor de neón: líneas con núcleo brillante y halo, dibujadas con WebGL2 y compuestas sobre el mapa ----------
// modo 0 continua, 1 discontinua (e1 trazo, e2 hueco), 2 con pulsos que avanzan (e1 separación, e2 velocidad en px/s)
const NEON=(()=>{let gl=null,cvN=null,ok=null,pr=null,vao=null,ib=null,n=0,data=new Float32Array(14*4096);const U={},t0=performance.now(),hc=new Map();
 const VS=`#version 300 es
layout(location=0) in vec2 cr;layout(location=1) in vec4 pp;layout(location=2) in vec4 cl;layout(location=3) in vec4 pm;layout(location=4) in vec2 ex;
uniform vec2 res;out vec2 vp;flat out vec4 vpp;flat out vec4 vc;flat out vec4 vpm;flat out vec2 vex;
void main(){vec2 a=pp.xy,b=pp.zw,d=b-a;float L=length(d);vec2 u=L>1e-4?d/L:vec2(1.,0.),nn=vec2(-u.y,u.x);float e=pm.x*.5+pm.y*2.2+1.5;
vec2 p=(cr.x<0.?a-u*e:b+u*e)+nn*cr.y*e;vp=p;vpp=pp;vc=cl;vpm=pm;vex=ex;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);}`;
 const FS=`#version 300 es
precision highp float;in vec2 vp;flat in vec4 vpp;flat in vec4 vc;flat in vec4 vpm;flat in vec2 vex;uniform float ut;uniform float dp;out vec4 o;
void main(){vec2 a=vpp.xy,d=vpp.zw-a;float L=max(length(d),1e-4);vec2 u=d/L,q=vp-a;float t=clamp(dot(q,u),0.,L),dist=length(q-u*t);
float w=vpm.x*.5,g=vpm.y,core=clamp((w-dist)*dp+.5,0.,1.),hl=g>0.?exp(-dist*dist/(g*g)):0.,m=1.,s=vpm.z+t;
if(vpm.w==1.)m=step(mod(s,vex.x+vex.y),vex.x);
vec3 c=mix(vc.rgb,vec3(1.),core*.35);float al=core+hl*.55;
if(vpm.w==2.){float ph=fract((s-ut*vex.y)/vex.x),pk=smoothstep(0.,.03,ph)*(1.-smoothstep(.03,.12,ph));c=mix(c,vec3(1.),pk*.7);al+=pk*(core*.8+hl*.6);}
al*=m*vc.a;o=vec4(c*al,al);}`;
 function init(){try{cvN=document.createElement('canvas');gl=cvN.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});if(!gl)return false;const di=gl.getExtension('WEBGL_debug_renderer_info');if(di&&/SwiftShader|llvmpipe|softpipe|Basic Render/i.test(gl.getParameter(di.UNMASKED_RENDERER_WEBGL)))return false;/* sin tarjeta gráfica pesa más que todo el mapa: rutas en 2D */
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
  for(const k of ['res','ut','dp'])U[k]=gl.getUniformLocation(pr,k);
  vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const cb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,cb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(const [l,k,of] of [[1,4,0],[2,4,16],[3,4,32],[4,2,48]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,56,of);gl.vertexAttribDivisor(l,1)}
  gl.bindVertexArray(null);cvN.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});return true}catch(e){console.warn('Neón desactivado:',e.message||e);return false}}
 const rgb=h=>{let v=hc.get(h);if(!v){v=[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];hc.set(h,v)}return v};
 function line(x1,y1,x2,y2,c,a,w,g,md,e1,e2,s0){if(Math.max(x1,x2)<-30||Math.min(x1,x2)>cw+30||Math.max(y1,y2)<-30||Math.min(y1,y2)>ch+30)return;
  if((n+1)*14>data.length){const d=new Float32Array(data.length*2);d.set(data);data=d}
  const k=n*14,C=rgb(c);data[k]=x1;data[k+1]=y1;data[k+2]=x2;data[k+3]=y2;data[k+4]=C[0];data[k+5]=C[1];data[k+6]=C[2];data[k+7]=a;
  data[k+8]=w;data[k+9]=g||0;data[k+10]=s0||0;data[k+11]=md||0;data[k+12]=e1||0;data[k+13]=e2||0;n++}
 // elipse (círculo si rx==ry) como polilínea con el recorrido acumulado para los trazos
 function ring(x,y,rx,ry,c,a,w,g,md,e1,e2){if(x+rx<-30||x-rx>cw+30||y+ry<-30||y-ry>ch+30)return;const N=Math.max(24,Math.min(220,Math.round(rx*.35)));let px=x+rx,py=y,s=0;
  for(let i=1;i<=N;i++){const an=i/N*Math.PI*2,qx=x+Math.cos(an)*rx,qy=y+Math.sin(an)*ry;line(px,py,qx,qy,c,a,w,g,md,e1,e2,s);s+=Math.hypot(qx-px,qy-py);px=qx;py=qy}}
 function flush(c2){if(!n||!ok)return void(n=0);const W_=Math.round(cw*dpr),H_=Math.round(ch*dpr);if(cvN.width!==W_||cvN.height!==H_){cvN.width=W_;cvN.height=H_}
  gl.viewport(0,0,W_,H_);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(pr);gl.uniform2f(U.res,cw,ch);gl.uniform1f(U.ut,(performance.now()-t0)/1000);gl.uniform1f(U.dp,dpr);
  gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,n*14),gl.STREAM_DRAW);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.bindVertexArray(null);n=0;
  c2.save();c2.setTransform(1,0,0,1,0,0);c2.globalCompositeOperation='lighter';c2.drawImage(cvN,0,0);c2.restore()}
 return{on(){if(UOPT.fx!=='alta')return false;if(ok===null)ok=init();return ok},begin(){n=0},line,ring,flush}})();
// cielo de cada sistema: nebulosa y estrellas nítidas a la resolución de la pantalla (se genera una vez por sistema y tamaño)
let skyC=null,skyK='';
function buildSky(S){const c=document.createElement('canvas'),w=c.width=Math.round(cw*1.2*dpr),h=c.height=Math.round(ch*1.2*dpr),g=c.getContext('2d'),R_=seedRng((G.opt.seed||'x')+'|cielo|'+S.id),hi=UOPT.fx==='alta';
 const tones=['40,150,165','55,95,195','115,70,185','30,125,115','150,60,125','70,130,210'],t1=tones[Math.floor(R_()*tones.length)],t2=tones[Math.floor(R_()*tones.length)];
 g.globalCompositeOperation='lighter';
 for(let i=0;i<(hi?7:3);i++){const x=R_()*w,y=R_()*h,r=(.25+R_()*.45)*Math.max(w,h),t=i%2?t1:t2,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${t},${(.07+R_()*.07).toFixed(3)})`);gr.addColorStop(.6,`rgba(${t},.025)`);gr.addColorStop(1,`rgba(${t},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 const sc=['255,255,255','205,222,255','255,238,210','255,214,196','190,206,255'],N=Math.round(w*h/(hi?1700:3200));
 for(let i=0;i<N;i++){const x=Math.floor(R_()*w),y=Math.floor(R_()*h),q=R_(),a=(.25+R_()*.7).toFixed(2),cc=sc[i%5];
  if(q<.015&&hi){const r=3+R_()*4*dpr,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${cc},.9)`);gr.addColorStop(.25,`rgba(${cc},.25)`);gr.addColorStop(1,`rgba(${cc},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
  else{g.fillStyle=`rgba(${cc},${a})`;const z=q<.12?2:1;g.fillRect(x,y,z,z)}}
 return c}
function drawSysSky(S){const k=S.id+'|'+cw+'x'+ch+'|'+dpr+'|'+UOPT.fx;if(k!==skyK){skyK=k;skyC=buildSky(S)}
 const ox=Math.max(-cw*.1,Math.min(cw*.1,-(cam.x-S.x)*cam.z*.05)),oy=Math.max(-ch*.1,Math.min(ch*.1,-(cam.y-S.y)*cam.z*.05));
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(skyC,Math.round((-cw*.1+ox)*dpr),Math.round((-ch*.1+oy)*dpr));ctx.restore();
 const st=STARS[S.cls],[x,y]=w2s(S.x,S.y),R=Math.max(cw,ch)*.8,gr=ctx.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,rgba(st.c,.08));gr.addColorStop(.5,rgba(st.c,.02));gr.addColorStop(1,rgba(st.c,0));ctx.fillStyle=gr;ctx.fillRect(0,0,cw,ch)}
// vista de sistema: órbitas finas, límite tenue, estrella con corona y salidas de las rutas estelares
// objetos espaciales del sistema abierto: dibujo, panel y selección
const OBC={geo:'#c58cff',pla:'#a9c4d6',ast:'#b9a58a',met:'#c9ced8',cri:'#7fe3ff',com:'#bfe8ff',gas:'#5fd6b0',pec:'#9aa0ad',neg:'#ff9a4a'};
const YN={ore:'mineral',cry:'cristal',gas:'gas exótico',mo:'materia oscura',sci:'ciencia',cr:'créditos'};
const yTxt=y=>Object.entries(y).map(([k,v])=>`+${v} ${YN[k]}`).join(' · ');
// forma irregular de roca, estable para cada objeto
function rockPath(R_,n,r){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.72+R_()*.36);pts.push([Math.cos(a)*rr,Math.sin(a)*rr])}return pts}
function fillPoly(pts){ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath()}
const obU=()=>Math.max(6,cam.z*.85);
function drawObs(S){if(!S.ob||!S.ob.length||!sysKnown(S.id))return;const T=tlt(),[cx,cy]=w2s(S.x,S.y),z=cam.z,t=performance.now()/1000,hi=UOPT.fx==='alta';
 S.ob.forEach((ob,i)=>{const R_=seedRng((G.opt.seed||'x')+'|obd|'+S.id+'|'+i),p=obPos(S,ob),[x,y]=w2s(p.x,p.y),c=OBC[ob.k],isS=sel&&sel.k==='o'&&sel.id===obKey(S.id,i),isH=hov&&hov.k==='ob'&&hov.id===obKey(S.id,i),u=obU();
  ctx.save();
  if(ob.k==='ast'){// anillo de rocas a lo largo de su órbita, con el yacimiento marcado
   const d=ob.r*z,N=hi?420:200;for(let k=0;k<N;k++){const a=R_()*Math.PI*2,rr=d*(1+(R_()-.5)*.12),s=.8+R_()*2;ctx.fillStyle=`rgba(${R_()<.5?'200,180,150':'160,150,138'},${(.45+R_()*.5).toFixed(2)})`;ctx.fillRect(cx+Math.cos(a)*rr-s/2,cy+Math.sin(a)*rr*T-s/2,s,s)}
   ctx.translate(x,y);for(let k=0;k<4;k++){ctx.save();ctx.translate((R_()-.5)*u*2.2,(R_()-.5)*u*1.4);ctx.fillStyle=k?'#8d7d6a':'#b9a58a';ctx.strokeStyle='rgba(0,0,0,.5)';fillPoly(rockPath(R_,7,u*(k?.45:.8)));ctx.fill();ctx.stroke();ctx.restore()}}
  else if(ob.k==='met'||ob.k==='cri'||ob.k==='geo'){const cz=ob.k!=='met',gv=ob.k==='geo';ctx.translate(x,y);ctx.rotate(t*.05*(R_()<.5?1:-1));const pts=rockPath(R_,cz?6:10,u*1.3);
   if(cz){ctx.shadowColor=c;ctx.shadowBlur=hi?14:6}
   const g=ctx.createLinearGradient(-u,-u,u,u);g.addColorStop(0,cz?(gv?'#f1dcff':'#d6f7ff'):'#eef1f6');g.addColorStop(.5,cz?(gv?'#9a5ad6':'#46a9d6'):'#8b93a3');g.addColorStop(1,cz?(gv?'#2a1440':'#3b2a7a'):'#3c414c');
   ctx.fillStyle=g;fillPoly(pts);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=cz?(gv?'rgba(230,200,255,.7)':'rgba(190,240,255,.7)'):'rgba(255,255,255,.25)';ctx.lineWidth=1;ctx.stroke();
   if(cz){ctx.strokeStyle=gv?'rgba(240,215,255,.55)':'rgba(220,250,255,.55)';ctx.beginPath();for(let k=0;k<3;k++){const a=R_()*7;ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*u,Math.sin(a)*u)}ctx.stroke()}
   else{ctx.fillStyle='rgba(20,22,28,.55)';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc((R_()-.5)*u,(R_()-.5)*u,u*(.12+R_()*.15),0,7);ctx.fill()}}}
  else if(ob.k==='pla'){ctx.translate(x,y);const rr=u*1.15,g=ctx.createRadialGradient(-rr*.35,-rr*.35,rr*.1,0,0,rr);g.addColorStop(0,'#e6f2fa');g.addColorStop(.6,'#8fa9bd');g.addColorStop(1,'#33424f');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rr,0,7);ctx.fill();
   ctx.fillStyle='rgba(40,55,70,.45)';for(let k=0;k<4;k++){ctx.beginPath();ctx.arc((R_()-.5)*rr*1.1,(R_()-.5)*rr*1.1,rr*(.1+R_()*.14),0,7);ctx.fill()}ctx.strokeStyle='rgba(200,230,255,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,rr,0,7);ctx.stroke()}
  else if(ob.k==='com'){const ang=Math.atan2(y-cy,x-cx);ctx.translate(x,y);ctx.globalCompositeOperation='lighter';
   for(let k=0;k<2;k++){const L=u*(k?5:8),w=u*(k?.9:.6);ctx.save();ctx.rotate(ang+(k?.18:0));const g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,k?'rgba(140,200,255,.35)':'rgba(220,240,255,.55)');g.addColorStop(1,'rgba(140,200,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-w*.4);ctx.quadraticCurveTo(L*.5,-w,L,0);ctx.quadraticCurveTo(L*.5,w,0,w*.4);ctx.fill();ctx.restore()}
   const g=ctx.createRadialGradient(0,0,0,0,0,u*1.2);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'rgba(190,232,255,.8)');g.addColorStop(1,'rgba(190,232,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,u*1.2,0,7);ctx.fill()}
  else if(ob.k==='gas'){ctx.translate(x,y);ctx.globalCompositeOperation='lighter';for(let k=0;k<(hi?7:4);k++){const ox=(R_()-.5)*u*4,oy=(R_()-.5)*u*2.6,rr=u*(1.6+R_()*1.8),g=ctx.createRadialGradient(ox,oy,0,ox,oy,rr),pl=1+.12*Math.sin(t*.6+k);
    g.addColorStop(0,rgba(k%2?'#5fd6b0':'#4aa8d8',.22*pl));g.addColorStop(1,rgba('#5fd6b0',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(ox,oy,rr,0,7);ctx.fill()}}
  else if(ob.k==='pec'){ctx.translate(x,y);ctx.rotate(R_()*7+t*.03);ctx.fillStyle='#4b505c';ctx.strokeStyle='#9aa0ad';ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(u*1.6,0);ctx.lineTo(u*.4,u*.5);ctx.lineTo(-u*.2,u*.2);ctx.lineTo(-u*.5,u*.6);ctx.lineTo(-u*1.4,u*.3);ctx.lineTo(-u*1.1,-u*.2);ctx.lineTo(-u*.2,-u*.5);ctx.lineTo(u*.4,-u*.5);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.translate(-u*2.2,u*.4);ctx.rotate(.6);ctx.fillRect(-u*.4,-u*.2,u*.8,u*.4);ctx.strokeRect(-u*.4,-u*.2,u*.8,u*.4);if(hi&&Math.sin(t*3+i)>.6){ctx.fillStyle='#ff6a4a';ctx.beginPath();ctx.arc(u*1.6,0,1.5,0,7);ctx.fill()}}
  else if(ob.k==='neg'){ctx.translate(x,y);ctx.scale(1,.5);ctx.rotate(t*.4);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(0,0,u*.6,0,0,u*2.2);g.addColorStop(0,'rgba(255,170,80,.9)');g.addColorStop(.45,'rgba(255,110,40,.35)');g.addColorStop(1,'rgba(255,90,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,u*2.2,0,7);ctx.fill();
   ctx.globalCompositeOperation='source-over';ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,u*.7,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,140,.8)';ctx.lineWidth=1;ctx.stroke()}
  ctx.restore();
  // estación de extracción y nombre
  if(ob.o>=0){ctx.save();ctx.translate(x+u*1.7,y-u*1.3);ctx.scale(.8,.8);ctx.fillStyle='#0a1020';ctx.strokeStyle=col(ob.o);ctx.lineWidth=2;ctx.fill(SP.est);ctx.stroke(SP.est);ctx.restore()}
  if(isS||isH){ctx.strokeStyle=isS?col(0):'rgba(255,255,255,.55)';ctx.lineWidth=1.4;ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(x,y,u*2+6,0,7);ctx.stroke();ctx.setLineDash([])}
  if(ob.o>=0||isS||isH){ctx.font='600 10.5px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label(SOBJ[ob.k].n+(ob.o>=0?' · '+(ob.o===0?'tu estación':RC(ob.o).n):''),x,y+u*2+12,ob.o>=0?col(ob.o):isS||isH?'#fff':rgba(c,.8))}})}
function obIcon(k,s=56){const c=OBC[k];return `<svg width="${s}" height="${s}" viewBox="-14 -14 28 28" aria-hidden="true">${{
 ast:`<g fill="${c}" stroke="#000" stroke-opacity=".4"><path d="M-9-2l3-3 4 1 1 4-4 2-4-1z"/><path d="M2 3l3-2 4 1 0 4-4 2-3-2z" opacity=".8"/><path d="M1-8l3-1 2 2-1 3-3 0z" opacity=".7"/></g><ellipse rx="12" ry="5" fill="none" stroke="${c}" stroke-opacity=".35" stroke-dasharray="1 2"/>`,
 met:`<path d="M-8-3l4-6 7 1 5 5-1 7-6 4-7-1-3-5z" fill="#9aa1b0" stroke="#e8ecf3" stroke-opacity=".5"/><circle cx="-2" cy="1" r="2" fill="#555b66"/><circle cx="4" cy="-3" r="1.4" fill="#555b66"/>`,
 cri:`<path d="M0-11l6 5 1 8-7 8-6-6 0-9z" fill="#46a9d6" stroke="#d6f7ff"/><path d="M0-11v21M-6-3l13 5" stroke="#d6f7ff" stroke-opacity=".6"/>`,
 com:`<path d="M-3 0Q4-6 13-9Q6-2 13 7Q4 4-3 0z" fill="#9fd4ff" opacity=".45"/><circle cx="-4" cy="0" r="4" fill="#fff"/>`,
 gas:`<circle cx="-4" cy="-2" r="7" fill="#5fd6b0" opacity=".35"/><circle cx="4" cy="2" r="8" fill="#4aa8d8" opacity=".3"/><circle cx="0" cy="-4" r="5" fill="#5fd6b0" opacity=".35"/>`,
 pec:`<path d="M10 0L3 3-1 1-3 4-9 2-7-1-1-3 3-3z" fill="#4b505c" stroke="#c0c6d2"/><rect x="-13" y="2" width="5" height="3" fill="#4b505c" stroke="#c0c6d2" transform="rotate(30 -10 3)"/>`,
 geo:`<path d="M0-11l6 5 1 8-7 8-6-6 0-9z" fill="#9a5ad6" stroke="#f1dcff"/><path d="M0-11v21M-6-3l13 5" stroke="#f1dcff" stroke-opacity=".6"/>`,
 pla:`<circle r="9" fill="#8fa9bd" stroke="#e6f2fa" stroke-opacity=".5"/><circle cx="-3" cy="-2" r="2" fill="#4a5e70"/><circle cx="3" cy="3" r="1.5" fill="#4a5e70"/>`,
 neg:`<ellipse rx="12" ry="5" fill="none" stroke="#ff9a4a" stroke-width="2.5" opacity=".8"/><circle r="4.5" fill="#000" stroke="#ffc890"/>`}[k]}</svg>`}
function obHTML(S,i){const ob=S.ob[i],O=SOBJ[ob.k],w=obWhy(0,S,ob),h=obHub(0,S),own=ob.o===0;
 const msg={sistema:'Para construir aquí, el sistema tiene que ser tuyo: coloniza uno de sus planetas o levanta una estación orbital.',coste:`Faltan recursos (${OB_COST.cr} cr y ${OB_COST.ore} de mineral${h?' en '+h.name:''}).`,otro:ob.o>=0?`Explotado por ${emp(ob.o)}.`:""}[w]||'';
 return `<div class="hd"><div class="obi">${obIcon(ob.k,56)}</div><div><h2>${O.n}</h2><p class="sub">Sistema ${S.name} · ${own?'<span class="good">estación de extracción tuya</span>':ob.o>=0?dot(ob.o)+emp(ob.o):'sin explotar'}</p></div></div>${sysNavHTML(P(S.pl[0]))}
 <p class="note" style="margin:8px 0">${O.d}</p>
 <div class="kv"><div><small>${own?'Produce':'Producción con estación'}</small><b class="good">${yTxt(obYield(0,ob.k))} /turno</b></div><div><small>Destino</small><b>${ob.k==='ast'||ob.k==='met'||ob.k==='pec'?(h?'mineral a '+h.name:'tu planeta principal'):'tu imperio'}</b></div></div>
 ${own?`<p class="note">La estación trabaja sola cada turno. Si otro imperio se queda con el sistema, también se quedará con ella. La Ingeniería mejora su rendimiento.</p>`:ob.o>=0?`<p class="note">${msg}</p>`:`<div class="tile" style="margin-top:10px"><b>Estación de extracción</b><small>Una plataforma automática que explota este objeto para siempre.${ob.k==='pec'?' Al montarla, recuperas además 60 de mineral y 60 de ciencia del pecio.':''} · ${costH(OB_COST)}</small>${msg?`<small class="bad">${msg}</small>`:''}<div class="btns"><button class="pri" data-a="obuild" data-id="${obKey(S.id,i)}" ${w?'disabled':''}>Construir estación</button></div></div>`}`}
// aspecto propio de cada tipo de sistema (pre: bajo la estrella; post: sobre ella)
function drawSysVar(S,x,y,r,T,ph){const sv=S.sv;if(!sv||!sysKnown(S.id))return;const z=cam.z,R=RJ*z,t=performance.now()/1000,hi=UOPT.fx==='alta',R_=seedRng((G.opt.seed||'x')+'|svd|'+S.id),hue=S.sh||200;
 ctx.save();
 if(ph==='pre'){
  if(sv==='neb'||sv==='ion'){ctx.globalCompositeOperation='lighter';const n=hi?7:4;for(let i=0;i<n;i++){const a=R_()*7,d=R_()*R*.85,cx=x+Math.cos(a)*d,cy=y+Math.sin(a)*d*T,rr=R*(.25+R_()*.35),h=sv==='ion'?270+R_()*40:(hue+R_()*70)%360,g=ctx.createRadialGradient(cx,cy,0,cx,cy,rr);
    g.addColorStop(0,`hsla(${h},75%,58%,${sv==='ion'?.09:.13})`);g.addColorStop(1,`hsla(${h},75%,58%,0)`);ctx.fillStyle=g;ctx.fillRect(cx-rr,cy-rr,rr*2,rr*2)}
   if(sv==='ion'){ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const ph2=(t*.7+i*.37)%1;const a=R_()*7,d=R*(.3+R_()*.6);if(ph2>.12)continue;const sx=x+Math.cos(a)*d,sy=y+Math.sin(a)*d*T;
     ctx.strokeStyle=`rgba(200,170,255,${(1-ph2/.12)*.85})`;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(sx,sy);let px=sx,py=sy;for(let k=0;k<7;k++){px+=(R_()-.5)*R*.12;py+=(R_()-.5)*R*.12*T+R*.02;ctx.lineTo(px,py)}ctx.stroke()}}}
  if(sv==='dis'||sv==='met'){const r0=ORB0*.5*z,r1=RJ*.85*z;ctx.translate(x,y);ctx.scale(1,T);const g=ctx.createRadialGradient(0,0,r0,0,0,r1);const c=sv==='dis'?'190,150,110':'165,170,180';
   g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.35,`rgba(${c},.17)`);g.addColorStop(.7,`rgba(${c},.09)`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r1,0,7);ctx.arc(0,0,r0,0,7,true);ctx.fill();
   const N=hi?700:300;for(let i=0;i<N;i++){const a=R_()*7+t*.004*(1+R_()),d=r0+(r1-r0)*Math.pow(R_(),.8),s=.7+R_()*1.6;ctx.fillStyle=`rgba(${c},${(.4+R_()*.5).toFixed(2)})`;ctx.fillRect(Math.cos(a)*d,Math.sin(a)*d,s,s)}}
  if(sv==='oor'){{ctx.save();ctx.translate(x,y);ctx.scale(1,T);const g=ctx.createRadialGradient(0,0,R*.8,0,0,R*1.12);g.addColorStop(0,'rgba(170,215,255,0)');g.addColorStop(.5,'rgba(170,215,255,.1)');g.addColorStop(1,'rgba(170,215,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.12,0,7);ctx.fill();ctx.restore()}
   const N=hi?700:300;for(let i=0;i<N;i++){const a=R_()*7,d=R*(.86+R_()*.24),s=.7+R_()*1.5;ctx.fillStyle=`rgba(200,230,255,${(.4+R_()*.5).toFixed(2)})`;ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*T,s,s)}}
  if(sv==='rui'){const rr=(ORB0+ORBD*.5+ (S.pl.length>1?ORBD:0))*z+R_()*0,a0=S.sa||0;ctx.translate(x,y);ctx.scale(1,T);ctx.lineCap='butt';
   for(let i=0;i<5;i++){const s=a0+i*1.13+R_()*.3,e=s+.35+R_()*.45;ctx.strokeStyle='rgba(120,135,160,.55)';ctx.lineWidth=Math.max(3,z*.9);ctx.beginPath();ctx.arc(0,0,rr,s,e);ctx.stroke();
    ctx.strokeStyle='rgba(170,220,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,rr-Math.max(1.5,z*.45),s,e);ctx.stroke();
    for(let k=0;k<4;k++){const aa=s+(e-s)*R_();ctx.fillStyle=Math.sin(t*2+i*3+k)>.3?'rgba(255,210,120,.9)':'rgba(255,210,120,.25)';ctx.fillRect(Math.cos(aa)*rr-1,Math.sin(aa)*rr-1,2,2)}}}}
 else{
  if(sv==='bin'){const keys=Object.keys(STARS).filter(k=>k!==S.cls),c2=STARS[keys[hue%keys.length]].c,a=(S.sa||0)+t*.03,d=ORB0*.48*z,cx=x+Math.cos(a)*d,cy=y+Math.sin(a)*d*T,r2=Math.max(5,r*.5);
   ctx.globalCompositeOperation='lighter';let g=ctx.createRadialGradient(cx,cy,r2*.6,cx,cy,r2*4);g.addColorStop(0,rgba(c2,.5));g.addColorStop(.3,rgba(c2,.12));g.addColorStop(1,rgba(c2,0));ctx.fillStyle=g;ctx.fillRect(cx-r2*4,cy-r2*4,r2*8,r2*8);
   ctx.globalCompositeOperation='source-over';g=ctx.createRadialGradient(cx,cy,0,cx,cy,r2);g.addColorStop(0,'#fffdf6');g.addColorStop(.65,c2);g.addColorStop(1,rgba(c2,.85));ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r2,0,7);ctx.fill()}
  if(sv==='pul'){ctx.globalCompositeOperation='lighter';const a=t*.9;for(const s of [0,Math.PI]){ctx.save();ctx.translate(x,y);ctx.scale(1,T);ctx.rotate(a+s);const L=R*1.05,g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(200,225,255,.45)');g.addColorStop(1,'rgba(160,200,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L,-L*.05);ctx.lineTo(L,L*.05);ctx.closePath();ctx.fill();ctx.restore()}
   const g=ctx.createRadialGradient(x,y,0,x,y,r*1.6);g.addColorStop(0,'rgba(220,235,255,.6)');g.addColorStop(1,'rgba(160,200,255,0)');ctx.fillStyle=g;ctx.fillRect(x-r*1.6,y-r*1.6,r*3.2,r*3.2)}
  if(sv==='fla'){ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=(S.sa||0)+i*1.7+Math.sin(t*.2+i)*.2,k=.5+.5*Math.sin(t*(.6+i*.13)+i*2),h=r*(.5+k*1.1);if(k<.15)continue;
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle=`rgba(255,${150+i*15},70,${.35+k*.4})`;ctx.lineWidth=Math.max(1.5,r*.14);ctx.beginPath();ctx.moveTo(r*.95,-r*.3);ctx.quadraticCurveTo(r+h*1.4,0,r*.95,r*.3);ctx.stroke();ctx.restore()}}}
 ctx.restore()}
function drawSysIn(){
 const S=SY(SYSM),[x,y]=w2s(S.x,S.y),T=tlt(),R=RJ*cam.z,st=STARS[S.cls],v=sysSum(S),r=sunR(S),hi=UOPT.fx==='alta',NE=NEON.on(),oc=v.o>=0?(lens==='dip'?relCol(v.o):col(v.o)):null,jl=jumpList(S.id);
 // luz de la estrella sobre el sistema
 ctx.save();ctx.translate(x,y);ctx.scale(1,T);
 let g=ctx.createRadialGradient(0,0,0,0,0,R*1.1);g.addColorStop(0,rgba(st.c,hi?.1:.06));g.addColorStop(.35,rgba(st.c,.03));g.addColorStop(1,rgba(st.c,0));
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.1,0,7);ctx.fill();ctx.restore();
 // límite del sistema: un trazo fino y discreto (del color del dueño en la vista política)
 ctx.strokeStyle=oc&&lens==='pol'?rgba(oc,.38):'rgba(140,165,215,.22)';ctx.lineWidth=1;ctx.setLineDash([2,5]);ctx.beginPath();ctx.ellipse(x,y,R,R*T,0,0,7);ctx.stroke();ctx.setLineDash([]);
 drawRuin(S);drawSitShip();drawMegSys(S);
 // órbitas: líneas de un píxel; la de un planeta con dueño, apenas teñida de su color
 for(const id of S.pl){const p=P(id),d=Math.hypot(p.x-S.x,p.y-S.y)*cam.z,k=G.known[id],o=p.owner===0?0:k?k.o:-1;
  ctx.strokeStyle=o>=0?rgba(col(o),.3):'rgba(170,190,230,.13)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,d,d*T,0,0,7);ctx.stroke()}
 drawSysVar(S,x,y,r,T,'pre');
 drawObs(S);drawCorpSys(S);
 // salidas de las rutas: una línea que se pierde hacia el sistema vecino
 for(const j of jl){const [jx,jy]=w2s(j.pt.x,j.pt.y),isH=hov&&hov.k==='jp'&&hov.from===S.id&&hov.id===j.id,dx=jx-x,dy=jy-y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,jc=j.w?'#b68cff':'#8cb9ff',L=Math.max(cw,ch)*.4;
  if(NE){const K=8;for(let i=0;i<K;i++){const a0=7+L*i/K,a1=7+L*(i+1)/K;NEON.line(jx+ux*a0,jy+uy*a0,jx+ux*a1,jy+uy*a1,isH?'#ffffff':jc,(isH?.9:.6)*(1-i/K),1,3,j.w?1:2,j.w?7:80,j.w?5:40,a0)}}
  else{const lg=ctx.createLinearGradient(jx,jy,jx+ux*L,jy+uy*L);lg.addColorStop(0,rgba(jc,isH?.8:.45));lg.addColorStop(1,rgba(jc,0));ctx.strokeStyle=lg;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(jx+ux*7,jy+uy*7);ctx.lineTo(jx+ux*L,jy+uy*L);ctx.stroke()}}
 if(NE)NEON.flush(ctx);
 // estrella: corona suave, disco con el borde más intenso y un leve latido
 const dim=!v.known,sc=dim?'#5d6884':st.c,t=performance.now()/1000;
 if(!dim){ctx.save();ctx.globalCompositeOperation='lighter';const cr=r*(4.2+(hi?.15*Math.sin(t*1.1):0));
  g=ctx.createRadialGradient(x,y,r*.8,x,y,cr);g.addColorStop(0,rgba(sc,.55));g.addColorStop(.18,rgba(sc,.2));g.addColorStop(.5,rgba(sc,.05));g.addColorStop(1,rgba(sc,0));ctx.fillStyle=g;ctx.fillRect(x-cr,y-cr,cr*2,cr*2);
  if(T<1){ctx.translate(x,y);ctx.scale(1,.05);g=ctx.createRadialGradient(0,0,0,0,0,r*14);g.addColorStop(0,'rgba(255,255,255,.4)');g.addColorStop(.3,rgba(sc,.12));g.addColorStop(1,rgba(sc,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*14,0,7);ctx.fill()}
  ctx.restore()}
 g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,dim?'#9aa3bb':'#fffdf6');g.addColorStop(.6,dim?'#6b7490':'#fff3d6');g.addColorStop(.88,dim?'#4a5470':sc);g.addColorStop(1,dim?'#363d52':rgba(sc,.9));
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 drawSysVar(S,x,y,r,T,'post');
 // salidas: rombo pequeño y el nombre del destino en texto
 ctx.font='600 11px Oxanium,sans-serif';
 for(const j of jl){const [jx,jy]=w2s(j.pt.x,j.pt.y),isH=hov&&hov.k==='jp'&&hov.from===S.id&&hov.id===j.id,dx=jx-x,dy=jy-y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,jc=j.w?'#b68cff':'#8cb9ff';
  ctx.save();ctx.translate(jx,jy);ctx.rotate(Math.PI/4);const z=isH?6:4.5;ctx.fillStyle='#070c18';ctx.strokeStyle=isH?'#fff':jc;ctx.lineWidth=1.3;ctx.fillRect(-z,-z,2*z,2*z);ctx.strokeRect(-z,-z,2*z,2*z);ctx.restore();
  const nm=(j.w?'Gusano · ':'')+(sysKnown(j.id)?SY(j.id).name:'Sin explorar'),o2=sysKnown(j.id)?sysSum(SY(j.id)).o:-1;
  ctx.textAlign=ux<-.35?'left':ux>.35?'right':'center';label(nm+' ›',jx-ux*12,jy-uy*14+(uy>.35?-2:uy<-.35?11:4),isH?'#fff':o2>=0?col(o2):j.w?'#c9a8ff':'rgba(170,200,250,.85)')}
 ctx.textAlign='center';
 // nombre del sistema sobre el límite
 ctx.save();ctx.font='600 14px Oxanium,sans-serif';if('letterSpacing' in ctx)ctx.letterSpacing='3px';
 label(S.name.toUpperCase()+(v.known?'':' · SIN EXPLORAR'),x,y-R*T-14,oc||'rgba(210,220,245,.85)');
 if('letterSpacing' in ctx)ctx.letterSpacing='0px';ctx.restore()}
// barra con el sistema actual y botón para volver a la galaxia
let sbKey='';
function syncSysBar(){const b=$('#sysbar');if(!b)return;const S=sysV()?camSys():null,k=S?S.id+'|'+sysKnown(S.id):'';if(k===sbKey)return;sbKey=k;b.hidden=!S;
 if(S)b.innerHTML=`<span><b>${S.name}</b> · ${STARS[S.cls].n}${svOf(S)&&sysKnown(S.id)?' · <span style="color:#ffc65a">'+svOf(S).n+'</span>':''} · ${S.pl.length} cuerpo${S.pl.length>1?'s':''}</span><button data-a="galaxy">Vista galáctica</button>`}
function sysNavHTML(p){const S=SY(p.sys);if(!S||!sysKnown(S.id))return '';
 return `${svOf(S)&&sysKnown(S.id)?`<div class="svb" title="${svOf(S).x}"><b>${svOf(S).n}</b><span>${svOf(S).d}</span></div>`:''}<div class="sysnav"><span>Sistema <b>${S.name}</b> · ${STARS[S.cls].n.toLowerCase()}</span><span class="sysb">${S.pl.map(id=>{const q=P(id),k=G.known[id],o=q.owner===0?0:k?k.o:-2;return `<button data-sp="${id}" class="${id===p.id?'on':''}" title="${q.name}">${ROMAN[q.orb]||'·'}${o>=0?`<i style="background:${col(o)}"></i>`:''}</button>`}).join('')}<button data-a="entersys" data-id="${S.id}" title="Ver el sistema en el mapa">◎</button></span></div>${S.ob&&S.ob.length&&sysKnown(S.id)?`<div class="obnav">${S.ob.map((ob,i)=>`<button data-ob="${obKey(S.id,i)}" class="${sel&&sel.k==='o'&&sel.id===obKey(S.id,i)?'on':''}" title="${SOBJ[ob.k].n}${ob.o>=0?' · explotado':' · sin explotar'}">${obIcon(ob.k,18)}<span>${SOBJ[ob.k].n}</span>${ob.o>=0?`<i style="background:${col(ob.o)}"></i>`:''}</button>`).join('')}</div>`:''}`}
// obras y mundos especiales sobre el disco del planeta: anillo por fases, ciudad, vergel, hábitat y megaproyectos
function wcRing(x,y,r,a0,a1,w,c,dash){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.ellipse(x,y,r*1.62,r*.5,-.32,a0,a1);ctx.stroke();ctx.setLineDash([])}
function drawHabitat(x,y,r,front){const a=front?0:Math.PI;ctx.save();if(!front)ctx.globalAlpha*=.6;wcRing(x,y,r,a,a+Math.PI,Math.max(2,r*.22),'#26384f');wcRing(x,y,r,a,a+Math.PI,Math.max(1,r*.07),'#4fd8ef');wcRing(x,y,r*1.06,a,a+Math.PI,Math.max(1,r*.05),'#ffe2a0',[r*.05+1,r*.13+1]);ctx.restore()}
function drawWorld(p,x,y,r){const t=performance.now(),c=p.wc&&WCLS[p.wc].col;
 if(p.wc==='ciudad'){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();ctx.fillStyle='rgba(28,30,48,.62)';ctx.fillRect(x-r,y-r,2*r,2*r);const q=Math.max(2.6,r*.16);
   ctx.strokeStyle='rgba(255,198,90,.34)';ctx.lineWidth=Math.max(.5,r*.025);ctx.beginPath();for(let i=-6;i<=6;i++){ctx.moveTo(x+i*q-r*.3,y-r);ctx.lineTo(x+i*q+r*.3,y+r);ctx.moveTo(x-r,y+i*q);ctx.lineTo(x+r,y+i*q)}ctx.stroke();
   for(let i=0;i<46;i++){const u=((i*73+p.id*31)%97)/97,v=((i*41+p.id*17)%89)/89,k=Math.max(.9,r*(i%7?.045:.085));ctx.fillStyle=i%5?'rgba(255,214,130,.9)':'rgba(140,232,255,.9)';ctx.fillRect(x-r+u*2*r,y-r+v*2*r,k,k)}
   ctx.restore()}
 if(p.wc==='ciudad'||p.wc==='vergel'){ctx.save();ctx.strokeStyle=rgba(c,.75);ctx.shadowColor=c;ctx.shadowBlur=r*.6;ctx.lineWidth=Math.max(1.3,r*.09);ctx.beginPath();ctx.arc(x,y,r+1.5,0,7);ctx.stroke();ctx.restore()}
 if(p.wc==='vergel'&&r>6)for(let i=0;i<7;i++){const a=i*.9+t/9000,q=r*(1.18+.1*Math.sin(t/900+i));ctx.fillStyle=rgba(i%2?'#d8ffb0':'#7be08f',.75);ctx.beginPath();ctx.arc(x+Math.cos(a)*q,y+Math.sin(a)*q,Math.max(.8,r*.045),0,7);ctx.fill()}
 if(p.wc==='habitat')drawHabitat(x,y,r,true);
 const m=p.wk;
 if(m){const cc=WCLS[m.k].col,f=phaseOf(m),R=r*1.34+3,g=.14;ctx.save();ctx.lineWidth=Math.max(1.6,r*.12);
  for(let i=0;i<4;i++){const a=-Math.PI/2+i*Math.PI/2+g/2,b=a+Math.PI/2-g;ctx.strokeStyle=i<f?cc:i===f?rgba(cc,.45+.3*Math.sin(t/300)):'rgba(150,170,205,.25)';ctx.setLineDash(i<f?[]:[3,3]);ctx.beginPath();ctx.arc(x,y,R,a,b);ctx.stroke();
   if(i<f){ctx.setLineDash([]);ctx.lineWidth=1;for(let k=0;k<5;k++){const q=a+(b-a)*k/4;ctx.beginPath();ctx.moveTo(x+Math.cos(q)*(R-r*.12),y+Math.sin(q)*(R-r*.12));ctx.lineTo(x+Math.cos(q)*(R+r*.14),y+Math.sin(q)*(R+r*.14));ctx.stroke()}ctx.lineWidth=Math.max(1.6,r*.12)}}
  ctx.setLineDash([]);for(let i=0;i<3;i++){const a=t/1400+i*2.1;ctx.fillStyle='#fff';ctx.fillRect(x+Math.cos(a)*(R+r*.24)-1,y+Math.sin(a)*(R+r*.24)-1,2,2)}ctx.restore()}}
function draw(){if(!G||!cw)return;if(SYSM!=null){cam.z=sysFit()*sysZ;clampSys()}syncSysBar();const me=col(0),ids=new Set(selIds()),hi=UOPT.fx==='alta',NE=NEON.on();
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#04060e';ctx.fillRect(0,0,cw,ch);NEON.begin();lastDraw=performance.now();
 const SV=sysV(),SS=SV?SY(SYSM):null;
 if(SV)drawSysSky(SS);else drawGalBg();
 if(!SV)galLayer();
 ctx.font='600 12px "IBM Plex Sans",sans-serif';ctx.textAlign='center';
 // rutas de tus naves con una marca por turno
 const poly=(pts,x0,y0)=>{ctx.beginPath();let first=true;if(x0!=null){ctx.moveTo(x0,y0);first=false}for(const q of pts){if(!q){first=true;continue}const [x,y]=w2s(q[0],q[1]);if(first){ctx.moveTo(x,y);first=false}else ctx.lineTo(x,y)}ctx.stroke()};
 for(const s of G.ships){if(s.owner!==0||s.dest==null)continue;const on=ids.has(s.id),r=routeOf(s);if(!r.pts.length)continue;const [a,b]=w2s(...gw(s));
  if(NE){let px=a,py=b,d0=0;for(const q of r.pts.slice(1)){if(!q)continue;const [qx,qy]=w2s(q[0],q[1]);NEON.line(px,py,qx,qy,me,on?.9:.42,on?2.2:1.2,on?6:3,2,46,28,d0);d0+=Math.hypot(qx-px,qy-py);px=qx;py=qy}}
  else{ctx.setLineDash([5,5]);ctx.lineWidth=on?2:1.3;ctx.strokeStyle=rgba(me,on?.95:.38);poly(r.pts.slice(1),a,b);ctx.setLineDash([])}
  ctx.fillStyle=rgba(me,on?1:.5);for(const q of r.ticks.slice(0,-1)){const [x,y]=w2s(q[0],q[1]);ctx.beginPath();ctx.arc(x,y,on?3:2,0,7);ctx.fill()}
  if(on){const d=P(s.dest),A=SV?d:SY(d.sys),[c,e]=w2s(A.x,A.y);label(r.n+' t',c,e-(SV?pr(d):starPx(SY(d.sys)))-12,'#fff')}}
 // move preview
 const mv=movers();
 {const hp=hov&&(hov.k==='p'?P(hov.id):hov.k==='sys'?P(primaryBody(hov.id)):null);
  if(mv.length&&hp&&!mv.every(s=>s.at===hp.id)){const tr=trip(mv,hp),A=SV?hp:SY(hp.sys),[c,e]=w2s(A.x,A.y),cap=mv.length>1?groupCap(mv):null;ctx.strokeStyle=tr.ok?'rgba(255,255,255,.9)':'rgba(255,123,107,.95)';ctx.lineWidth=1.6;ctx.setLineDash([2,4]);
   for(const s of mv){const r=routeOf(s,hp.id,cap);if(r.ok){const [a,b]=w2s(s.x,s.y);poly(r.pts.slice(1),a,b)}}
   ctx.setLineDash([]);label((hov.k==='sys'?hp.name+' · ':'')+tripTxt(tr),c,e-(SV?pr(hp):starPx(SY(hp.sys)))-14,tr.ok?'#fff':'#ff7b6b')}}
 if(SV)drawSysIn();else drawCorps();
 if(SV)for(const id of SS.pl){const p=P(id),[x,y]=w2s(p.x,p.y);if(x<-60||y<-60||x>cw+60||y>ch+60)continue;
  const k=G.known[p.id],disc=p.owner===0||!!k;
  const isSel=sel&&sel.k==='p'&&sel.id===p.id,isHov=hov&&hov.k==='p'&&hov.id===p.id;
  if(!disc){const r=Math.max(3.5,5.5*Math.sqrt(cam.z));
   const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#2b3754');g.addColorStop(1,'#0b1020');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
   ctx.strokeStyle=isSel?'#fff':isHov?'rgba(255,255,255,.65)':'rgba(135,160,210,.42)';ctx.lineWidth=isSel||isHov?1.5:1;ctx.setLineDash([2.5,2.5]);ctx.beginPath();ctx.arc(x,y,r+(isSel||isHov?6:2.5),0,7);ctx.stroke();ctx.setLineDash([]);
   if(cam.z>.72){ctx.font='700 '+Math.max(8,Math.round(r*1.15))+'px Oxanium,sans-serif';ctx.fillStyle='rgba(155,175,215,.7)';ctx.fillText('?',x,y+r*.42)}
   plate(lens==='hab'?p.name+' · ?':p.name,x,y+r+15,isSel?'#d8e2ff':'rgba(160,175,205,.7)',null,isSel)
   continue}
  const r=pr(p),o=p.owner===0?0:k.o,hue=215-p.temp*1.9,hb=hab(p,0),gas=isGas(p),ak=planetArt(p),im=ak&&IMG[ak],rings=(p.feats||[]).includes('anillos');
  if(rings){ctx.save();ctx.translate(x,y);ctx.rotate(-.32);ctx.strokeStyle='rgba(215,225,245,.34)';ctx.lineWidth=Math.max(1,r*.2);ctx.beginPath();ctx.ellipse(0,0,r*1.55,r*.38,0,Math.PI,Math.PI*2);ctx.stroke();ctx.restore()}
  if(p.wc==='habitat')drawHabitat(x,y,r,false);
  if(im&&im.complete&&im.naturalWidth){const d=r*2.227;ctx.drawImage(im,x-d/2,y-d/2,d,d)}
  else{const g=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,`hsl(${hue} 70% 76%)`);g.addColorStop(1,`hsl(${hue} 45% 24%)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
  // luz de la estrella, atmósfera por tipo y luces nocturnas de ciudad en planetas colonizados
  if(hi){const S_=SY(p.sys),[sx_,sy_]=w2s(S_.x,S_.y),ang=Math.atan2(y-sy_,x-sx_),ux=Math.cos(ang),uy=Math.sin(ang),sc_=STARS[S_.cls].c,atC=ATMOS[p.ptype];
   ctx.save();ctx.beginPath();ctx.arc(x,y,r+.5,0,7);ctx.clip();const lg=ctx.createLinearGradient(x-ux*r,y-uy*r,x+ux*r,y+uy*r);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(.45,'rgba(2,4,12,.15)');lg.addColorStop(1,'rgba(2,4,12,.82)');ctx.fillStyle=lg;ctx.fillRect(x-r-1,y-r-1,2*r+2,2*r+2);
   if(o>=0&&p.pop>=20&&r>=7){const nc=Math.min(18,Math.floor(p.pop/18));for(let ci=0;ci<nc;ci++){const ca=ang+(ci%2?1:-1)*(.18+((ci*37)%115)/100),cr=r*(.28+((ci*53)%62)/100),lx=x+Math.cos(ca)*cr,ly=y+Math.sin(ca)*cr;
    ctx.fillStyle=ci%4?'rgba(255,212,130,.75)':'rgba(130,230,255,.7)';ctx.fillRect(lx,ly,Math.max(1,r*.07),Math.max(1,r*.07))}}
   ctx.restore();
   ctx.strokeStyle=rgba(sc_,.55);ctx.lineWidth=Math.max(1,r*.09);ctx.beginPath();ctx.arc(x,y,r+.4,ang+Math.PI-1.25,ang+Math.PI+1.25);ctx.stroke();
   if(atC){ctx.strokeStyle=rgba(atC,.38);ctx.lineWidth=Math.max(1.2,r*.12);ctx.beginPath();ctx.arc(x,y,r+1.2,0,7);ctx.stroke()}}
  if(hasUb(p,'escudo')&&(o===0||G.known[p.id])){const pul=.55+.25*Math.sin(performance.now()*.004+p.id);
   ctx.save();ctx.strokeStyle=rgba('#7be08f',pul);ctx.fillStyle=rgba('#4fd8ef',.07);ctx.lineWidth=1.6;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(x,y,r+5.5,0,7);ctx.fill();ctx.stroke();ctx.restore()}
  if(rings){ctx.save();ctx.translate(x,y);ctx.rotate(-.32);ctx.strokeStyle='rgba(215,225,245,.52)';ctx.lineWidth=Math.max(1,r*.2);ctx.beginPath();ctx.ellipse(0,0,r*1.55,r*.38,0,0,Math.PI);ctx.stroke();ctx.restore()}
  let lc=o>=0?col(o):gas?'#a8b4d0':hb>=.6?'#9fe6b0':'rgba(185,195,220,.8)',lt=p.name;
  if(lens==='pol'){
   if(o>=0){ctx.strokeStyle=col(o);ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke();
    if(p.terra&&o===0){ctx.strokeStyle='#7be08f';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(x,y,r+7.5,0,7);ctx.stroke();ctx.setLineDash([])}
    if(o===0&&p.spec)specGlyph(p.spec,x-r-8,y-r-8);
    else if(p.yard&&(o===0||(k&&k.yard))){ctx.fillStyle=col(o);ctx.fillRect(x-r-9,y-r-9,5,5)}}}
  else if(lens==='trade'){if(o===0){const tn=tradeNet(0),rt=tn.routes.find(r=>r.src===p),hb=tn.hubs.find(h=>h.p===p);
    if(hb){ctx.strokeStyle='#f4c14e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.stroke();lc='#f4c14e';lt+=` · centro +${fmt(hb.v)}`}
    else if(rt){lc=rt.cut?'#ff7b6b':rt.hub?'rgba(220,228,245,.9)':'#8d97b0';lt+=rt.cut?' · cortada':rt.hub?` · +${rt.v.toFixed(1)}`:' · sin red'}}else lc='rgba(145,155,180,.45)'}
  else if(lens==='hab'){const hc=gas?'#5d6882':habCol(hb);ctx.strokeStyle=hc;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke();lc=hc;lt+=gas?' · gas':' · '+Math.round(hb*100)+'%'}
  else if(lens==='dip'){const dc=o===0?col(0):o>0?(G.dip[o].met?(G.dip[o].state==='war'?'#ff6b5b':sameFed(0,o)?'#7fa8ff':'#7be08f'):'#6d7894'):'#434d68';
   if(o>=0){ctx.strokeStyle=dc;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke()}lc=dc}
  else if(lens==='feat'){const kf=knownFeats(p),hf=hiddenFeats(p),wp=wormPair(p.id),badF=kf.find(x=>PFEATS[x].bad);
   if(surfKnown(p)){const d=r+12;ctx.lineWidth=1.5;ctx.strokeStyle='#05070f';if(p.bio){ctx.fillStyle=BIOS[p.bio].col;ctx.beginPath();ctx.arc(x+d*.72,y-d*.72,4.5,0,7);ctx.fill();ctx.stroke()}if((p.obs||[]).length){ctx.fillStyle='#ff7b6b';ctx.fillRect(x-d*.72-4,y-d*.72-4,8,8);ctx.strokeRect(x-d*.72-4,y-d*.72-4,8,8)}}
   const fc=wp!=null?'#b68cff':badF?'#ff7b6b':kf.length?'#7be08f':hf.length?'#f4c14e':null;
   if(fc){ctx.strokeStyle=fc;ctx.lineWidth=2.5;if(hf.length&&!kf.length&&wp==null)ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.stroke();ctx.setLineDash([]);lc=fc;
    if(kf.length)lt+=' · '+PFEATS[badF||kf[0]].n+(kf.length>1?' +':'');else if(wp!=null)lt+=' · gusano';else if(hf.length)lt+=' · ?'}else lc='rgba(145,155,180,.55)'}
  else{if(!gas&&p.dOre>0){const w=1+Math.min(6,p.dOre/350);ctx.strokeStyle=RESC.ore;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r+3+w/2,0,7);ctx.stroke()}lc='rgba(220,228,245,.85)'}
  if(G.pirates&&G.pirates.base===p.id&&G.ships.some(s=>s.type==='pbase'&&s.at===p.id)&&G.known[p.id]){ctx.strokeStyle=col(PIR);ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(x,y,r+14,0,7);ctx.stroke();ctx.setLineDash([]);ctx.font='700 11px "IBM Plex Sans",sans-serif';label('Base pirata',x,y-r-19,col(PIR))}
  if(G.crisis&&G.crisis.active&&G.crisis.p===p.id){ctx.strokeStyle=col(CRI);ctx.lineWidth=2.5;ctx.setLineDash([6,3]);ctx.beginPath();ctx.arc(x,y,r+16,0,7);ctx.stroke();ctx.setLineDash([]);ctx.font='700 11.5px "IBM Plex Sans",sans-serif';label('Nexo de la Crisis',x,y-r-21,col(CRI))}
  if(o>=0&&(o===0||inR.has(p.id))&&besieged(p)){ctx.strokeStyle='#ff5a4a';ctx.lineWidth=2;ctx.setLineDash([2,4]);ctx.beginPath();ctx.arc(x,y,r+8,0,7);ctx.stroke();ctx.setLineDash([])}
  if(p.gb&&(o===0||p.gb.o===0||inR.has(p.id))){const ph=(performance.now()/600)%1;ctx.strokeStyle=rgba(col(p.gb.o),.9-.6*ph);ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+6+ph*10,0,7);ctx.stroke();ctx.font='700 11px "IBM Plex Sans",sans-serif';label('Combate terrestre',x,y-r-14,'#ffb347')}
  if(p.wc||p.wk)drawWorld(p,x,y,r);
  if(typeof LEG_FEATS!=='undefined'&&(p.feats||[]).some(fk=>LEG_FEATS.has(fk))){ctx.save();ctx.strokeStyle='#f4c14e';ctx.lineWidth=2;ctx.shadowColor='#f4c14e';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(x,y,r+8.5,0,7);ctx.stroke();ctx.fillStyle='#f4c14e';ctx.font='700 11px Oxanium,sans-serif';ctx.fillText('★',x+r+8,y-r-4);ctx.restore()}
  if(isSel||isHov){ctx.save();const rr=r+11,a0=isSel?(performance.now()/2400)%(Math.PI*2):0;
   ctx.strokeStyle=isSel?col(0):'rgba(255,255,255,.55)';ctx.lineWidth=isSel?2:1.4;
   for(let q=0;q<4;q++){const a=a0+q*Math.PI/2;ctx.beginPath();ctx.arc(x,y,rr,a-.38,a+.38);ctx.stroke()}
   if(isSel){ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1;for(let q=0;q<4;q++){const a=a0+q*Math.PI/2;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(rr+2),y+Math.sin(a)*(rr+2));ctx.lineTo(x+Math.cos(a)*(rr+6),y+Math.sin(a)*(rr+6));ctx.stroke()}}
   ctx.restore()}
  plate(lt,x,y+r+15,lc,o>=0?col(o):null,isSel||isHov);if(lens==='res'&&!gas)resRow(x,y+r+36,[['ore',p.dOre]])}
 // fleets as stacks
 stacks=[];lastPos.clear();const gk=glideK(),gm=new Map(),staDraw=[];
 for(const s of G.ships){if(!visS.has(s.id))continue;if(SV&&!inSysV(s,gk))continue;if(isSta(s)){if(SV)staDraw.push(s);continue}const sy=shSys(s),anc=!SV&&sy!=null?'S'+sy:SV&&s.at!=null?'p'+s.at:null;const key=(anc||Math.round(s.x)+','+Math.round(s.y))+'|'+s.owner+'|'+(s.fl!=null&&!s.jn?'f'+s.fl:s.grp||0);if(!gm.has(key)){const g=[];g.anc=anc;gm.set(key,g)}gm.get(key).push(s)}
 const oi={},on_={},fo={},sc=Math.min(1.15,Math.max(.62,.45+cam.z*.45));for(const arr of gm.values())if(arr.anc)on_[arr.anc]=(on_[arr.anc]|0)+1;ctx.font='700 10px "IBM Plex Sans",sans-serif';
 // estaciones: hexágono abajo a la izquierda del planeta, con un punto por nivel
 for(const s of staDraw){const p=P(s.at),[px,py]=w2s(p.x,p.y),rr=pr(p)+9*sc,x=px-rr*.75,y=py+rr*.75,c_=col(s.owner);
  ctx.save();ctx.translate(x,y);ctx.scale(sc*1.15,sc*1.15);ctx.fillStyle='#0a1020';ctx.strokeStyle=c_;ctx.lineWidth=2;ctx.fill(SP.est);ctx.stroke(SP.est);
  ctx.fillStyle=c_;for(let i=0;i<(s.slv||1);i++){ctx.beginPath();ctx.arc(-3.2+i*3.2,0,1.3,0,7);ctx.fill()}ctx.restore();
  if(s.hp<s.mhp*.99){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-9,y+10*sc,18,3);ctx.fillStyle=s.hp<s.mhp*.4?'#ff7b6b':'#7be08f';ctx.fillRect(x-9,y+10*sc,18*s.hp/s.mhp,3)}}
 for(const arr of gm.values()){const s0=arr[0],best=arr.slice().sort((a,b)=>T[b.type].hp-T[a.type].hp)[0];let x,y,a=0;
  if(arr.anc){const A=arr.anc[0]==='p'?P(+arr.anc.slice(1)):SY(+arr.anc.slice(1)),i=oi[arr.anc]=(oi[arr.anc]??-1)+1,[px,py]=w2s(A.x,A.y),rr=(arr.anc[0]==='p'?pr(A):starPx(A)+6)+11*sc+5,an=-Math.PI/4+i*Math.min(1.15,2*Math.PI/on_[arr.anc]);x=px+Math.cos(an)*rr;y=py+Math.sin(an)*rr}
  else{[x,y]=w2s(s0.x,s0.y);const fk=Math.round(s0.x/6)+','+Math.round(s0.y/6),j=fo[fk]=(fo[fk]??-1)+1;if(j){const aj=j*2.1;x+=Math.cos(aj)*16*sc*Math.ceil(j/3);y+=Math.sin(aj)*16*sc*Math.ceil(j/3)}}
  const [wx,wy]=s2w(x,y);for(const s of arr)lastPos.set(s.id,[wx,wy]);
  const fr=gk<1&&glide.from.get(s0.id);if(fr){const wp=(MPATH.get(s0.id)||[]).filter(Boolean),pts=[[fr[0],fr[1]],...wp.slice(0,-1),[wx,wy]],q=lerpPath(pts,gk);[x,y]=w2s(q[0],q[1]);
   const q2=lerpPath(pts,Math.min(1,gk+.02)),dx_=q2[0]-q[0],dy_=q2[1]-q[1];if(Math.hypot(dx_,dy_)>1e-4)a=Math.atan2(dy_*tlt(),dx_)}
  const dsh=arr.find(s=>s.dest!=null);
  if(!fr&&dsh){const nx=routeOf(dsh).pts.find(q=>q&&Math.hypot(q[0]-dsh.x,q[1]-dsh.y)>.3);if(nx)a=Math.atan2((nx[1]-dsh.y)*tlt(),nx[0]-dsh.x)}
  else if(!fr&&s0.ang!=null)a=Math.atan2(Math.sin(s0.ang)*tlt(),Math.cos(s0.ang));
  const on=arr.some(s=>ids.has(s.id));
  const c_=col(s0.owner),spImg=tintedShip(best.type,c_,s0.owner);
  ctx.save();ctx.translate(x,y);
  if(on){ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,15*sc,0,7);ctx.stroke()}
  ctx.rotate(a);
  if(UOPT.fx==='alta'&&(dsh||fr)&&!isSta(best)){
   const fl=(SHIPSZ[best.type]||30)*sc*.42,tm=performance.now()*.012,pul=.85+.2*Math.sin(tm+s0.id);
   const eg=ctx.createLinearGradient(-fl*.4,0,-fl*2.4*pul,0);eg.addColorStop(0,'rgba(255,255,255,.9)');eg.addColorStop(.35,rgba(c_,.75));eg.addColorStop(1,'rgba(0,0,0,0)');
   ctx.fillStyle=eg;ctx.beginPath();ctx.moveTo(-fl*.35,-fl*.24);ctx.lineTo(-fl*2.4*pul,0);ctx.lineTo(-fl*.35,fl*.24);ctx.closePath();ctx.fill();
   for(let k=0;k<3;k++){const ph=((tm*.18+k*.33+s0.id*.17)%1),px=-fl*(.6+ph*2.1),py=Math.sin(k*2.4+s0.id)*fl*.18;
    ctx.fillStyle=rgba(c_,(1-ph)*.75);ctx.beginPath();ctx.arc(px,py,Math.max(.8,(1.6-ph)*sc),0,7);ctx.fill()}}
  if(spImg){const q=shipSprite(best.type,c_,s0.owner,(SHIPSZ[best.type]||30)*sc);ctx.drawImage(q.c,-q.s/2,-q.s/2,q.s,q.s)}
  else{ctx.scale(sc,sc);ctx.fillStyle=c_;ctx.fill(SP[best.type]);ctx.lineWidth=1.3/sc;ctx.strokeStyle='rgba(4,6,14,.95)';ctx.stroke(SP[best.type])}
  ctx.restore();
  if(arr.length>1){const bx=x+11*sc,by=y-10*sc;ctx.fillStyle='#04060e';ctx.beginPath();ctx.arc(bx,by,7.5,0,7);ctx.fill();ctx.strokeStyle=col(s0.owner);ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(arr.length,bx,by+.5);ctx.textBaseline='alphabetic'}
  // etiqueta de clase bajo la flota: qué naves son y si son de guerra, tropas o civiles
  if(SV||on||cam.z>=1.1){const ct=compTxt(arr),fN=arr[0].fl!=null&&!arr[0].jn?fltOf(arr[0].fl):null;ctx.font='700 9.5px "IBM Plex Sans",sans-serif';const tw=ctx.measureText(ct.t).width+8,tx=x+(arr.length>1?20:14)*sc,ty=y+(arr.length>1?4:0);
   ctx.fillStyle='rgba(4,8,18,.82)';ctx.fillRect(tx,ty-6,tw,12);ctx.fillStyle=ROLEC[ct.r];ctx.fillRect(tx,ty-6,2,12);ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(ct.t,tx+5,ty+.5);if(fN){ctx.textBaseline='alphabetic';ctx.font='700 11px "IBM Plex Sans",sans-serif';label(tr(fN.n),tx+tw+5,ty+4,'#e8f4ff')}ctx.textBaseline='alphabetic';ctx.font='700 10px "IBM Plex Sans",sans-serif'}
  if(arr.some(s=>s.adm)){ctx.font='700 11px "IBM Plex Sans",sans-serif';ctx.textAlign='center';label('★',x-11*sc,y-9*sc,'#f4c14e');ctx.font='700 10px "IBM Plex Sans",sans-serif'}
  stacks.push({x,y,ids:arr.map(s=>s.id),owner:s0.owner})}
 if(hi){if(SS){const [sx,sy]=w2s(SS.x,SS.y);glow(sx,sy,sunR(SS)*6,STARS[SS.cls].c,.3)}
  for(const f of fxList){const [x,y]=w2s(f.x,f.y);glow(x,y,60,f.c1,.35)}}
 if(NE)NEON.flush(ctx);
 drawFx();
 if(hi&&SV)drawVignette();
}
// animación ambiental (destellos, rutas, selección) a ~20 fps cuando los efectos están en alto
let ambT=0;(function amb(t){requestAnimationFrame(amb);if(UOPT.fx!=='alta'||!G||document.hidden||t-ambT<50||performance.now()-lastDraw<45)return;ambT=t;if(document.querySelector('.ov:not([hidden])'))return;draw()})(0);
function hit(sx,sy){let b=null,bd=15;for(const t of stacks){const d=Math.hypot(t.x-sx,t.y-sy);if(d<bd){bd=d;b={k:'st',t}}}if(b)return b;
 if(!sysV()){bd=20;for(const S of G.sys){const [x,y]=w2s(S.x,S.y),d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;b={k:'sys',id:S.id}}}return b}
 bd=20;for(const id of SY(SYSM).pl){const p=P(id),[x,y]=w2s(p.x,p.y),d=Math.hypot(x-sx,y-sy)-pr(p);if(d<bd){bd=d;b={k:'p',id:p.id}}}if(b)return b;
 {const S=SY(SYSM),u=obU();if(S.ob&&sysKnown(S.id)){bd=u*2+8;S.ob.forEach((ob,i)=>{const q=obPos(S,ob),[x,y]=w2s(q.x,q.y),d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;b={k:'ob',id:obKey(S.id,i)}}});if(b)return b}}
 bd=13;for(const S of [SY(SYSM)]){const [cx,cy]=w2s(S.x,S.y);
  if(Math.hypot(cx-sx,cy-sy)<Math.max(9,sunR(S)))return{k:'sys',id:S.id};
  for(const j of jumpList(S.id)){const [x,y]=w2s(j.pt.x,j.pt.y),d=Math.hypot(x-sx,y-sy);if(d<bd){bd=d;b={k:'jp',from:S.id,id:j.id}}}}
 if(!b){const q=corpHit(sx,sy);if(q)return q}
 if(!b&&ruinHit(sx,sy))return{k:'ruin',id:SYSM};
 return b}
const hKey=h=>!h?'':h.k==='st'?'st'+h.t.ids.join():h.k+(h.from??'')+'|'+h.id;
function selectHit(h){view='sel';if(h.k==='p'){sel={k:'p',id:h.id};return}if(h.k==='ob'){sel={k:'o',id:h.id};return}
 const ids=h.t.ids,cur=selIds(),same=cur.length===ids.length&&ids.every(i=>cur.includes(i));
 if(ids.length>1&&same&&sel.k==='g')sel={k:'s',id:ids[0]};
 else if(ids.length>1&&sel&&sel.k==='s'&&ids.includes(sel.id)){const n=ids.indexOf(sel.id)+1;sel=n<ids.length?{k:'s',id:ids[n]}:{k:'g',ids}}
 else sel=ids.length===1?{k:'s',id:ids[0]}:{k:'g',ids}}
function tap(x,y,btn){closeCtx();const h=hit(x,y),mv=movers();
 if(h&&h.k==='sys'){const S=SY(h.id),pb=primaryBody(h.id),sk=sysKnown(S.id);
  if(mv.length&&!mv.every(s=>s.at===pb)){if(btn===2){orderMove(mv,pb);render()}else openCtxSys(x,y,h.id);return}
  if(btn===2)return;if(sk&&!sysV())openSys(S.id);sel={k:'p',id:pb};view='sel';render();return}
 if(h&&h.k==='jp'){if(btn===2&&mv.length){orderMove(mv,primaryBody(h.id));render();return}openSys(h.id,true);return}
 if(h&&h.k==='corp'){if(btn===2)return;corpShow(h.id);return}
 if(h&&h.k==='ruin'){if(btn===2)return;view='log';logTab='pre';render();return}
 if(h&&h.k==='ob'){if(btn===2)return;selectHit(h);render();return}
 if(h&&h.k==='p'&&mv.length&&!mv.every(s=>s.at===h.id)){if(btn===2){orderMove(mv,h.id);render()}else openCtx(x,y,h.id);return}
 if(btn===2)return;
 if(!h){sel=null;if(view==='sel')view=null;render();return}
 selectHit(h);if(mobile())outl=false;render()}
function tipFor(h){if(!h)return '';
 if(h.k==='corp')return corpTip(h);
 if(h.k==='ruin')return `<b>La ruina precursora</b><br><span style="color:${precC().col}">${precC().n}</span><br><span style="color:var(--dim)">Clic: abrir su historia</span>`;
 if(h.k==='ob'){const S=SY(Math.floor(h.id/10)),ob=S.ob[h.id%10];return `<b>${SOBJ[ob.k].n}</b><br><span style="color:var(--dim)">${ob.o>=0?(ob.o===0?'Tu estación de extracción':'Estación de '+emp(ob.o)):'Sin explotar'} · ${yTxt(obYield(ob.o>=0?ob.o:0,ob.k))}/t</span>`}
 if(h.k==='sys'){const S=SY(h.id),v=sysSum(S),mv=movers();
  if(!v.known)return `<b>Sistema sin explorar (?)</b><br><span style="color:var(--dim)">Fuera del alcance de tus sensores.<br>${mv.length?'Clic: elegir destino · clic derecho: mover':'Envía un explorador para cartografiarlo.'}</span>`;
  return `<b>${S.name}</b>${svOf(S)?`<br><span style="color:#ffc65a">${svOf(S).n} · ${svOf(S).d}</span>`:''}<br><span style="color:var(--dim)">${STARS[S.cls].n} · ${S.pl.length} cuerpo${S.pl.length>1?'s':''}</span><br>${S.pl.map(id=>{const p=P(id),k=G.known[id],o=p.owner===0?0:k?k.o:-1;return dot(o)+p.name+(isGas(p)?' · gas':'')}).join('<br>')}<br><span class="${mv.length?'good':''}" style="${mv.length?'':'color:var(--dim)'}">${mv.length?'Clic: elegir destino · clic derecho: mover':sysV()?'Clic: seleccionar':'Clic: abrir el sistema'}</span>`}
 if(h.k==='jp'){const w=wormOf(h.from)===h.id;return `<b>${w?'Agujero de gusano':'Punto de salto'}</b><br>Hacia ${sysKnown(h.id)?SY(h.id).name:'un sistema sin explorar'}<br><span style="color:var(--dim)">Clic: ir a ese sistema${movers().length?' · clic derecho: enviar':''}</span>`}
 if(h.k==='st'){const ss=h.t.ids.map(id=>G.ships.find(s=>s.id===id)).filter(Boolean),o=h.t.owner;return `<b>${ss.length>1?'Flota de '+ss.length+' naves':o===0?ss[0].name:T[ss[0].type].n}</b><br>${dot(o)}${o===0?'Tuya':emp(o)}<br><span style="color:var(--dim)">${[...new Set(ss.map(s=>T[s.type].n))].join(', ')}</span>`}
 const p=P(h.id),k=G.known[p.id];
 if(p.owner!==0&&!k){let t=`<b>${p.name}</b> <span style="color:var(--dim)">· Sin explorar</span><br><span style="color:var(--dim)">Envía un explorador o nave cerca para descubrir si es habitable y sus recursos.</span>`;
  const mv=movers();if(mv.length&&!mv.every(s=>s.at===p.id)){const tr=trip(mv,p);t+=`<br><span class="${tr.ok?'good':'bad'}">Clic derecho: mover · ${tripTxt(tr)}</span>`}
  return t}
 const o=p.owner===0?0:k.o,hb=Math.round(hab(p,0)*100),pt=PTYPES[p.ptype],kf=knownFeats(p);
 let t=`<b>${p.name}</b> <span style="color:var(--dim)">· ${pt.n}</span>${p.wc?`<br><span style="color:${WCLS[p.wc].col}">${WCLS[p.wc].n}</span>`:''}<br>${dot(o)}${isGas(p)?'No habitable':o<0?'Libre':emp(o)}`;
 if(!isGas(p))t+=`<br>${p.temp}° · habitable para ti <span class="${hb>=60?'good':hb<25?'bad':'warn'}">${hb} %</span>`;
 if(p.owner===0&&p.spec)t+=`<br><span style="color:${SPECS[p.spec].col}">Enfoque: ${SPECS[p.spec].n}</span>`;
 if(kf.length)t+=`<br><span style="color:var(--dim)">${kf.map(x=>PFEATS[x].n).join(' · ')}</span>`;
 if(k&&k.o>=0)t+=`<br>${k.pop}k habitantes · defensas ${k.def}`;
 const mv=movers();if(mv.length&&!mv.every(s=>s.at===p.id)){const tr=trip(mv,p);t+=`<br><span class="${tr.ok?'good':'bad'}">Clic derecho: mover · ${tripTxt(tr)}</span>`}
 return t}
function showTip(x,y){const t=$('#tip');const html=tipFor(hov);if(!html||!$('#ctx').hidden){t.hidden=true;return}t.innerHTML=html;t.hidden=false;const w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.min(cw-w-8,x+16)+'px';t.style.top=Math.min(ch-h-8,y+16)+'px'}
let zAcc=1;
function zoomAt(sx,sy,f){
 if(SYSM!=null){const nz=sysZ*f;if(nz<.8&&sysZ<=.8)return;sysZ=Math.max(.8,Math.min(3.2,nz));const fit=sysFit();const [wx,wy]=s2w(sx,sy);cam.z=fit*sysZ;cam.x=wx-(sx-cw/2)/cam.z;cam.y=wy-(sy-ch/2)/(cam.z*tlt());clampSys();closeCtx();qDraw();return}
 // en la galaxia, seguir acercando sobre una estrella abre su sistema
 if(f>1&&cam.z>=ZGAL*.999)return;
 zAcc=1;const [wx,wy]=s2w(sx,sy);cam.z=Math.min(ZGAL,Math.max(.3,cam.z*f));cam.x=wx-(sx-cw/2)/cam.z;cam.y=wy-(sy-ch/2)/(cam.z*tlt());closeCtx();qDraw()}
// dentro de un sistema la cámara no se aleja de la estrella
function clampSys(){if(SYSM==null)return;const S=SY(SYSM),m=RJ*.9;cam.x=Math.max(S.x-m,Math.min(S.x+m,cam.x));cam.y=Math.max(S.y-m,Math.min(S.y+m,cam.y))}
const ptr=new Map();let drag=null,pinch=null;
const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const pd=()=>{const [a,b]=[...ptr.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y)||1,x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
cv.addEventListener('pointerdown',e=>{if(!G)return;cv.setPointerCapture(e.pointerId);const q=pos(e);ptr.set(e.pointerId,q);$('#tip').hidden=true;
 if(ptr.size===1)drag={x:q.x,y:q.y,cx:cam.x,cy:cam.y,moved:false,btn:e.button};else{drag=null;pinch=pd()}});
cv.addEventListener('pointermove',e=>{if(!G)return;const q=pos(e);
 if(!ptr.has(e.pointerId)){if(e.pointerType==='mouse'){const h=hit(q.x,q.y),ch_=hKey(h)!==hKey(hov);hov=h;if(ch_)qDraw();showTip(q.x,q.y)}return}
 ptr.set(e.pointerId,q);
 if(ptr.size===2&&pinch){const n=pd();zoomAt(n.x,n.y,n.d/pinch.d);pinch=n;return}
 if(drag&&drag.btn===0){const dx=q.x-drag.x,dy=q.y-drag.y;if(Math.hypot(dx,dy)>6&&!drag.moved){drag.moved=true;closeCtx();cv.style.cursor='grabbing'}if(drag.moved){cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/(cam.z*tlt());clampSys();qDraw()}}});
const up=e=>{if(!ptr.has(e.pointerId))return;const q=pos(e);if(e.type==='pointerup'&&drag&&!drag.moved&&ptr.size===1)tap(q.x,q.y,e.button);ptr.delete(e.pointerId);if(ptr.size<2)pinch=null;drag=null;cv.style.cursor=''};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerleave',()=>{if(hov){hov=null;draw()}$('#tip').hidden=true});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();const q=pos(e);zoomAt(q.x,q.y,Math.exp(-e.deltaY*.0015))},{passive:false});
const ro=new ResizeObserver(()=>{const r=wrap.getBoundingClientRect();cw=r.width;ch=r.height;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);draw();drawMini()});ro.observe(wrap);

/* ---------- minimap ---------- */
const mini=$('#mini'),mctx=mini.getContext('2d');
function drawMini(){if(!G||mini.offsetParent===null)return;const w=mini.clientWidth,h=mini.clientHeight;if(!w)return;
 if(mini.width!==Math.round(w*dpr)){mini.width=Math.round(w*dpr);mini.height=Math.round(h*dpr)}
 mctx.setTransform(dpr,0,0,dpr,0,0);const k=w/W;mctx.fillStyle='#050811';mctx.fillRect(0,0,w,h);
 ensureSens();mctx.globalAlpha=.08;mctx.drawImage(scv,senB[0]*k,senB[1]*k,senB[2]*k,senB[3]*k);mctx.globalAlpha=1;
 for(const S of G.sys){const v=sysSum(S);mctx.fillStyle=v.o>=0?col(v.o):v.known?'#8d97b0':'#3a4460';mctx.beginPath();mctx.arc(S.x*k,S.y*k,v.o>=0?3:1.9,0,7);mctx.fill()}
 const vw=cw/cam.z*k,vh=ch/(cam.z*tlt())*k;mctx.strokeStyle='rgba(255,255,255,.75)';mctx.lineWidth=1;mctx.strokeRect(cam.x*k-vw/2,cam.y*k-vh/2,vw,vh)}
let mdrag=false;const mjump=e=>{if(SYSM!=null){SYSM=null;cam.z=Math.min(cam.z,1.1)}const r=mini.getBoundingClientRect();cam.x=(e.clientX-r.left)/r.width*W;cam.y=(e.clientY-r.top)/r.height*H;closeCtx();draw();drawMini()};
mini.addEventListener('pointerdown',e=>{if(!G)return;mdrag=true;mini.setPointerCapture(e.pointerId);mjump(e)});
mini.addEventListener('pointermove',e=>{if(mdrag)mjump(e)});
mini.addEventListener('pointerup',()=>mdrag=false);mini.addEventListener('pointercancel',()=>mdrag=false);

/* ---------- estadísticas y gráficas ---------- */
const STM=[['sc','Puntuación'],['pl','Planetas'],['pop','Población (k)'],['fl','Poder militar'],['sci','Niveles de ciencia']];
const DASH=['','7 4','2 4','10 4 2 4','4 3','1 3'];
let stK='sc',stFin=false;
const stIds=()=>G.f.filter(f=>stFin||f.id===0||G.dip[f.id].met).map(f=>f.id);
const stName=o=>o===0?'Tú':RC(o).n;
const lastV=(o,k)=>{const a=G.hist.d[o][k];for(let i=a.length-1;i>=0;i--)if(a[i]!=null)return a[i];return 0};
const deadT=o=>{const a=G.hist.d[o].sc;if(a[a.length-1]!=null)return null;for(let i=a.length-1;i>=0;i--)if(a[i]!=null)return G.hist.t[i+1]||G.turn;return G.hist.t[0]};
const swatch=o=>`<svg width="26" height="10" aria-hidden="true" style="flex:none"><line x1="1" y1="5" x2="25" y2="5" stroke="${col(o)}" stroke-width="${o===0?3:2}" stroke-dasharray="${DASH[o]}" stroke-linecap="round"/></svg>`;
function statsHTML(){const ids=stIds().sort((a,b)=>lastV(b,'sc')-lastV(a,'sc')),S=G.stats;
 const sum=[['Turnos',G.turn-1],['Naves enemigas destruidas',S.kills||0],['Planetas conquistados',S.conq||0],['Sucesos resueltos',S.ev||0],['Objetivos cumplidos',S.mis||0],['Paces firmadas',S.peace||0]];
 return `<div class="kv sumk">${sum.map(([n,v])=>`<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>
 <h3>Clasificación${stFin?' final':''}</h3><div class="stt"><table><thead><tr><th>Imperio</th>${STM.map(([,n])=>`<th>${n}</th>`).join('')}</tr></thead><tbody>${ids.map(o=>{const dt=deadT(o);return `<tr${o===0?' class="me"':''}><td><span class="stn">${swatch(o)}<span>${o===0?'<b>'+emp(0)+'</b>':emp(o)}${dt?`<small>eliminado en el turno ${dt}</small>`:''}</span></span></td>${STM.map(([k])=>`<td>${fmt(lastV(o,k))}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>
 ${stFin?'':'<p class="note">Solo aparecen los imperios con los que has contactado.</p>'}
 <h3>Evolución turno a turno</h3><div class="seg sttab" role="tablist">${STM.map(([k,n])=>`<button role="tab" data-st="${k}" aria-pressed="${stK===k}">${n}</button>`).join('')}</div>
 <div class="stlg">${ids.map(o=>`<span>${swatch(o)}${stName(o)}</span>`).join('')}</div>
 <div class="stch" aria-label="Gráfica de la partida"></div>
 <h3>Momentos clave</h3><ol class="moms">${(G.moments||[]).slice().reverse().map(m=>`<li class="${m.c}"><small>T${m.t}</small>${m.m}</li>`).join('')||'<li>Aún no ha pasado nada destacable.</li>'}</ol>`}
function niceMax(v){const raw=v/4,p=10**Math.floor(Math.log10(raw)),st=[1,2,2.5,5,10].map(x=>x*p).find(x=>x>=raw);return{step:st,max:Math.ceil(v/st)*st}}
function drawStat(){const box=document.querySelector('.ov:not([hidden]) .stch');if(!box||!G.hist)return;
 const w=Math.max(280,box.clientWidth),hh=w<520?230:290,m={l:46,r:w<520?64:84,t:14,b:28},iw=w-m.l-m.r,ih=hh-m.t-m.b,Hs=G.hist,n=Hs.t.length,ids=stIds().sort((a,b)=>(a===0)-(b===0));
 let mx=1;for(const o of ids)for(const v of Hs.d[o][stK])if(v!=null&&v>mx)mx=v;const nm=niceMax(mx);
 const X=i=>m.l+(n<2?iw/2:i/(n-1)*iw),Y=v=>m.t+ih-v/nm.max*ih;
 let g='';for(let v=0;v<=nm.max+1e-9;v+=nm.step){const y=Y(v);g+=`<line x1="${m.l}" x2="${m.l+iw}" y1="${y}" y2="${y}" class="${v?'gl':'bl'}"/><text x="${m.l-8}" y="${y+4}" text-anchor="end">${fmt(v)}</text>`}
 const xs=Math.max(1,Math.ceil((n-1)/(w<520?4:7)));for(let i=0;i<n;i+=xs)g+=`<text x="${X(i)}" y="${hh-8}" text-anchor="middle">T${Hs.t[i]}</text>`;
 let ln='';const ends=[];
 for(const o of ids){const a=Hs.d[o][stK];let d='',pen=false,li=-1;a.forEach((v,i)=>{if(v==null){pen=false;return}d+=(pen?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1);pen=true;li=i});
  if(!d)continue;ln+=`<path d="${d}" fill="none" stroke="${col(o)}" stroke-width="${o===0?2.75:2}" stroke-dasharray="${DASH[o]}" stroke-linejoin="round" stroke-linecap="round"/>`;
  ends.push({o,x:X(li),y:Y(a[li]),dead:li<n-1})}
 ends.sort((a,b)=>a.y-b.y);for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<14)ends[i].y=ends[i-1].y+14;
 const ov=ends.length?ends[ends.length-1].y-(m.t+ih):0;if(ov>0)for(const e of ends)e.y-=ov;
 const lb=ends.map(e=>`<circle cx="${e.x}" cy="${Y(lastV(e.o,stK))}" r="${e.dead?3:3.5}" fill="${e.dead?'#0c1222':col(e.o)}" stroke="${e.dead?col(e.o):'#0c1222'}" stroke-width="2"/>${e.dead?'':`<text x="${m.l+iw+8}" y="${e.y+4}" class="el">${stName(e.o)}</text>`}`).join('');
 box.innerHTML=`<svg width="${w}" height="${hh}" role="img" aria-label="${STM.find(x=>x[0]===stK)[1]} de cada imperio por turno">${g}${ln}${lb}<g class="xh" visibility="hidden"><line y1="${m.t}" y2="${m.t+ih}"/></g><rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="sttip glass" hidden></div>`;
 const svg=box.querySelector('svg'),xh=svg.querySelector('.xh'),tip=box.querySelector('.sttip');
 const hide=()=>{xh.setAttribute('visibility','hidden');tip.hidden=true};
 svg.addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect(),px=e.clientX-r.left;if(px<m.l-6||px>m.l+iw+6||n<1)return hide();
  const i=Math.max(0,Math.min(n-1,Math.round((px-m.l)/iw*(n-1)))),x=X(i),vals=ids.map(o=>({o,v:Hs.d[o][stK][i]})).filter(q=>q.v!=null).sort((a,b)=>b.v-a.v);
  xh.setAttribute('visibility','visible');xh.innerHTML=`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t+ih}"/>`+vals.map(q=>`<circle cx="${x}" cy="${Y(q.v)}" r="4" fill="${col(q.o)}" stroke="#0c1222" stroke-width="2"/>`).join('');
  tip.innerHTML=`<b>Turno ${Hs.t[i]}</b>`+vals.map(q=>`<div>${swatch(q.o)}<span>${stName(q.o)}</span><b>${fmt(q.v)}</b></div>`).join('');tip.hidden=false;
  const tw=tip.offsetWidth;tip.style.left=(x+14+tw>w?x-14-tw:x+14)+'px';tip.style.top=m.t+'px'});
 svg.addEventListener('pointerleave',hide)}
function openStats(){stFin=!!G.over;$('#statb').innerHTML=statsHTML();$('#statc').hidden=false;drawStat()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;stK=b.dataset.st;b.parentNode.querySelectorAll('[data-st]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawStat()});
addEventListener('resize',()=>{if(G)drawStat()});

