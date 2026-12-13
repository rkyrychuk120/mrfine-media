// ---------- ep33: five energy drinks before an exam (HEART-RATE ECG widget, heartbeat-locked music, SPORTS BROADCAST punchline) ----------
const HERO={skin:'#E9B892',hair:'#3B2418',top:'#E07A5F',pants:'#3B3F5C',shoe:'#F4F1EC',hairStyle:'wavy'};
const HS=0.95, HX=600, DY=-200;            // hero scale, seat x, desk top (world)
const HY=DY-10+60*HS;                      // hero origin so the hip sits just above the desk top
const CEIL=-560, BEDX=1010, BEDY=-120;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), n10e:PE('n1.0'), n11:P_('n1.1'), n11e:PE('n1.1'), h10:P_('h1.0'), h10e:PE('h1.0'),
  n20:P_('n2.0'), n20e:PE('n2.0'), n30:P_('n3.0'), n30e:PE('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1'), h20:P_('h2.0'), h20e:PE('h2.0') });
  KT.open=KT.n11e-0.55;                       // pssht on "number five"
  KT.cheer0=KT.h10+0.05; KT.flex=KT.h10e-1.05;  // raise the can, flex on "unstoppable"
  KT.drink0=KT.n20-0.15; KT.drink1=KT.n20e-0.55; KT.slam=KT.n20e-0.2;
  KT.fz=KT.h20e+0.35; return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
const ARM1=50, ARM2=46;
const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);
const loc=(hx,wx,wy)=>[(wx-hx)/HS,(wy-HY)/HS];
// ================= HEART RATE (integrated so the ECG and the music agree) =================
function bpmAt(t){ const k=kt(); if(t<k.n20) return mix(112,118,clamp(t/k.n20)); if(t<k.n30) return mix(118,138,E(t,k.n20,k.n30)); return mix(138,156,E(t,k.n30,k.h20e)); }
let PHI=null;
function phiAt(t){ if(!PHI){ PHI=[0]; for(let i=1;i<2400;i++){ const tt=i/60-10; PHI.push(PHI[i-1]+bpmAt(Math.max(0,tt))/60/60); } }
  const f=(t+10)*60; const i=clamp(Math.floor(f),0,2398); return mix(PHI[i],PHI[i+1],f-i); }
function ecgY(p,wild){ p=p-Math.floor(p); let y=0;
  y+=-0.12*Math.exp(-Math.pow((p-0.12)/0.03,2));
  y+=0.18*Math.exp(-Math.pow((p-0.24)/0.008,2)) - 1.0*Math.exp(-Math.pow((p-0.27)/0.012,2)) + 0.35*Math.exp(-Math.pow((p-0.3)/0.01,2));
  y+=-0.25*Math.exp(-Math.pow((p-0.52)/0.05,2));
  if(wild) y+=wild*0.35*Math.sin(p*47+T*3)*Math.sin(p*13);
  return y; }
function beatPulse(t){ const p=phiAt(t); const f=p-Math.floor(p); return Math.exp(-Math.pow((f-0.28)/0.06,2)); }
// ================= PROPS =================
function can(x,y,rot,o={}){ // energy drink can (invented brand), grip centre at 0,0
  const c=o.c||'#18A0A8', sq=o.crushed?0.82:1; let s=`<g transform="translate(${x},${y}) rotate(${rot||0}) scale(${o.sc||1},${sq})">`;
  s+=`<rect x="-15" y="-36" width="30" height="72" rx="6" fill="${c}" stroke="${OL}" stroke-width="3.5"/>`;
  s+=`<rect x="-15" y="-36" width="30" height="10" rx="4" fill="#C9CED6" stroke="${OL}" stroke-width="3"/><rect x="-15" y="28" width="30" height="8" rx="3" fill="#C9CED6" stroke="${OL}" stroke-width="3"/>`;
  s+=`<path d="M3,-20 L-6,2 L1,2 L-4,20 L8,-4 L1,-4 L6,-20Z" fill="#F6E14A" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`;
  s+=`<path d="M-10,-24 L-10,24" stroke="#fff" stroke-width="3" opacity=".35"/>`;
  if(o.crushed) s+=`<path d="M-15,-4 L-6,2 L4,-6 L15,0" stroke="${OL}" stroke-width="2.5" fill="none"/>`;
  if(o.open) s+=`<ellipse cx="4" cy="-37" rx="6" ry="2.5" fill="#141218"/>`;
  return s+`</g>`; }
function fizz(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<12;i++){ const p=clamp(k*1.4-i*0.04); if(p<=0) continue; const a=-Math.PI/2+(hsh(i)-0.5)*1.6, r=10+p*70*(0.5+hsh(i+3));
  s+=`<circle cx="${x+Math.cos(a)*r}" cy="${y+Math.sin(a)*r}" r="${2+hsh(i+5)*4}" fill="#E8FBFF" stroke="#7FD8FF" stroke-width="1.5" opacity="${1-p}"/>`; } return s; }
function notebook(x,y,o={}){ // lies flat on the desk (perspective squash)
  let s=`<g transform="translate(${x},${y})"><path d="M-110,0 L110,0 L92,-34 L-92,-34Z" fill="#FFFDF5" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M0,0 L0,-34" stroke="#C9C1B4" stroke-width="2.5"/>`;
  for(let i=0;i<4;i++){ const yy=-7-i*7, w=86-i*4; s+=`<path d="M${-w},${yy} L-10,${yy} M10,${yy} L${w},${yy}" stroke="#9FB7E6" stroke-width="2"/>`; }
  s+=`<path d="M-80,-21 L-30,-21" stroke="#F6E14A" stroke-width="6" opacity=".7"/>`;
  return s+`</g>`; }
function laptop(x){ // seen from behind/side on the left of the desk (never in front of the hero)
  return `<g transform="translate(${x},${DY})"><path d="M-70,-4 L60,-4 L70,4 L-60,4Z" fill="#9AA6B4" stroke="${OL}" stroke-width="3"/><path d="M-62,-4 L-40,-118 L38,-110 L52,-4Z" fill="#C9CED6" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="-2" cy="-62" r="10" fill="#fff" opacity=".6"/><path d="M-60,-4 L-40,-118" stroke="#7FD8FF" stroke-width="3" opacity=".6"/></g>`; }
function deskLamp(x,on){ return `<g transform="translate(${x},${DY})"><ellipse cx="0" cy="-4" rx="34" ry="9" fill="#3A404A" stroke="${OL}" stroke-width="3"/><path d="M0,-8 L-18,-110 L30,-160" stroke="#3A404A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M14,-176 L58,-150 L40,-128 L4,-152Z" fill="#F6C945" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${on?`<path d="M40,-132 L-120,4 L110,4Z" fill="#FFE7A3" opacity=".22"/><circle cx="34" cy="-140" r="12" fill="#FFF6D0"/>`:''}</g>`; }
function bottle(x,y,rot){ return `<g transform="translate(${x},${y}) rotate(${rot||0})"><rect x="-12" y="-44" width="24" height="80" rx="9" fill="#BFE6FA" stroke="${OL}" stroke-width="3" opacity=".95"/><rect x="-12" y="-6" width="24" height="42" rx="8" fill="#7FC4F0" opacity=".7"/><rect x="-8" y="-58" width="16" height="16" rx="4" fill="#3E6FC0" stroke="${OL}" stroke-width="2.5"/><path d="M-6,-30 L-6,24" stroke="#fff" stroke-width="3" opacity=".5"/></g>`; }
function phoneP(x,y,rot,lit){ return `<g transform="translate(${x},${y}) rotate(${rot||0})"><rect x="-13" y="-24" width="26" height="48" rx="6" fill="#1E1A24" stroke="${OL}" stroke-width="2.5"/><rect x="-9" y="-19" width="18" height="36" rx="3" fill="${lit?'#7FD8FF':'#2A2F3A'}"/></g>`; }
function wallClock(x,y,h,m){ const ah=(h%12+m/60)/12*Math.PI*2, am=m/60*Math.PI*2;
  return `<g transform="translate(${x},${y})"><circle r="46" fill="#FFFDF8" stroke="${OL}" stroke-width="5"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i/12*Math.PI*2;return `<path d="M${Math.sin(a)*36},${-Math.cos(a)*36} L${Math.sin(a)*41},${-Math.cos(a)*41}" stroke="${OL}" stroke-width="${i%3?2:4}"/>`;}).join('')}<path d="M0,0 L${Math.sin(ah)*22},${-Math.cos(ah)*22}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M0,0 L${Math.sin(am)*34},${-Math.cos(am)*34}" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#E5383B"/></g>`; }
