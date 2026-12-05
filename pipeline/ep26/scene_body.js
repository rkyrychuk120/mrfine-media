// ---------- ep26: tree well (snowy mountain side view, X-ray scan of the hidden hole, head-first fall, friend chat 'delivered', certificate punchline) ----------
const HERO={skin:'#E2A77E',hair:'#4A2E1E',top:'#D8433C',pants:'#2D3550',shoe:'#3A3F4A',hairStyle:'full',hat:'#F6C945',hatBand:'#E0AE2A'};
const MIA={skin:'#C98D63',hair:'#2B1D18',top:'#2BA39A',pants:'#4A3B5C',shoe:'#3A3F4A',hairStyle:'wavy',hat:'#8E5BC2',hatBand:'#7444A8'};
const HS=0.9, SA=Math.atan(0.17)*180/Math.PI;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
let GOOD=0, XR=1, SCAN=-1, LID=0, FILL=0, CRACK=0;
function gy(x){ return x<800?640:(x<1900?640+0.17*(x-800):640+0.17*1100); }
let TX=1520; // big fir (tree well) x
const DEPTH=300;
// ----- key times -----
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  hide:P_('n1.1')-0.1, hook:P_('n1.2')-0.1, turn:P_('h1.0')-0.15, point:P_('h1.1'), push:P_('h1.2')-0.05, arrive:P_('n2.0')+0.15,
  crack:P_('n2.0')+0.35, drop:P_('n2.1')+0.05, land:P_('n2.1')+1.05, poof:P_('n2.2')-0.25, arms:P_('n3.0'), chat:P_('n3.1')-0.1,
  mmph:P_('h2.0'), fz:PE('h2.0')+0.3 }); return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
// ================= BACKGROUND (screen space, parallax) =================
function mountains(off,col,snow,base,amp,seed,w=1400){ let d=`M${-200+off},608 L${-200+off},${base}`; const pts=[];
  for(let i=0;i<=14;i++){ const x=-200+off+i*w/14*1.6, y=base-amp*(0.45+0.55*hsh(i+seed))*((i%2)?1:0.55); pts.push([x,y]); d+=` L${x},${y}`; }
  d+=` L${-200+off+w*1.6},608Z`; let s=`<path d="${d}" fill="${col}"/>`;
  if(snow) pts.forEach(([x,y],i)=>{ if(i%2) s+=`<path d="M${x},${y} L${x-38},${y+44} L${x-14},${y+36} L${x},${y+52} L${x+16},${y+34} L${x+40},${y+44}Z" fill="${snow}"/>`; });
  return s; }
function pineSil(x,y,h,col){ return `<path d="M${x},${y-h} L${x+h*0.28},${y-h*0.45} L${x+h*0.16},${y-h*0.45} L${x+h*0.36},${y} L${x-h*0.36},${y} L${x-h*0.16},${y-h*0.45} L${x-h*0.28},${y-h*0.45}Z" fill="${col}"/>`; }
function bg(t){ const cx=CAM.x, cs=CAM.s; let s=`<rect width="1080" height="608" fill="url(#mtSky)"/>`;
  s+=`<circle cx="${880-cx*0.02}" cy="${110}" r="70" fill="#FFF6D8" opacity=".35"/><circle cx="${880-cx*0.02}" cy="110" r="42" fill="#FFF3C4"/>`;
  for(let i=0;i<4;i++){ const x=((i*330+t*9-cx*0.05)%1500+1500)%1500-200, y=70+i*28; s+=`<g opacity=".9"><ellipse cx="${x}" cy="${y}" rx="70" ry="18" fill="#fff"/><ellipse cx="${x+40}" cy="${y-10}" rx="46" ry="20" fill="#fff"/><ellipse cx="${x-36}" cy="${y-4}" rx="34" ry="14" fill="#fff"/></g>`; }
  const sy0=304+(560-CAM.y)*cs*0.25; // horizon follows camera a little
  s+=mountains(-((cx*0.06)%224),'#A9C3DE','#F4F8FC',sy0-40,190,3);
  s+=mountains(-((cx*0.12)%224)-60,'#8AA8C9','#EEF4FA',sy0+10,150,9);
  // chairlift far away
  const lo=-((cx*0.18)%2000); s+=`<path d="M${lo-200},${sy0+40} L${lo+2400},${sy0-130}" stroke="#4A5466" stroke-width="2"/>`;
  for(let i=0;i<14;i++){ const p=((i/14+t*0.012)%1); const x=lo-200+p*2600, y=sy0+40-p*170; s+=`<path d="M${x},${y+4} L${x},${y+16}" stroke="#4A5466" stroke-width="2"/><rect x="${x-9}" y="${y+16}" width="18" height="8" rx="2" fill="#4A5466"/>`; }
  for(let i=0;i<5;i++){ const x=lo-200+i*600, y=sy0+40-i*600*170/2600; s+=`<path d="M${x},${y} L${x},${y+90}" stroke="#4A5466" stroke-width="5"/><path d="M${x-14},${y} L${x+14},${y}" stroke="#4A5466" stroke-width="4"/>`; }
  // far forest band
  s+=`<rect x="0" y="${sy0+70}" width="1080" height="${700}" fill="#E4EEF6"/>`;
  const fo=-((cx*0.3)%60); for(let i=0;i<22;i++){ const x=fo+i*56+(hsh(i)*20), h=46+hsh(i+7)*30; s+=pineSil(x,sy0+84,h,'#6E8EA6'); }
  const fo2=-((cx*0.42)%80); for(let i=0;i<16;i++){ const x=fo2+i*80+(hsh(i+3)*30), h=70+hsh(i+11)*40; s+=pineSil(x,sy0+118,h,'#4F7A6E')+`<path d="M${x},${sy0+118-h} L${x+h*0.12},${sy0+118-h*0.78} L${x-h*0.12},${sy0+118-h*0.78}Z" fill="#fff" opacity=".85"/>`; }
  s+=`<rect x="0" y="${sy0+116}" width="1080" height="700" fill="#EEF4FA"/>`;
  return s; }
function snowfall(t,k=1){ let s=''; for(let i=0;i<40;i++){ const p=((t*0.18+i*0.137)%1), x=((i*97+t*40)%1140)-30+Math.sin(t*1.3+i)*14, y=p*640-20; s+=`<circle cx="${x}" cy="${y}" r="${2+(i%3)*1.6}" fill="#fff" opacity="${0.8*k}"/>`;} return s; }
// ================= WORLD =================
function fir(x,y,s,o={}){ // y = surface at the trunk; o.big: lower branches droop to the surface
  const sway=Math.sin(T*1.1+x)*1.5*(o.wind||1); let d='';
  const tiers=o.big?[[0,250,70],[95,210,60],[180,170,55],[255,130,50],[320,95,45],[380,62,40],[430,34,40]]:[[0,150,50],[60,120,45],[115,88,42],[165,58,40],[210,30,36]];
  let st=`<g transform="translate(${x},${y}) scale(${s})">`;
  st+=`<rect x="-14" y="${o.big?-40:-30}" width="28" height="${o.big?60:40}" fill="#6B4630" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<tiers.length;i++){ const [up,w,h]=tiers[i]; const yb=-(o.big?20:14)-up, sw=sway*(i+1)*0.5;
    st+=`<path d="M${-w},${yb+10} Q${-w*0.5},${yb-6} 0,${yb-h-40} Q${w*0.5},${yb-6} ${w},${yb+10} Q${w*0.5},${yb} 0,${yb+2} Q${-w*0.5},${yb} ${-w},${yb+10}Z" transform="rotate(${sw*0.3},0,${yb})" fill="${i%2?'#2F6B52':'#2A5E48'}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
    st+=`<path d="M${-w*0.82},${yb+2} Q${-w*0.45},${yb-12} ${-w*0.12},${yb-h*0.55} Q${0},${yb-h*0.4} ${w*0.12},${yb-h*0.55} Q${w*0.45},${yb-12} ${w*0.82},${yb+2} Q${w*0.4},${yb-6} 0,${yb-h*0.3} Q${-w*0.4},${yb-6} ${-w*0.82},${yb+2}Z" transform="rotate(${sw*0.3},0,${yb})" fill="#F7FBFF" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`; }
  const top=-(o.big?20:14)-tiers[tiers.length-1][0]-tiers[tiers.length-1][2]-40; st+=`<path d="M0,${top-6} l7,14 l-14,0z" fill="#F7FBFF" stroke="${OL}" stroke-width="2.5"/>`;
  return st+`</g>`; }
