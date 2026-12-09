// ---------- ep30: climbing out of a stuck elevator (FRONT X-RAY building cutaway, floor indicator, YOU-ARE-HERE map punchline) ----------
const HERO={skin:'#D9A47C',hair:'#2B1D18',top:'#9CC3EA',pants:'#33384A',shoe:'#3A2A24',hairStyle:'full'};
const COW={skin:'#8D5A3C',hair:'#1E1512',top:'#E07A3C',pants:'#3E3550',shoe:'#2A2330',hairStyle:'wavy'};
const HS=0.75, HX=750;
const CL=620, CR=880, CT=40, CF=340;           // cab left/right/top/floor (world)
const FL={5:-370,4:50,3:470,2:890,1:1310};      // floor levels (top of slab)
const SL=600, SR=900;                          // shaft column
const COWX=1060; const BPX=CR-62; let HOOKB=-1;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), n11:P_('n1.1'), n11e:PE('n1.1'), h10:P_('h1.0'), h11:P_('h1.1'), h11e:PE('h1.1'),
  n20:P_('n2.0'), n20e:PE('n2.0'), n21:P_('n2.1'), n22:P_('n2.2'), n22e:PE('n2.2'), n30:P_('n3.0'), n30e:PE('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1'), h20:P_('h2.0'), h20e:PE('h2.0') });
  KT.fz=KT.h20e+0.55; KT.open0=KT.n20+0.1; KT.open1=KT.n20e+0.35; KT.flick=KT.n31+0.75; KT.leg0=KT.n30-0.05; KT.leg1=KT.n30+1.0; return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