// ================= ROOM =================
function skyCol(dawn){ return [lc('#0B1030','#F6B38A',dawn),lc('#1E2A5A','#FCE3B0',dawn),lc('#3A4A7A','#BFE3F5',dawn)]; }
function windowW(x0,x1,y0,y1,dawn,id){ const c=skyCol(dawn); let s=`<rect x="${x0-14}" y="${y0-14}" width="${x1-x0+28}" height="${y1-y0+28}" rx="4" fill="#E9E1D2" stroke="${OL}" stroke-width="3"/>`;
  s+=`<g><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/></clipPath><g clip-path="url(#${id})"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${(y1-y0)*0.5}" fill="${c[0]}"/><rect x="${x0}" y="${y0+(y1-y0)*0.5}" width="${x1-x0}" height="${(y1-y0)*0.5}" fill="${c[1]}"/><rect x="${x0}" y="${y0+(y1-y0)*0.7}" width="${x1-x0}" height="${(y1-y0)*0.3}" fill="${c[2]}" opacity=".7"/>`;
  if(dawn<0.6) for(let i=0;i<12;i++) s+=`<circle cx="${x0+hsh(i+20)*(x1-x0)}" cy="${y0+8+hsh(i+24)*(y1-y0)*0.45}" r="${1+hsh(i+2)*1.4}" fill="#fff" opacity="${(0.4+0.4*Math.sin(T*3+i))*(1-dawn/0.6)}"/>`;
  s+=dawn<0.5?`<circle cx="${x1-40}" cy="${y0+44}" r="18" fill="#F4F1DE" opacity="${1-dawn*2}"/>`:`<circle cx="${x0+60}" cy="${mix(y1+30,y1-70,(dawn-0.5)*2)}" r="26" fill="#FFD36B"/>`;
  for(let i=0;i<7;i++){ const bx=x0-10+i*44+hsh(i)*8, bh=50+hsh(i+3)*90; s+=`<rect x="${bx}" y="${y1-bh}" width="40" height="${bh}" fill="${lc('#232B4A','#7E8BA8',dawn)}"/>`;
    for(let j=0;j<Math.floor(bh/22);j++) for(let k=0;k<2;k++) if(hsh(i*13+j*5+k)>0.55) s+=`<rect x="${bx+7+k*16}" y="${y1-bh+8+j*22}" width="8" height="10" fill="#FFD98A" opacity="${0.8*(1-dawn)}"/>`; }
  s+=`</g></g><path d="M${(x0+x1)/2},${y0} L${(x0+x1)/2},${y1} M${x0},${(y0+y1)/2} L${x1},${(y0+y1)/2}" stroke="#E9E1D2" stroke-width="7"/>`;
  s+=`<path d="M${x0-26},${y0-24} Q${x0-40},${(y0+y1)/2} ${x0-20},${y1+40} L${x0+16},${y1+40} Q${x0},${(y0+y1)/2} ${x0+18},${y0-24}Z" fill="#5E6FA8" stroke="${OL}" stroke-width="3"/><path d="M${x1+26},${y0-24} Q${x1+40},${(y0+y1)/2} ${x1+20},${y1+40} L${x1-16},${y1+40} Q${x1},${(y0+y1)/2} ${x1-18},${y0-24}Z" fill="#5E6FA8" stroke="${OL}" stroke-width="3"/><rect x="${x0-44}" y="${y0-32}" width="${x1-x0+88}" height="10" rx="5" fill="#9AA6B4" stroke="${OL}" stroke-width="2.5"/>`;
  return s; }
function poster(x,y,w,h,kind){ let s=`<g transform="translate(${x},${y}) rotate(${kind==2?3:-2})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${['#2E2A4A','#F2C14E','#E86A90'][kind]}" stroke="${OL}" stroke-width="3"/>`;
  if(kind==0) s+=`<circle cx="0" cy="${-h*0.12}" r="${w*0.26}" fill="#F6C945"/><path d="M${-w/2},${h*0.25} L${-w*0.1},${-h*0.05} L${w*0.15},${h*0.15} L${w/2},${-h*0.1} L${w/2},${h/2} L${-w/2},${h/2}Z" fill="#5E6FA8"/><text y="${h*0.42}" text-anchor="middle" font-size="${w*0.13}" font-weight="900" fill="#fff">DREAM BIG</text>`;
  if(kind==1) s+=`<text y="${-h*0.12}" text-anchor="middle" font-size="${w*0.2}" font-weight="900" fill="#2a2018">E=mc²</text><path d="M${-w*0.35},${h*0.1} L${w*0.35},${h*0.1} M${-w*0.3},${h*0.22} L${w*0.3},${h*0.22}" stroke="#2a2018" stroke-width="3" opacity=".5"/>`;
  if(kind==2) s+=`<path d="M0,${-h*0.28} l${w*0.09},${h*0.18} l${w*0.2},${h*0.02} l${-w*0.15},${h*0.13} l${w*0.05},${h*0.2} l${-w*0.19},${-h*0.11} l${-w*0.19},${h*0.11} l${w*0.05},${-h*0.2} l${-w*0.15},${-h*0.13} l${w*0.2},${-h*0.02}Z" fill="#fff"/>`;
  return s+`<circle cx="0" cy="${-h/2+6}" r="4" fill="#E5383B"/></g>`; }
function corkboard(x,y){ let s=`<g transform="translate(${x},${y})"><rect x="-110" y="-70" width="220" height="140" rx="6" fill="#C89B6A" stroke="${OL}" stroke-width="4"/><rect x="-104" y="-64" width="208" height="128" fill="#D9AE7E"/>`;
  s+=`<g transform="rotate(-4)"><rect x="-92" y="-54" width="104" height="70" fill="#FFFDF8" stroke="${OL}" stroke-width="2"/><text x="-40" y="-30" text-anchor="middle" font-size="15" font-weight="900" fill="#2a2018">EXAM</text><text x="-40" y="-8" text-anchor="middle" font-size="20" font-weight="900" fill="#E5383B">9:00 AM</text><ellipse cx="-40" cy="-14" rx="48" ry="20" fill="none" stroke="#E5383B" stroke-width="3"/><circle cx="-40" cy="-52" r="4" fill="#3E6FC0"/></g>`;
  s+=`<rect x="22" y="-50" width="70" height="56" fill="#F6E14A" stroke="${OL}" stroke-width="2" transform="rotate(5,57,-22)"/><path d="M32,-34 L82,-30 M30,-20 L78,-16" stroke="#2a2018" stroke-width="2.5" opacity=".6"/><rect x="-60" y="22" width="90" height="36" fill="#7FD8FF" stroke="${OL}" stroke-width="2"/><rect x="44" y="18" width="50" height="40" fill="#E86A90" stroke="${OL}" stroke-width="2"/>`;
  return s+`</g>`; }
function fairyLights(x0,x1,y){ let s=`<path d="M${x0},${y}`; for(let x=x0+40;x<=x1;x+=40) s+=` Q${x-20},${y+22} ${x},${y}`; s+=`" stroke="#3A404A" stroke-width="2.5" fill="none"/>`;
  let i=0; for(let x=x0+20;x<x1;x+=40){ const c=['#FFD36B','#FF8AB0','#7FD8FF','#9CF59C'][i%4]; const on=0.6+0.4*Math.sin(T*2.4+i*1.3); s+=`<circle cx="${x}" cy="${y+12}" r="12" fill="${c}" opacity="${0.25*on}"/><circle cx="${x}" cy="${y+12}" r="5" fill="${c}" stroke="${OL}" stroke-width="1.5" opacity="${0.6+0.4*on}"/>`; i++; }
  return s; }