function groundPath(x0,x1,dy=0){ let d=`M${x0},${gy(x0)+dy}`; for(let x=x0;x<=x1;x+=50) d+=` L${x},${gy(x)+dy}`; return d+` L${x1},${gy(x1)+dy}`; }
function surface(){ let s=`<path d="${groundPath(-1200,3800)} L3800,1800 L-1200,1800Z" fill="url(#snowBody)" stroke="${OL}" stroke-width="5"/>`;
  // soft bumps + ski tracks
  s+=`<path d="${groundPath(-1200,3800,14)}" fill="none" stroke="#CFE0EE" stroke-width="5" opacity=".8" stroke-dasharray="80 40"/>`;
  for(let i=0;i<70;i++){ const x=-1100+i*70+hsh(i)*30; s+=`<circle cx="${x}" cy="${gy(x)+20+hsh(i+5)*80}" r="${3+hsh(i+9)*4}" fill="#fff" opacity=".9"/>`; }
  // sparkles on the surface
  for(let i=0;i<40;i++){ const x=-1000+i*120+hsh(i+2)*60, y=gy(x)+6+hsh(i+4)*12, k=0.5+0.5*Math.sin(T*3+i*1.7); if(k>0.7) s+=`<path d="M${x-7*k},${y} L${x+7*k},${y} M${x},${y-7*k} L${x},${y+7*k}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`; }
  return s; }
// trail sign on the plateau
function sign(x){ const y=gy(x); return `<g transform="translate(${x},${y})"><rect x="-5" y="-150" width="10" height="150" fill="#6B4630" stroke="${OL}" stroke-width="3"/><rect x="-62" y="-176" width="124" height="44" rx="8" fill="#2E6FD0" stroke="${OL}" stroke-width="4"/><text x="0" y="-146" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">BLUE RUN</text><path d="M8,-120 L70,-120 L82,-106 L70,-92 L8,-92Z" fill="#F6C945" stroke="${OL}" stroke-width="3"/><text x="44" y="-100" text-anchor="middle" font-size="15" font-weight="800" fill="${OL}">TREES</text></g>`; }
// orange piste poles
function piste(x){ const y=gy(x); return `<g transform="translate(${x},${y})"><rect x="-5" y="-110" width="10" height="110" fill="#F28C28" stroke="${OL}" stroke-width="3"/><rect x="-5" y="-110" width="10" height="22" fill="#141218"/></g>`; }
// ----- tree well cutaway (revealed by XR) -----
function wellVoid(){ const a=TX-150, b=TX+150, ya=gy(a), yb=gy(b), base=gy(TX)+DEPTH;
  return `M${a},${ya+4} C${a+10},${ya+120} ${TX-120},${base-60} ${TX-70},${base} L${TX+70},${base} C${TX+120},${base-60} ${b-10},${yb+120} ${b},${yb+4} Z`; }