const ARM1=50, ARM2=46;
const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);
// ================= BUILDING (world, front x-ray cutaway) =================
function plant(x,y,sc){ return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-22,0 L22,0 L17,-40 L-17,-40Z" fill="#C2693A" stroke="${OL}" stroke-width="4"/>${[[-30,-90,-30],[0,-110,0],[28,-88,30],[-18,-70,-50],[20,-66,50]].map(([lx,ly,r])=>`<ellipse cx="${lx}" cy="${ly}" rx="14" ry="36" transform="rotate(${r},${lx},${ly})" fill="${r%20?'#3E8A55':'#4FA266'}" stroke="${OL}" stroke-width="3.5"/>`).join('')}</g>`; }
function corridor(F,side,o){ // side -1 left (x<SL), +1 right (x>SR); room from F-386 (ceiling) to F (floor)
  const top=F-386, x0=side<0?-1100:SR, x1=side<0?SL:2100; let s='';
  const wall=F===FL[3]?'#E9DFCC':F===FL[4]?'#DCE6E4':'#D9D2C4';
  s+=`<rect x="${x0}" y="${top}" width="${x1-x0}" height="386" fill="${wall}"/>`;
  s+=`<rect x="${x0}" y="${F-110}" width="${x1-x0}" height="110" fill="${lc(wall,'#8A7A66',0.22)}"/><path d="M${x0},${F-110} L${x1},${F-110}" stroke="${OL}" stroke-width="3" opacity=".5"/>`;
  s+=`<rect x="${x0}" y="${top}" width="${x1-x0}" height="26" fill="#F4F1EA"/><path d="M${x0},${top+26} L${x1},${top+26}" stroke="${OL}" stroke-width="2.5" opacity=".4"/>`;
  for(let x=x0+60;x<x1;x+=220) s+=`<rect x="${x-34}" y="${top+26}" width="68" height="9" rx="3" fill="#FFF8DE"/><path d="M${x-60},${top+35} L${x-110},${F-10} L${x+110},${F-10} L${x+60},${top+35}Z" fill="#FFF6D0" opacity=".10"/>`;
  // floor line + skirting
  s+=`<rect x="${x0}" y="${F-10}" width="${x1-x0}" height="10" fill="#7A6A58"/>`;
  if(side<0){
    // big window at the far end with a city view
    const wx=-120; s+=`<rect x="${wx}" y="${top+70}" width="260" height="200" fill="${o.dim?'#41506A':'#9CC9E6'}" stroke="${OL}" stroke-width="5"/>`;
    for(let i=0;i<6;i++){ const bx=wx+10+i*42, bh=50+((i*37)%70); s+=`<rect x="${bx}" y="${top+270-bh}" width="34" height="${bh}" fill="${o.dim?'#2E3A50':'#6C8FB0'}"/>`; for(let j=0;j<3;j++) s+=`<rect x="${bx+6}" y="${top+270-bh+10+j*18}" width="8" height="8" fill="#FFF3B0" opacity=".7"/>`; }
    s+=`<path d="M${wx+130},${top+70} L${wx+130},${top+270} M${wx},${top+170} L${wx+260},${top+170}" stroke="${OL}" stroke-width="5"/><rect x="${wx-10}" y="${top+266}" width="280" height="12" rx="3" fill="#F4F1EA" stroke="${OL}" stroke-width="3"/>`;
    if(F===FL[3]){ s+=`<g transform="translate(470,${top+92})"><rect x="-58" y="-30" width="116" height="60" rx="8" fill="#2F6B8E" stroke="${OL}" stroke-width="3"/><text y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">3</text><text x="0" y="-38" text-anchor="middle" font-size="14" font-weight="800" fill="#2F6B8E">FLOOR</text></g>`;
      
      // water cooler + framed city print
      s+=`<g transform="translate(200,${F-10})"><rect x="-26" y="-120" width="52" height="120" rx="6" fill="#E9ECEF" stroke="${OL}" stroke-width="3.5"/><rect x="-18" y="-96" width="36" height="22" rx="3" fill="#C9CED6" stroke="${OL}" stroke-width="2"/><circle cx="-8" cy="-85" r="4" fill="#5EC8FF"/><circle cx="8" cy="-85" r="4" fill="#E5383B"/><path d="M-20,-120 Q-24,-176 0,-178 Q24,-176 20,-120Z" fill="#9FD9F5" fill-opacity=".8" stroke="${OL}" stroke-width="3.5"/><path d="M-10,-160 Q-6,-170 2,-170" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>`;
      s+=`<g transform="translate(250,${top+120})"><rect x="-54" y="-38" width="108" height="76" fill="#F4F1EA" stroke="${OL}" stroke-width="4"/><rect x="-44" y="-28" width="88" height="56" fill="#F6B26B"/><circle cx="20" cy="-10" r="10" fill="#FFE07A"/><path d="M-44,28 L-30,0 L-16,14 L0,-6 L18,18 L44,4 L44,28Z" fill="#5A7FA8"/></g>`;
      s+=`<g transform="translate(40,${F-10})"><rect x="-34" y="-62" width="68" height="62" rx="4" fill="#5A6470" stroke="${OL}" stroke-width="3"/><rect x="-28" y="-56" width="56" height="20" fill="#7D8794"/><text x="0" y="-41" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">PRINTER</text><rect x="-20" y="-76" width="40" height="14" fill="#fff" stroke="${OL}" stroke-width="2"/></g>`;
      // notice board
      s+=`<g transform="translate(-20,${top+120})"><rect x="-50" y="-40" width="100" height="80" rx="4" fill="#C79A6C" stroke="${OL}" stroke-width="3"/><rect x="-40" y="-30" width="34" height="26" fill="#fff" transform="rotate(-6,-23,-17)"/><rect x="4" y="-26" width="34" height="40" fill="#FFF3B0" transform="rotate(5,21,-6)"/></g>`; }
    if(F===FL[4]) s+=`<g transform="translate(470,${top+92})"><rect x="-58" y="-30" width="116" height="60" rx="8" fill="#2F6B8E" stroke="${OL}" stroke-width="3"/><text y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">4</text></g>`;
    if(F===FL[2]) s+=`<g transform="translate(470,${top+92})"><rect x="-58" y="-30" width="116" height="60" rx="8" fill="#5A6470" stroke="${OL}" stroke-width="3"/><text y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">2</text></g><g transform="translate(300,${F-10})"><rect x="-40" y="-90" width="80" height="70" rx="6" fill="#4C8FD0" stroke="${OL}" stroke-width="3"/><rect x="-46" y="-24" width="92" height="12" fill="#6E6E78" stroke="${OL}" stroke-width="3"/><circle cx="-30" cy="-6" r="7" fill="#333"/><circle cx="30" cy="-6" r="7" fill="#333"/><path d="M30,-90 L50,-150" stroke="#8A5A34" stroke-width="5"/></g>`;
  } else {
    if(F===FL[3]) s+=plant(924,F-10,0.7);
    if(F===FL[3]){ // call button + door to an office + clock
      s+=`<g transform="translate(960,${F-200})"><rect x="-14" y="-28" width="28" height="56" rx="6" fill="#C9CED6" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-10" r="7" fill="${o.call?'#FFD45C':'#fff'}" stroke="${OL}" stroke-width="2"/><circle cx="0" cy="12" r="7" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M-3,-10 l3,-4 l3,4 M-3,12 l3,4 l3,-4" stroke="${OL}" stroke-width="2" fill="none"/></g>`;
      s+=`<g transform="translate(1160,${F})"><rect x="-60" y="-250" width="120" height="250" fill="#8A5A34" stroke="${OL}" stroke-width="4"/><circle cx="40" cy="-120" r="6" fill="#F6C945" stroke="${OL}" stroke-width="2"/><rect x="-40" y="-226" width="80" height="26" rx="4" fill="#F4F1EA"/><text x="0" y="-207" text-anchor="middle" font-size="14" font-weight="800" fill="#2a2018">OFFICE</text></g>`;
      s+=`<g transform="translate(990,${top+70})"><circle r="26" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M0,0 L0,-17 M0,0 L12,4" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/></g>`; }
    if(F===FL[4]){ s+=`<g transform="translate(1080,${F})"><rect x="-70" y="-250" width="140" height="250" fill="#5A6E8A" stroke="${OL}" stroke-width="4"/><rect x="-54" y="-226" width="108" height="30" rx="4" fill="#F4F1EA"/><text x="0" y="-205" text-anchor="middle" font-size="15" font-weight="900" fill="#2a2018">MEETING 4B</text><circle cx="50" cy="-120" r="6" fill="#F6C945" stroke="${OL}" stroke-width="2"/></g>`; }
    if(F===FL[2]) s+=plant(1000,F-10,0.8);
  }
  return s; }
function slab(F){ return `<rect x="-1100" y="${F}" width="3200" height="34" fill="#9C9690"/><path d="M-1100,${F} L2100,${F}" stroke="${OL}" stroke-width="4"/><path d="M-1100,${F+34} L2100,${F+34}" stroke="${OL}" stroke-width="3" opacity=".6"/>`+Array.from({length:40},(_,i)=>`<path d="M${-500+i*50},${F+30} l20,-26" stroke="#7E7872" stroke-width="2.5"/>`).join(''); }
function shaftBack(){ let s=`<rect x="${SL}" y="-900" width="${SR-SL}" height="3000" fill="url(#shaftG)"/>`;
  // rails + brackets
  [SL+14,SR-14].forEach(x=>{ s+=`<rect x="${x-5}" y="-900" width="10" height="3000" fill="#7D8794"/><path d="M${x-5},-900 L${x-5},2100" stroke="#4A5260" stroke-width="2"/>`; for(let y=-860;y<2100;y+=140) s+=`<rect x="${x-10}" y="${y}" width="20" height="10" fill="#5C6470" stroke="#3A404A" stroke-width="2"/>`; });
  // brick texture
  for(let y=-880;y<2100;y+=36) for(let x=SL+30;x<SR-30;x+=70) s+=`<rect x="${x+((y/36)%2?35:0)}" y="${y}" width="62" height="28" fill="#ffffff" opacity=".035"/>`;
  // landing door frames of each floor (seen from inside the shaft, x-ray dashed)
  [5,4,3,2,1].forEach(f=>{ const F=FL[f]; s+=`<rect x="680" y="${F-226}" width="140" height="226" fill="none" stroke="#8FB8D8" stroke-width="3" stroke-dasharray="10 8" opacity=".55"/>`; });
  // counterweight (moves opposite the cab; it sits low because the cab is high)
  s+=`<g transform="translate(${SR-46},980)"><rect x="-22" y="-120" width="44" height="240" fill="#4E5562" stroke="#2A2F38" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M-22,${-96+i*48} L22,${-96+i*48}" stroke="#2A2F38" stroke-width="2"/>`).join('')}<path d="M0,-120 L0,-2000" stroke="#2A2F38" stroke-width="4"/></g>`;
  // buffer pit far below
  s+=`<rect x="700" y="1660" width="40" height="60" fill="#E5B53A" stroke="#2A2F38" stroke-width="3"/><rect x="760" y="1660" width="40" height="60" fill="#E5B53A" stroke="#2A2F38" stroke-width="3"/>`;
  s+=`<rect x="${SL}" y="1200" width="${SR-SL}" height="900" fill="url(#pitG)"/>`;
  return s; }
function cabInterior(o){ const fl=o.light==null?1:o.light; let s='';
  // cables above the cab
  [735,750,765].forEach((x,i)=>{ const wob=o.wob?Math.sin(T*30+i)*o.wob:0; s+=`<path d="M${x},${CT-20} Q${x+wob},${CT-500} ${x},-900" stroke="#2A2F38" stroke-width="4" fill="none"/>`; });
  s+=`<rect x="${CL+60}" y="${CT-30}" width="${CR-CL-120}" height="16" rx="4" fill="#5C6470" stroke="${OL}" stroke-width="3"/>`;
  // cab body: roof + floor platform
  s+=`<rect x="${CL-6}" y="${CT-16}" width="${CR-CL+12}" height="18" rx="4" fill="#6B7380" stroke="${OL}" stroke-width="4"/>`;
  // back wall: brushed steel panels
  s+=`<rect x="${CL}" y="${CT}" width="${CR-CL}" height="${CF-CT}" fill="url(#steelG)" stroke="${OL}" stroke-width="4"/>`;
  [CL+86,CL+174].forEach(x=>s+=`<path d="M${x},${CT+4} L${x},${CF-4}" stroke="#8E96A2" stroke-width="3"/>`);
  s+=`<rect x="${CL+100}" y="${CT+40}" width="60" height="110" rx="6" fill="#D7E6F2" opacity=".55" stroke="#9AA6B4" stroke-width="2"/>`; // mirror
  // handrail
  s+=`<path d="M${CL+14},${CF-110} L${CR-14},${CF-110}" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M${CL+14},${CF-110} L${CR-14},${CF-110}" stroke="#D9DEE5" stroke-width="6" stroke-linecap="round"/>`;
  // ceiling light panel + vents
  s+=`<rect x="${CL+70}" y="${CT+6}" width="${CR-CL-140}" height="14" rx="4" fill="${lc('#5A5F66','#FFF6D0',fl)}" stroke="${OL}" stroke-width="3"/>`;
  [CL+24,CR-56].forEach(x=>{ s+=`<rect x="${x}" y="${CT+6}" width="32" height="14" rx="3" fill="#3A404A" stroke="${OL}" stroke-width="2"/>`; for(let i=0;i<4;i++) s+=`<path d="M${x+5+i*7},${CT+9} L${x+5+i*7},${CT+17}" stroke="#9AA6B4" stroke-width="2"/>`; });
  // button panel on the right side
  s+=`<rect x="${BPX-15}" y="${CT+96}" width="30" height="150" rx="6" fill="#B8BFC9" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<5;i++) s+=`<circle cx="${BPX}" cy="${CT+112+i*22}" r="7" fill="${(o.lit||0)===5-i?'#FFD45C':'#F4F1EA'}" stroke="${OL}" stroke-width="2"/><text x="${BPX}" y="${CT+115+i*22}" text-anchor="middle" font-size="9" font-weight="900" fill="#2a2018">${5-i}</text>`;
  const al=o.alarm||0; s+=`<circle cx="${BPX}" cy="${CT+228}" r="10" fill="${al>0.5&&Math.sin(T*18)>0?'#FFB3A8':'#E5383B'}" stroke="${OL}" stroke-width="2.5"/><path d="M${BPX-5},${CT+231} Q${BPX-5},${CT+221} ${BPX},${CT+221} Q${BPX+5},${CT+221} ${BPX+5},${CT+231}Z M${BPX-2},${CT+233} L${BPX+2},${CT+233}" fill="#fff" stroke="#fff" stroke-width="1.5"/>`;
  s+=`<g transform="translate(${BPX},${CT+80})"><rect x="-12" y="-10" width="24" height="20" rx="4" fill="#8E96A2" stroke="${OL}" stroke-width="2"/>${[0,1,2].map(i=>`<path d="M-7,${-5+i*5} L7,${-5+i*5}" stroke="#3A404A" stroke-width="2"/>`).join('')}</g>`;
  if(o.intercom) s+=`<circle cx="${BPX}" cy="${CT+80}" r="${16+6*Math.sin(T*12)}" fill="none" stroke="#7CF0A0" stroke-width="3" opacity=".8"/>`;
  // the gap under the cab (behind the hero so a dangling foot shows over it)
  s+=`<rect x="${CL+20}" y="${CF+48}" width="${CR-CL-40}" height="${FL[3]-CF-48}" fill="#05060A" opacity="${0.6+0.35*(o.door||0)}"/>`;
  // floor platform
  s+=`<rect x="${CL-6}" y="${CF}" width="${CR-CL+12}" height="22" rx="3" fill="#6B7380" stroke="${OL}" stroke-width="4"/><rect x="${CL+20}" y="${CF+22}" width="${CR-CL-40}" height="26" fill="#4E5562" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function cabFront(o){ const d=o.door||0; let s='';
  // door panels (translucent x-ray steel), opening to the sides
  const lE=750-96*d, rE=750+96*d;
  const pane=(x0,x1)=>x1-x0<2?'':`<rect x="${x0}" y="${CT+24}" width="${x1-x0}" height="${CF-CT-24}" fill="#C7D2DE" fill-opacity="${0.14+0.08*(1-d)}" stroke="#E9F2FA" stroke-opacity=".6" stroke-width="3"/>`;
  s+=pane(654,lE)+pane(rE,846);
  // frame posts + header with the floor indicator
  s+=`<rect x="${CL}" y="${CT}" width="34" height="${CF-CT}" fill="#8E96A2" stroke="${OL}" stroke-width="4"/><rect x="${CR-34}" y="${CT}" width="34" height="${CF-CT}" fill="#8E96A2" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${CL}" y="${CT}" width="${CR-CL}" height="26" fill="#8E96A2" stroke="${OL}" stroke-width="4"/>`;
  const ind=o.ind||'stuck'; s+=`<rect x="712" y="${CT+3}" width="76" height="20" rx="4" fill="#141218" stroke="${OL}" stroke-width="2"/>`;
  if(ind==='stuck'){ const bl=Math.sin(T*9)>0; s+=`<text x="732" y="${CT+19}" text-anchor="middle" font-size="16" font-weight="900" fill="#FF6B5E" font-family="monospace">3</text><text x="750" y="${CT+19}" text-anchor="middle" font-size="14" font-weight="900" fill="${bl?'#FF6B5E':'#5a2020'}">?</text><text x="768" y="${CT+19}" text-anchor="middle" font-size="16" font-weight="900" fill="#FF6B5E" font-family="monospace">4</text>`; }
  else s+=`<text x="750" y="${CT+19}" text-anchor="middle" font-size="16" font-weight="900" fill="#7CF0A0" font-family="monospace">${ind}</text>`;
  // floor-3 landing sill + corridor floor in front (slight top-down)
  s+=`<path d="M-500,${FL[3]} L1500,${FL[3]} L1500,${FL[3]+40} L-500,${FL[3]+40}Z" fill="#B8A58A"/><path d="M680,${FL[3]} L820,${FL[3]} L826,${FL[3]+8} L674,${FL[3]+8}Z" fill="#C9CED6" stroke="${OL}" stroke-width="2.5"/>`;
  for(let i=0;i<30;i++) s+=`<path d="M${-500+i*70},${FL[3]} L${-520+i*72},${FL[3]+40}" stroke="#A8957A" stroke-width="2"/>`;
  s+=`<path d="M-500,${FL[3]} L1500,${FL[3]}" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="-500" y="${FL[3]+40}" width="2000" height="34" fill="#9C9690"/><path d="M-500,${FL[3]+40} L1500,${FL[3]+40}" stroke="${OL}" stroke-width="4"/>`+Array.from({length:40},(_,i)=>`<path d="M${-500+i*50},${FL[3]+70} l20,-26" stroke="#7E7872" stroke-width="2.5"/>`).join('');
  // the floor-3 slab is cut away in front of the shaft: show the shaft continuing down
  s+=`<rect x="${SL}" y="${FL[3]+40}" width="${SR-SL}" height="34" fill="#0A0C12"/><path d="M${SL},${FL[3]+40} L${SL},${FL[3]+74} M${SR},${FL[3]+40} L${SR},${FL[3]+74}" stroke="${OL}" stroke-width="4"/>`;
  return s; }