function shelf(x,y){ let s=`<rect x="${x}" y="${y}" width="200" height="12" rx="3" fill="#8A6248" stroke="${OL}" stroke-width="3"/>`;
  const cols=['#C8453A','#3E6FC0','#3FB27F','#F6C945','#8E5BC2','#E07A5F','#5E6FA8'];
  let bx=x+10; for(let i=0;i<7;i++){ const w=16+hsh(i+40)*10, h=46+hsh(i+44)*30; s+=`<rect x="${bx}" y="${y-h}" width="${w}" height="${h}" rx="2" fill="${cols[i]}" stroke="${OL}" stroke-width="2.5"/>`; bx+=w+2; }
  s+=`<g transform="translate(${x+170},${y-30})"><path d="M-14,30 L-10,4 L10,4 L14,30Z" fill="#C8453A" stroke="${OL}" stroke-width="2.5"/><path d="M0,4 Q-12,-14 -6,-28 M0,4 Q8,-18 16,-24 M0,4 Q2,-20 0,-34" stroke="#3E8A55" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  return s; }
function bed(x,dawn){ let s=`<rect x="${x}" y="${BEDY-150}" width="26" height="150" rx="6" fill="#8A6248" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="${x}" y="${BEDY-6}" width="420" height="66" rx="10" fill="#8A6248" stroke="${OL}" stroke-width="3"/><rect x="${x+16}" y="${BEDY-34}" width="400" height="36" rx="12" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="${x+30}" y="${BEDY-70}" width="110" height="42" rx="18" fill="#FFFFFF" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="${x+12}" y="${BEDY+60}" width="16" height="${-BEDY-60}" fill="#5A4030"/><rect x="${x+392}" y="${BEDY+60}" width="16" height="${-BEDY-60}" fill="#5A4030"/>`;
  return s; }
function blanket(x,flat){ return `<path d="M${x+130},${BEDY-30} Q${x+150},${BEDY-(flat?52:78)} ${x+250},${BEDY-(flat?50:70)} Q${x+360},${BEDY-(flat?46:60)} ${x+420},${BEDY-34} L${x+426},${BEDY+30} L${x+124},${BEDY+30}Z" fill="#5E6FA8" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x+170},${BEDY-20} L${x+400},${BEDY-16} M${x+160},${BEDY+6} L${x+410},${BEDY+8}" stroke="#7F8FC8" stroke-width="5" opacity=".7"/><path d="M${x+130},${BEDY-30} L${x+150},${BEDY+30}" stroke="#F4F1EC" stroke-width="10"/>`; }
function room(o){ const dawn=o.dawn||0, night=1-dawn; let s='';
  s+=`<rect x="-900" y="${CEIL-300}" width="3400" height="300" fill="#1C1830"/>`;
  s+=`<rect x="-900" y="${CEIL}" width="3400" height="${-CEIL}" fill="url(#wallG)"/>`;
  for(let x=-880;x<2400;x+=60) s+=`<path d="M${x},${CEIL+20} L${x},-60" stroke="#fff" stroke-width="2" opacity=".05"/>`;
  s+=`<rect x="-900" y="${CEIL}" width="3400" height="10" fill="${lc('#B07CFF','#E9E1D2',dawn)}" opacity=".95"/><rect x="-900" y="${CEIL+10}" width="3400" height="60" fill="url(#ledGlow)" opacity="${0.8*night}"/>`;
  s+=`<rect x="-900" y="-60" width="3400" height="60" fill="#3A3250"/><rect x="-900" y="-64" width="3400" height="8" fill="#2A2440"/>`;
  s+=`<rect x="-900" y="0" width="3400" height="300" fill="url(#floorG)"/>`;
  for(let i=0;i<40;i++){ const x=-880+i*90; s+=`<path d="M${x},0 L${x-40},300" stroke="#2a2018" stroke-width="2" opacity=".18"/>`; }
  s+=`<ellipse cx="${HX}" cy="70" rx="330" ry="48" fill="#8E5BC2" opacity=".55"/><ellipse cx="${HX}" cy="70" rx="290" ry="38" fill="none" stroke="#B48AE0" stroke-width="5" opacity=".6" stroke-dasharray="14 10"/>`;
  // left wall: posters + fairy lights + backpack (low)
  s+=poster(170,-400,120,160,0)+poster(320,-330,90,110,1)+fairyLights(60,960,-500);
  s+=`<g transform="translate(935,0)"><path d="M-46,0 L-50,-80 Q-48,-104 0,-108 Q48,-104 50,-80 L46,0Z" fill="#3FB27F" stroke="${OL}" stroke-width="3"/><rect x="-30" y="-60" width="60" height="40" rx="10" fill="#2E8A6E" stroke="${OL}" stroke-width="2.5"/><path d="M-20,-108 Q0,-134 20,-108" stroke="${OL}" stroke-width="5" fill="none"/></g>`;
  s+=corkboard(470,-420)+shelf(700,-380)+wallClock(860,-470,o.clockH==null?3:o.clockH,o.clockM==null?0:o.clockM);
  s+=windowW(1090,1330,-470,-250,dawn,'wclip1')+poster(1450,-360,100,130,2);
  s+=bed(BEDX,dawn);
  if(o.bedHero) s+=o.bedHero;
  s+=blanket(BEDX,!o.bedHero);
  // chair (behind the hero)
  s+=`<rect x="${HX-70}" y="${DY-250}" width="140" height="150" rx="30" fill="#2D3550" stroke="${OL}" stroke-width="3.5"/><rect x="${HX-56}" y="${DY-236}" width="112" height="120" rx="24" fill="#3B4766"/>`;
  s+=`<path d="M${HX},${DY+60} L${HX},-24 M${HX-50},-6 L${HX+50},-6" stroke="#2A2F3A" stroke-width="10" stroke-linecap="round"/><circle cx="${HX-50}" cy="-4" r="8" fill="#141218"/><circle cx="${HX+50}" cy="-4" r="8" fill="#141218"/>`;
  if(o.hero) s+=o.hero;
  // desk (in front of the hero: top at hip level, torso stays visible)
  s+=`<path d="M360,${DY} L860,${DY} L880,${DY+22} L340,${DY+22}Z" fill="#C89B6A" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
  s+=`<rect x="350" y="${DY+22}" width="520" height="${-DY-22}" fill="#A87C52" stroke="${OL}" stroke-width="3.5"/><rect x="370" y="${DY+40}" width="200" height="70" rx="6" fill="#B88A5E" stroke="${OL}" stroke-width="2.5"/><rect x="455" y="${DY+70}" width="30" height="8" rx="4" fill="#5A4030"/><rect x="650" y="${DY+40}" width="200" height="70" rx="6" fill="#B88A5E" stroke="${OL}" stroke-width="2.5"/><rect x="735" y="${DY+70}" width="30" height="8" rx="4" fill="#5A4030"/>`;
  s+=`<path d="M360,${DY+22} L340,${DY+22}" stroke="${OL}" stroke-width="3"/>`;
  if(o.desk) s+=o.desk;
  const lampOn=o.lamp!==false; s+=deskLamp(810,lampOn);
  s+=`<rect x="-900" y="-900" width="3400" height="1300" fill="#0B1030" opacity="${(lampOn?0.18:0.42)*night}"/>`;
  if(lampOn) s+=`<circle cx="${HX+40}" cy="${DY-120}" r="260" fill="url(#lampGlow)"/>`;
  if(dawn>0) s+=`<path d="M1090,-470 L1330,-470 L1500,0 L900,0Z" fill="#FFE7A3" opacity="${0.18*dawn}"/>`;
  return s; }
// ================= HERO =================
function hoodieMid(st,o={}){ const tl=o.tilt||0; let s=`<path d="M-14,-170 L-12,-128 M14,-170 L12,-128" stroke="#F4F1EC" stroke-width="4" stroke-linecap="round"/><circle cx="-12" cy="-126" r="4" fill="#F4F1EC"/><circle cx="12" cy="-126" r="4" fill="#F4F1EC"/><path d="M-30,-96 L30,-96 L36,-66 L-36,-66Z" fill="#C8644B" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  // face extras follow the head tilt: tired eye bags, messy bun, sweat
  let f=`<g transform="rotate(${tl})"><circle cx="16" cy="-336" r="24" fill="${st.hair}" stroke="${OL}" stroke-width="4"/><path d="M-2,-322 Q16,-314 34,-322" stroke="#F6C945" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M6,-350 q8,-6 18,0" stroke="#fff" stroke-width="3" opacity=".25" fill="none"/>`;
  if(o.bags) f+=`<path d="M-34,-224 Q-23,-217 -12,-224 M12,-224 Q23,-217 34,-224" stroke="#8E5BC2" stroke-width="3" fill="none" opacity="${0.55*o.bags}" stroke-linecap="round"/>`;
  if(o.sweat) f+=`<path d="M50,-268 C55,-258 57,-252 50,-248 C43,-252 45,-258 50,-268Z" fill="#9FD6F5" stroke="${OL}" stroke-width="2.5"/><path d="M-54,-250 C-50,-242 -48,-238 -54,-234 C-60,-238 -58,-242 -54,-250Z" fill="#9FD6F5" stroke="${OL}" stroke-width="2.5" opacity="${o.sweat}"/>`;
  if(o.zz) f+=[0,1,2].map(i=>{const p=(T*0.6+i/3)%1; return `<text x="${60+p*40}" y="${-300-p*80}" font-size="${20+p*16}" font-weight="900" fill="#fff" opacity="${(1-p)*o.zz}" stroke="${OL}" stroke-width="3" paint-order="stroke">Z</text>`;}).join('');
  return s+f+`</g>`; }
