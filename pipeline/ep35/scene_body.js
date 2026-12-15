// ---------- ep35: fallen power line after a storm (X-RAY ground rings, slow-mo big step, nature-documentary punchline) ----------
const HERO={skin:'#E9B892',hair:'#5A2E1E',top:'#2F8F83',pants:'#3B3F5C',shoe:'#7A4A3A',hairStyle:'wavy'};
const NEIGH={skin:'#8A5A3A',hair:'#1E1A1A',top:'#C9813A',pants:'#2D3550',shoe:'#3a2a24',hairStyle:'full'};
const HS=0.78, WX=620, M_=90;                 // hero scale, wire crossing x, world units per metre
const RC=[WX+14,6];                           // centre of the electric rings on the ground
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), n11:P_('n1.1'), n12:P_('n1.2'), n12e:PE('n1.2'), h10:P_('h1.0'), h10e:PE('h1.0'), h11:P_('h1.1'), h11e:PE('h1.1'),
  n20:P_('n2.0'), n20e:PE('n2.0'), n21:P_('n2.1'), n21e:PE('n2.1'), n30:P_('n3.0'), n30e:PE('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1') });
  KT.arrive=KT.h10-0.25;               // stops in front of the wire
  KT.lift=KT.h11+0.05;                 // the big step starts
  KT.land=KT.n20+1.75;                 // front foot lands past the wire (slow motion)
  // word times inside n2.1: 'One foot here' / 'one foot there' / 'and your legs...'
  const w=TL.caps.flatMap(c=>c.words); const fw=(txt,after)=>{const x=w.find(q=>q[0].replace(/[^a-z]/gi,'').toLowerCase()===txt&&q[1]>=after);return x?x[1]:after;};
  KT.here=fw('here',KT.n21-0.1)-0.35; KT.there=fw('there',KT.here+0.3)-0.35; KT.legs=fw('legs',KT.there)-0.15;
  KT.fz=KT.n31e+0.35; return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