function cutaway(){ if(XR<=0.01) return ''; const x0=TX-280, x1=TX+280, base=gy(TX)+DEPTH; let s='';
  const id='cutc'; const rx=mix(x0,x1,clamp(XR));
  s+=`<clipPath id="${id}"><path d="M${x0},${gy(x0)-2} ${groundPath(x0,x1,-2).replace(/^M/,'L')} L${x1},${base+120} L${x0},${base+120}Z" transform="translate(0,0)"/></clipPath>`;
  s+=`<clipPath id="cutw"><rect x="${x0}" y="0" width="${rx-x0}" height="2000"/></clipPath>`;
  let inner=`<rect x="${x0}" y="${gy(x0)-10}" width="${x1-x0}" height="${base+140-gy(x0)}" fill="#D6E7F3"/>`;
  for(let i=1;i<6;i++) inner+=`<path d="${groundPath(x0,x1,i*52)}" fill="none" stroke="#BCD4E6" stroke-width="3" stroke-dasharray="${18+i*4} ${10+i*3}"/>`;
  inner+=`<rect x="${x0}" y="${base}" width="${x1-x0}" height="140" fill="#7A5A44"/><path d="M${x0},${base} L${x1},${base}" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<10;i++) inner+=`<circle cx="${x0+30+i*55}" cy="${base+30+hsh(i)*60}" r="${6+hsh(i+2)*6}" fill="#5E4434"/>`;
  // the hollow
  inner+=`<path d="${wellVoid()}" fill="url(#voidG)" stroke="#8FB2CF" stroke-width="3"/>`;
  // loose snow crumbs inside the hollow
  for(let i=0;i<18;i++){ const p=((T*0.15+i/18)%1); const x=TX-100+hsh(i)*200, y=gy(TX)+40+p*(DEPTH-60); if(Math.abs(x-TX)>24) inner+=`<circle cx="${x}" cy="${y}" r="${2+hsh(i+5)*2}" fill="#fff" opacity="${0.5*(1-p)}"/>`; }
  // fill (loose snow that fell in after him)
  if(FILL>0){ const fy=base-FILL*90; inner+=`<path d="M${TX-80},${base} Q${TX-60},${fy} ${TX},${fy-8} Q${TX+60},${fy} ${TX+80},${base}Z" fill="#EAF3FA" stroke="#BCD4E6" stroke-width="3"/>`; }
  // trunk down to the real ground + roots
  inner+=`<rect x="${TX-16}" y="${gy(TX)-30}" width="32" height="${DEPTH+34}" fill="#6B4630" stroke="${OL}" stroke-width="4"/><path d="M${TX-16},${base} q-30,10 -60,30 M${TX+16},${base} q34,8 64,28" stroke="#6B4630" stroke-width="12" stroke-linecap="round" fill="none"/>`;
  // buried lower branches (dead branches inside the snow)
  inner+=`<path d="M${TX-10},${gy(TX)+80} l-70,40 M${TX+10},${gy(TX)+140} l64,36 M${TX-10},${gy(TX)+200} l-46,26" stroke="#4E3524" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<g clip-path="url(#${id})"><g clip-path="url(#cutw)">${inner}</g></g>`;
  // cut edge
  s+=`<g clip-path="url(#cutw)"><path d="M${x0},${gy(x0)} L${x0},${base+120} M${x1},${gy(x1)} L${x1},${base+120}" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/></g>`;
  if(XR<0.999&&XR>0.01) s+=`<rect x="${rx-6}" y="${gy(rx)-80}" width="12" height="${DEPTH+200}" fill="#7CF0FF" opacity=".8"/><rect x="${rx-30}" y="${gy(rx)-80}" width="60" height="${DEPTH+200}" fill="#7CF0FF" opacity=".18"/>`;
  return s; }
// snow lid over the hollow (looks like normal snow), cracks + collapse
function lid(){ const a=TX-150, b=TX+150; let s='';
  if(LID<1){ // still there (cracking)
    const gone=clamp(LID); const ga=mix(TX-40,a,gone), gb=mix(TX-20,b,gone);
    if(LID<=0.01) s+=`<path d="${groundPath(a,b,0)} ${groundPath(b,a,18).replace(/^M/,'L')}Z" fill="#F4F9FD"/>`;
    else s+=`<path d="${groundPath(a,ga,0)} ${groundPath(ga,a,18).replace(/^M/,'L')}Z" fill="#F4F9FD"/><path d="${groundPath(gb,b,0)} ${groundPath(b,gb,18).replace(/^M/,'L')}Z" fill="#F4F9FD"/><path d="M${ga},${gy(ga)} L${ga},${gy(ga)+18} M${gb},${gy(gb)} L${gb},${gy(gb)+18}" stroke="${OL}" stroke-width="3"/>`;
    if(CRACK>0){ for(let i=0;i<5;i++){ const cx=TX-110+i*50, k=clamp(CRACK*1.6-i*0.15); if(k<=0) continue; const y=gy(cx)+2; s+=`<path d="M${cx},${y} l${8*k},${6*k} l${-6*k},${8*k} l${10*k},${6*k}" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`; } }
  }
  return s; }
function chunks(t0,t,n=14){ if(t<t0||t>t0+1.6) return ''; let s=''; const p=(t-t0); for(let i=0;i<n;i++){ const x=TX-130+hsh(i)*220, vy=40+hsh(i+3)*60, y=gy(x)+8+vy*p+260*p*p; if(y>gy(TX)+DEPTH-20) continue; s+=`<rect x="${x-8}" y="${y-6}" width="${12+hsh(i+7)*10}" height="${9+hsh(i+8)*6}" rx="4" fill="#F4F9FD" stroke="#9FBFD8" stroke-width="2" transform="rotate(${p*200*(hsh(i)-0.5)},${x},${y})"/>`; } return s; }
function poof(x,y,t0,t,k=1){ if(t<t0||t>t0+1.4) return ''; const p=clamp((t-t0)/1.4); let s=''; for(let i=0;i<12;i++){ const a=-Math.PI*(0.1+0.8*hsh(i)), r=(40+hsh(i+2)*110)*Math.sqrt(p)*k; s+=`<circle cx="${x+Math.cos(a)*r}" cy="${y+Math.sin(a)*r*0.7}" r="${(16+hsh(i+5)*20)*(0.6+p)*k}" fill="#fff" opacity="${0.9*(1-p)}" stroke="#CFE0EE" stroke-width="2"/>`; } return s; }
function spray(x,y,dir,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<10;i++){ const p=((T*2.2+i/10)%1); s+=`<circle cx="${x-dir*(10+p*90)}" cy="${y-8-Math.sin(p*Math.PI)*40-hsh(i)*10}" r="${(5+hsh(i+1)*8)*(1-p*0.5)}" fill="#fff" opacity="${k*(1-p)}" stroke="#CFE0EE" stroke-width="1.5"/>`; } return s; }
// ================= SKIER RIG =================
// legs + skis drawn in the person's local frame. bend 0..1 = knee bend, ski = ski angle in WORLD degrees, lean = body lean (deg)
function skiLegs(st,o){ const bend=o.bend==null?0.4:o.bend, lean=o.lean||0, skiW=(o.ski==null?0:o.ski)-lean; let s='';
  const legs=[[-12,1],[12,0]];
  legs.forEach(([lx,back],i)=>{ const kx=lx+bend*20, ky=-36+bend*6, fx=lx, fy=-8;
    // ski
    const sk=`<g transform="translate(${fx+4},${fy+6}) rotate(${skiW})"><path d="M-100,-5 L104,-5 Q126,-6 130,-20 Q134,-4 116,6 L-100,6 Q-108,0 -100,-5Z" fill="${back?'#B8302A':'#E5383B'}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-80,0 L90,0" stroke="#fff" stroke-width="2" opacity=".5"/><rect x="-18" y="-12" width="36" height="8" rx="3" fill="#3A3F4A" stroke="${OL}" stroke-width="2.5"/></g>`;
    s+=sk;
    s+=`<path d="M${lx},-66 L${kx},${ky} L${fx},${fy}" stroke="${OL}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${lx},-66 L${kx},${ky} L${fx},${fy}" stroke="${back?lc(st.pants,'#000000',0.18):st.pants}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    s+=`<rect x="${fx-15}" y="${fy-22}" width="32" height="30" rx="7" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/><path d="M${fx-12},${fy-12} L${fx+14},${fy-12}" stroke="#F6C945" stroke-width="3"/>`; });
  return s; }
function pole(hx,hy,ang,len=150){ const r=ang*Math.PI/180; const ex=hx+Math.sin(r)*len, ey=hy+Math.cos(r)*len;
  return `<path d="M${hx},${hy} L${ex},${ey}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M${hx},${hy} L${ex},${ey}" stroke="#C9CED6" stroke-width="4" stroke-linecap="round"/><circle cx="${mix(hx,ex,0.88)}" cy="${mix(hy,ey,0.88)}" r="9" fill="none" stroke="${OL}" stroke-width="3"/><rect x="${hx-6}" y="${hy-14}" width="12" height="22" rx="4" fill="#141218"/>`; }
function skier(o,st){ const lean=o.lean||0; const pa=o.poleA==null?-20:o.poleA;
  const p=Object.assign({s:HS,seed:o.seed||1,face:'neutral',blink:blinkAt(T,o.seed||1),mouth:0},o);
  p.legsSvg=skiLegs(st,o);
  const pl=o.poleL==null?pa+6:o.poleL;
  if(o.poles!==false){ p.holdR=(hx,hy)=>pole(hx,hy,pa-lean); p.holdL=(hx,hy)=>pole(hx,hy,pl-lean); }
  return person(p,st); }
// ================= WORLD COMPOSE =================
function world(t,st){ let s=surface();
  // back trees (behind the ground line)
  const backs=GOOD?[[2350,0.55],[2520,0.7],[2700,0.5],[2900,0.62],[3100,0.55]]:[[1180,0.55],[1330,0.42],[1760,0.6],[1900,0.5],[2080,0.66],[2260,0.48],[2450,0.6]];
  backs.forEach(([x,sc])=>{ s+=fir(x,gy(x)-24,sc); });
  s+=sign(560)+piste(300)+piste(980)+piste(1240);
  if(GOOD){ s+=fir(TX,gy(TX)+6,1.0,{big:1}); s+=piste(1500)+piste(1760); }
  else { s+=cutaway(); s+=lid(); s+=chunks(KT.drop||99,t); s+=fir(TX,gy(TX)+6,1.0,{big:1}); }
  // characters
  if(st.mia) s+=st.mia; if(st.hero) s+=st.hero; if(st.heroFront) s+=st.heroFront;
  if(st.fx) s+=st.fx;
  // foreground snow drifts
  return s; }