function cowState(t,o){ // coworker waiting on floor 3 (right corridor)
  const q=Object.assign({x:COWX,y:FL[3],s:0.72,seed:3,face:'bored',blink:blinkAt(T,4),mouth:0,armL:armL(-30,-110),armR:armR(30,-112),lookX:-4,flip:false},o||{});
  return q; }
function cup(hx,hy){ return `<g transform="translate(${hx},${hy})"><path d="M-12,-30 L12,-30 L9,4 L-9,4Z" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="-13" y="-36" width="26" height="8" rx="3" fill="#6B3E26" stroke="${OL}" stroke-width="2.5"/><rect x="-10" y="-20" width="20" height="10" fill="#C8453A"/></g>`; }
function phone(hx,hy,lit){ return `<g transform="translate(${hx},${hy}) rotate(-10)"><rect x="-11" y="-36" width="22" height="40" rx="5" fill="#24222A" stroke="${OL}" stroke-width="2.5"/><rect x="-8" y="-32" width="16" height="30" rx="2" fill="${lit?'#7FD8FF':'#3A3A46'}"/></g>`; }
function tie(){ return `<path d="M0,-160 L-9,-150 L-5,-104 L0,-94 L5,-104 L9,-150Z" fill="#C8453A" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M-6,-160 L6,-160 L0,-151Z" fill="#A8302A" stroke="${OL}" stroke-width="2.5"/><path d="M-30,-170 Q-20,-120 22,-118" stroke="#2F6B8E" stroke-width="4" fill="none"/><rect x="14" y="-124" width="22" height="30" rx="3" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="18" y="-118" width="14" height="8" fill="#2F6B8E"/>`; }
// legs: standing / one leg over the edge (step forward-down past the sill => drawn lower than the floor line)
function legsSvg(st,P){ let s=''; const hip=[[-18,-66],[18,-66]];
  const leg=(hx,hy,kx,ky,fx,fy,sd)=>`<path d="M${hx},${hy} L${kx},${ky} L${fx},${fy}" stroke="${OL}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${hx},${hy} L${kx},${ky} L${fx},${fy}" stroke="${st.pants}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="${fx+sd*4}" cy="${fy+2}" rx="19" ry="10" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/>`;
  const st1=P.step||0, sw=P.sway||0;
  // left leg stays on the cab floor (knee bends as he crouches)
  const cr=P.crouch||0; s+=leg(-18,-66+cr,-30-cr,-38+cr*0.5,-22,-4,-1);
  // right leg: lifts and goes over the edge, hanging below the floor line
  const fx=mix(18,34,st1)+sw*6, fy=mix(-4,122,st1), kx=mix(18,52,st1), ky=mix(-36,26,st1);
  s+=leg(18,-66+cr,kx,ky,fx,fy,1);
  return s; }