function heroO(o){ return Object.assign({x:HX,y:HY,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),noLegs:true,armL:aL(-56,-64),armR:aR(58,-64)},o); }
const handOver=(hx,hy)=>`<circle cx="${hx}" cy="${hy}" r="13" fill="${HERO.skin}" stroke="${OL}" stroke-width="4"/>`;
function deskCans(n,spare){ let s=''; for(let i=0;i<n;i++){ const x=690+i*34; s+=can(x,DY-26,0,{crushed:i==1||i==3,open:true,c:['#18A0A8','#E5383B','#18A0A8','#8E5BC2'][i%4]}); } if(spare) s+=spare; return s; }
function heroBad(t){ const k=kt(); let o=heroO({}); const st=Object.assign({},HERO);
  let holdR=null; o.face='spark'; o.lookX=0; let tilt=0, sweat=0;
  const shake=t<k.n20?0.15:mix(0.25,1,A(t,k.n20e-0.4,k.n30+0.3));
  // can 5 in the right hand, held up next to the face; pssht on "number five"
  const opened=t>=k.open;
  let canRot=0, ht=[62,-168], bend=-1;
  if(t<k.open){ ht=[62,-168+Math.sin(T*9)*3]; o.face=t<k.n11?'bored':'spark'; o.lookX=t<k.n11?0:3; o.lookY=t<k.n11?2:-2; const dr=Math.abs(Math.sin(T*13)); o.armL=aL(-50+Math.sin(T*6.5)*6,-66-dr*7); tilt=Math.sin(T*7.6)*2.5; }
  // tab pull: left hand comes up to the can
  // cheers: can up high; flex on "unstoppable"
  if(t>=k.cheer0&&t<k.drink0+0.1){ const p=E(t,k.cheer0,k.cheer0+0.35); ht=[mix(62,86,p),mix(-168,-262,p)]; bend=-1; canRot=mix(0,12,p); o.face='grin'; o.lookX=3; tilt=-4*p;
    if(t>=k.flex){ const f=E(t,k.flex,k.flex+0.3); o.armL=aL(mix(-56,-92,f),mix(-64,-210,f),1); o.face='spark'; } }
  // drink it fast (bottoms up), then slam it on the desk
  if(t>=k.drink0){ const p=E(t,k.drink0,k.drink0+0.35), q=E(t,k.drink1,k.drink1+0.3); const glug=Math.sin(T*16)*2;
    ht=[mix(40,62,q),mix(-196,-90,q)+glug*(1-q)]; bend=1; canRot=mix(-78,0,q); o.face=q<0.5?'neutral':'spark'; o.blink=q<0.5?1:o.blink; tilt=mix(6,0,q); o.mouth=0; }
  if(t>=k.slam){ holdR=null; ht=[60,-70]; canRot=0; }
  // shaking hands, eyes on the notes
  if(t>=k.n30-0.1){ o.face=t<k.n31?'shock':'scared'; o.lookY=5; o.lookX=-2; ht=[52,-72]; o.armL=aL(-52,-72); }
  // hand on the chest: "why is my heart so loud?"
  if(t>=k.h20-0.2){ const p=E(t,k.h20-0.2,k.h20+0.15); o.armL=aL(mix(-52,-6,p),mix(-72,-134,p),1); o.face='panic'; o.lookY=0; o.lookX=0; sweat=1; }
  o.armR=aR(ht[0],ht[1],bend);
  if(t<k.slam){ const cr=canRot, op=opened; holdR=(hx,hy)=>can(hx,hy-6,cr,{open:op})+handOver(hx,hy)+(op&&t<k.open+0.6?fizz(hx+4,hy-44,A(t,k.open,k.open+0.6)):''); }
  if(holdR) o.holdR=holdR;
  o.shake=shake; o.tilt=tilt;
  o.mid=hoodieMid(st,{tilt,bags:1,sweat:sweat||(t>=k.n30?0.6:0)});
  const spare=t>=k.slam? can(690+4*34,DY-26+mix(-20,0,E(t,k.slam,k.slam+0.12)),0,{open:true,c:'#18A0A8'}):'';
  return {o,st,desk:deskCans(4,spare)}; }
// ================= WIDGETS =================
function caffW(x,y,k,mg){ if(k<=0.01) return ''; const W=256, f=v=>16+W*clamp(v/1400); const col=mg>400?'#E5383B':'#3FB27F';
  return `<g transform="translate(${x},${y}) scale(${k})"><rect width="288" height="116" rx="16" fill="#1d1b24" stroke="#F6C945" stroke-width="3"/><text x="16" y="32" font-size="21" font-weight="900" fill="#fff">CAFFEINE</text><text x="272" y="34" text-anchor="end" font-size="27" font-weight="900" fill="${col}">${Math.round(mg/10)*10} mg</text>
  <rect x="16" y="48" width="${W}" height="22" rx="11" fill="#3A404A"/><rect x="16" y="48" width="${f(mg)-16}" height="22" rx="11" fill="${col}"/><path d="M${f(400)},42 L${f(400)},76" stroke="#7CF0A0" stroke-width="3" stroke-dasharray="5 3"/><path d="M${f(1200)},42 L${f(1200)},76" stroke="#FFB347" stroke-width="3" stroke-dasharray="5 3"/>
  <text x="${f(400)}" y="98" text-anchor="middle" font-size="16" font-weight="900" fill="#7CF0A0">400 = SAFE DAY</text><text x="${f(1200)}" y="98" text-anchor="middle" font-size="16" font-weight="900" fill="#FFB347">1,200</text></g>`; }