// ================= HUD =================
function statusW(k,friend,air,line){ if(k<=0.01) return ''; const fc=friend?'#3FB27F':'#E5383B'; const ac=air>0.6?'#7CF0A0':air>0.35?'#F6C945':'#FF6B5E';
  let s=`<g transform="translate(24,18) scale(${k})"><rect width="330" height="96" rx="16" fill="#1d1b24" stroke="${air<0.4?'#FF6B5E':'#5EC8FF'}" stroke-width="3"/>`;
  s+=`<g transform="translate(34,32)"><ellipse rx="16" ry="10" fill="#fff"/><circle r="6" fill="#141218"/>${friend?'':`<path d="M-18,10 L18,-10" stroke="#E5383B" stroke-width="4"/>`}</g><text x="62" y="40" font-size="20" font-weight="800" fill="#fff">FRIEND SEES YOU:</text><text x="306" y="40" text-anchor="end" font-size="20" font-weight="800" fill="${fc}">${friend?'YES':'NO'}</text>`;
  s+=`<text x="22" y="78" font-size="20" font-weight="800" fill="#fff">AIR</text><rect x="72" y="62" width="120" height="20" rx="8" fill="#2f2c38"/><rect x="72" y="62" width="${120*clamp(air)}" height="20" rx="8" fill="${ac}"/><text x="306" y="79" text-anchor="end" font-size="17" font-weight="800" fill="${ac}">${line}</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">FRESH SNOW IN THE TREES...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+460*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"SKI ALONE, IT'S FASTER",0.78,st.cross||0,0)+row(56,"STAY WHERE MY FRIEND SEES ME",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',up=false){ if(sc<=0.01) return ''; const w=txt.length*15+36; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="${up?18:-62}" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="${up?49:-31}" text-anchor="middle" font-size="23" font-weight="800" fill="${fg}">${txt}</text>${up?`<path d="M-14,18 L14,18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`}</g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function insetFrame(x,y,w,h,label,k,inner,col='#E5383B'){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="${col}"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
// friend's phone chat (she is at the bottom of the run)
function chat(w,h,t0,t){ let s=`<rect width="${w}" height="${h}" fill="#F4F1EC"/><rect width="${w}" height="54" fill="#2BA39A"/><circle cx="${w-36}" cy="27" r="16" fill="${MIA.skin}" stroke="#fff" stroke-width="3"/><path d="M${w-50},20 Q${w-36},4 ${w-22},20" fill="${MIA.hat}"/>`;
  const msg=(y,txt,k)=>{ if(k<=0.01) return ''; const ww=txt.length*12+36; return `<g transform="translate(${w-16-ww},${y}) scale(${k})"><rect width="${ww}" height="40" rx="16" fill="#2BA39A"/><text x="${ww/2}" y="27" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${txt}</text></g>`; };
  s+=msg(66,'where r u?',popS(t,t0+0.2))+msg(114,'u said 2 min lol',popS(t,t0+0.8));
  if(t>t0+1.2){ s+=`<text x="${w-18}" y="180" text-anchor="end" font-size="19" font-weight="800" fill="#6a6570" opacity="${A(t,t0+1.2,t0+1.4)}">Delivered. Not read.</text>`; }
  // typing dots on his side (none) -> a lonely phone icon buzzing in the snow
  return s; }
// ================= BAD PATH =================
function heroBad(t){ const k=kt(); const h10=P_('h1.0'), h11=P_('h1.1'), h12=P_('h1.2'); let o={seed:1,mouth:envOf('hero')};
  let x=760, lean=0, ski=0, bend=0.35, y=gy(760);
  o.face='happy'; o.lookX=5; o.armL=armL(-46,-96); o.armR=armR(50,-96); o.poleA=-24;
  if(t<k.turn){ o.face=t<k.hook?'neutral':'grin'; o.lookX=t<k.hook?6:4; o.lookY=t<k.hook?2:-2; if(t>=k.hook){ const r=E(t,k.hook,k.hook+0.4); o.armR=lerpA(armR(50,-96),armR(96,-150,1),r); o.poleA=mix(-24,140,r); o.poleL=-18; } }
  else if(t<k.push){ // turns his head back to Mia, then points at the trees
    o.lookX=-6; o.face='grin'; o.flip=false; o.tilt=-4;
    if(t>=h11-0.1){ const r=E(t,h11-0.1,h11+0.3); o.armR=lerpA(armR(50,-96),armR(100,-170,1),r); o.poleA=mix(-24,125,r); o.poleL=-18; o.lookX=6; o.tilt=0; }
  }
  else if(t<k.arrive){ const r=E(t,k.push,k.arrive); x=mix(760,1405,r); o.lookX=7; o.face='grin'; lean=SA*clamp((x-800)/60)*0.8; ski=x>800?SA:0; bend=0.55; o.armL=armL(-30,-110); o.armR=armR(70,-118); o.poleA=-60;
    if(r>0.85){ ski=SA-6; lean=SA-10; } }
  else if(t<k.drop){ x=1405+Math.sin((t-k.arrive)*20)*2*(t>k.crack?1:0); ski=SA; lean=SA-4+Math.sin(t*18)*(t>k.crack?5:0); bend=0.3; o.face=t<k.crack?'happy':'shock'; o.lookX=6; o.lookY=t>k.crack?8:0;
    if(t>k.crack){ o.armL=armL(-74,-190+Math.sin(t*22)*14); o.armR=armR(84,-196+Math.cos(t*22)*14,1); o.poleA=150; o.poleL=-150; } }
  else { const r=E(t,k.drop,k.land), r2=E(t,k.drop,k.drop+0.5); x=mix(1405,1470,r); y=gy(x)+mix(0,24,r); lean=mix(SA,165,r); ski=mix(SA,-72,E(t,k.drop+0.2,k.land)); bend=mix(0.3,0,r); o.face='scared'; o.lookY=4;
    o.armL=lerpA(armL(-70,-190),armL(-46,-262),r); o.armR=lerpA(armR(80,-196,1),armR(48,-262,1),r); o.poles=r<0.4; o.poleA=150; o.poleL=-150;
    if(t>=k.arms){ const r3=E(t,k.arms,k.arms+0.5); o.armL=lerpA(armL(-46,-262),armL(-46,-62),r3); o.armR=lerpA(armR(48,-262,1),armR(50,-62),r3); o.face='scared'; o.blink=blinkAt(T,1); }
    if(t>=k.land+0.6){ const kick=Math.max(0,Math.sin((t-k.land)*2.6))**3; lean=165+kick*4*Math.sin(t*14); ski=-72+kick*10*Math.sin(t*11); }
    if(t>=k.mmph&&t<PE('h2.0')){ lean=165+Math.sin(t*16)*3; ski=-72+Math.sin(t*16)*7; } }
  y=Math.max(y,gy(x)); if(t<k.drop) y=gy(x);
  o.x=x; o.y=y; o.lean=lean; o.ski=ski; o.bend=bend;
  return o; }
function miaBad(t){ const k=kt(); const x=470; let o={x,y:gy(x),seed:3,mouth:envOf('friend'),face:'neutral',lookX:6,armL:armL(-40,-100),armR:armR(46,-100),poleA:-22,bend:0.25};
  // fixing her glove, then looks up (shock) when he leaves
  if(t<k.turn){ o.lookY=8; o.armL=armL(-6,-118,-1); o.armR=armR(16,-112,1); o.face='neutral'; }
  else if(t<k.push+0.2){ o.lookX=8; o.face='sheepish'; }
  else { o.face='shock'; o.lookX=8; o.armR=lerpA(armR(46,-100),armR(84,-180,1),E(t,k.push+0.2,k.push+0.5)); o.poleA=mix(-22,-120,E(t,k.push+0.2,k.push+0.5)); }
  return o; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0; const st={};
  GOOD=0; TX=1520;
  // X-ray state: on in the hook, wipes off on 'You can't see it', scans back on before the drop
  XR=t<k.hide?1:t<k.crack?1-E(t,k.hide,k.hide+0.7):E(t,k.crack,k.crack+0.6);
  LID=t<k.drop?0:E(t,k.drop,k.drop+0.35); CRACK=t<k.crack?0:E(t,k.crack,k.drop);
  FILL=t<k.land?0:E(t,k.land,k.land+2.2)*0.55+(t>k.mmph?E(t,k.mmph,k.fz)*0.15:0);
  const h=heroBad(t); const m=miaBad(t);
  const heroSvg=skier(h,HERO);
  if(t<k.push+0.45) st.mia=skier(m,MIA);
  st.hero=heroSvg;
  let fx=''; if(t>=k.push&&t<k.arrive+0.3) fx+=spray(h.x-20,gy(h.x),1,E(t,k.push,k.push+0.2)*(1-E(t,k.arrive,k.arrive+0.3)));
  fx+=poof(1490,gy(1490)+4,k.poof,t,1.1);
  if(t<k.drop||t>k.drop+0.5){} else fx+=`<g opacity="${1-E(t,k.drop+0.2,k.drop+0.5)}">${pole(1420,gy(1420)-90,-140)}</g>`;
  if(t>=k.land){ for(let i=0;i<16;i++){ const p=((t*0.5+i/16)%1); const x=1440+hsh(i)*110, y=gy(x)+10+p*230; fx+=`<circle cx="${x}" cy="${y}" r="${2.5+hsh(i+3)*2.5}" fill="#fff" stroke="#BCD4E6" stroke-width="1" opacity="${0.9*Math.sin(p*Math.PI)}"/>`; } }
  if(t>=k.land){ // poles lying on the snow + phone screen glow? (no) -> poles lie next to the hole
    fx+=`<g transform="translate(1340,${gy(1340)-6}) rotate(${SA+4})"><path d="M-70,0 L70,0" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M-70,0 L70,0" stroke="#C9CED6" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(1660,${gy(1660)-6}) rotate(${SA-8})"><path d="M-60,0 L70,0" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M-60,0 L70,0" stroke="#C9CED6" stroke-width="4" stroke-linecap="round"/></g>`; }
  st.fx=fx;
  // camera
  const hook=[0.66,1160,645], hide=[0.68,1150,640], face=[1.3,800,470], duo=[0.9,650,470], fol=[0.95,1250,560], lidC=[1.0,1440,640], drop=[0.9,1480,760], stuck=[1.12,1490,880];
  const K=[[0,hook],[k.hide,hook],[k.hook-0.1,hide],[k.hook+0.35,face],[k.turn+0.1,face],[k.turn+0.55,duo],[k.push+0.45,duo],[k.push+0.4501,[0.95,1150,560]],[k.arrive-0.1,fol],[k.arrive+0.4,lidC],[k.drop+0.1,lidC],[k.land,drop],[k.arms-0.1,drop],[k.arms+0.5,stuck],[k.chat+0.1,stuck],[k.chat+0.6,[1.05,1470,850]],[k.fz,[1.12,1480,860]]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  if(t>=k.poof&&t<k.poof+0.35) shake=6*(1-L(t,k.poof,k.poof+0.35));
  if(t>=k.drop&&t<k.drop+0.25) shake=2;
  panel=world(t,st);
  // ---- overlays ----
  const voidS=[SX(TX-30),SY(gy(TX)+150)];
  if(t<k.hide+0.5){ const kk=1-A(t,k.hide+0.1,k.hide+0.4); over+=arrowLbl(voidS[0],voidS[1]-20,'HIDDEN HOLE',popS(t,-0.3)*kk*1.25,'#E5383B','#fff');
    { const ax=SX(800), ay=SY(gy(800)-20), bx=SX(TX-120), by=SY(gy(TX-120)-20); const dk=A(t,-0.2,0.7)*kk; let d=`M${ax},${ay} Q${(ax+bx)/2},${Math.min(ay,by)-30} ${mix(ax,bx,dk)},${mix(ay,by,dk)}`; over+=`<path d="${d}" stroke="#fff" stroke-width="6" stroke-dasharray="12 10" fill="none" opacity="${kk}"/>`+(dk>0.95?`<path d="M${bx-16},${by-14} L${bx},${by} L${bx-20},${by+8}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${kk}"/>`:''); }
    over+=badge(SX(TX+250),SY(gy(TX)+40),'X-RAY',{sc:popS(t,-0.1)*kk,fs:22,bg:'#3E6FC0',fg:'#fff'}); over+=badge(SX(760),SY(gy(760)-380),'YOU',{sc:popS(t,0.5)*kk,fs:24,bg:'#BFE4FF'}); }
  if(t>=k.hide+0.3&&t<k.hook+0.2){ const kk=popS(t,k.hide+0.5)*(1-A(t,k.hook-0.1,k.hook+0.2)); over+=badge(SX(TX),SY(gy(TX)-60),'LOOKS LIKE THIS',{sc:kk,fs:24,bg:'#fff',rot:-3}); }
  if(t>=k.hook+0.2&&t<k.turn+0.2){ const kk=popS(t,k.hook+0.35)*(1-A(t,k.turn-0.1,k.turn+0.2)); over+=badge(SX(900)+40,SY(gy(800)-420),'FRESH POWDER!',{sc:kk,fs:26,bg:'#BFE4FF',rot:4}); }
  if(t>=k.turn&&t<k.drop){ const pk=popS(t,k.turn+0.1)*(1-A(t,k.drop-0.4,k.drop-0.1)); over+=poll(720,128,0.56*pk,{fill:A(t,k.turn,k.turn+1.3)}); }
  if(t>=k.push-0.1&&t<k.push+0.45) over+=badge(SX(470)+130,SY(gy(470)-320),'WAIT!',{sc:popS(t,k.push),fs:24,bg:'#fff',rot:-5});
  if(t>=k.crack&&t<k.drop+0.3){ over+=badge(SX(TX+40),SY(gy(TX)-20)+30,'CRACK',{sc:popS(t,k.crack+0.1)*(1-A(t,k.drop,k.drop+0.3))*1.1,fs:28,bg:'#fff',rot:6}); }
  if(t>=k.drop-0.1&&t<k.land+0.4){ const kk=popS(t,k.drop)*(1-A(t,k.land,k.land+0.4)); over+=badge(SX(TX+200),SY(gy(TX)+120),'EMPTY SPACE',{sc:kk,fs:24,bg:'#3E6FC0',fg:'#fff'}); }
  if(t>=k.poof&&t<k.arms+0.2) over+=badge(SX(1490)+150,SY(gy(1490))-120,'POOF.',{sc:popS(t,k.poof+0.05)*(1-A(t,k.arms-0.1,k.arms+0.2))*1.2,fs:34,bg:'#fff',rot:-6});
  if(t>=k.arms+0.3&&t<k.fz+0.5){ const kk=popS(t,k.arms+0.4); const ax=SX(1470), ay=SY(gy(1470)+150);
    over+=`<g transform="translate(${ax-120},${ay}) scale(${kk})"><rect x="-22" y="-18" width="44" height="34" rx="6" fill="#F6C945" stroke="#2a2018" stroke-width="3"/><path d="M-12,-18 L-12,-30 Q0,-44 12,-30 L12,-18" stroke="#2a2018" stroke-width="5" fill="none"/></g><g transform="translate(${ax+130},${ay}) scale(${kk})"><rect x="-22" y="-18" width="44" height="34" rx="6" fill="#F6C945" stroke="#2a2018" stroke-width="3"/><path d="M-12,-18 L-12,-30 Q0,-44 12,-30 L12,-18" stroke="#2a2018" stroke-width="5" fill="none"/></g>`;
    over+=badge(ax,SY(gy(1470)+DEPTH)+40,'ARMS: STUCK',{sc:popS(t,k.arms+0.6),fs:22,bg:'#E5383B',fg:'#fff'}); }
  if(t>=k.chat) over+=insetFrame(700,120,340,200,'MIA, AT THE BOTTOM',popS(t,k.chat),chat(340,200,k.chat,t),'#2BA39A');
  if(t>=k.mmph&&t<k.fz+0.4){ const kk=popS(t,k.mmph+0.15); over+=`<g transform="translate(${SX(1530)},${SY(gy(1530))-40}) scale(${kk})"><rect x="-56" y="-26" width="112" height="44" rx="18" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="0" y="5" text-anchor="middle" font-size="22" font-weight="800" font-style="italic" fill="#6a6570">mmph...</text></g>`; }
  // HUD
  const friend=t<k.push+0.4; const air=t<k.land?1:mix(1,0.3,E(t,k.land,k.fz)); const line=t<k.land?'FULL':air>0.6?'SNOW: SOFT':'LOW';
  over+=statusW(1,friend,air,line);
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function stick(x,y,col,sc=1){ return `<g transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-30" r="11" fill="${col}"/><path d="M0,-18 L0,8 M-14,-8 L14,-8 M0,8 L-10,26 M0,8 L10,26" stroke="${col}" stroke-width="6" stroke-linecap="round"/></g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), rw=P_('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lfg='#2a2018', lk=0;
  if(t<b){ // anatomy of a tree well
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/>`;
    const cx=710, sy=250; // surface
    s+=`<path d="M392,${sy} L1028,${sy} L1028,500 L392,500Z" fill="#DCEBF5"/><path d="M392,${sy} L1028,${sy}" stroke="#fff" stroke-width="5"/>`;
    s+=`<path d="M${cx-130},${sy} C${cx-120},${sy+110} ${cx-70},${sy+190} ${cx-40},500 L${cx+40},500 C${cx+70},${sy+190} ${cx+120},${sy+110} ${cx+130},${sy}Z" fill="#24406A"/>`;
    s+=`<rect x="${cx-12}" y="${sy-130}" width="24" height="${500-sy+130}" fill="#6B4630"/>`;
    // branches over the opening
    const br=E(t,a+0.1,a+0.6); for(let i=0;i<3;i++){ const w=200-i*50, yy=sy-14-i*48; s+=`<path d="M${cx-w},${yy+10} Q${cx},${yy-50} ${cx+w},${yy+10} Q${cx},${yy-14} ${cx-w},${yy+10}Z" fill="#2F6B52" opacity="${br}"/><path d="M${cx-w*0.8},${yy+2} Q${cx},${yy-40} ${cx+w*0.8},${yy+2} Q${cx},${yy-22} ${cx-w*0.8},${yy+2}Z" fill="#F7FBFF" opacity="${br}"/>`; }
    s+=`<path d="M${cx-130},${sy+2} Q${cx},${sy-10} ${cx+130},${sy+2}" stroke="#F4F9FD" stroke-width="12" fill="none"/>`;
    s+=arrowLbl(cx-250,sy+150,'LOOSE SNOW',popS(t,a+0.5),'#fff','#2a2018',true)+arrowLbl(cx+10,sy+130,'EMPTY SPACE',popS(t,a+0.8),'#3E6FC0','#fff',true);
    s+=badge(cx+230,sy-40,'BRANCHES HIDE IT',{sc:popS(t,a+0.35),fs:20,bg:'#2F6B52',fg:'#fff'});
    label='TREE WELL'; lk=popS(t,a); }
  else if(t<c){ // 9 out of 10 could not get out
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#16203A" stroke="#fff" stroke-width="4"/>`;
    for(let i=0;i<10;i++){ const x=440+(i%5)*120, y=230+Math.floor(i/5)*150, red=i<9; const on=popS(t,b+0.02+i*0.1);
      s+=`<g transform="translate(${x},${y}) scale(${on})"><circle r="46" fill="${red?'#3A2430':'#1F3A32'}" stroke="${red?'#E5383B':'#3FB27F'}" stroke-width="4"/>${stick(0,6,red?'#FF8A80':'#7CF0A0',1)}</g>`;
      if(red) s+=stampX(x,y,26,popS(t,b+1.5+i*0.05)*0.9); else s+=check(x+30,y-30,popS(t,b+1.9)); }
    s+=badge(710,500,'9 OUT OF 10: STUCK',{sc:popS(t,b+1.4),fs:26,bg:'#E5383B',fg:'#fff'});
    label='IN TESTS: COULD THEY GET OUT ALONE?'; lk=popS(t,b); lcol='#fff'; }
  else { // soft but doesn't let go
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#2A2530" stroke="#fff" stroke-width="4"/>`;
    const p=E(t,c+0.1,c+1.0);
    // a big snow pile with a cute face hugging a little skier
    s+=`<g transform="translate(710,330)"><path d="M-240,180 Q-230,-40 -70,-80 Q40,-130 150,-70 Q250,-30 240,180Z" fill="#F4F9FD" stroke="#BCD4E6" stroke-width="5"/><circle cx="-44" cy="-30" r="11" fill="#141218"/><circle cx="44" cy="-30" r="11" fill="#141218"/><path d="M-26,0 Q0,22 26,0" stroke="#141218" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-80" cy="-6" rx="16" ry="8" fill="#F5A3B5" opacity=".7"/><ellipse cx="80" cy="-6" rx="16" ry="8" fill="#F5A3B5" opacity=".7"/>`;
    const wig=Math.sin(T*18)*(t>c+0.9?6:0);
    s+=`<g transform="translate(${wig},0)"><circle cx="0" cy="58" r="20" fill="${HERO.skin}" stroke="${OL}" stroke-width="4"/><path d="M-20,54 Q0,26 20,54Z" fill="${HERO.hat}" stroke="${OL}" stroke-width="3"/><rect x="-22" y="76" width="44" height="58" rx="14" fill="${HERO.top}" stroke="${OL}" stroke-width="4"/><circle cx="-7" cy="60" r="3" fill="${OL}"/><circle cx="7" cy="60" r="3" fill="${OL}"/><ellipse cx="0" cy="69" rx="4" ry="3" fill="#7A2E2E"/></g>`;
    const ay=mix(160,104,p), ax=mix(170,30,p); s+=`<path d="M-200,110 Q-120,${ay+20} ${-ax},${ay}" stroke="#BCD4E6" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-200,110 Q-120,${ay+20} ${-ax},${ay}" stroke="#F4F9FD" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M200,110 Q120,${ay+20} ${ax},${ay}" stroke="#BCD4E6" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M200,110 Q120,${ay+20} ${ax},${ay}" stroke="#F4F9FD" stroke-width="30" fill="none" stroke-linecap="round"/></g>`;
    s+=badge(520,200,'SOFT ✓',{sc:popS(t,c+0.3),fs:28,bg:'#3FB27F',fg:'#fff',rot:-4})+badge(900,200,'LETS GO ✗',{sc:popS(t,PE('m1.3')-0.75),fs:28,bg:'#E5383B',fg:'#fff',rot:4});
    label='A HUG YOU CAN’T LEAVE'; lk=popS(t,c); lcol='#E5383B'; lfg='#fff'; }
  s+=badge(710,52,label,{sc:lk,fs:label.length>24?22:28,bg:lcol,fg:lfg});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ================= RIGHT MOVE =================
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="320" height="${30+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=36+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+5}" font-size="20" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function goodState(t){ const G0=CLIP('n4').start, n41=P_('n4.1'), n42=P_('n4.2'), f10=P_('f1.0'), f11=P_('f1.1');
  const go=n41+0.1, stop=n42+0.4; const r=E(t,go,stop); const r2=E(t,f11+0.15,f11+2.4);
  const mx=mix(480,960,r)+mix(0,260,r2), hx=mix(790,1300,r)+mix(0,260,r2);
  const moving=(t>go&&t<stop)||(t>f11+0.15);
  const m={x:mx,y:gy(mx),seed:3,mouth:envOf('friend'),face:'happy',lookX:-6,flip:false,armL:armL(-40,-100),armR:armR(46,-100),poleA:-30,bend:moving?0.5:0.25,lean:moving?SA*0.7:(mx>800?SA*0.4:0),ski:mx>800?SA:0};
  const h={x:hx,y:gy(hx),seed:1,mouth:envOf('hero'),face:'happy',lookX:-6,armL:armL(-40,-100),armR:armR(46,-100),poleA:-30,bend:moving?0.5:0.25,lean:moving?SA*0.7:(hx>800?SA*0.4:0),ski:hx>800?SA:0};
  // she looks back at him all the time (she is behind/uphill, so 'lookX' to the right)
  m.lookX=7; h.lookX=-6;
  if(t>=f10-0.1&&t<f11+0.2){ m.armR=armR(92+Math.sin(t*16)*10,-190,1); m.poleA=140; m.poleL=-24; m.face='happy'; }
  if(t<n41){ h.lookX=-6; h.face='neutral'; }
  if(t>=P_('n4.2')-0.1&&t<f10){ h.lookX=8; }
  return {m,h,moving}; }
function goodPath(t){ let panel='', over='', shake=0; const G0=CLIP('n4').start, n41=P_('n4.1'), n42=P_('n4.2'), f10=P_('f1.0'), f11=P_('f1.1');
  GOOD=1; TX=2500; XR=0; LID=0; FILL=0; CRACK=0;
  const g=goodState(t); const st={};
  // swap: Mia is uphill (left), hero ahead (right)? -> hero ahead, she follows and can see him
  st.mia=skier(g.m,MIA); st.hero=skier(g.h,HERO);
  let fx=''; if(g.moving){ fx+=spray(g.h.x-20,gy(g.h.x),1,0.8)+spray(g.m.x-20,gy(g.m.x),1,0.8); } st.fx=fx;
  const camA=[0.95,560,470], camB=[0.9,(g.m.x+g.h.x)/2-110,gy((g.m.x+g.h.x)/2)-150], camW=[0.55,1640,610];
  const K=[[G0,camA],[n41,camA],[n41+0.6,camB],[n42-0.2,camB],[n42+0.4,camW],[f10-0.1,camW],[f10+0.4,[0.85,(g.m.x+g.h.x)/2-90,gy((g.m.x+g.h.x)/2)-160]]];
  let cv=camK(t,K); if(t>n41+0.6&&t<n42-0.2){ cv=[0.9,(g.m.x+g.h.x)/2-110,gy((g.m.x+g.h.x)/2)-150]; } if(t>f10+0.4){ cv=[0.85,(g.m.x+g.h.x)/2-90,gy((g.m.x+g.h.x)/2)-160]; }
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  panel=world(t,st);
  over+=checklist(740,24,popS(t,G0+0.1)*(1-A(t,f10-0.3,f10)),[['FRIEND CAN SEE ME',popS(t,PE('n4.1')-0.5)],['FAR FROM TREES',popS(t,P_('n4.2')+0.5)],['POLE STRAPS OFF',popS(t,G0+0.9)]]);
  // eye line from Mia to the hero
  if(t>=n41&&t<P_('m2.0')){ const kk=A(t,n41+0.2,n41+0.6); const ax=SX(g.m.x+50), ay=SY(gy(g.m.x)-345*HS), bx=SX(g.h.x-40), by=SY(gy(g.h.x)-345*HS);
    over+=`<g opacity="${kk}"><path d="M${ax},${ay} L${mix(ax,bx,kk)},${mix(ay,by,kk)}" stroke="#fff" stroke-width="6" stroke-dasharray="12 10"/><g transform="translate(${(ax+bx)/2},${(ay+by)/2-34})"><ellipse rx="26" ry="16" fill="#fff" stroke="${OL}" stroke-width="3"/><circle r="9" fill="#141218"/><circle cx="3" cy="-3" r="3" fill="#fff"/></g></g>`; }
  if(t>=n42-0.1&&t<f10+0.2){ const kk=popS(t,n42+0.4)*(1-A(t,f10-0.2,f10+0.2)); const ax=SX(g.h.x+60), bx=SX(TX-260), y=SY(gy(g.h.x)+60);
    over+=`<g opacity="${kk}"><path d="M${ax},${y} L${bx},${y}" stroke="#3FB27F" stroke-width="7"/><path d="M${ax},${y-18} L${ax},${y+18} M${bx},${y-18} L${bx},${y+18}" stroke="#3FB27F" stroke-width="7"/></g>`+badge((ax+bx)/2,y+40,'FAR FROM TREES ✓',{sc:kk,fs:24,bg:'#3FB27F',fg:'#fff'}); }
  if(t>=G0+0.6&&t<n41+0.4) over+=badge(SX(790)+90,SY(gy(790)-130),'STRAPS OFF',{sc:popS(t,G0+0.9)*(1-A(t,n41+0.1,n41+0.4)),fs:20,bg:'#fff',rot:-5});
  over+=statusW(popS(t,G0),true,1,'FULL');
  return {panel,over,shake}; }
// ================= PUNCHLINE: certificate =================
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="#E9F2F9"/>`; for(let i=0;i<30;i++) s+=`<circle cx="${hsh(i)*1080}" cy="${(hsh(i+30)*640+T*30*(0.5+hsh(i+9)))%640}" r="${2+hsh(i+4)*3}" fill="#fff"/>`;
  const sh=E(t,m21,m21+0.6); // certificate slides up-left and shrinks, the snow pile shows
  // snow pile with skis sticking out
  const pk=E(t,m21-0.1,m21+0.5); s+=`<g transform="translate(${mix(1300,820,pk)},470)"><path d="M-220,140 Q-200,-40 -40,-60 Q60,-80 160,-30 Q240,10 240,140Z" fill="#F7FBFF" stroke="#BCD4E6" stroke-width="5"/>`;
  s+=`<g transform="translate(-10,-50) rotate(-12)"><path d="M-12,0 L-12,-170 Q-12,-196 -2,-200 L4,-170 L4,0Z" fill="#E5383B" stroke="${OL}" stroke-width="4"/></g><g transform="translate(30,-50) rotate(10)"><path d="M-8,0 L-8,-170 Q-8,-196 2,-200 L8,-170 L8,0Z" fill="#B8302A" stroke="${OL}" stroke-width="4"/></g>`;
  s+=`<g transform="translate(140,-40) rotate(4)"><rect x="-4" y="-120" width="8" height="120" fill="#6B4630"/><rect x="-70" y="-160" width="140" height="56" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="0" y="-136" text-anchor="middle" font-size="16" font-weight="800" fill="${OL}">PRIVATE SNOW</text><text x="0" y="-114" text-anchor="middle" font-size="14" font-weight="800" fill="#6a6570">OWNER: HIM</text></g></g>`;
  // the certificate
  const ck=popS(t,st+0.05); const cx=mix(705,560,sh), cy=mix(300,200,sh), csc=mix(1,0.62,sh);
  s+=`<g transform="translate(${cx},${cy}) scale(${ck*csc}) rotate(${-2+sh*-4})"><rect x="-260" y="-200" width="520" height="400" rx="10" fill="#FFF8E6" stroke="#B8902A" stroke-width="8"/><rect x="-240" y="-180" width="480" height="360" rx="6" fill="none" stroke="#D9B85A" stroke-width="3"/>`;
  s+=`<text x="0" y="-120" text-anchor="middle" font-size="38" font-weight="800" fill="#6B4E10" letter-spacing="2">CERTIFICATE</text><text x="0" y="-80" text-anchor="middle" font-size="22" font-weight="700" fill="#8a6a20">OF FRESH SNOW</text>`;
  s+=`<text x="-200" y="-20" font-size="26" font-weight="800" fill="#2a2018">OWNER:</text><text x="200" y="-20" text-anchor="end" font-size="26" font-weight="800" fill="#2a2018">HIM. ONLY HIM.</text>`;
  s+=`<text x="-200" y="30" font-size="26" font-weight="800" fill="#2a2018">AMOUNT:</text><text x="200" y="30" text-anchor="end" font-size="26" font-weight="800" fill="#E5383B">ALL OF IT</text>`;
  s+=`<text x="-200" y="80" font-size="26" font-weight="800" fill="#2a2018">FRIENDS:</text><text x="200" y="80" text-anchor="end" font-size="26" font-weight="800" fill="#2a2018">0</text>`;
  s+=`<circle cx="170" cy="140" r="40" fill="#E0AE2A" stroke="#B8902A" stroke-width="5"/><path d="M150,170 L140,210 L162,196 L170,214 L178,196 L200,210 L190,170" fill="#E5383B"/><text x="170" y="148" text-anchor="middle" font-size="18" font-weight="800" fill="#6B4E10">OK!</text></g>`;
  if(t>=m21+0.45){ const k2=popS(t,m21+0.5); s+=`<g transform="translate(${cx},${cy+30}) rotate(-14) scale(${k2*1.0})"><rect x="-130" y="-40" width="260" height="80" rx="12" fill="none" stroke="#E5383B" stroke-width="8"/><text x="0" y="20" text-anchor="middle" font-size="52" font-weight="800" fill="#E5383B" letter-spacing="4">ALMOST</text></g>`; }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='friend') s=`<ellipse cx="0" cy="0" rx="34" ry="20" fill="#fff"/><circle r="12" fill="#141218"/><circle cx="4" cy="-4" r="4" fill="#fff"/>`;
  if(kind==='tree') s=`<path d="M0,-40 L26,0 L12,0 L30,30 L-30,30 L-12,0 L-26,0Z" fill="#7CF0A0"/><rect x="-5" y="30" width="10" height="10" fill="#fff"/><path d="M-36,-36 L36,40" stroke="#E5383B" stroke-width="7"/>`;
  if(kind==='air') s=`<circle r="30" fill="#E2A77E" stroke="#fff" stroke-width="3"/><circle cx="-10" cy="-6" r="4" fill="#141218"/><circle cx="10" cy="-6" r="4" fill="#141218"/><path d="M-36,-34 Q-50,0 -30,30 M36,-34 Q50,0 30,30" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if(kind==='call') s=`<rect x="-18" y="-34" width="36" height="68" rx="8" fill="#141218" stroke="#fff" stroke-width="3"/><path d="M-26,-40 l-10,-10 M26,-40 l10,-10 M0,-46 l0,-12" stroke="#F6C945" stroke-width="5" stroke-linecap="round"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), p35=P_('m3.3')+1.25, e=PE('m3.3');
  over+=badge(710,52,'DEEP SNOW + TREES',{sc:popS(t,q),fs:28,bg:'#2E6FD0',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.05+0.02*Math.sin(T*6):1); const fs=21; const y0=lines.length==1?8:-6;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-160" y="-70" width="320" height="140" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-108,0) scale(1.1)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="44" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(545,190,q+0.05,'friend',['A FRIEND WHO','CAN SEE YOU'],'#3E6FC0',t<p1);
  over+=tile(885,190,p1,'tree',['STAY AWAY FROM','TREE TRUNKS'],'#2F6B52',t>=p1&&t<p2);
  over+=tile(545,370,p2,'air',['FELL IN? AIR','SPACE BY FACE'],'#E5383B',t>=p2&&t<p35);
  over+=tile(885,370,p35,'call',['CALL FOR','HELP'],'#C8453A',t>=p35&&t<e+0.2);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); bgL=bg(T); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    over=snowfallOv(t)+over;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.2) over+=badge(700,548,'BAD IDEA',{sc:popS(t,fz+0.25),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); bgL=bg(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.045*pk),x:cam.x-12*pk,y:cam.y-6*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'curious':t<ho?'serious':t<rw?'neutral':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=ho&&t<rw){ o.smile=t>PE('m1.3')-0.6; o.wink=t>PE('m1.3')-0.5&&t<PE('m1.3')+0.1; }
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,0.3,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); bgL=bg(back); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=snowfallOv(t)+r.over; cam=CAM; shake=r.shake; bgL=bg(t);
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=P_('f1.0')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.4&&t<m21e+0.3){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21+0.6) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=P_('f1.1'); const r=goodPath(T); bgL=bg(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    bgL+=`<rect width="1080" height="608" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Fresh snow can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
function snowfallOv(t){ return `<g opacity=".7">${snowfall(t,1)}</g>`; }
const DEFS2=`<defs><linearGradient id="mtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA8E0"/><stop offset=".7" stop-color="#A8D4F2"/><stop offset="1" stop-color="#DDEEF9"/></linearGradient>
<linearGradient id="snowBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBFDFF"/><stop offset=".25" stop-color="#EAF3FA"/><stop offset="1" stop-color="#D2E4F1"/></linearGradient>
<linearGradient id="voidG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D6A98"/><stop offset="1" stop-color="#1B3354"/></linearGradient>
<clipPath id="pdc"><rect x="330" y="0" width="750" height="608"/></clipPath></defs>`;
function render(t){
  TREAL=t; T=t; for(const kk in KT) delete KT[kk];
  const sc=scene(T);
  const c=sc.cam; const sh=sc.shake||0; const tr=`translate(${540+Math.sin(t*60)*sh},${304+Math.cos(t*53)*sh}) scale(${c.s}) rotate(${sc.rot||0}) translate(${-c.x},${-c.y})`;
  let base=(sc.bg||'')+(sc.panel?g(tr,sc.panel):'')+(sc.scr||'');
  if(sc.gray) base=`<g filter="url(#gray)">${base}</g><rect width="1080" height="608" fill="url(#scan)"/>`;
  let panelInner=base+sc.over;
  const tilt=sc.gray? -0.6:0;
  let s=DEFS+DEFS2;
  s+=`<rect width="1080" height="1920" fill="#08070a"/>`;
  s+=`<g transform="translate(0,652) rotate(${tilt},540,304)"><g clip-path="url(#pc)">${panelInner}</g></g>`;
  s+=`<rect x="160" y="474" width="760" height="172" rx="12" fill="#DC273B"/>
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU SKI TOO CLOSE</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">TO A TREE IN DEEP SNOW?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