function heroO(o){ return Object.assign({x:HX,y:CF,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),armL:aL(-60,-72),armR:aR(62,-74),mid:tie()},o); }
// ================= WIDGETS =================
function meetW(k,line1,line2,col2){ if(k<=0.01) return ''; const c=col2||'#F6C945'; let s=`<g transform="translate(24,18) scale(${k})"><rect width="330" height="92" rx="16" fill="#1d1b24" stroke="${c}" stroke-width="3"/>`;
  s+=`<g transform="translate(42,46)"><rect x="-17" y="-28" width="34" height="56" rx="7" fill="#2f2c38" stroke="#fff" stroke-width="2.5"/><circle cy="-2" r="10" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M0,-2 L0,-9 M0,-2 L5,1" stroke="#fff" stroke-width="2.5"/></g>`;
  s+=`<text x="80" y="38" font-size="22" font-weight="900" fill="#fff" font-family="monospace">${line1}</text><text x="80" y="72" font-size="18" font-weight="800" fill="${c}">${line2}</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">STUCK BETWEEN FLOORS?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+300*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"FORCE THE DOORS",0.78,st.cross||0,0)+row(56,"PRESS THE ALARM",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="0" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/><path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/><text x="${w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function notes(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<3;i++){ const p=(T*0.6+i/3)%1; s+=`<text x="${x+Math.sin(p*6+i)*10+i*14}" y="${y-p*50}" font-size="${20}" font-weight="900" fill="#2F6B8E" opacity="${k*(1-p)}">♪</text>`; } return s; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="330" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
// ================= WORLD =================
function world(o){ let s='';
  [4,3,2,1,5].forEach(f=>{ s+=corridor(FL[f],-1,{dim:f<3})+corridor(FL[f],1,{call:o.call&&f===3}); });
  [5,4,2,1].forEach(f=>s+=slab(FL[f]));
  s+=shaftBack();
  s+=`<rect x="-1100" y="${FL[3]+40}" width="3200" height="1700" fill="url(#downG)"/>`;
  const dy=o.cabDy||0;
  s+=`<g transform="translate(0,${dy})">`+cabInterior(o)+`</g>`;
  if(o.hero) s+=`<g transform="translate(0,${dy})">`+o.hero+`</g>`;
  s+=`<g transform="translate(0,${dy})">`+cabFront(o)+`</g>`;
  if(o.cow) s+=o.cow;
  // falling pebble in the shaft
  if(o.pebble!=null&&o.pebble>0&&o.pebble<1){ const y=CF+60+o.pebble*o.pebble*1200; s+=`<circle cx="${760}" cy="${y}" r="6" fill="#9C9690" stroke="${OL}" stroke-width="2"/>`; }
  // dust from the flicker clunk
  if(o.dust>0) for(let i=0;i<10;i++){ const p=clamp(o.dust+hsh(i)*0.3-0.15); s+=`<circle cx="${640+hsh(i+3)*220}" cy="${CT-10+p*200}" r="${2+hsh(i+7)*3}" fill="#B9B2A6" opacity="${(1-p)*0.8}"/>`; }
  // flicker darkness over the cab
  if(o.dark>0) s+=`<rect x="${CL}" y="${CT+dy}" width="${CR-CL}" height="${CF-CT}" fill="#000" opacity="${o.dark}"/>`;
  return s; }
// ================= BAD PATH =================
function heroBad(t){ const k=kt(); let o=heroO({});
  const doorHand=d=>[[mix(-8,-126,d),-150],[mix(8,126,d),-150]]; // hands on the door edges (local)
  const d=E(t,k.open0,k.open1); let P={};
  if(t<k.open0){ // fingers in the crack, tugging
    const tug=Math.sin(T*9)*3; const h=doorHand(0.18);
    o.armL=aL(-40+tug,-118,HOOKB); o.armR=aR(40-tug,-118,-HOOKB); o.face=t>k.h10-0.1&&t<k.h11e+0.2?'yell':'suspicious'; o.lean=0; o.shake=t<k.h10?0.3:0;
    if(t>=k.h10-0.1&&t<k.h11e+0.2){ o.lookX=-3; }
  } else if(t<k.n21-0.1){ const h=doorHand(0.18+0.82*d); o.armL=aL(h[0][0],h[0][1],-1); o.armR=aR(h[1][0],h[1][1],1); o.face=d<0.95?'yell':'proud'; o.shake=d<0.95?0.8:0; }
  else if(t<k.leg0){ const h=doorHand(1); o.armL=aL(h[0][0],h[0][1],-1); o.armR=aR(h[1][0],h[1][1],1); o.face='shock'; o.lookY=5; o.lookX=t<k.n22?0:-2; }
  else { // step to the edge: one leg over the gap, hands gripping the open door edges
    const st=E(t,k.leg0,k.leg1); P.step=st; P.crouch=8*st; P.sway=Math.sin(T*3)*st*0.6;
    o.armL=aL(-126,mix(-150,-176,st),-1); o.armR=aR(126,mix(-150,-176,st),1); o.face=t<k.flick?'proud':'scared'; o.lookY=t<k.flick?5:-1; o.lookX=t<k.flick?2:-3;
    o.y=CF+6*st; o.x=HX+6*st;
    if(t>=k.flick){ o.shake=t<k.flick+0.4?1:0.25; }
    if(t>=k.h20-0.05) o.face='panic';
  }
  o.legsSvg=legsSvg(HERO,P);
  return o; }
function cowBad(t){ const k=kt(); const q=cowState(t,{});
  const sip=Math.max(0,Math.sin((t-0.8)*1.4)); q.armR=lerpA(armR(30,-112),armR(14,-196,1),t<k.open0?A(sip,0.6,1):0);
  q.holdR=(hx,hy)=>cup(hx,hy); q.armL=armL(-26,-116,-1);
  q.holdL=(hx,hy)=>`<rect x="${hx-14}" y="${hy-6}" width="28" height="12" rx="5" fill="#3A3A46" stroke="${OL}" stroke-width="2"/>`;
  if(t<k.open0){ q.face='bored'; q.lookX=-4; q.lookY=t%4<2?3:0; }
  else if(t<k.flick){ q.face='shock'; q.lookX=-5; q.armR=armR(10,-120); }
  else { q.face='scared'; q.lookX=-5; q.armR=armR(10,-120); q.shake=0.3; }
  return q; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0;
  const d=E(t,k.open0,k.open1);
  // camera
  const C0=[1.28,765,262], C1=[1.0,705,292], C2=[1.16,760,255], C3=[1.25,760,282], C4=[0.66,780,820], C5=[1.15,762,300], C6=[1.32,768,286];
  const cv=camK(t,[[0,C0],[k.n11e-0.3,C1],[k.h11e+0.2,C1],[k.open0+0.1,C2],[k.n21-0.15,C3],[k.n22-0.05,C3],[k.n22+0.7,C4],[k.n22e+0.15,C4],[k.n30+0.35,C5],[k.h20-0.2,C6]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const ho=heroBad(t), co=cowBad(t);
  const fl=t>=k.flick&&t<k.flick+0.75?((Math.floor((t-k.flick)*14)%3==0)?0.15:1):1;
  const dark=t>=k.flick&&t<k.flick+0.75?(1-fl)*0.55:0;
  const jolt=t>=k.flick?Math.exp(-(t-k.flick)*6)*Math.sin((t-k.flick)*40)*5:0;
  const peb=t>=k.n22-0.1?L(t,k.n22-0.1,k.n22+1.8):-1;
  panel=world({door:0.18+0.82*d,hero:person(ho,HERO),cow:person(co,COW),light:fl,dark,cabDy:jolt,wob:t>k.flick?2*Math.exp(-(t-k.flick)*3):0,dust:t>=k.flick?L(t,k.flick,k.flick+1.4):0,pebble:peb,call:1});
  // overlays
  over+=meetW(1,t<k.fz-0.2?('MEETING IN '+['3:00','2:59','2:58','2:57','2:56','2:55','2:54','2:53','2:52','2:51','2:50','2:49','2:48','2:47','2:46','2:45','2:44','2:43','2:42','2:41','2:40'][Math.min(20,Math.floor(t))]):'MEETING: 2:40','PATIENCE: 0%','#FF6B5E');
  if(t<k.n11e+0.2) over+=badge(SX(750)+150,Math.max(44,SY(CT)+10),'STUCK',{sc:popS(t,0.15)*(1-A(t,k.n11e-0.1,k.n11e+0.2)),fs:26,bg:'#E5383B',fg:'#fff',rot:-3});
  if(t<k.open0+0.3) over+=sideLbl(SX(CL+34),SY(CF+90),'GAP',(t<0.3?1:1)*(1-A(t,k.open0,k.open0+0.3)),'#E5383B','#fff',false);
  // GUESS poll + alarm button tag during the complaint
  over+=poll(330,215,0.62*popS(t,k.h10+0.05)*(1-A(t,k.open0-0.1,k.open0+0.2)),{fill:A(t,k.h10+0.15,k.h11e)});
  over+=tag2(SX(CR-10),SY(CT+150),'PRESS ME.','MY ONLY JOB.',popS(t,k.h11-0.2)*(1-A(t,k.open0+0.6,k.open0+0.9))*Math.min(1,CAM.s*0.85),'#fff','#2a2018',0);
  over+=notes(SX(CL+40),SY(CT+20),t<k.flick?1:0);
  if(t>=k.n21-0.1&&t<k.n22+0.6) over+=sideLbl(SX(CL+34),SY(CF+90),'GAP',popS(t,k.n21)*(1-A(t,k.n22+0.3,k.n22+0.6)),'#E5383B','#fff',false);
  if(t>=k.n22+0.4&&t<k.n22e+0.5){ const kk=popS(t,k.n22+0.5)*(1-A(t,k.n22e+0.1,k.n22e+0.4)); over+=sideLbl(SX(SR)+12,SY(1050),'SHAFT: 3 FLOORS DOWN',kk,'#141218','#fff',true);
    over+=`<g opacity="${kk}"><path d="M${SX(SR)+40},${SY(CF+50)} L${SX(SR)+40},${SY(FL[1])}" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><path d="M${SX(SR)+30},${SY(FL[1])-14} L${SX(SR)+40},${SY(FL[1])} L${SX(SR)+50},${SY(FL[1])-14}" stroke="#fff" stroke-width="4" fill="none"/></g>`;
    over+=badge(SX(SL)-110,SY(FL[2])-40,'STAIRS? NO.',{sc:kk*popS(t,k.n22+0.9),fs:28,bg:'#fff',rot:-4}); }
  if(t>=k.flick-0.05&&t<k.flick+0.9) over+=starburst(SX(CR)+90,SY(CT)+110,popS(t,k.flick,0.2)*(1-A(t,k.flick+0.6,k.flick+0.9)),'CLUNK',undefined,undefined,30);
  if(t>=k.leg0+0.6&&t<k.fz) over+=sideLbl(SX(CL)-10,SY(CF+80),'ONE LEG OVER',popS(t,k.leg0+0.7)*(1-A(t,k.flick-0.2,k.flick)),'#F6C945','#2a2018',false);
  if(t>=k.flick+0.3) over+=sideLbl(SX(CL)-10,SY(CF-30),'LIGHTS: NOT HELPING',popS(t,k.flick+0.35),'#141218','#fff',false);
  if(t>=k.flick&&t<k.flick+0.5) shake=1.0;
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function doorsIcon(x,y,sc){ return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-44" y="-50" width="88" height="100" rx="6" fill="#8E96A2" stroke="#fff" stroke-width="3"/><rect x="-36" y="-42" width="30" height="88" fill="#C7D2DE"/><rect x="6" y="-42" width="30" height="88" fill="#C7D2DE"/><path d="M-12,-6 L-26,-6 M12,-6 L26,-6" stroke="#2a2018" stroke-width="4"/><path d="M-32,-12 L-26,-6 L-32,0 M32,-12 L26,-6 L32,0" stroke="#2a2018" stroke-width="4" fill="none"/></g>`; }
function climbIcon(x,y,sc){ return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-44" y="-50" width="88" height="70" rx="4" fill="#C7D2DE" stroke="#fff" stroke-width="3"/><rect x="-44" y="20" width="88" height="30" fill="#05060A" stroke="#fff" stroke-width="3"/><circle cx="-4" cy="-28" r="9" fill="#D9A47C" stroke="#2a2018" stroke-width="2.5"/><path d="M-4,-18 L-4,6 M-4,6 L-14,18 M-4,6 L12,34 M-4,-10 L-20,-24 M-4,-10 L14,-24" stroke="#2a2018" stroke-width="5" stroke-linecap="round"/></g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), c=P_('m1.2'), rw=P_('m1.3'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lk=0;
  if(t<c-0.15){ s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/>`;
    const r1=P_('m1.1')+1.0, r2=P_('m1.1')+2.5;
    const row=(y,ic,txt,ts,xs)=>{ const kk=popS(t,ts); if(kk<0.01) return ''; return `<g transform="translate(0,${y}) scale(1)"><g transform="translate(470,0) scale(${kk})">${ic}</g><text x="560" y="12" font-size="34" font-weight="900" fill="#fff" opacity="${kk}">${txt}</text>`+(t>=xs?`<g transform="translate(470,0) scale(${popS(t,xs,0.22)})"><path d="M-46,-46 L46,46 M46,-46 L-46,46" stroke="#E5383B" stroke-width="13" stroke-linecap="round"/></g>`:'')+`</g>`; };
    s+=row(230,doorsIcon(0,0,1),'NEVER FORCE','',a+0.15,r1);
    if(t>=a+0.15) s+=`<text x="560" y="276" font-size="34" font-weight="900" fill="#FF6B5E" opacity="${A(t,a+0.15,a+0.4)}">THE DOORS</text>`;
    s+=row(410,climbIcon(0,0,1),'NEVER','',a+1.7,r2);
    if(t>=a+1.7) s+=`<text x="560" y="456" font-size="34" font-weight="900" fill="#FF6B5E" opacity="${A(t,a+1.7,a+1.95)}">CLIMB OUT</text>`;
    label='ELEVATOR MAKERS SAY'; lk=popS(t,a); }
  else { // the very tall, very dark hole
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#0E1322" stroke="#fff" stroke-width="4"/>`;
    s+=`<rect x="600" y="110" width="160" height="412" fill="url(#shaftG)" stroke="#8FB8D8" stroke-width="3"/>`;
    s+=`<rect x="618" y="118" width="124" height="70" rx="6" fill="#C7D2DE" stroke="#fff" stroke-width="3"/><circle cx="672" cy="142" r="9" fill="#D9A47C" stroke="#2a2018" stroke-width="2.5"/><path d="M672,152 L672,176" stroke="#2a2018" stroke-width="5"/>`;
    const dk=A(t,c-0.1,c+1.2); s+=`<rect x="602" y="190" width="156" height="330" fill="url(#holeG)" opacity="${dk}"/>`;
    s+=`<path d="M790,192 L790,${mix(192,512,dk)}" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/>`;
    if(dk>0.95) s+=`<path d="M780,500 L790,514 L800,500" stroke="#fff" stroke-width="5" fill="none"/>`;
    s+=badge(905,250,'VERY TALL',{sc:popS(t,c+0.2),fs:26,bg:'#fff',rot:-3});
    s+=badge(905,330,'VERY DARK',{sc:popS(t,c+0.9),fs:26,bg:'#141218',fg:'#fff',stroke:'#fff',rot:3});
    const ns=c+1.75; if(t>=ns){ const kk=popS(t,ns); s+=`<g transform="translate(905,440) scale(${kk}) rotate(-4)"><rect x="-120" y="-36" width="240" height="72" rx="12" fill="#E5383B" stroke="#fff" stroke-width="4"/><path d="M-96,20 L-96,6 L-80,6 L-80,-8 L-64,-8 L-64,-22 L-48,-22" stroke="#fff" stroke-width="5" fill="none"/><text x="30" y="13" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">STAIRS: 0</text></g>`; }
    label='UNDER THAT GAP'; lk=popS(t,c-0.1); lcol='#fff'; }
  s+=badge(710,52,label,{sc:lk,fs:28,bg:lcol,fg:'#2a2018'});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const G0=CLIP('n4').start; return {G0, al:P_('n4.0'), alE:PE('n4.0'), ic:P_('h3.0'), icE:PE('h3.0'), end:P_('m2.0')-0.25}; }