const ARM1=50, ARM2=46;
const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);
function handPos(a,left){ const r=Math.PI/180, sx=left?-44:44, sy=-158; const ex=sx+Math.sin(a[0]*r)*ARM1, ey=sy+Math.cos(a[0]*r)*ARM1; return [ex+Math.sin((a[0]+a[1])*r)*ARM2, ey+Math.cos((a[0]+a[1])*r)*ARM2]; }
// ================= LEGS (custom stride, feet in local coords) =================
function legsSvg(fl,fr,st,o={}){ let s=''; const L1=36, L2=36;
  [[-18,fl,o.rotL||0],[18,fr,o.rotR||0]].forEach(([hx,f,rot])=>{ const hy=-66; const dx=f[0]-hx, dy=f[1]-hy; let d=Math.hypot(dx,dy); const dd=Math.min(d,L1+L2-0.5);
    const h=Math.sqrt(Math.max(0,L1*L1-(dd/2)*(dd/2))); let nx=-dy/d, ny=dx/d; if(nx<0){nx=-nx;ny=-ny;} const kx=hx+dx/2+nx*h, ky=hy+dy/2+ny*h;
    const p=`M${hx},${hy} L${kx},${ky} L${f[0]},${f[1]}`;
    s+=`<path d="${p}" stroke="${OL}" stroke-width="32" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" stroke="${st.pants}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s+=`<ellipse cx="${f[0]+4}" cy="${f[1]+2}" rx="19" ry="10" fill="${st.shoe}" stroke="${OL}" stroke-width="4" transform="rotate(${rot},${f[0]},${f[1]})"/>`; });
  return s; }
// ================= STREET WORLD =================
function cloud(x,y,s,c='#fff',op=1){ return `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><ellipse cx="0" cy="0" rx="90" ry="34" fill="${c}"/><ellipse cx="-50" cy="6" rx="56" ry="26" fill="${c}"/><ellipse cx="46" cy="-14" rx="60" ry="36" fill="${c}"/><ellipse cx="10" cy="-30" rx="46" ry="30" fill="${c}"/></g>`; }
function skyBg(){ // screen-space sky + far city (parallax with the camera)
  let s=`<rect width="1080" height="608" fill="url(#stormSky)"/>`;
  s+=`<path d="M760,0 L620,608 L900,608 L980,0Z" fill="#FFF6D6" opacity=".10"/><path d="M930,0 L860,608 L1010,608 L1060,0Z" fill="#FFF6D6" opacity=".08"/>`;
  for(let i=0;i<9;i++){ const sp=26+hsh(i)*22; const x=((hsh(i+3)*1500+T*sp-(CAM.x*0.08))%1500+1500)%1500-220, y=40+hsh(i+7)*170; const dark=i%3==0; s+=cloud(x,y,0.6+hsh(i+1)*0.7,dark?'#8E9AAA':'#EEF2F6',dark?0.75:0.9); }
  // far skyline (parallax 0.25)
  const off=-(CAM.x*0.25)%160; let d='M-200,608 '; for(let i=-2;i<12;i++){ const x=off+i*160, h=150+hsh(i+20)*170; d+=`L${x},${608-h*0.6-120*0} L${x},${330-h*0.5} L${x+120},${330-h*0.5} L${x+120},608 `; }
  s+=`<path d="${d} L1300,608Z" fill="#9AA8B8" opacity=".55"/>`;
  return s; }
function house(x,w,h,col,roof,k){ let s=`<rect x="${x}" y="${-40-h}" width="${w}" height="${h}" fill="${col}" stroke="${OL}" stroke-width="3.5"/>`;
  s+=`<path d="M${x-16},${-40-h} L${x+w/2},${-40-h-90} L${x+w+16},${-40-h}Z" fill="${roof}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x+20},${-40-h-12} L${x+w/2},${-40-h-80}" stroke="#fff" stroke-width="5" opacity=".25"/>`;
  // gutter drips (it rained)
  s+=`<path d="M${x-10},${-40-h+4} L${x+w+10},${-40-h+4}" stroke="${OL}" stroke-width="5"/>`;
  for(let i=0;i<3;i++){ const dx=x+20+i*(w-40)/2, ph=((T*1.4+hsh(k*3+i))%1); s+=`<circle cx="${dx}" cy="${-40-h+10+ph*60}" r="3.5" fill="#9FD6F5" opacity="${1-ph}"/>`; }
  // windows: power is out, so they are dark blue-grey (one candle glow)
  const rows=h>260?2:1; for(let r=0;r<rows;r++) for(let i=0;i<2;i++){ const wx=x+28+i*(w-110), wy=-40-h+34+r*120; const candle=(k+i+r)%5==2;
    s+=`<rect x="${wx}" y="${wy}" width="82" height="74" rx="4" fill="${candle?'#5B4A3A':'#4E5D70'}" stroke="${OL}" stroke-width="3"/><path d="M${wx+41},${wy} l0,74 M${wx},${wy+37} l82,0" stroke="${OL}" stroke-width="2.5"/><path d="M${wx+8},${wy+8} l20,20" stroke="#fff" stroke-width="4" opacity=".25"/>`;
    if(candle) s+=`<circle cx="${wx+60}" cy="${wy+56}" r="${16+2*Math.sin(T*9+k)}" fill="#FFD36B" opacity=".35"/><rect x="${wx+57}" y="${wy+52}" width="6" height="16" fill="#FFF6D0"/>`; }
  // door + steps
  s+=`<rect x="${x+w/2-26}" y="${-40-108}" width="52" height="108" rx="4" fill="#7A4A3A" stroke="${OL}" stroke-width="3"/><circle cx="${x+w/2+14}" cy="${-40-54}" r="4" fill="#F6C945"/><rect x="${x+w/2-40}" y="-46" width="80" height="8" fill="#B8AEA0" stroke="${OL}" stroke-width="2"/>`;
  return s; }
function shopFront(x,w,h){ let s=`<rect x="${x}" y="${-40-h}" width="${w}" height="${h}" fill="#D9C7A8" stroke="${OL}" stroke-width="3.5"/><rect x="${x+10}" y="${-40-h+12}" width="${w-20}" height="46" rx="6" fill="#2E2A4A" stroke="${OL}" stroke-width="3"/><text x="${x+w/2}" y="${-40-h+45}" text-anchor="middle" font-size="28" font-weight="900" fill="#FFD36B" letter-spacing="2">CAFE</text>`;
  for(let i=0;i<Math.floor((w-20)/30);i++) s+=`<path d="M${x+10+i*30},${-40-h+62} l30,0 l-4,20 l-22,0Z" fill="${i%2?'#FFFDF8':'#C8453A'}" stroke="${OL}" stroke-width="2"/>`;
  s+=`<rect x="${x+16}" y="${-40-h+96}" width="${w-120}" height="${h-110}" fill="#4E5D70" stroke="${OL}" stroke-width="3"/><path d="M${x+30},${-40-h+110} l40,40 M${x+60},${-40-h+108} l30,30" stroke="#fff" stroke-width="5" opacity=".25"/>`;
  // handwritten note in the window
  s+=`<g transform="translate(${x+90},${-40-h+170}) rotate(-4)"><rect x="-58" y="-34" width="116" height="68" fill="#FFFDF8" stroke="${OL}" stroke-width="2.5"/><text y="-8" text-anchor="middle" font-size="15" font-weight="800" fill="#2a2018">NO POWER</text><text y="14" text-anchor="middle" font-size="15" font-weight="800" fill="#C8453A">NO COFFEE :(</text></g>`;
  s+=`<rect x="${x+w-96}" y="${-40-h+100}" width="72" height="${h-100}" fill="#7A4A3A" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function tree(x,y,h,k){ const sw=Math.sin(T*2.3+k)*4+Math.sin(T*5.1+k)*1.5; let s=`<path d="M${x},${y} Q${x+sw*0.3},${y-h*0.5} ${x+sw},${y-h}" stroke="${OL}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M${x},${y} Q${x+sw*0.3},${y-h*0.5} ${x+sw},${y-h}" stroke="#7A5236" stroke-width="18" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M${x+sw*0.6},${y-h*0.6} l-60,-50 M${x+sw*0.8},${y-h*0.75} l55,-45" stroke="#7A5236" stroke-width="10" stroke-linecap="round"/>`;
  [[0,-1,110,'#5E9A4E'],[-70,-0.8,80,'#4F8A44'],[70,-0.82,84,'#4F8A44'],[-20,-1.18,80,'#6BAA5A'],[40,-1.12,70,'#5E9A4E']].forEach(([dx,dy,r,c],i)=>{ const ww=sw*(1.2+i*0.15); s+=`<circle cx="${x+dx+ww}" cy="${y+h*dy}" r="${r}" fill="${c}" stroke="${OL}" stroke-width="3.5"/>`; });
  return s; }
function pole(x,top,lean){ return `<g transform="rotate(${lean||0},${x},-40)"><rect x="${x-13}" y="${top}" width="26" height="${-40-top}" fill="#8A6248" stroke="${OL}" stroke-width="3.5"/><path d="M${x-6},${top+20} L${x-6},-50" stroke="#fff" stroke-width="3" opacity=".15"/><rect x="${x-90}" y="${top+26}" width="180" height="16" rx="3" fill="#6E4A34" stroke="${OL}" stroke-width="3"/>`+
  [-74,-30,30,74].map(d=>`<rect x="${x+d-5}" y="${top+12}" width="10" height="16" rx="3" fill="#C9D6E0" stroke="${OL}" stroke-width="2"/>`).join('')+`<rect x="${x+16}" y="${top+60}" width="40" height="56" rx="6" fill="#9AA6B4" stroke="${OL}" stroke-width="3"/></g>`; }
const POLES=[-520,WX+270,1700];
const PTOP=-760;
function wiresUp(){ let s=''; // intact spans between poles + the broken span
  const sag=(x0,x1,y,d)=>`M${x0},${y} Q${(x0+x1)/2},${y+d} ${x1},${y}`;
  [-744,-748+42].forEach((y,i)=>{ const ins=[-74,74][i];
    s+=`<path d="${sag(POLES[1]+74,POLES[2]-74,PTOP+12,70+Math.sin(T*2+i)*6)}" stroke="${OL}" stroke-width="4" fill="none"/>`;
    s+=`<path d="${sag(POLES[0]+30,POLES[1]+30,PTOP+12,80+Math.sin(T*2.2+i)*7)}" stroke="${OL}" stroke-width="4" fill="none"/>`; });
  // left span of the outer wire is broken: a short stub hangs from the left pole
  s+=`<path d="M${POLES[0]-74},${PTOP+12} q-10,60 6,120" stroke="${OL}" stroke-width="4" fill="none"/>`;
  return s; }
// the fallen wire: from the pole down to the sidewalk, across it, onto the road (world coords)
function fallenWire(o={}){ const sw=Math.sin(T*1.7)*10;
  const top=[POLES[1]-74,PTOP+12];
  const d=`M${top[0]},${top[1]} C${top[0]-40+sw},${top[1]+260} ${WX+120},${-260} ${WX+70},-44 C${WX+50},-28 ${WX+8},-30 ${WX+4},-6 C${WX},14 ${WX+30},26 ${WX+10},44 C${WX-10},64 ${WX+40},76 ${WX+90},70 C${WX+140},64 ${WX+150},92 ${WX+118},100`;
  let s=`<path d="${d}" stroke="${OL}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#2A2730" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#6A6672" stroke-width="2" fill="none" stroke-linecap="round" transform="translate(-1,-2)"/>`;
  // frayed live end on the road: sparks now and then
  const ex=WX+118, ey=100; s+=`<path d="M${ex},${ey} l10,6 M${ex},${ey} l12,-2 M${ex},${ey} l6,10" stroke="#C9813A" stroke-width="3" stroke-linecap="round"/>`;
  const ph=(T*1.9)%1.4; if(o.spark!==false&&ph<0.22){ const k=1-ph/0.22; for(let i=0;i<7;i++){ const a=hsh(i+Math.floor(T*1.9))*Math.PI*2, r=14+hsh(i*7+Math.floor(T*1.9))*34*(1-k*0.4); s+=`<path d="M${ex+8},${ey+2} L${ex+8+Math.cos(a)*r},${ey+2+Math.sin(a)*r*0.6}" stroke="#FFE14D" stroke-width="3" opacity="${k}" stroke-linecap="round"/>`; } s+=`<circle cx="${ex+8}" cy="${ey+2}" r="${16*k+6}" fill="#FFF6B0" opacity="${0.8*k}"/>`; }
  return s; }
function puddle(x,y,w,k){ const r=((T*0.8+hsh(k))%1); return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*0.16}" fill="#8FB3CC" stroke="${OL}" stroke-width="2.5" opacity=".9"/><ellipse cx="${x-w*0.2}" cy="${y-2}" rx="${w*0.5}" ry="${w*0.05}" fill="#fff" opacity=".35"/><ellipse cx="${x+w*0.2}" cy="${y}" rx="${w*0.6*r}" ry="${w*0.1*r}" fill="none" stroke="#fff" stroke-width="1.5" opacity="${0.6*(1-r)}"/>`; }
function leaves(){ let s=''; for(let i=0;i<22;i++){ const sp=180+hsh(i)*160; const span=3200; const x=((hsh(i+4)*span+T*sp)%span)-1300, y=-520+hsh(i+8)*560+Math.sin(T*3+i)*40; const r=T*200*(hsh(i+2)-0.5);
  s+=`<g transform="translate(${x},${y}) rotate(${r})"><path d="M-9,0 Q0,-7 9,0 Q0,7 -9,0Z" fill="${['#C9813A','#9A6B2E','#6BAA5A','#D9A441'][i%4]}" stroke="${OL}" stroke-width="1.5"/></g>`; } return s; }
function busStop(x){ let s=`<rect x="${x-5}" y="-300" width="10" height="260" fill="#9AA6B4" stroke="${OL}" stroke-width="2.5"/><circle cx="${x}" cy="-300" r="34" fill="#3E6FC0" stroke="${OL}" stroke-width="3.5"/><text x="${x}" y="-291" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">BUS</text>`;
  s+=`<rect x="${x-60}" y="-238" width="120" height="44" rx="6" fill="#141218" stroke="${OL}" stroke-width="3"/><text x="${x}" y="-210" text-anchor="middle" font-size="19" font-weight="900" fill="#FFB347" font-family="monospace">7 · 4 MIN</text>`;
  return s; }
function branch(x,y){ return `<g transform="translate(${x},${y}) rotate(-6)"><path d="M0,0 L180,-8 M70,-4 l40,-34 M120,-6 l30,26 M40,-2 l-10,-30" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M0,0 L180,-8 M70,-4 l40,-34 M120,-6 l30,26 M40,-2 l-10,-30" stroke="#7A5236" stroke-width="9" stroke-linecap="round"/><circle cx="110" cy="-40" r="18" fill="#5E9A4E" stroke="${OL}" stroke-width="2.5"/><circle cx="152" cy="22" r="14" fill="#6BAA5A" stroke="${OL}" stroke-width="2.5"/><circle cx="-12" cy="-28" r="16" fill="#4F8A44" stroke="${OL}" stroke-width="2.5"/></g>`; }
function bin(x){ return `<g transform="translate(${x},-30) rotate(84)"><rect x="-30" y="-90" width="60" height="90" rx="6" fill="#3FB27F" stroke="${OL}" stroke-width="3"/><rect x="-34" y="-98" width="68" height="14" rx="4" fill="#2F8A5F" stroke="${OL}" stroke-width="3"/></g><path d="M${x+60},-22 l30,4 l-6,10Z M${x+110},-16 l24,-2 l-4,12Z" fill="#E9DFCF" stroke="${OL}" stroke-width="2"/>`; }
function ground(){ let s='';
  s+=`<rect x="-2000" y="-40" width="5200" height="92" fill="url(#walkG)"/>`;
  for(let x=-2000;x<3200;x+=120) s+=`<path d="M${x},-40 L${x-26},52" stroke="${OL}" stroke-width="2" opacity=".3"/>`;
  s+=`<path d="M-2000,4 L3200,4" stroke="${OL}" stroke-width="1.5" opacity=".15"/>`;
  s+=`<rect x="-2000" y="52" width="5200" height="14" fill="#B8AEA0" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<rect x="-2000" y="66" width="5200" height="600" fill="url(#roadG)"/>`;
  for(let x=-2000;x<3200;x+=260) s+=`<rect x="${x}" y="230" width="130" height="12" fill="#E9DFCF" opacity=".8"/><ellipse cx="${x+60}" cy="150" rx="70" ry="9" fill="#fff" opacity=".07"/>`;
  return s; }
function world(o={}){ let s='';
  s+=`<rect x="-2000" y="-1400" width="5200" height="1360" fill="url(#hazeG)" opacity=".0"/>`;
  // houses + cafe row
  const H=[[-1400,'#E3C9A8','#8E4A3A',300],[-1060,'#C9D6E0','#3E4A5C',250],[-740,'#E8D6B0','#7A4A3A',310],[-390,'#D6B8C8','#5A4060',260]];
  H.forEach(([x,c,r,h],i)=>{ s+=house(x,300,h,c,r,i); });
  s+=shopFront(-50,330,300);
  s+=house(320,300,280,'#CFE0C8','#4A6A4A',5);
  s+=house(1040,300,260,'#E8C8B0','#8E4A3A',7)+house(1380,300,310,'#C9D6E0','#3E4A5C',8)+house(1720,300,270,'#E3C9A8','#7A4A3A',9)+house(2060,300,300,'#D6B8C8','#5A4060',10);
  s+=`<rect x="-2000" y="-58" width="5200" height="18" fill="#7A6A5A" opacity=".35"/>`;  // low garden walls
  s+=tree(-560,-40,300,1)+tree(980,-40,330,2)+tree(1980,-40,300,3)+tree(240,-40,250,4);
  s+=pole(POLES[0],PTOP,0)+pole(POLES[1],PTOP,-3)+pole(POLES[2],PTOP,0);
  s+=wiresUp();
  s+=ground();
  s+=puddle(WX-190,22,60,1)+puddle(WX+160,30,70,2)+puddle(WX-560,16,50,3)+puddle(WX+430,20,45,4)+puddle(-300,26,60,5);
  s+=branch(WX+300,-18)+bin(-200);
  s+=busStop(1260);
  s+=(o.rings||'');
  s+=fallenWire({spark:o.spark});
  s+=(o.behind||'');
  s+=leaves();
  return s; }
// ================= ELECTRIC RINGS (X-RAY) =================
function rings(k,o={}){ if(k<=0.01) return ''; let s=`<g clip-path="url(#gclip)" opacity="${k}">`; const R=[620,500,390,300,220,150,90,45]; const cols=['#FF8A3D','#FF9A3D','#FFAE3D','#FFC23D','#FFD43D','#FFE14D','#FFEE80','#FFF6B0'];
  R.forEach((r,i)=>{ s+=`<ellipse cx="${RC[0]}" cy="${RC[1]}" rx="${r}" ry="${r*0.15}" fill="${cols[i]}" opacity="${0.10+i*0.035}"/>`; });
  R.forEach((r,i)=>{ s+=`<ellipse cx="${RC[0]}" cy="${RC[1]}" rx="${r}" ry="${r*0.15}" fill="none" stroke="#FFE14D" stroke-width="${2.5}" stroke-dasharray="14 9" opacity="${0.55}" stroke-dashoffset="${-T*30*(i%2?1:-1)}"/>`; });
  for(let j=0;j<3;j++){ const p=((T*0.55+j/3)%1), r=40+p*640; s+=`<ellipse cx="${RC[0]}" cy="${RC[1]}" rx="${r}" ry="${r*0.15}" fill="none" stroke="#FFF6B0" stroke-width="${5*(1-p)+1}" opacity="${0.8*(1-p)}"/>`; }
  if(o.hl){ o.hl.forEach(([x,col,kk])=>{ if(kk<=0.01) return; const r=Math.abs(x-RC[0]); s+=`<ellipse cx="${RC[0]}" cy="${RC[1]}" rx="${r}" ry="${r*0.15}" fill="none" stroke="${col}" stroke-width="${8*kk}" opacity="${kk}"/>`; }); }
  return s+`</g>`; }
// ================= PROPS =================
function cup(hx,hy,steam){ return `<g transform="translate(${hx},${hy-10})"><path d="M-12,-26 L12,-26 L9,10 L-9,10Z" fill="#FFFDF8" stroke="${OL}" stroke-width="3"/><rect x="-14" y="-32" width="28" height="8" rx="3" fill="#7A4A3A" stroke="${OL}" stroke-width="2.5"/><rect x="-11" y="-14" width="22" height="10" fill="#C8453A"/>${steam?`<path d="M-4,-36 q-6,-10 0,-20 q6,-10 0,-20" stroke="#fff" stroke-width="3" fill="none" opacity="${0.4+0.3*Math.sin(T*5)}" stroke-linecap="round"/>`:''}</g>`; }
function phoneP(x,y,rot,lit,txt){ return `<g transform="translate(${x},${y}) rotate(${rot||0})"><rect x="-12" y="-22" width="24" height="44" rx="6" fill="#1E1A24" stroke="${OL}" stroke-width="2.5"/><rect x="-8" y="-17" width="16" height="32" rx="3" fill="${lit?'#7FD8FF':'#2A2F3A'}"/>${txt?`<text y="2" text-anchor="middle" font-size="7" font-weight="900" fill="#141218">${txt}</text>`:''}</g>`; }
const handOver=(hx,hy,sk=HERO.skin)=>`<circle cx="${hx}" cy="${hy}" r="13" fill="${sk}" stroke="${OL}" stroke-width="4"/>`;
function coatMid(o={}){ // long coat: buttons, belt, collar (mid layer)
  let s=`<path d="M-30,-172 L-8,-150 L0,-172 M30,-172 L8,-150 L0,-172" fill="#26766C" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="-12" cy="-126" r="4.5" fill="#1E5A52"/><circle cx="-12" cy="-100" r="4.5" fill="#1E5A52"/><circle cx="12" cy="-126" r="4.5" fill="#1E5A52"/><circle cx="12" cy="-100" r="4.5" fill="#1E5A52"/><rect x="-48" y="-88" width="96" height="10" fill="#1E5A52" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<path d="M-48,-66 L-54,-40 L54,-40 L48,-66Z" fill="#2F8F83" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
  return s; }
// ================= WIDGETS =================
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0,left=false){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; const ox=left?-w:0;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${ox}" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/>${left?`<path d="M0,-8 L16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-9" width="6" height="18" fill="${col}"/>`:`<path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/>`}<text x="${ox+w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${ox+w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function tagUp(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2?l2.length:0)*13+30, h=l2?68:42;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${-w/2}" y="${-h-16}" width="${w}" height="${h}" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/><path d="M-9,-17 L0,0 L9,-17Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="8" fill="${col}"/><text y="${l2?-h+10:-24}" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text>${l2?`<text y="-26" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text>`:''}</g>`; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="330" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">WIRE ON THE GROUND. YOU...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+190*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"STEP OVER IT",0.78,st.cross||0,0)+row(56,"SHUFFLE AWAY",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function meterW(x,y,k,v,label){ if(k<=0.01) return ''; // 'between your feet' meter
  const a=mix(-60,60,clamp(v)); let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="-150" y="-92" width="300" height="168" rx="18" fill="#141218" stroke="#fff" stroke-width="4"/><text y="-62" text-anchor="middle" font-size="20" font-weight="900" fill="#FFE14D">${label}</text>`;
  s+=`<path d="M-96,40 A104,104 0 0 1 96,40" stroke="#3FB27F" stroke-width="14" fill="none"/><path d="M40,-58 A104,104 0 0 1 96,40" stroke="#E5383B" stroke-width="14" fill="none"/><path d="M-30,-60 A104,104 0 0 1 40,-58" stroke="#F6C945" stroke-width="14" fill="none"/>`;
  s+=`<g transform="translate(0,52) rotate(${a+Math.sin(T*30)*2*clamp(v)})"><path d="M0,0 L0,-96" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g><circle cx="0" cy="52" r="10" fill="#fff"/>`;
  return s+`</g>`; }
// ================= HERO (bad path) =================
const XS0=WX-78;        // where she stops in front of the wire
function heroWalkX(t){ const k=kt(); return mix(150,XS0,E(Math.min(t,k.arrive),-0.4,k.arrive)*0.25+L(t,-0.4,k.arrive)*0.75); }
function stepK(t){ const k=kt(); return E(t,k.lift,k.land); }
function heroBad(t){ const k=kt(); const st=Object.assign({},HERO);
  const o=heroO({x:heroWalkX(t),y:0,s:HS,face:'neutral',lookX:2,lookY:2,tilt:Math.sin(T*2.1)*1.5});
  let ph=[38,-116], cupA=aL(-60,-70), phone=true, steamy=true;
  if(t<k.arrive){ o.walk=(o.x/62)%1; o.face='bored'; o.lookY=6; o.lookX=1;
    if(t>k.n11-0.2&&t<k.n12) { o.face='neutral'; o.lookY=0; o.lookX=3; } }
  // stop, look down at the wire
  if(t>=k.arrive&&t<k.h10e){ o.face='suspicious'; o.lookX=2; o.lookY=7; }
  // 'It's dead anyway' : shrug, phone hand opens
  if(t>=k.h10&&t<k.h11){ const p=E(t,k.h10,k.h10+0.35)*(1-E(t,k.h10e-0.1,k.h11)); o.face='sheepish'; o.lookY=0; o.lookX=3; ph=[mix(38,82,p),mix(-116,-160,p)]; cupA=lerpA(aL(-60,-70),aL(-86,-150),p); o.tilt=6*p; }
  if(t>=k.h11){ o.face='grin'; o.lookX=4; o.lookY=2; }
  // the big step (slow motion during n2.0)
  const sk=stepK(t); let fl=[-18,-6], fr=[18,-6], drop=0;
  if(t>=k.lift){ const xb=XS0-16, xf=mix(XS0+18,WX+52,sk); const lift=Math.sin(Math.PI*clamp(sk))*46;
    o.x=mix(XS0,(xb+xf)/2+2,sk); drop=14*sk; o.y=drop;
    fl=[(xb-o.x)/HS,-6-drop/HS]; fr=[(xf-o.x)/HS,-6-drop/HS-lift/HS];
    o.legsSvg=legsSvg(fl,fr,st,{rotR:-14*Math.sin(Math.PI*clamp(sk))});
    // arms out for balance
    const ba=E(t,k.lift,k.lift+0.5); cupA=lerpA(aL(-60,-70),aL(-104,-150),ba); ph=[mix(38,104,ba),mix(-116,-160,ba)]; o.lean=4*Math.sin(Math.PI*clamp(sk));
    o.face=t<k.land?'grin':'neutral'; o.lookX=4; o.lookY=4; }
  // feet on two rings: 'here' / 'there'
  if(t>=k.here&&t<k.legs){ o.face='suspicious'; o.lookX=t<k.there?-3:4; o.lookY=7; }
  // the bridge: she feels it
  if(t>=k.legs){ const p=A(t,k.legs,k.legs+0.25); o.face='shock'; o.lookX=0; o.lookY=0; o.messy=true; o.shake=0.35+0.3*p; o.sweat=1;
    cupA=lerpA(aL(-104,-150),aL(-110,-196),p); ph=[mix(104,112,p),mix(-160,-200,p)]; }
  if(t>=k.n30){ o.face='panic'; }
  o.armL=cupA; o.holdL=(hx,hy)=>cup(hx,hy,steamy)+handOver(hx,hy);
  o.armR=aR(ph[0],ph[1],-1); o.holdR=(hx,hy)=>phoneP(hx+2,hy-14,8,true,t<k.arrive?'8:56':'')+handOver(hx,hy);
  o.mid=coatMid();
  return {o,st,fl,fr,drop}; }
function neighbour(t,react){ const st=NEIGH; const o={x:1070,y:0,s:HS*0.96,seed:3,face:react?'shock':'bored',lookX:react?-5:-2,lookY:react?0:6,blink:react?0:blinkAt(T,3),mouth:0,flip:false,
  armL:react?aL(-70,-200,-1):aL(-60,-72), armR:react?aR(70,-200,1):aR(34,-112,-1)};
  if(!react) o.holdR=(hx,hy)=>phoneP(hx+2,hy-14,8,true)+handOver(hx,hy,st.skin);
  o.mid=`<path d="M-20,-170 L0,-150 L20,-170" stroke="${OL}" stroke-width="3" fill="none"/><rect x="-48" y="-120" width="96" height="10" fill="#A96A2A" opacity=".6"/>`;
  return person(o,st); }
// ================= BAD PATH =================
function badPath(t){ const k=kt(); let over='', shake=0;
  const h=heroBad(t), o=h.o;
  const ringK=1;
  // highlight rings under each foot
  const footW=[o.x+h.fl[0]*HS, o.x+h.fr[0]*HS];
  const hl=[]; if(t>=k.here) hl.push([footW[0],'#FFF6B0',A(t,k.here,k.here+0.25)]); if(t>=k.there) hl.push([footW[1],'#FF8A3D',A(t,k.there,k.there+0.25)]);
  let behind=neighbour(t,t>=k.legs+0.2);
  let heroSvg=person(o,h.st);
  // the bridge: current goes up one leg and down the other (x-ray arrows)
  if(t>=k.legs){ const kk=A(t,k.legs,k.legs+0.3); const toW=(lx,ly)=>[o.x+lx*HS,o.y+ly*HS];
    const a=toW(h.fl[0],h.fl[1]), hL=toW(-18,-66), hR=toW(18,-66), b=toW(h.fr[0],h.fr[1]);
    const d=`M${a[0]},${a[1]} L${hL[0]},${hL[1]} L${hR[0]},${hR[1]} L${b[0]},${b[1]}`;
    heroSvg+=`<g opacity="${kk}"><path d="${d}" stroke="#141218" stroke-width="12" fill="none" stroke-linejoin="round" opacity=".5"/><path d="${d}" stroke="#FFE14D" stroke-width="6" fill="none" stroke-dasharray="12 10" stroke-dashoffset="${-T*80}" stroke-linejoin="round"/></g>`;
    for(const p of [a,b]) heroSvg+=`<circle cx="${p[0]}" cy="${p[1]}" r="${10+4*Math.sin(T*30)}" fill="#FFF6B0" opacity="${0.7*kk}"/>`; }
  const panel=world({rings:rings(ringK,{hl}),behind:behind+heroSvg});
  // cameras: wide (frame 1) -> slow-mo push in -> pull back
  const F=[0.98,610,-205], C2=[1.32,560,-150], C3=[1.18,540,-172];
  const cv=camK(t,[[k.h11-0.2,F],[k.n20+0.3,C2],[k.n30,C2],[k.n30+0.8,C3]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  // ---- overlays ----
  over+=`<g opacity="${1-A(t,k.n20-0.2,k.n20+0.2)}"><rect x="830" y="20" width="230" height="40" rx="10" fill="#141218" opacity=".85"/><circle cx="852" cy="40" r="8" fill="#FFE14D" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="870" y="48" font-size="22" font-weight="900" fill="#FFE14D">X-RAY: GROUND</text></g>`;
  // frame 1: the wire is LIVE?
  if(t<k.h11){ const sk=1-A(t,k.h10-0.3,k.h10); const wx=SX(WX+8), wy=SY(-10); over+=sideLbl(wx+34,wy-58,'LIVE?',sk*popS(t,0.05,0.25),'#E5383B','#fff',true); }
  over+=poll(310,112,0.5*popS(t,k.n11-0.3)*(1-A(t,k.h10-0.45,k.h10-0.15)),{fill:A(t,k.n11-0.2,k.n12e)});
  // bus board: ironic timer
  if(t>=k.n12-0.2&&t<k.h11){ const kk=popS(t,k.n12-0.1)*(1-A(t,k.h11-0.3,k.h11)); over+=`<g transform="translate(880,250) scale(${kk}) rotate(3)"><rect x="-120" y="-44" width="240" height="88" rx="10" fill="#141218" stroke="#fff" stroke-width="3"/><text y="-8" text-anchor="middle" font-size="22" font-weight="900" fill="#FFB347" font-family="monospace">NEXT BUS: 4 MIN</text><text y="26" text-anchor="middle" font-size="22" font-weight="900" fill="#E5383B" font-family="monospace">YOU: IN A HURRY</text></g>`; }
  // slow motion bars + label
  if(t>=k.lift+0.3&&t<k.n21){ const kk=A(t,k.lift+0.3,k.lift+0.6)*(1-A(t,k.n21-0.3,k.n21)); over+=`<g opacity="${kk}"><rect width="1080" height="34" fill="#000"/><rect y="574" width="1080" height="34" fill="#000"/><text x="40" y="560" font-size="30" font-weight="900" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">SLOW-MO ▶ ×0.25</text></g>`; }
  // 'here' / 'there'
  if(t>=k.here&&t<k.fz+1){ const a=SX(footW[0]), b=SX(footW[1]), y=SY(14);
    over+=tagUp(a-40,y+90,'FOOT 1: HIGH','',popS(t,k.here)*(1-A(t,k.legs-0.1,k.legs+0.1)),'#FFF6B0','#2a2018',-3);
    if(t>=k.there) over+=tagUp(b+50,y+90,'FOOT 2: LOWER','',popS(t,k.there)*(1-A(t,k.legs-0.1,k.legs+0.1)),'#FF8A3D','#2a2018',3); }
  if(t>=k.legs){ const kk=popS(t,k.legs+0.15); over+=badge(SX(o.x),548,'YOUR LEGS = A BRIDGE',{sc:kk*(1-A(t,k.n30-0.2,k.n30)),fs:30,bg:'#FFE14D'});
    over+=meterW(880,150,0.8*popS(t,k.legs+0.3),A(t,k.legs+0.3,k.legs+1.4),'BETWEEN YOUR FEET'); }
  // dark humour on 'favourite trick'
  if(t>=k.n30){ const ex=SX(WX+96), ey=SY(-150); over+=tag2(ex+18,ey,'NOT A ROPE.','NOT DEAD.',popS(t,k.n30+0.25),'#141218','#FFE14D',3,false); }
  if(t>=k.n31){ const px=SX(WX-190), py=SY(22); over+=tagUp(px,py-6,'I CONNECT THINGS.',"IT'S MY JOB.",popS(t,k.n31+0.1),'#8FB3CC','#141218',-3); }
  if(t>=k.n30+0.4){ const dm=Math.abs(footW[0]-RC[0])/M_; over+=`<g transform="translate(60,80) scale(${popS(t,k.n30+0.45)})"><rect width="250" height="84" rx="14" fill="#141218" stroke="#fff" stroke-width="3"/><text x="18" y="34" font-size="22" font-weight="900" fill="#3FB27F" font-family="monospace">SAFE: 10.0 M</text><text x="18" y="66" font-size="22" font-weight="900" fill="#E5383B" font-family="monospace">YOU:  ${dm.toFixed(1)} M</text></g>`; }
  if(t>=k.legs) shake=1.4;
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function eyeOn(x,y,s,open,look){ return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="22" ry="${16*open+1}" fill="#fff" stroke="#141218" stroke-width="4"/>${open>0.3?`<circle cx="${look||0}" cy="2" r="${8*open}" fill="#141218"/><circle cx="${(look||0)+3}" cy="-1" r="2.5" fill="#fff"/>`:''}</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), c=P_('m1.2'), d=P_('m1.3'), e=PE('m1.3'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,e,e+0.2)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  s+=`<rect x="360" y="88" width="700" height="462" rx="24" fill="#10213A" stroke="#fff" stroke-width="4"/>`;
  s+=badge(710,60,t<c?'FALLEN WIRE = ELECTRIC GROUND':'ELECTRICITY IS INVISIBLE',{sc:popS(t,t<c?a-0.25:c-0.1),fs:25,bg:t<c?'#FFE14D':'#E5383B',fg:t<c?'#2a2018':'#fff'});
  const G=420, cx=720; const vis=t<c?1:1-A(t,c,c+0.6); // rings fade on 'you can't see electricity'
  // ground line + wire coil
  s+=`<path d="M380,${G} L1040,${G}" stroke="#7FD8FF" stroke-width="5"/><path d="M380,${G+4} L1040,${G+4} L1040,540 L380,540Z" fill="#7FD8FF" opacity=".08"/>`;
  const dk=E(t,a-0.3,a+0.8);
  for(let i=6;i>=1;i--){ const r=i*48*dk; s+=`<ellipse cx="${cx}" cy="${G}" rx="${r}" ry="${r*0.22}" fill="#FFE14D" opacity="${(0.07+0.05*(6-i))*vis}"/><ellipse cx="${cx}" cy="${G}" rx="${r}" ry="${r*0.22}" fill="none" stroke="#FFE14D" stroke-width="3" stroke-dasharray="10 8" opacity="${0.7*vis}"/>`; }
  const pr=((T*0.6)%1); s+=`<ellipse cx="${cx}" cy="${G}" rx="${30+pr*280}" ry="${(30+pr*280)*0.22}" fill="none" stroke="#FFF6B0" stroke-width="4" opacity="${(1-pr)*vis*dk}"/>`;
  // the wire, hanging from a pole stub
  s+=`<rect x="${cx+190}" y="150" width="16" height="${G-150}" fill="#8A6248" stroke="#fff" stroke-width="2"/><path d="M${cx+198},170 C${cx+150},250 ${cx+40},${G-60} ${cx+10},${G-4} C${cx-20},${G+8} ${cx-50},${G+4} ${cx-60},${G-2}" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${cx+198},170 C${cx+150},250 ${cx+40},${G-60} ${cx+10},${G-4} C${cx-20},${G+8} ${cx-50},${G+4} ${cx-60},${G-2}" stroke="#2A2730" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // the wire's end opens an eye: 'but it can see you'
  if(t>=d-0.15){ const op=E(t,d-0.1,d+0.35); s+=eyeOn(cx-70,G-22,1.3,op,Math.sin(T*1.5)*3)+eyeOn(cx-28,G-30,1.0,op,Math.sin(T*1.5)*3); }
  // 10 m ruler
  const rk=E(t,P_('m1.1')+1.0,P_('m1.1')+1.8)*vis; const rx=cx-6*48;
  s+=`<g opacity="${rk}"><path d="M${rx},${G+70} L${cx},${G+70}" stroke="#fff" stroke-width="4"/><path d="M${rx},${G+58} l0,24 M${cx},${G+58} l0,24" stroke="#fff" stroke-width="4"/><rect x="${(rx+cx)/2-92}" y="${G+86}" width="184" height="38" rx="10" fill="#fff"/><text x="${(rx+cx)/2}" y="${G+113}" text-anchor="middle" font-size="24" font-weight="900" fill="#10213A">ABOUT 10 M</text></g>`;
  // little person: inside (x) then outside (ok)
  const pk=popS(t,a+0.6)*vis; s+=`<g transform="translate(${rx-50},${G}) scale(${pk})"><circle cy="-92" r="16" fill="#fff"/><path d="M0,-76 L0,-34 M0,-34 L-14,0 M0,-34 L14,0 M0,-62 L-18,-44 M0,-62 L18,-44" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g><g transform="translate(${rx-50},${G-130}) scale(${pk})"><circle r="22" fill="#3FB27F" stroke="#fff" stroke-width="3"/><path d="M-10,0 L-3,7 L11,-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  if(t>=c){ const ck=popS(t,c+0.1); s+=`<g transform="translate(500,230) scale(${ck})"><rect x="-110" y="-46" width="220" height="92" rx="14" fill="#141218" stroke="#fff" stroke-width="3"/><text y="-12" text-anchor="middle" font-size="20" font-weight="800" fill="#9FD9F5">YOU SEE:</text><text y="26" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">NOTHING</text></g>`;
    if(t>=d) s+=`<g transform="translate(940,120) scale(${popS(t,d+0.2)}) rotate(5)"><rect x="-100" y="-34" width="200" height="68" rx="12" fill="#E5383B" stroke="#fff" stroke-width="3"/><text y="-6" text-anchor="middle" font-size="19" font-weight="900" fill="#fff">IT SEES:</text><text y="22" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">YOU</text></g>`; }
  s+=`<text x="1040" y="540" text-anchor="end" font-size="16" font-weight="700" fill="#fff" opacity=".75">ESFI: downed power lines</text>`;
  s+=`</g>`;
  if(t>=e+0.1) s+=poll(705,320,0.62*popS(t,e+0.1),{cross:A(t,e+0.35,e+0.65),ok:popS(t,e+0.6)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const G0=CLIP('h3').start; const h31=P_('h3.1'); return {G0, s0:P_('h3.0'), s0e:PE('h3.0'), t0:h31, t0e:PE('h3.1'), f0:P_('h3.2'), f0e:PE('h3.2'), skip:PE('h3.2')+0.25, end:P_('m2.0')-0.25}; }
function goodPath(t){ let over='', shake=0; const q=goodT(); const st=Object.assign({},HERO);
  const far=t>=q.skip+0.3;           // after the time-skip card
  const SH=0.24;                      // one shuffle every 0.24 s
  let x=XS0, bob=0;
  if(t>=q.t0-0.1&&!far){ const n=(t-(q.t0-0.1))/SH; x=XS0-n*7-E(n%1,0,1)*0; bob=-Math.abs(Math.sin(n*Math.PI))*3; }
  if(far) x=RC[0]-10.2*M_;
  const o=heroO({x,y:bob,s:HS,face:'neutral',lookX:3,lookY:6,tilt:Math.sin(T*2.1)*1.2});
  let cupA=aL(-60,-70), ph=[38,-116];
  // 'Nope!' : the foot goes back down, hands up
  if(t<q.s0+0.25){ o.face='suspicious'; o.lookY=7; }
  if(t>=q.s0&&t<q.t0-0.15){ const p=E(t,q.s0,q.s0+0.35); o.face=t<q.s0+0.7?'shock':'suspicious'; o.lookX=4; o.lookY=t<q.s0+0.7?0:6; cupA=lerpA(aL(-60,-70),aL(-96,-188,-1),p); ph=[mix(38,100,p),mix(-116,-180,p)]; o.lean=-3*p; }
  // shuffle: feet together, tiny steps backwards
  if(t>=q.t0-0.15&&!far){ o.face='neutral'; o.lookX=4; o.lookY=7; const n=(t-(q.t0-0.1))/SH; const sl=Math.max(0,Math.sin(n*Math.PI*2))*3; o.legsSvg=legsSvg([-12-sl,-6],[12-sl,-6],st); }
  if(far){ o.face='happy'; o.lookX=3; o.lookY=0; ph=[66,-226]; o.legsSvg=legsSvg([-14,-6],[14,-6],st); }
  o.armL=cupA; o.holdL=(hx,hy)=>cup(hx,hy,true)+handOver(hx,hy);
  o.armR=far?aR(ph[0],ph[1],1):aR(ph[0],ph[1],-1); o.holdR=(hx,hy)=>phoneP(hx+(far?-6:2),hy-(far?4:14),far?-20:8,true)+handOver(hx,hy);
  o.mid=coatMid();
  const heroSvg=person(o,st);
  const rk=far?0.75:1;
  const panel=world({rings:rings(rk,{}),behind:neighbour(t,false)+heroSvg});
  const C1=[1.24,500,-160], C2=[1.24,440,-160], CF=[0.62,-90,-268];
  const cv=far?CF:camK(t,[[q.G0,C1],[q.t0,C1],[q.skip,C2]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  // feet-together label + 'no bridge'
  if(t>=q.t0&&!far){ const fx=SX(o.x), fy=592; over+=tagUp(fx,fy,'FEET TOGETHER','NO BRIDGE',popS(t,q.f0-0.1),'#3FB27F','#fff',-2); over+=meterW(905,262,0.7*popS(t,q.t0+0.1),0.03,'BETWEEN YOUR FEET'); }
  // time-skip card
  if(t>=q.skip&&t<q.skip+0.8){ const kk=A(t,q.skip,q.skip+0.15)*(1-A(t,q.skip+0.6,q.skip+0.8)); over+=`<g opacity="${kk}"><rect width="1080" height="608" fill="#2F6BA8"/><text x="700" y="290" text-anchor="middle" font-size="44" font-weight="900" fill="#fff">10 METRES OF</text><text x="700" y="346" text-anchor="middle" font-size="44" font-weight="900" fill="#FFE14D">TINY STEPS LATER...</text></g>`; }
  if(far){ const a=SX(o.x+30), b=SX(RC[0]), y=SY(150); const kk=A(t,q.skip+0.6,q.skip+0.9);
    over+=`<g opacity="${kk}"><path d="M${a},${y} L${b},${y}" stroke="#fff" stroke-width="4" stroke-dasharray="12 8"/><path d="M${a},${y-12} l0,24 M${b},${y-12} l0,24" stroke="#fff" stroke-width="4"/><g transform="translate(${(a+b)/2},${y+30})"><rect x="-80" y="-22" width="160" height="44" rx="12" fill="#3FB27F" stroke="#2a2018" stroke-width="3"/><text y="9" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" font-family="monospace">10 M ✓</text></g></g>`;
    over+=bubbleTxt(SX(o.x)+70,SY(-300),popS(t,q.skip+0.8),'POWER COMPANY? A WIRE','IS DOWN ON MY STREET!'); }
  over+=checklist(735,20,0.8*popS(t,q.G0+0.1)*(far?0:1),[["DON'T STEP OVER",popS(t,q.s0+0.6)],['FEET TOGETHER',popS(t,q.f0)],['SHUFFLE AWAY',popS(t,q.t0e)]]);
  if(far) over+=checklist(735,20,0.8,[['10 M AWAY',1],['CALL FOR HELP',popS(t,q.skip+1.0)]]);
  return {panel,over,shake}; }
function bubbleTxt(x,y,k,l1,l2){ if(k<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13.5+40; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="-36" width="${w}" height="76" rx="22" fill="#fff" stroke="#2a2018" stroke-width="4"/><path d="M14,30 L-14,64 L40,38Z" fill="#fff" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="16" y="26" width="30" height="12" fill="#fff"/><text x="${w/2}" y="-6" text-anchor="middle" font-size="21" font-weight="900" fill="#2a2018">${l1}</text><text x="${w/2}" y="24" text-anchor="middle" font-size="21" font-weight="900" fill="#2a2018">${l2}</text></g>`; }
// ================= PUNCHLINE: NATURE DOCUMENTARY =================
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m22=P_('m2.2'), m23=P_('m2.3'), m23e=PE('m2.3'), st=m20-0.25;
  // habitat: soft morning grass verge next to a sidewalk, misty background
  s+=`<rect width="1080" height="608" fill="url(#docSky)"/>`;
  s+=`<circle cx="930" cy="120" r="60" fill="#FFF3C4" opacity=".8"/>`;
  for(let i=0;i<5;i++){ const hx=360+i*160; s+=`<rect x="${hx}" y="${250-hsh(i)*40}" width="110" height="${100+hsh(i)*40}" fill="#B9C2B0" opacity=".7"/><path d="M${hx-10},${250-hsh(i)*40} L${hx+55},${200-hsh(i)*40} L${hx+120},${250-hsh(i)*40}Z" fill="#A3AE9C" opacity=".7"/>`; }
  for(let i=0;i<6;i++) s+=`<ellipse cx="${300+i*170+Math.sin(T*0.3+i)*10}" cy="${340}" rx="140" ry="70" fill="#7FA87A" opacity=".75"/>`;
  for(let i=0;i<4;i++){ const bx=((hsh(i)*900+T*40*(1+hsh(i+2)))%900)+300, by=90+hsh(i+5)*80, f=Math.sin(T*9+i)*8; s+=`<path d="M${bx-12},${by-f*0.5} Q${bx-6},${by-8} ${bx},${by} Q${bx+6},${by-8} ${bx+12},${by-f*0.5}" stroke="#3a3a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
  s+=`<rect x="980" y="230" width="12" height="240" fill="#6E4A34"/><rect x="930" y="236" width="110" height="10" fill="#6E4A34"/>`;
  s+=`<rect x="0" y="360" width="1080" height="248" fill="#6E9A5A"/><path d="M0,470 L1080,470 L1080,608 L0,608Z" fill="#B9B3A8"/><path d="M0,470 L1080,470" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<40;i++){ const gx=hsh(i)*1080, gy=380+hsh(i+3)*80, sw=Math.sin(T*2+i)*5; s+=`<path d="M${gx},${gy+20} q${sw},-14 ${sw*1.5},-30" stroke="#4F7A44" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
  // the wire, lying still like a snake in the grass, with eyes
  const br=Math.sin(T*1.6)*2; const wx=640, wy=470;
  const d=`M${wx-260},${wy+20} C${wx-180},${wy-40+br} ${wx-100},${wy+50} ${wx-20},${wy+4} C${wx+40},${wy-30+br} ${wx+90},${wy+20} ${wx+150},${wy-6}`;
  s+=`<path d="${d}" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#2A2730" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5A5664" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(-1,-3)"/>`;
  s+=`<path d="M${wx+150},${wy-6} l14,-4 M${wx+150},${wy-6} l14,6 M${wx+150},${wy-6} l10,12" stroke="#C9813A" stroke-width="4" stroke-linecap="round"/>`;
  // eyes on the frayed end: follow the hurried person
  const run=t>=m22; const rk_=L(t,m22,m23e-0.2); const rx=run?mix(1150,905,E(rk_,0,1)):1150; const rwalk=rk_<0.97;
  const look=run?clamp((rx-(wx+130))/200,-1,1)*6:Math.sin(T*0.8)*2;
  const blink=((T+0.4)%3.2)<0.12?0.1:1;
  s+=eyeOn(wx+120,wy-30,0.9,blink,look)+eyeOn(wx+152,wy-34,0.75,blink,look);
  // 'It never chases you': a snail overtakes it
  if(t>=m21-0.2){ const sx=mix(400,520,L(t,m21-0.2,m21+3)); s+=`<g transform="translate(${sx},${wy-6})"><ellipse cx="0" cy="0" rx="26" ry="9" fill="#D9B36A" stroke="${OL}" stroke-width="3"/><circle cx="-4" cy="-18" r="17" fill="#C9813A" stroke="${OL}" stroke-width="3"/><path d="M-4,-18 m-8,0 a8,8 0 1 1 8,8" stroke="${OL}" stroke-width="2.5" fill="none"/><path d="M20,-4 l8,-18 M24,-4 l12,-14" stroke="${OL}" stroke-width="3" stroke-linecap="round"/></g>`;
    s+=tagUp(sx,wy-40,'FASTER','',popS(t,m21+0.3)*(1-A(t,m22,m22+0.2)),'#fff','#2a2018',-4); }
  // 'It just waits...': a clock face spinning
  if(t>=m22-0.1&&t<m23+0.2){ const ck=popS(t,m22)*(1-A(t,m23,m23+0.2)); const ang=(t-m22)*720; s+=`<g transform="translate(860,180) scale(${ck})"><circle r="56" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M0,0 L0,-40" stroke="${OL}" stroke-width="6" stroke-linecap="round" transform="rotate(${ang})"/><path d="M0,0 L0,-26" stroke="#E5383B" stroke-width="6" stroke-linecap="round" transform="rotate(${ang/12})"/><text y="88" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" stroke="#141218" stroke-width="4" paint-order="stroke">WAITING...</text></g>`; }
  // 'for people in a hurry': a running person with a coffee passes in the background
  if(run){ const rst={skin:'#C98D63',hair:'#2B1D18',top:'#E07A5F',pants:'#2D3550',shoe:'#F4F1EC',hairStyle:'full'}; s+=person({x:rx,y:470,s:0.5,seed:2,flip:true,walk:rwalk?(T*2.6)%1:null,face:rwalk?'bored':'neutral',lookX:-4,lookY:6,blink:0,mouth:0,armL:aL(-70,-120),armR:aR(40,-150,-1),holdR:(hx,hy)=>phoneP(hx+2,hy-14,8,true)+handOver(hx,hy,rst.skin)},rst);
    s+=tagUp(rx,300,'LATE FOR','EVERYTHING',popS(t,m23-0.2)*(1-A(t,m23e+0.2,m23e+0.4)),'#F6C945','#2a2018',3); }
  // binocular vignette that opens at the start
  const vk=E(t,st,st+0.9); if(vk<1){ const r=190+vk*560; s+=`<mask id="binoc"><rect width="1080" height="608" fill="#fff"/><circle cx="${560-120-vk*300}" cy="300" r="${r}" fill="#000"/><circle cx="${560+120+vk*300}" cy="300" r="${r}" fill="#000"/></mask><rect width="1080" height="608" fill="#0b0b0e" mask="url(#binoc)" opacity="${1-vk}"/>`; }
  // documentary lower third
  const lk=E(t,st+0.4,st+0.8); s+=`<g transform="translate(${mix(1100,350,lk)},500)"><rect width="560" height="78" rx="8" fill="#141218" opacity=".85"/><rect width="10" height="78" fill="#F6C945"/><text x="26" y="34" font-size="25" font-weight="900" fill="#fff">THE WILD POWER LINE</text><text x="26" y="62" font-size="18" font-weight="700" fill="#F6C945" font-style="italic">Cablus patiens · seen after storms</text></g>`;
  if(t>=m23e-0.2) s+=tag2(1040,130,'FAVOURITE PREY:','PEOPLE IN A HURRY',popS(t,m23e-0.15),'#E5383B','#fff',3,true);
  s+=`<g opacity=".8"><rect x="372" y="16" width="70" height="26" rx="6" fill="#E5383B"/><text x="407" y="35" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">● REC</text></g>`;
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='live') s=`<path d="M-30,10 C-10,-20 10,30 30,-6" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4,-30 L-10,0 L4,0 L-6,28 L16,-6 L2,-6 L12,-30Z" fill="#FFE14D" stroke="#141218" stroke-width="2"/>`;
  if(kind==='ruler') s=`<rect x="-36" y="-12" width="72" height="24" rx="4" fill="#FFE14D" stroke="#fff" stroke-width="3"/>`+[-24,-12,0,12,24].map(x=>`<path d="M${x},-12 l0,10" stroke="#141218" stroke-width="3"/>`).join('');
  if(kind==='feet') s=`<ellipse cx="-11" cy="0" rx="10" ry="22" fill="#fff"/><ellipse cx="11" cy="0" rx="10" ry="22" fill="#fff"/><path d="M-30,32 L-6,32 M6,32 L30,32" stroke="#FFE14D" stroke-width="4" stroke-linecap="round"/>`;
  if(kind==='phone') s=`<rect x="-16" y="-28" width="32" height="56" rx="7" fill="#fff"/><rect x="-11" y="-21" width="22" height="38" rx="3" fill="#3FB27F"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.2');
  const w=TL.caps.flatMap(c=>c.words); const stay=(w.find(x=>x[0]==='Stay'&&x[1]>=q)||[0,q+2])[1];
  over+=badge(710,44,'FALLEN POWER LINE?',{sc:popS(t,q),fs:28,bg:'#F6C945'});
  const tile=(x,y,ts,ic,l1,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-56" width="660" height="112" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.15)">${tipIcon(ic)}</g><text x="50" y="${small?-4:10}" text-anchor="middle" font-size="27" font-weight="800" fill="#fff">${l1}</text>${small?`<text x="50" y="26" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".9">${small}</text>`:''}</g>`; };
  over+=tile(705,148,q+0.05,'live','EVERY FALLEN WIRE = LIVE',null,'#C8453A',t<stay);
  over+=tile(705,270,stay,'ruler','STAY 10 M (35 FT) AWAY',null,'#3E6FC0',t>=stay&&t<p1);
  over+=tile(705,392,p1,'feet','TOO CLOSE? SHUFFLE AWAY','feet together, never lift them','#3FB27F',t>=p1&&t<p2);
  over+=tile(705,514,p2,'phone','CALL FOR HELP',null,'#8E5BC2',t>=p2&&t<e+0.3);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), H3=CLIP('h3'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=H3.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); bgL=skyBg(); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.05) over+=badge(820,540,'BAD IDEA',{sc:popS(t,fz+0.08),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); bgL=skyBg(); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), c=P_('m1.2'), d=P_('m1.3'), e=PE('m1.3');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v+0.2&&t<c-0.1){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    if(t>=c-0.1&&t<d){ o.emo='curious'; o.armR=[70,50]; o.handR='remote'; }
    if(t>=d&&t<e+0.4){ o.emo='worried'; o.armR=[70,50]; o.handR='remote'; o.shakeHead=t<e; }
    if(t>=e+0.4){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote';o.emo='neutral'}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,k.h10e+0.15,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); bgL=skyBg(); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over+=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); bgL=skyBg(); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=P_('h3.1')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m22=P_('m2.2'), m23=P_('m2.3'), m23e=PE('m2.3');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20-0.1&&t<m22) { f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m22&&t<m23e) { f.emo='serious'; }
    f.wink=t>m23e-0.05&&t<m23e+0.55; if(f.wink) f.smile=true;
    if(t>=m23e+0.3) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); bgL=skyBg(); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`; bgL+=`<rect width="1080" height="608" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">The bus can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="stormSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7F93AA"/><stop offset=".55" stop-color="#B8C6D4"/><stop offset="1" stop-color="#E6E2D6"/></linearGradient>
<linearGradient id="walkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9AFB6"/><stop offset="1" stop-color="#8C939C"/></linearGradient>
<linearGradient id="roadG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4F58"/><stop offset="1" stop-color="#3A3E46"/></linearGradient>
<linearGradient id="hazeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="docSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D9A6"/><stop offset="1" stop-color="#CFE3C2"/></linearGradient>
<clipPath id="gclip"><rect x="-3000" y="-40" width="8000" height="900"/></clipPath>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU STEP OVER</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">A FALLEN POWER LINE?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