function heartIcon(x,y,s,c){ return `<path transform="translate(${x},${y}) scale(${s})" d="M0,12 C-30,-10 -16,-38 0,-22 C16,-38 30,-10 0,12Z" fill="${c}" stroke="#fff" stroke-width="2.5"/>`; }
function heartW(x,y,k,t,wild){ if(k<=0.01) return ''; const bpm=Math.round(bpmAt(t)), col=bpm<122?'#3FB27F':bpm<140?'#F6C945':'#FF4B6E', bp=beatPulse(t);
  let s=`<g transform="translate(${x},${y}) scale(${k})"><rect width="300" height="132" rx="16" fill="#1d1b24" stroke="${col}" stroke-width="3"/>${heartIcon(30,30,0.7+0.25*bp,col)}<text x="56" y="38" font-size="21" font-weight="900" fill="#fff">HEART</text><text x="284" y="42" text-anchor="end" font-size="34" font-weight="900" fill="${col}" font-family="monospace">${bpm}</text><text x="284" y="60" text-anchor="end" font-size="13" font-weight="800" fill="#9AA6B4">BEATS / MIN</text>`;
  s+=`<g><clipPath id="ecgc"><rect x="12" y="66" width="276" height="58"/></clipPath><g clip-path="url(#ecgc)"><path d="M12,95 L288,95" stroke="#2F3A2F" stroke-width="1"/>`;
  let d=''; for(let i=0;i<=92;i++){ const tt=t-2.4+i*2.4/92; const yy=95+ecgY(phiAt(tt),wild)*24; d+=(i?'L':'M')+(12+i*3).toFixed(1)+','+yy.toFixed(1); }
  s+=`<path d="${d}" stroke="${col}" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="288" cy="${95+ecgY(phiAt(t),wild)*24}" r="5" fill="#fff"/></g></g></g>`; return s; }
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0,left=false){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; const ox=left?-w:0;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${ox}" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/>${left?`<path d="M0,-8 L16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-9" width="6" height="18" fill="${col}"/>`:`<path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/>`}<text x="${ox+w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${ox+w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="300" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function card(x,y,k,l1,l2,bg='#141218'){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-230" y="-58" width="460" height="116" rx="18" fill="${bg}" stroke="#fff" stroke-width="5"/><text y="-6" text-anchor="middle" font-size="38" font-weight="900" fill="#fff">${l1}</text><text y="36" text-anchor="middle" font-size="24" font-weight="800" fill="#9FD9F5">${l2}</text></g>`; }
function insetFrame(x,y,w,h,label,k,inner){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="#E5383B"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
function notesCam(t,w,h,jump){ // POV of the notes: the words jump around
  let s=`<rect width="${w}" height="${h}" fill="#FFFDF5"/>`; for(let i=0;i<7;i++) s+=`<path d="M0,${54+i*26} L${w},${54+i*26}" stroke="#BFD3F2" stroke-width="2"/>`;
  s+=`<path d="M34,0 L34,${h}" stroke="#F08A8A" stroke-width="2"/>`;
  const words=['The','heart','pumps','blood','to','the','body.','It','beats','about','60-100','times','a','minute','at','rest.'];
  let x=44, row=0; words.forEach((wd,i)=>{ const ww=wd.length*12+10; if(x+ww>w-10){ x=44; row++; } const j=jump*(8+6*hsh(i)); const dx=Math.sin(T*(9+hsh(i+1)*7)+i)*j, dy=Math.cos(T*(11+hsh(i+2)*6)+i*2)*j, r=Math.sin(T*7+i)*jump*14;
    s+=`<text x="${x+dx}" y="${76+row*26+dy}" font-size="20" font-weight="700" fill="#2a2018" transform="rotate(${r},${x},${70+row*26})" font-family="Georgia,serif">${wd}</text>`; x+=ww; });
  s+=`<path d="M44,${82} L${w-30},${82}" stroke="#F6E14A" stroke-width="10" opacity=".45"/>`;
  return s; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">3 A.M. EXAM AT 9. YOU...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+260*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"ONE MORE CAN",0.78,st.cross||0,0)+row(56,"SLEEP 4 HOURS",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
// ================= BAD PATH =================
function badPath(t){ const k=kt(); let panel='', over='', shake=0;
  const h=heroBad(t); const ho=person(h.o,h.st);
  const C0=[1.16,532,-252], C1=[1.26,548,-268], C2=[1.2,540,-258], C3=[1.36,560,-272], C4=[1.5,566,-290];
  const cv=camK(t,[[0,C0],[k.n11,C0],[k.open+0.2,C1],[k.h10e,C1],[k.drink0+0.3,C2],[k.n20e,C2],[k.n30+0.4,C3],[k.h20,C3],[k.h20e+0.3,C4]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const clockM=Math.floor(mix(0,12,clamp(t/k.h20e)));
  const desk=notebook(600,DY+8)+laptop(440)+phoneP(520,DY-10,-80,false)+h.desk;
  panel=room({hero:ho,desk,clockH:3,clockM});
  // widgets: caffeine meter (left) + heart monitor (right)
  const mg=mix(960,1200,E(t,k.drink0+0.3,k.drink1+0.2)); const wild=A(t,k.h20,k.h20e+0.3);
  over+=caffW(22,20,popS(t,-0.3),mg);
  over+=heartW(758,16,popS(t,k.h10-0.2),t,wild);
  over+=poll(196,222,0.56*popS(t,k.n10+0.35)*(1-A(t,k.h10-0.45,k.h10-0.15)),{fill:A(t,k.n10+0.45,k.n11e)});
  if(t>=k.drink0+0.3&&t<k.n30) over+=sideLbl(22+288*0.92,150,'+240 mg',popS(t,k.drink0+0.35)*(1-A(t,k.n30-0.3,k.n30)),'#E5383B','#fff',true);
  // dark humour tags
  if(t>=k.open-0.1&&t<k.h10e-0.2){ over+=tag2(SX(HX+150),SY(-330),'ZERO SUGAR.','ZERO CHILL.',popS(t,k.open+0.1)*(1-A(t,k.h10e-0.5,k.h10e-0.2)),'#18A0A8','#fff'); }
  if(t>=k.n20+0.4&&t<k.n30) over+=tag2(40,262,'3:07 AM.','BRAIN: LOADING...',popS(t,k.n20+0.5)*(1-A(t,k.n30-0.3,k.n30)),'#fff','#2a2018',-3,false);
  if(t>=k.open-0.05&&t<k.open+0.5) over+=starburst(SX(HX+40),SY(-470),0.75*popS(t,k.open,0.18)*(1-A(t,k.open+0.3,k.open+0.5)),'PSSHT!',undefined,'#18A0A8',32);
  if(t>=k.slam-0.02&&t<k.slam+0.45) over+=starburst(SX(HX+300),SY(DY-120),0.6*popS(t,k.slam,0.15)*(1-A(t,k.slam+0.25,k.slam+0.45)),'CLANK',undefined,'#2a2018',30);
  // notes inset: the words jump
  const nk=popS(t,k.n31-0.25); if(nk>0.01) over+=insetFrame(24,154,300,250,'YOUR NOTES',nk,notesCam(t,300,250,A(t,k.n31-0.1,k.n31+0.4)));
  if(t>=k.n31+0.6) over+=tag2(24+300-6,154+222,'YOU READ THIS','LINE 9 TIMES.',popS(t,k.n31+0.7),'#F6C945','#2a2018',-4,false);
  // heart: big pulse on "so loud"
  if(t>=k.h20-0.1){ const bp=beatPulse(t); over+=`<g opacity="${A(t,k.h20-0.1,k.h20+0.2)}">${heartIcon(SX(HX-10),SY(HY-128*HS),0.9+0.55*bp,'#FF4B6E')}</g>`;
    over+=`<rect width="1080" height="608" fill="#FF2A4A" opacity="${0.12*bp*A(t,k.h20,k.h20+0.3)}"/>`; }
  if(t>=k.slam&&t<k.slam+0.25) shake=3*(1-A(t,k.slam,k.slam+0.25));
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function heartChar(x,y,s,o={}){ // cute heart character
  const sq=1+0.06*(o.beat||0); let g_=`<g transform="translate(${x},${y}) scale(${s*sq},${s/sq})">`;
  if(o.legs!=null){ const r=o.legs; g_+=`<path d="M-18,30 L${-22+Math.sin(r)*18},70 M18,30 L${22-Math.sin(r)*18},70" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><ellipse cx="${-22+Math.sin(r)*18+4}" cy="72" rx="12" ry="6" fill="#fff" stroke="${OL}" stroke-width="3"/><ellipse cx="${22-Math.sin(r)*18+4}" cy="72" rx="12" ry="6" fill="#fff" stroke="${OL}" stroke-width="3"/>`;
    g_+=`<path d="M-50,-4 L${-70-Math.sin(r)*14},${20+Math.cos(r)*10} M50,-4 L${70+Math.sin(r)*14},${20-Math.cos(r)*10}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>`; }
  g_+=`<path d="M0,44 C-78,-6 -60,-74 0,-38 C60,-74 78,-6 0,44Z" fill="#FF4B6E" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-36,-34 Q-46,-20 -40,-6" stroke="#fff" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/>`;
  const tired=o.tired;
  if(tired) g_+=`<path d="M-26,-6 L-10,-6 M10,-6 L26,-6" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-28,2 Q-18,8 -8,2 M8,2 Q18,8 28,2" stroke="#8E2E46" stroke-width="3" fill="none"/>`;
  else g_+=`<circle cx="-18" cy="-8" r="8" fill="${OL}"/><circle cx="18" cy="-8" r="8" fill="${OL}"/><circle cx="-15" cy="-11" r="2.5" fill="#fff"/><circle cx="21" cy="-11" r="2.5" fill="#fff"/>`;
  g_+=o.mouthO?`<ellipse cx="0" cy="16" rx="9" ry="${6+o.mouthO*5}" fill="#7A1E2E" stroke="${OL}" stroke-width="3"/>`:`<path d="M-12,14 Q0,${tired?10:22} 12,14" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  if(o.sweat) g_+=`<path d="M48,-46 C54,-34 56,-28 48,-24 C40,-28 42,-34 48,-46Z" fill="#9FD6F5" stroke="${OL}" stroke-width="3"/><path d="M-52,-30 C-47,-20 -45,-16 -52,-12 C-59,-16 -57,-20 -52,-30Z" fill="#9FD6F5" stroke="${OL}" stroke-width="3"/>`;
  if(o.band) g_+=`<path d="M-46,-40 Q0,-24 46,-40" stroke="#fff" stroke-width="12" fill="none"/><path d="M-46,-40 Q0,-24 46,-40" stroke="#3E6FC0" stroke-width="4" fill="none"/>`;
  if(o.hat) g_+=`<path d="M-44,-46 Q0,-100 44,-46Z" fill="#F6C945" stroke="${OL}" stroke-width="4"/><rect x="-54" y="-50" width="108" height="12" rx="6" fill="#F6C945" stroke="${OL}" stroke-width="4"/>`;
  if(o.badge) g_+=`<g transform="translate(26,24) rotate(8)"><rect x="-26" y="-14" width="52" height="30" rx="4" fill="#fff" stroke="${OL}" stroke-width="3"/><text y="0" text-anchor="middle" font-size="9" font-weight="900" fill="#E5383B">JOB #2</text><text y="11" text-anchor="middle" font-size="8" font-weight="800" fill="#2a2018">NIGHT</text></g>`;
  return g_+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), d=P_('m1.4'), e=PE('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,e+0.3,e+0.6)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  s+=`<rect x="360" y="88" width="700" height="462" rx="24" fill="#120A2E" stroke="#fff" stroke-width="4"/>`;
  if(t<b-0.12){ s+=badge(710,60,'FIVE CANS = ?',{sc:popS(t,a-0.25),fs:28,bg:'#F6C945'});
    for(let i=0;i<5;i++){ const ts=a-0.4+i*0.14, kk=popS(t,ts); s+=`<g transform="translate(${450+i*96},250) scale(${kk*1.5})">${can(0,0,0,{open:true,c:['#18A0A8','#E5383B','#18A0A8','#8E5BC2','#18A0A8'][i]})}</g>`;
      s+=`<text x="${450+i*96}" y="340" text-anchor="middle" font-size="22" font-weight="900" fill="#7FD8FF" opacity="${kk}">240 mg</text>`; if(i<4) s+=`<text x="${498+i*96}" y="258" text-anchor="middle" font-size="34" font-weight="900" fill="#fff" opacity="${popS(t,ts+0.1)}">+</text>`; }
    const sk=popS(t,a+1.0); s+=`<g transform="translate(710,440) scale(${sk})"><rect x="-200" y="-46" width="400" height="92" rx="20" fill="#E5383B" stroke="#fff" stroke-width="5"/><text y="18" text-anchor="middle" font-size="52" font-weight="900" fill="#fff">1,200 mg</text></g>`; }
  else if(t<c-0.12){ // three safe days in one night
    s+=badge(710,60,'SAFE FOR A WHOLE DAY: 400 mg',{sc:popS(t,b-0.12),fs:26,bg:'#3FB27F',fg:'#fff'});
    const base=500, unit=110; const gk=popS(t,b), rk=E(t,b+0.6,b+1.6);
    s+=`<path d="M420,${base} L1020,${base}" stroke="#fff" stroke-width="4"/>`;
    s+=`<rect x="470" y="${base-unit*gk}" width="150" height="${unit*gk}" rx="10" fill="#3FB27F" stroke="#fff" stroke-width="4"/><text x="545" y="${base-unit-16}" text-anchor="middle" font-size="26" font-weight="900" fill="#7CF0A0" opacity="${gk}">400</text><text x="545" y="${base+34}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">SAFE DAY</text>`;
    for(let i=0;i<3;i++){ const kk=clamp(rk*3-i); if(kk<=0) continue; s+=`<rect x="760" y="${base-unit*(i+kk)}" width="150" height="${unit*kk}" rx="10" fill="#E5383B" stroke="#fff" stroke-width="4"/><path d="M770,${base-unit*(i+1)+4} L900,${base-unit*(i+1)+4}" stroke="#fff" stroke-width="2" opacity=".5" stroke-dasharray="6 6"/>`; }
    s+=`<text x="835" y="${base+34}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">YOU, ONE NIGHT</text>`;
    s+=`<g transform="translate(960,${base-unit*3+20}) scale(${popS(t,b+1.6)}) rotate(10)"><circle r="40" fill="#F6C945" stroke="#fff" stroke-width="4"/><text y="13" text-anchor="middle" font-size="36" font-weight="900" fill="#2a2018">x3</text></g>`;
    s+=`<text x="1040" y="118" text-anchor="end" font-size="16" font-weight="700" fill="#fff" opacity=".75">FDA: most healthy adults, 400 mg a day</text>`; }
  else { // "Your heart wanted a break. You gave it a second job."
    s+=badge(710,60,t<d-0.1?'YOUR HEART, 3 A.M.':'NEW: NIGHT SHIFT',{sc:popS(t,c-0.12),fs:28,bg:'#fff'});
    const bp=beatPulse(t*1.0+3);
    if(t<d-0.1){ // dreaming of a beach chair
      s+=`<g transform="translate(870,230) scale(${popS(t,c+0.1)})"><circle cx="-60" cy="60" r="10" fill="#fff"/><circle cx="-36" cy="34" r="16" fill="#fff"/><ellipse cx="40" cy="-20" rx="120" ry="80" fill="#fff"/><path d="M-20,10 L80,10" stroke="#F2C14E" stroke-width="16"/><path d="M0,-10 L50,10 M60,-10 L10,10" stroke="#8A6248" stroke-width="6"/><circle cx="80" cy="-50" r="16" fill="#FFD36B"/><text x="40" y="-60" text-anchor="middle" font-size="18" font-weight="900" fill="#2a2018">BREAK?</text></g>`;
      s+=heartChar(600,340,1.7*popS(t,c-0.1),{tired:1,beat:bp});
      s+=[0,1,2].map(i=>{const p=(T*0.7+i/3)%1; return `<text x="${650+p*50}" y="${250-p*90}" font-size="${24+p*16}" font-weight="900" fill="#9FD9F5" opacity="${(1-p)*popS(t,c)}">z</text>`;}).join(''); }
    else { // second job: hard hat, badge, punch card
      s+=heartChar(600,330,1.6*popS(t,d-0.1),{tired:1,hat:1,badge:1,sweat:1,beat:bp});
      s+=`<g transform="translate(880,300) scale(${popS(t,d+0.15)})"><rect x="-110" y="-120" width="220" height="230" rx="12" fill="#C9CED6" stroke="#fff" stroke-width="4"/><text y="-86" text-anchor="middle" font-size="22" font-weight="900" fill="#2a2018">TIME CARD</text><rect x="-90" y="-70" width="180" height="150" fill="#FFFDF8" stroke="#2a2018" stroke-width="2"/>${['JOB 1: 24/7','JOB 2: 3 A.M.','PAY: $0'].map((l,i)=>`<text x="-78" y="${-40+i*42}" font-size="20" font-weight="900" fill="${i==1?'#E5383B':'#2a2018'}">${l}</text>`).join('')}</g>`;
      s+=`<g transform="translate(880,440) scale(${popS(t,e-0.2,0.22)}) rotate(-10)"><rect x="-90" y="-28" width="180" height="56" rx="8" fill="none" stroke="#E5383B" stroke-width="7"/><text y="13" text-anchor="middle" font-size="34" font-weight="900" fill="#E5383B">HIRED</text></g>`; } }
  s+=`</g>`;
  if(t>=e+0.25) s+=poll(705,320,0.62*popS(t,e+0.25),{cross:A(t,e+0.5,e+0.85),ok:popS(t,e+0.8)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const G0=CLIP('n4').start; return {G0, n0:P_('n4.0'), n0e:PE('n4.0'), w0:P_('h3.0'), w0e:PE('h3.0'), a0:P_('h3.1'), a0e:PE('h3.1'), b0:P_('h3.2'), b0e:PE('h3.2'), end:P_('m2.0')-0.25}; }
function goodPath(t){ let panel='', over='', shake=0; const q=goodT();
  let o=heroO({face:'neutral'}); const st=Object.assign({},HERO);
  const cut=q.b0-0.12;   // hard cut to the bed on "bed."
  if(t<cut){
    // can 5 in hand (closed) -> looks at it -> puts it down far right, slides it away
    let ht=[54,-176], bend=1, holdR=null, canAt=null; o.face='suspicious'; o.lookX=3; o.lookY=-1;
    const put=E(t,q.n0+0.9,q.n0+1.6), slide=E(t,q.n0+1.7,q.n0e+0.2);
    if(put<1){ ht=[mix(54,92,put),mix(-176,-70,put)]; bend=mix(1,-1,put)>0?1:-1; holdR=(hx,hy)=>can(hx,hy-6,0,{})+handOver(hx,hy); }
    else { ht=[mix(92,128,slide),-66]; bend=-1; canAt=[HX+mix(92,128,slide)*HS+0,DY-26]; o.face=slide>0.5?'proud':'neutral'; }
    o.armR=aR(ht[0],ht[1],bend);
    if(t>=q.n0e+0.25){ ht=[58,-64]; o.armR=aR(58,-64); canAt=[HX+128*HS,DY-26]; o.face='happy'; }
    // water
    let bottleAt=[660,DY-36], holdL=null;
    if(t>=q.w0-0.1&&t<q.a0-0.05){ const p=E(t,q.w0+0.1,q.w0+0.5), dr=E(t,q.w0+0.6,q.w0+0.9)*(1-E(t,q.w0e-0.05,q.w0e+0.25));
      o.armR=aR(mix(58,40,dr),mix(-90,-196,dr),1); bottleAt=null; holdR=(hx,hy)=>bottle(hx,hy-4,mix(0,-70,dr))+handOver(hx,hy); o.face=dr>0.5?'neutral':'happy'; o.blink=dr>0.5?1:o.blink; o.mouth=dr>0.5?0:o.mouth; if(p<0.5){ o.armR=aR(mix(58,62,p),mix(-64,-90,p),1); } }
    // alarm: phone up in the left hand
    let phoneAt=[520,DY-10];
    if(t>=q.a0-0.25){ const p=E(t,q.a0-0.25,q.a0+0.15); o.armL=aL(mix(-56,-24,p),mix(-64,-150,p),-1); phoneAt=null; holdL=(hx,hy)=>phoneP(hx+6,hy-14,8,true)+handOver(hx,hy); o.face='neutral'; o.lookX=-3; o.lookY=2; }
    if(holdR) o.holdR=holdR; if(holdL) o.holdL=holdL;
    o.mid=hoodieMid(st,{bags:0.7});
    const desk=notebook(600,DY+8)+laptop(440)+(phoneAt?phoneP(phoneAt[0],phoneAt[1],-80,false):'')+deskCans(4,canAt?can(canAt[0],canAt[1],0,{}):'')+(bottleAt?bottle(bottleAt[0],bottleAt[1],0):'');
    const cv=camK(t,[[q.G0,[1.16,532,-252]],[q.n0+0.6,[1.3,560,-270]],[q.n0e,[1.3,560,-270]],[q.w0+0.2,[1.22,548,-262]]]);
    CAM={s:cv[0],x:cv[1],y:cv[2]};
    panel=room({hero:person(o,st),desk,clockH:3,clockM:10});
    if(t>=q.n0+1.6&&t<q.w0) over+=tag2(SX(HX+128*HS)+30,SY(DY-120),'CAN 5:','DAY OFF.',popS(t,q.n0+1.7)*(1-A(t,q.w0-0.3,q.w0)),'#18A0A8','#fff');
    if(t>=q.a0) over+=insetFrame(720,150,250,190,'ALARM',popS(t,q.a0+0.05)*(1-A(t,cut-0.15,cut)),`<rect width="250" height="190" fill="#141824"/><text x="125" y="104" text-anchor="middle" font-size="58" font-weight="900" fill="#fff" font-family="monospace">7:00</text><text x="125" y="136" text-anchor="middle" font-size="20" font-weight="800" fill="#7FD8FF">AM · EXAM DAY</text><rect x="85" y="150" width="80" height="26" rx="13" fill="#3FB27F"/><circle cx="${mix(98,152,E(t,q.a0+0.3,q.a0+0.6))}" cy="163" r="10" fill="#fff"/>`);
  } else {
    // bed: lights out, 4 hours fly by, sunrise, alarm
    const tl=E(t,cut+0.5,q.end-0.15), dawn=tl;
    const hm=3*60+15+tl*(7*60-195); const ring=t>=q.end-0.55;
    const bo=heroO({x:BEDX+300,y:BEDY-55,lean:-90,blink:ring?0:1,face:ring?'shock':'neutral',mouth:0,armL:aL(-40,-60),armR:aR(40,-60)});
    bo.mid=hoodieMid(st,{});
    const desk=notebook(600,DY+8)+laptop(440)+phoneP(BEDX+460,DY+150,-80,ring)+deskCans(4,can(HX+128*HS,DY-26,0,{}))+bottle(660,DY-36,0);
    CAM={s:1.18,x:1010,y:-262};
    panel=room({bedHero:person(bo,st),desk,lamp:false,dawn,clockH:Math.floor(hm/60),clockM:hm%60});
    over+=card(560,96,0.8*popS(t,cut+0.3)*(1-A(t,q.end-0.35,q.end-0.1)),'4 HOURS LATER','sleep: the free study drug',`#141218`);
    if(!ring) over+=[0,1,2].map(i=>{const p=(T*0.6+i/3)%1; return `<text x="${SX(BEDX+60)+20+p*40}" y="${SY(-250)-p*80}" font-size="${26+p*18}" font-weight="900" fill="#fff" opacity="${(1-p)}" stroke="#141218" stroke-width="4" paint-order="stroke">Z</text>`;}).join('');
    if(ring) over+=starburst(SX(BEDX+300),SY(-420),0.6*popS(t,q.end-0.5,0.15),'BEEP BEEP',undefined,'#3FB27F',30);
  }
  over+=checklist(22,20,0.78*popS(t,q.G0+0.1),[['CAN 5: CLOSED',popS(t,q.n0e-0.3)],['WATER',popS(t,q.w0e)],['ALARM 7:00',popS(t,q.a0e)],['SLEEP',popS(t,q.b0e)]]);
  // heart monitor calms down
  over+=`<g transform="translate(758,16) scale(${popS(t,q.G0+0.2)})"><rect width="300" height="64" rx="16" fill="#1d1b24" stroke="#3FB27F" stroke-width="3"/>${heartIcon(30,32,0.6+0.15*Math.max(0,Math.sin(T*6.3)),'#3FB27F')}<text x="56" y="41" font-size="21" font-weight="900" fill="#fff">HEART</text><text x="284" y="45" text-anchor="end" font-size="30" font-weight="900" fill="#3FB27F" font-family="monospace">${t<cut?Math.round(mix(112,84,A(t,q.G0,cut))):62}</text></g>`;
  return {panel,over,shake}; }
// ================= PUNCHLINE: SPORTS BROADCAST =================
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m22=P_('m2.2'), m22e=PE('m2.2'), st=m20-0.25;
  // stadium: sky, crowd stands, track
  s+=`<rect width="1080" height="608" fill="#1C2A5A"/>`;
  for(let i=0;i<6;i++) s+=`<circle cx="${360+i*150}" cy="40" r="${70}" fill="url(#lampGlow)"/><rect x="${352+i*150}" y="26" width="16" height="28" rx="3" fill="#FFF6D0"/>`;
  s+=`<rect x="0" y="90" width="1080" height="210" fill="#2E2A4A"/>`;
  for(let r=0;r<4;r++){ s+=`<rect x="0" y="${128+r*44}" width="1080" height="8" fill="#3A3460"/>`; for(let i=0;i<26;i++){ const x=i*44+(r%2)*22+8, y=126+r*44, jmp=Math.max(0,Math.sin(T*9+i*1.7+r))*7*A(t,m21,m21+0.3), arm=jmp>3;
    const sk=['#E9B892','#C98D63','#F0C29C','#8A5A3A'][(i*3+r)%4], sh=['#E86A90','#F6C945','#7FD8FF','#9CF59C','#E07A5F','#8E5BC2'][(i+r*2)%6];
    s+=`<g transform="translate(${x},${y-jmp})"><rect x="-14" y="-6" width="28" height="22" rx="9" fill="${sh}"/>${arm?`<path d="M-12,-2 L-18,-22 M12,-2 L18,-22" stroke="${sh}" stroke-width="7" stroke-linecap="round"/>`:''}<circle cx="0" cy="-16" r="10" fill="${sk}"/><path d="M-10,-20 Q0,-30 10,-20" fill="${['#2B1D18','#6B3E26','#141218','#A0452E'][(i+r)%4]}"/></g>`; } }
  s+=`<rect x="0" y="296" width="1080" height="14" fill="#fff"/><rect x="0" y="310" width="1080" height="298" fill="#C8553D"/>`;
  const off=(T*520)%120; for(let i=0;i<5;i++) s+=`<path d="M0,${360+i*50} L1080,${360+i*50}" stroke="#fff" stroke-width="4" opacity=".75"/>`;
  for(let i=-1;i<10;i++) s+=`<path d="M${i*120+120-off},312 L${i*120+60-off},608" stroke="#fff" stroke-width="2" opacity=".2"/>`;
  // finish banner
  const bk=popS(t,st+0.1); s+=`<g transform="translate(820,200) scale(${bk})"><path d="M-200,-40 L200,-40 L200,40 L-200,40Z" fill="#fff" stroke="${OL}" stroke-width="4"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${-200+i*40}" y="-40" width="20" height="20" fill="#141218"/><rect x="${-180+i*40}" y="-20" width="20" height="20" fill="#141218"/>`).join('')}<rect x="-170" y="2" width="340" height="34" rx="6" fill="#E5383B"/><text y="28" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">3 A.M. MARATHON</text></g>`;
  // the heart runs
  const rk=popS(t,st+0.15), run=T*14; const hx=mix(500,600,E(t,st,m22));
  s+=heartChar(hx,420+Math.abs(Math.sin(run))*-14,1.25*rk,{legs:run,band:1,sweat:1,mouthO:0.6+0.4*Math.abs(Math.sin(run*0.5)),beat:Math.abs(Math.sin(run))});
  for(let i=0;i<4;i++){ const p=(T*2+i/4)%1; s+=`<path d="M${hx-120-p*120},${380+i*22} L${hx-80-p*120},${380+i*22}" stroke="#fff" stroke-width="5" opacity="${(1-p)*0.6*rk}" stroke-linecap="round"/>`; }
  // "and you never left your chair" -> inset of you on the chair, distance 0 m
  if(t>=m22-0.15){ const ck=popS(t,m22-0.1); s+=`<g transform="translate(905,445) scale(${ck})"><rect x="-150" y="-110" width="300" height="220" rx="16" fill="#fff"/><rect x="-142" y="-102" width="284" height="204" rx="12" fill="url(#wallG)"/>`;
    s+=`<rect x="-46" y="-50" width="92" height="96" rx="20" fill="#2D3550" stroke="${OL}" stroke-width="3"/>`;
    s+=`<g transform="translate(0,64) scale(.45)">${person(heroO({x:0,y:0,s:1,face:'spark',noLegs:true,armR:aR(40,-196,1),holdR:(hx,hy)=>can(hx,hy-6,-60,{open:true})+handOver(hx,hy),mid:hoodieMid(HERO,{bags:1}),shake:0.6,mouth:0}),HERO)}</g>`;
    s+=`<rect x="-142" y="46" width="284" height="56" fill="#A87C52"/><rect x="-136" y="-96" width="98" height="28" rx="8" fill="#E5383B"/><text x="-87" y="-75" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">YOU</text><text x="0" y="88" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">DISTANCE: 0 M</text></g>`; }
  // broadcast graphics: LIVE bug + lower third
  s+=`<g transform="translate(360,22)"><rect width="92" height="40" rx="8" fill="#E5383B"/><circle cx="20" cy="20" r="7" fill="#fff" opacity="${0.5+0.5*Math.sin(T*8)}"/><text x="56" y="28" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">LIVE</text></g>`;
  const lk=E(t,m21-0.1,m21+0.25); s+=`<g transform="translate(${mix(1100,360,lk)},530)"><rect width="430" height="58" rx="8" fill="#141218" stroke="#F6C945" stroke-width="3"/><rect width="120" height="58" rx="8" fill="#F6C945"/><text x="60" y="38" text-anchor="middle" font-size="24" font-weight="900" fill="#141218">HEART</text><text x="134" y="26" font-size="19" font-weight="900" fill="#fff">156 BPM · 0 SLEEP</text><text x="134" y="48" font-size="16" font-weight="800" fill="#FFB347">PERSONAL WORST</text></g>`;
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='label') s=can(-6,0,0,{c:'#18A0A8'})+`<g transform="translate(18,6)"><circle r="16" fill="none" stroke="#fff" stroke-width="5"/><path d="M11,11 L24,24" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
  if(kind==='heart') s=heartIcon(0,4,1.3,'#FF4B6E')+`<path d="M-40,4 L-24,4 L-16,-12 L-6,20 L4,-4 L40,4" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
  if(kind==='help') s=`<circle r="34" fill="#fff"/><path d="M-8,-24 L8,-24 L8,-8 L24,-8 L24,8 L8,8 L8,24 L-8,24 L-8,8 L-24,8 L-24,-8 L-8,-8Z" fill="#E5383B"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.2');
  const stopT=p2+(e-p2)*0.58;
  over+=badge(710,44,'ENERGY DRINKS?',{sc:popS(t,q),fs:28,bg:'#18A0A8',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1); const fs=26; const y0=small?-14:(lines.length==1?9:-6);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-74" width="660" height="148" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.3)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+6)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}${small?`<text x="50" y="${y0+lines.length*(fs+6)+4}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".88">${small}</text>`:''}</g>`; };
  over+=tile(705,168,q+0.05,'label',['MOST ADULTS: 400 mg A DAY','READ THE LABEL'],'check the mg on the can','#3E6FC0',t<p2);
  over+=tile(705,330,p2,'heart',['FAST HEARTBEAT?','SHAKING? CHEST PAIN?'],null,'#8E5BC2',t>=p2&&t<stopT);
  over+=tile(705,492,stopT,'help',['STOP','GET MEDICAL HELP'],null,'#C8453A',t>=stopT&&t<e+0.2);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.05) over+=badge(820,540,'BAD IDEA',{sc:popS(t,fz+0.08),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), jb=P_('m1.3'), e=PE('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v+0.2&&t<sq-0.1){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    if(t>=sq-0.1&&t<jb){ o.emo='worried'; o.armR=[120,-10]; o.handR='point'; }
    if(t>=jb&&t<e+0.5){ o.emo='neutral'; o.smile=t>=P_('m1.4'); o.armR=[70,50]; o.handR='remote'; o.wink=t>e-0.35&&t<e+0.3; }
    if(t>=e+0.5){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote'}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,0.3,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over+=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=P_('h3.0')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m22=P_('m2.2'), m22e=PE('m2.2');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.1&&t<m22) { f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m22&&t<m22e) { f.emo='neutral'; f.smile=true; }
    f.wink=t>m22e-0.1&&t<m22e+0.55; if(f.wink) f.smile=true;
    if(t>=m22e+0.3) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    if(t>=P_('m3.1')&&t<P_('m3.2')) { o.emo='neutral'; o.smile=true; }
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">That energy drink can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E3466"/><stop offset="1" stop-color="#54497E"/></linearGradient>
<linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B4E3A"/><stop offset="1" stop-color="#8A6248"/></linearGradient>
<linearGradient id="ledGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07CFF" stop-opacity=".55"/><stop offset="1" stop-color="#B07CFF" stop-opacity="0"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU DRINK 5 ENERGY</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">DRINKS BEFORE AN EXAM?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