function goodPath(t){ let panel='', over='', shake=0; const q=goodT();
  const press=q.al+1.05, back=q.icE+0.25;
  // hero walks to the panel, presses the alarm, talks to the intercom, steps back and leans on the rail
  const xK=[[q.G0,HX],[q.al+0.1,HX],[q.al+0.75,768],[back,768],[back+0.7,735]]; const hx=kval(t,xK);
  const walking=(t>q.al+0.1&&t<q.al+0.75)||(t>back&&t<back+0.7);
  let o=heroO({x:hx,face:'neutral'});
  const BTN=[BPX,CT+228], ICM=[BPX,CT+80];
  const toL=(wx,wy)=>[(wx-hx)/HS,(wy-CF)/HS];
  const bl=toL(...BTN);
  let rp=[62,-74];
  if(t>q.al+0.55&&t<press+0.45){ const k1=E(t,q.al+0.55,press-0.1)*(1-E(t,press+0.15,press+0.45)); rp=lerpA([62,-74],[bl[0]-4,bl[1]],k1); }
  o.armR=aR(rp[0],rp[1],-1);
  if(t>=q.ic-0.2&&t<back){ o.face='happy'; o.mouth=envOf('hero'); o.lookX=4; o.lookY=-3; o.tilt=6; }
  if(t>=back+0.6){ // leaning back, phone in hand, relaxed
    o.armL=aL(-20,-150,-1); o.holdL=(x,y)=>phone(x,y,1); o.face='happy'; o.lookX=-2; o.lookY=4; o.armR=aR(70,-112,-1); }
  if(t<q.al+0.1) { o.face='proud'; }
  if(walking){ o.walk=(t*2.4)%1; }
  if(!walking) o.legsSvg=legsSvg(HERO,{});
  // coworker outside: hears the bell, gives a thumbs-up and calls
  const cq=cowState(t,{}); cq.holdR=null;
  if(t>press+0.2){ cq.face='happy'; cq.armL=armL(-30,-196,-1); cq.holdL=(x,y)=>phone(x,y,1); cq.lookX=-4; }
  else { cq.armR=armR(14,-196,1); cq.holdR=(x,y)=>cup(x,y); cq.face='bored'; }
  const alarm=t>press?1:0;
  // camera
  const W=[1.02,712,288], P=[1.3,792,252], B=[1.06,735,280];
  const cv=camK(t,[[q.G0,W],[q.al+0.3,W],[press-0.2,P],[q.icE,P],[back+0.6,B]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
  panel=world({door:0,hero:person(o,HERO),cow:person(cq,COW),light:1,alarm,intercom:t>q.ic-0.2&&t<back,ind:'stuck',call:1});
  // overlays
  over+=checklist(24,124,0.68*popS(t,q.G0+0.2),[['PRESS THE ALARM',popS(t,press)],['TALK TO HELP',popS(t,q.icE-0.2)],['STAY INSIDE',popS(t,back+0.6)]]);
  over+=meetW(1,t<back+0.8?'MEETING: 2:40':'MEETING: MOVED','AIR: PLENTY (VENTS)','#7CF0A0');
  if(t>=press-0.05&&t<press+1.3){ over+=starburst(SX(CR)+90,SY(CT+30),popS(t,press,0.2)*(1-A(t,press+0.9,press+1.3)),'RING!',undefined,'#E5383B',30); }
  if(t>=press+0.15&&t<q.ic+0.2) over+=tag2(SX(CR-10),SY(CT+150),'FINALLY!','MY BIG DAY.',popS(t,press+0.2)*(1-A(t,q.ic-0.1,q.ic+0.2)),'#FFF3B0','#2a2018',0);
  if(t>=q.icE-0.3&&t<q.end){ const kk=popS(t,q.icE-0.25)*(1-A(t,q.end-0.3,q.end)); over+=`<g transform="translate(${Math.min(820,SX(ICM[0])+40)},${SY(ICM[1])+10}) scale(${kk})"><rect x="0" y="-30" width="250" height="60" rx="14" fill="#7CF0A0" stroke="#2a2018" stroke-width="4"/><text x="125" y="-4" text-anchor="middle" font-size="19" font-weight="900" fill="#2a2018">HELP IS COMING.</text><text x="125" y="20" text-anchor="middle" font-size="19" font-weight="900" fill="#2a2018">STAY INSIDE.</text></g>`; }
  if(t>=back+0.5) over+=tag2(SX(CL+60)+0,SY(CT+12),'AIR VENTS','= PLENTY OF AIR',popS(t,back+0.55)*(1-A(t,q.end-0.3,q.end)),'#9FD9F5','#0D1730',0);
  return {panel,over,shake}; }
// ================= PUNCHLINE: building directory "YOU ARE HERE" =================
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="#3A3F4A"/><rect width="1080" height="608" fill="url(#marbleG)" opacity=".5"/>`;
  for(let i=0;i<8;i++) s+=`<path d="M${i*140+40},0 L${i*140+40},560" stroke="#fff" stroke-width="2" opacity=".07"/>`;
  s+=`<rect x="0" y="560" width="1080" height="48" fill="#2A2F38"/><path d="M0,560 L1080,560" stroke="#C9A85C" stroke-width="4"/>`;
  s+=`<g transform="translate(300,560)"><path d="M-26,0 L26,0 L20,-46 L-20,-46Z" fill="#C9A85C" stroke="${OL}" stroke-width="4"/>${[[-30,-100,-30],[0,-122,0],[30,-98,30],[-20,-76,-50],[22,-72,50]].map(([lx,ly,r])=>`<ellipse cx="${lx}" cy="${ly}" rx="15" ry="40" transform="rotate(${r},${lx},${ly})" fill="${r%20?'#3E8A55':'#4FA266'}" stroke="${OL}" stroke-width="3.5"/>`).join('')}</g>`;
  s+=`<g transform="translate(60,40)"><rect width="250" height="56" rx="10" fill="#1E2A3A" stroke="#C9A85C" stroke-width="4"/><text x="125" y="37" text-anchor="middle" font-size="26" font-weight="900" fill="#C9A85C">LOBBY</text></g>`;
  const ck=popS(t,st+0.05); s+=`<g transform="translate(710,304) scale(${ck}) translate(-710,-304)">`;
  s+=`<rect x="380" y="20" width="660" height="568" rx="18" fill="#1E2A3A" stroke="#C9A85C" stroke-width="8"/><rect x="380" y="20" width="660" height="70" rx="18" fill="#C9A85C"/><rect x="380" y="70" width="660" height="20" fill="#C9A85C"/><text x="710" y="68" text-anchor="middle" font-size="34" font-weight="900" fill="#1E2A3A">BUILDING DIRECTORY</text>`;
  // building map: floors + shaft; the cab is the green SAFE box
  const bx=440, by=120, bw=540, fh=100;
  ['4','3','2','1'].forEach((f,i)=>{ const y=by+i*fh; s+=`<rect x="${bx}" y="${y}" width="${bw}" height="${fh}" fill="#E5383B" opacity=".22" stroke="#fff" stroke-width="2"/><text x="${bx+16}" y="${y+34}" font-size="22" font-weight="900" fill="#fff">${f}</text>`; });
  s+=`<rect x="${bx+215}" y="${by}" width="110" height="${4*fh}" fill="#E5383B" opacity=".55" stroke="#fff" stroke-width="3"/>`;
  const sk=popS(t,st+0.4); s+=`<g transform="translate(${bx+270},${by+fh*1.25}) scale(${sk})"><rect x="-48" y="-44" width="96" height="88" rx="8" fill="#3FB27F" stroke="#fff" stroke-width="4"/><text y="10" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">SAFE</text></g>`;
  s+=`<text x="${bx+110}" y="${by+fh*2.6}" text-anchor="middle" font-size="24" font-weight="900" fill="#FF9A90" opacity="${A(t,st+0.9,st+1.2)}">NOT SAFE</text><text x="${bx+430}" y="${by+fh*2.6}" text-anchor="middle" font-size="24" font-weight="900" fill="#FF9A90" opacity="${A(t,st+0.9,st+1.2)}">NOT SAFE</text><text x="${bx+270}" y="${by+fh*3.6}" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" opacity="${A(t,st+0.9,st+1.2)}">VERY NOT SAFE</text>`;
  // the pin: YOU ARE HERE, then slides out on "climbing out"
  const mv=E(t,m21+0.3,m21+1.5); const px=bx+270+mv*10, py=by+fh*1.25+mv*120;
  for(let i=1;i<=6;i++){ const u=i/6; if(u<mv) s+=`<circle cx="${bx+270+u*10}" cy="${by+fh*1.25+u*120}" r="4" fill="#FFD45C"/>`; }
  const pk=popS(t,st+0.7); const bob=Math.sin(T*5)*4*(1-mv);
  s+=`<g transform="translate(${px},${py-20+bob}) scale(${pk})"><path d="M0,22 C-18,0 -20,-8 -20,-18 A20,20 0 1 1 20,-18 C20,-8 18,0 0,22Z" fill="#FFD45C" stroke="#2a2018" stroke-width="4"/><circle cy="-18" r="7" fill="#2a2018"/></g>`;
  const lbl=t<m21+0.3?'YOU ARE HERE':'YOU WERE HERE'; s+=`<g transform="translate(${bx+430},${by+fh*0.95}) scale(${pk})"><rect x="-100" y="-24" width="200" height="48" rx="12" fill="#FFD45C" stroke="#2a2018" stroke-width="4"/><text y="9" text-anchor="middle" font-size="22" font-weight="900" fill="#2a2018">${lbl}</text><path d="M-100,0 L-150,${28+mv*50}" stroke="#FFD45C" stroke-width="4"/></g>`;
  s+=`</g>`;
  if(t>=m21e-0.35){ const k=popS(t,m21e-0.3,0.25); s+=`<g transform="translate(720,470) scale(${k}) rotate(-8)"><rect x="-200" y="-46" width="400" height="92" rx="16" fill="#1E2A3A" fill-opacity=".85" stroke="#E5383B" stroke-width="8"/><text y="18" text-anchor="middle" font-size="48" font-weight="900" fill="#E5383B">WRONG WAY</text></g>`; }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='bell') s=`<circle r="34" fill="#E5383B" stroke="#fff" stroke-width="4"/><path d="M-14,10 Q-14,-16 0,-16 Q14,-16 14,10Z M-6,14 L6,14" fill="#fff" stroke="#fff" stroke-width="3"/>`;
  if(kind==='doors') s=`<rect x="-30" y="-34" width="60" height="68" rx="4" fill="#8E96A2" stroke="#fff" stroke-width="3"/><path d="M0,-30 L0,30" stroke="#fff" stroke-width="3"/><path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="#FF6B5E" stroke-width="8" stroke-linecap="round"/>`;
  if(kind==='air') s=`<rect x="-34" y="-20" width="68" height="40" rx="6" fill="#3A404A" stroke="#fff" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M${-22+i*11},-12 L${-22+i*11},12" stroke="#9FD9F5" stroke-width="4"/>`).join('')}<path d="M-20,30 q10,-8 20,0 t20,0" stroke="#9FD9F5" stroke-width="4" fill="none"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.2');
  over+=badge(710,44,'STUCK IN AN ELEVATOR?',{sc:popS(t,q),fs:28,bg:'#2F6B8E',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1); const fs=26; const y0=small?-14:(lines.length==1?9:-6);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-74" width="660" height="148" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.3)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+6)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}${small?`<text x="50" y="${y0+lines.length*(fs+6)+4}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".88">${small}</text>`:''}</g>`; };
  over+=tile(705,168,q+0.05,'bell',['PRESS THE ALARM','AND STAY CALM'],null,'#3E6FC0',t<p1);
  over+=tile(705,330,p1,'doors',['NEVER FORCE THE DOORS','OR CLIMB OUT'],'(wait for trained help)','#C8453A',t>=p1&&t<p2);
  over+=tile(705,492,p2,'air',["YOU WON'T RUN OUT OF AIR"],'(elevators have air openings)','#2E8A6E',t>=p2&&t<e+0.2);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.2) over+=badge(640,548-60,'BAD IDEA',{sc:popS(t,fz+0.25),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), rw=P_('m1.3');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'serious':'worried'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=sq-0.15&&t<rw){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    if(t>=PE('m1.2')-0.4&&t<rw){ o.emo='neutral'; o.smile=true; o.wink=t>PE('m1.2')-0.3&&t<PE('m1.2')+0.25; }
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5;o.handR='remote'}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,0.3,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=P_('h3.0')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.3&&t<m21) { f.armR=[120,-10]; f.handR='point'; f.smile=true; }
    if(t>=m21&&t<m21e) { f.emo='curious'; f.armR=[120,-10]; f.handR='point'; }
    if(t>=m21e+0.4) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    if(t>=P_('m3.2')) { o.emo='neutral'; o.smile=true; }
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Your meeting can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="shaftG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A2030"/><stop offset=".5" stop-color="#262E40"/><stop offset="1" stop-color="#1A2030"/></linearGradient>
<linearGradient id="pitG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
<linearGradient id="holeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1322" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity="1"/></linearGradient>
<linearGradient id="steelG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#AEB5C0"/><stop offset=".5" stop-color="#D3D8DF"/><stop offset="1" stop-color="#AEB5C0"/></linearGradient>
<linearGradient id="marbleG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B7280"/><stop offset="1" stop-color="#2A2F38"/></linearGradient>
<linearGradient id="downG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".5" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU CLIMB OUT</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">OF A STUCK ELEVATOR?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
