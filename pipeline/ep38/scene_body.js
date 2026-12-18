// ---------- shared helpers (from ep35) ----------
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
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
function cloud(x,y,s,c='#fff',op=1){ return `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><ellipse cx="0" cy="0" rx="90" ry="34" fill="${c}"/><ellipse cx="-50" cy="6" rx="56" ry="26" fill="${c}"/><ellipse cx="46" cy="-14" rx="60" ry="36" fill="${c}"/><ellipse cx="10" cy="-30" rx="46" ry="30" fill="${c}"/></g>`; }
function phoneP(x,y,rot,lit,txt){ return `<g transform="translate(${x},${y}) rotate(${rot||0})"><rect x="-12" y="-22" width="24" height="44" rx="6" fill="#1E1A24" stroke="${OL}" stroke-width="2.5"/><rect x="-8" y="-17" width="16" height="32" rx="3" fill="${lit?'#7FD8FF':'#2A2F3A'}"/>${txt?`<text y="2" text-anchor="middle" font-size="7" font-weight="900" fill="#141218">${txt}</text>`:''}</g>`; }
const handOver=(hx,hy,sk=HERO.skin)=>`<circle cx="${hx}" cy="${hy}" r="13" fill="${sk}" stroke="${OL}" stroke-width="4"/>`;
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*15.4+56; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0,left=false){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; const ox=left?-w:0;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${ox}" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/>${left?`<path d="M0,-8 L16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-9" width="6" height="18" fill="${col}"/>`:`<path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/>`}<text x="${ox+w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${ox+w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function tagUp(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2?l2.length:0)*13+30, h=l2?68:42;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${-w/2}" y="${-h-16}" width="${w}" height="${h}" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/><path d="M-9,-17 L0,0 L9,-17Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="8" fill="${col}"/><text y="${l2?-h+10:-24}" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text>${l2?`<text y="-26" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text>`:''}</g>`; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="330" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function eyeOn(x,y,s,open,look){ return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="22" ry="${16*open+1}" fill="#fff" stroke="#141218" stroke-width="4"/>${open>0.3?`<circle cx="${look||0}" cy="2" r="${8*open}" fill="#141218"/><circle cx="${(look||0)+3}" cy="-1" r="2.5" fill="#fff"/>`:''}</g>`; }
function bubbleTxt(x,y,k,l1,l2){ if(k<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13.5+40; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="-36" width="${w}" height="76" rx="22" fill="#fff" stroke="#2a2018" stroke-width="4"/><path d="M14,30 L-14,64 L40,38Z" fill="#fff" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="16" y="26" width="30" height="12" fill="#fff"/><text x="${w/2}" y="-6" text-anchor="middle" font-size="21" font-weight="900" fill="#2a2018">${l1}</text><text x="${w/2}" y="24" text-anchor="middle" font-size="21" font-weight="900" fill="#2a2018">${l2}</text></g>`; }
// ---------- ep38: taking your keys into an MRI room (X-ray magnetic field, flying keys, belt pull, scan-result punchline) ----------
const HERO={skin:'#D9A27A',hair:'#3B2A20',top:'#4F86C6',pants:'#2F3B57',shoe:'#F4F1EC',hairStyle:'full'};
const STAFF={skin:'#B97E58',hair:'#2B1D18',top:'#3FA79A',pants:'#3FA79A',shoe:'#fff',hairStyle:'wavy'};
const HS=0.85, FY=540, MX=800, MY=355, BR=126, HW=250;           // hero scale, floor, machine centre, bore radius
const f1=v=>(+v).toFixed(1);
function kt(){ if(KT.ok) return KT; const k={ok:1}; for(const n of ['n1','k1','h1','n2','n3','h2']) TL.caps;
  Object.assign(k,{n10:P_('n1.0'),n10e:PE('n1.0'),n11:P_('n1.1'),n11e:PE('n1.1'),k10:P_('k1.0'),k10e:PE('k1.0'),k11:P_('k1.1'),k11e:PE('k1.1'),
    h10:P_('h1.0'),h10e:PE('h1.0'),h11:P_('h1.1'),h11e:PE('h1.1'),n20:P_('n2.0'),n20e:PE('n2.0'),n21:P_('n2.1'),n21e:PE('n2.1'),
    n30:P_('n3.0'),n30e:PE('n3.0'),n31:P_('n3.1'),n31e:PE('n3.1'),h20:P_('h2.0'),h20e:PE('h2.0')});
  k.fly=k.n21+0.55; k.land=k.fly+0.32; k.pull=k.n31+0.5; k.fz=k.h20e+0.42; k.s2=k.k10-0.35; k.s3=k.n20-0.25; k.s4=k.n30-0.2;
  Object.assign(KT,k); return KT; }
// ================= ROOM =================
function room(o={}){ let s='';
  // ceiling strip + lights
  s+=`<rect x="-900" y="-400" width="3000" height="430" fill="#E7EBEF"/><rect x="-900" y="22" width="3000" height="10" fill="#C9D1D8"/>`;
  for(let x=-120;x<1300;x+=330) s+=`<rect x="${x}" y="-6" width="190" height="20" rx="4" fill="#FFFBEA" stroke="#C9D1D8" stroke-width="3"/><rect x="${x}" y="14" width="190" height="60" fill="url(#lightCone)" opacity=".55"/>`;
  // back wall: tiles + blue lower band
  s+=`<rect x="-900" y="32" width="3000" height="440" fill="#EEF2F5"/>`;
  for(let y=72;y<470;y+=48) s+=`<path d="M-900,${y} L2100,${y}" stroke="#DCE3E9" stroke-width="2"/>`;
  for(let x=-880;x<2100;x+=64) s+=`<path d="M${x},32 L${x},472" stroke="#E2E8ED" stroke-width="2"/>`;
  s+=`<rect x="-900" y="392" width="3000" height="80" fill="#BFD6E6"/><rect x="-900" y="390" width="3000" height="8" fill="#9CBAD0"/>`;
  // door (far left) + poster
  s+=`<rect x="-120" y="150" width="150" height="322" fill="#B9C7D3" stroke="${OL}" stroke-width="4"/><rect x="-100" y="176" width="44" height="80" rx="4" fill="#DDEAF3" stroke="${OL}" stroke-width="3"/><rect x="14" y="300" width="10" height="30" rx="4" fill="#5A6672"/>`;
  if(0) s+=`<g transform="translate(44,150)"><rect x="0" y="0" width="128" height="96" rx="6" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="64" y="28" text-anchor="middle" font-size="15" font-weight="900" fill="#C8453A">NO METAL</text><text x="64" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#2a2018">PAST THIS</text><text x="64" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#2a2018">POINT</text><path d="M44,78 L84,78" stroke="#C8453A" stroke-width="5"/></g>`;
  // clock
  const ang=(TREAL*6)%360; s+=`<g transform="translate(470,82)"><circle r="30" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M0,0 L0,-18 M0,0 L13,6" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M0,0 L${f1(Math.sin(ang*Math.PI/180)*24)},${f1(-Math.cos(ang*Math.PI/180)*24)}" stroke="#E5383B" stroke-width="2"/></g>`;
  // control-room window with the radiographer
  s+=controlWindow(o.staff||{});
  // warning sign next to the machine
  s+=`<g transform="translate(100,150)"><path d="M0,-44 L44,32 L-44,32Z" fill="#FFD43B" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-12,-2 a12,12 0 1,1 24,0 l0,14 m-24,-14 l0,14" stroke="${OL}" stroke-width="5" fill="none"/><rect x="-18" y="38" width="36" height="0" /></g>`;
  s+=`<g transform="translate(100,206)"><rect x="-74" y="-12" width="148" height="44" rx="6" fill="#141218"/><text y="7" text-anchor="middle" font-size="14" font-weight="900" fill="#FFD43B">MAGNET IS</text><text y="25" text-anchor="middle" font-size="14" font-weight="900" fill="#FFD43B">ALWAYS ON</text></g>`;
  // headphones hook (MRI-safe) + oxygen-free shelf with towels
  s+=`<g transform="translate(1110,240)"><rect x="-60" y="0" width="120" height="14" fill="#C9D1D8" stroke="${OL}" stroke-width="3"/><rect x="-50" y="-34" width="44" height="34" rx="6" fill="#F3B7C6" stroke="${OL}" stroke-width="3"/><rect x="2" y="-28" width="44" height="28" rx="6" fill="#A9D8C8" stroke="${OL}" stroke-width="3"/></g>`;
  // floor with perspective tiles + safety line
  s+=`<rect x="-900" y="470" width="3000" height="500" fill="#D6DCE1"/><path d="M-900,472 L2100,472" stroke="#B4BEC7" stroke-width="4"/>`;
  for(const y of [500,536,580,640,720]) s+=`<path d="M-900,${y} L2100,${y}" stroke="#C6CED5" stroke-width="2"/>`;
  for(let x=-860;x<2100;x+=120) s+=`<path d="M${x},472 L${f1(540+(x-540)*2.6)},900" stroke="#C6CED5" stroke-width="2"/>`;
  s+=`<path d="M352,472 L312,900" stroke="#E5383B" stroke-width="9" stroke-dasharray="26 16"/><path d="M372,472 L336,900" stroke="#FFD43B" stroke-width="5" stroke-dasharray="26 16"/>`;
  return s; }
function controlWindow(st){ const x0=330, y0=140, w=230, h=180; let s=`<rect x="${x0-10}" y="${y0-10}" width="${w+20}" height="${h+20}" rx="8" fill="#AEB9C3" stroke="${OL}" stroke-width="4"/>`;
  s+=`<clipPath id="cwin"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#cwin)"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#2D4256"/>`;
  s+=`<rect x="${x0+12}" y="${y0+18}" width="70" height="46" rx="4" fill="#5FD1E8" opacity=".75"/><rect x="${x0+150}" y="${y0+22}" width="66" height="44" rx="4" fill="#5FD1E8" opacity=".55"/><path d="M${x0+20},${y0+40} l14,-8 l12,10 l14,-14 l14,6" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
  const o=heroO({x:x0+118+(st.dx||0),y:y0+232,s:0.62,face:st.face||'neutral',mouth:envOf('staff'),blink:blinkAt(T,4),seed:3,lookX:st.lookX==null?-4:st.lookX,lookY:st.lookY||2});
  o.armL=st.armL||aL(-58,-70,1); o.armR=st.armR||aR(60,-70,1); if(st.mic) o.holdL=(hx,hy)=>`<path d="M${hx},${hy} l6,-24" stroke="#2a2a30" stroke-width="5" stroke-linecap="round"/><circle cx="${hx+7}" cy="${hy-27}" r="7" fill="#2a2a30"/>`;
  s+=person(o,STAFF)+`<rect x="${x0}" y="${y0+h-26}" width="${w}" height="26" fill="#5B6B7A"/>`;
  s+=`<path d="M${x0+20},${y0+h} L${x0+90},${y0} M${x0+60},${y0+h} L${x0+130},${y0}" stroke="#fff" stroke-width="14" opacity=".12"/></g>`;
  if(st.speak) s+=`<g transform="translate(${x0+w+26},${y0+18})"><rect x="-14" y="-10" width="28" height="28" rx="5" fill="#5B6B7A" stroke="${OL}" stroke-width="3"/>${[0,1,2].map(i=>`<path d="M${18+i*9},-4 q6,10 0,20" stroke="#fff" stroke-width="3" fill="none" opacity="${f1(0.3+0.7*clamp(st.speak*2-i*0.3))}"/>`).join('')}</g>`;
  return s; }
// ================= MRI MACHINE =================
function holeMask(){ return `M${MX-HW},${MY+175} L${MX-HW},${MY-30} A${HW},175 0 0,1 ${MX+HW},${MY-30} L${MX+HW},${MY+175}Z M${MX-BR},${MY} a${BR},${BR} 0 1,0 ${2*BR},0 a${BR},${BR} 0 1,0 ${-2*BR},0Z`; }
function boreBack(o={}){ // the tunnel inside the hole (drawn before the table and the person)
  let s=`<circle cx="${MX}" cy="${MY}" r="${BR}" fill="url(#boreG)"/>`;
  s+=`<ellipse cx="${MX+18}" cy="${MY-6}" rx="${BR*0.5}" ry="${BR*0.46}" fill="#4A5A6C"/><ellipse cx="${MX+26}" cy="${MY-8}" rx="${BR*0.34}" ry="${BR*0.3}" fill="#DCEBF5" opacity="${o.lit==null?0.85:o.lit}"/>`;
  s+=`<path d="M${MX-BR*0.8},${MY-BR*0.45} Q${MX},${MY-BR*0.95} ${MX+BR*0.8},${MY-BR*0.45}" stroke="#FFF6D0" stroke-width="6" fill="none" opacity=".5"/>`;
  return s; }
function table(slide=0){ const ty=MY+52; let s=`<path d="M${MX-370},${ty+18} L${MX-260},${ty+18} L${MX-250},${FY-4} L${MX-380},${FY-4}Z" fill="#C9D1D8" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  s+=`<rect x="${MX-420+slide}" y="${ty}" width="${460}" height="22" rx="10" fill="#E9EEF2" stroke="${OL}" stroke-width="4"/><rect x="${MX-406+slide}" y="${ty-12}" width="430" height="16" rx="8" fill="#9ED3E6" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function housing(o={}){ let s=`<ellipse cx="${MX}" cy="${FY+4}" rx="${HW+30}" ry="16" fill="#000" opacity=".12"/>`;
  s+=`<path fill-rule="evenodd" d="${holeMask()}" fill="url(#mriG)" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`;
  s+=`<rect x="${MX-HW}" y="${MY+160}" width="${2*HW}" height="${FY-MY-160}" fill="#B8C3CC" stroke="${OL}" stroke-width="5"/><path d="M${MX-HW+40},${MY-20} L${MX-HW+40},${MY+160} M${MX+HW-40},${MY-20} L${MX+HW-40},${MY+160}" stroke="#D5DDE4" stroke-width="4"/>`;
  s+=`<circle cx="${MX}" cy="${MY}" r="${BR+22}" fill="none" stroke="#DDE4EA" stroke-width="18"/><circle cx="${MX}" cy="${MY}" r="${BR+40}" fill="none" stroke="#3FA7C2" stroke-width="7" stroke-dasharray="${f1(Math.PI*(BR+40)*0.7)} 900" transform="rotate(150,${MX},${MY})"/><circle cx="${MX}" cy="${MY}" r="${BR}" fill="none" stroke="${OL}" stroke-width="6"/>`;
  // status panel with eyes (the machine is a character)
  const ex=o.look||0, hap=o.happy||0, bl=blinkAt(T,9);
  s+=`<g transform="translate(${MX},${MY-172})"><rect x="-56" y="-20" width="112" height="40" rx="14" fill="#1E2A36" stroke="${OL}" stroke-width="4"/>`;
  for(const dx of [-22,22]) s+=hap>0.5||bl?`<path d="M${dx-10},4 Q${dx},-8 ${dx+10},4" stroke="#6FF0FF" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<circle cx="${dx+ex*6}" cy="0" r="${o.wide?9:7}" fill="#6FF0FF"/>`;
  s+=`</g><text x="${MX+HW-80}" y="${MY+145}" text-anchor="middle" font-size="24" font-weight="900" fill="#8A97A3">MRI</text>`;
  return s; }
// magnetic field made visible (X-ray experiment): dashed rings flowing into the bore
function field(k,pulse=0){ if(k<=0.01) return ''; let s=`<g opacity="${f1(k*100)/100}">`;
  for(let i=0;i<6;i++){ const r=BR+70+i*62, sp=(TREAL*(40+pulse*90)+i*17)%40; s+=`<ellipse cx="${MX}" cy="${MY}" rx="${r*1.25}" ry="${r}" fill="none" stroke="#5FD1F5" stroke-width="${f1(4-i*0.4)}" stroke-dasharray="14 26" stroke-dashoffset="${f1(-sp)}"/>`; }
  return s+`</g>`; }
// ================= PROPS =================
function keysSvg(x,y,ang,sc=1,o={}){ // ring at (x,y); keys hang along +y rotated by ang (deg)
  let s=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(ang)}) scale(${sc})">`;
  s+=`<circle cx="0" cy="8" r="9" fill="none" stroke="#9AA3AD" stroke-width="4"/>`;
  const key=(r,c)=>`<g transform="rotate(${r},0,14)"><circle cx="0" cy="24" r="8" fill="${c}" stroke="${OL}" stroke-width="2.5"/><path d="M0,30 L0,52 M0,42 l5,0 M0,48 l4,0" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M0,30 L0,52 M0,42 l5,0 M0,48 l4,0" stroke="${c}" stroke-width="3" stroke-linecap="round"/></g>`;
  s+=key(-24+(o.jig||0)*10,'#E8C35A')+key(4-(o.jig||0)*8,'#C9D1D8')+key(28+(o.jig||0)*6,'#E8A35A');
  s+=`<g transform="rotate(${-6+(o.jig||0)*12},0,14)"><rect x="-9" y="16" width="18" height="24" rx="6" fill="#E5383B" stroke="${OL}" stroke-width="2.5"/></g>`;
  if(o.eyes){ s+=`<g transform="translate(14,26) rotate(${f1(-ang)})">${eyeOn(-7,0,0.34,1,o.look||3)}${eyeOn(9,0,0.34,1,o.look||3)}</g>`; }
  return s+`</g>`; }
function beltSvg(glow,slip=0){ const y=-66+slip; let s=`<rect x="-49" y="${y-7}" width="98" height="14" rx="4" fill="#6B4026" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="-13" y="${y-10}" width="26" height="20" rx="3" fill="${glow>0.05?lc('#C9D1D8','#FFF2A8',glow):'#C9D1D8'}" stroke="${OL}" stroke-width="3"/><rect x="-6" y="${y-4}" width="12" height="8" fill="#6B4026"/>`;
  if(glow>0.05) s+=`<circle cx="0" cy="${y}" r="${f1(22+glow*10)}" fill="#FFF2A8" opacity="${f1(glow*0.35)}"/>`;
  return s; }
function trouserFix(slip){ return slip>0?`<rect x="-48" y="-66" width="96" height="${f1(slip)}" fill="${HERO.pants}" opacity="0"/>`:''; }
// ================= BAD PATH =================
const HX=t=>{ const k=kt(); return kval(t,[[0,300],[k.n11e,392],[k.k10,400],[k.n20,400],[k.n20e,455],[k.n30,455],[k.n30e,505],[k.pull,510],[k.h20,545],[k.fz,575]]); };
const walking=t=>{ const k=kt(); return (t<k.n11e)||(t>k.n20&&t<k.n20e)||(t>k.n30&&t<k.n30e); };
function heroBad(t){ const k=kt(); const x=HX(t); const o=heroO({x,y:FY,s:HS,face:'neutral',mouth:envOf('hero'),blink:blinkAt(T,1)});
  if(walking(t)) o.walk=(t*1.9)%1;
  const pullK=A(t,k.pull,k.fz); const slide=t>k.pull;
  let fl=[-18,-6], fr=[18,-6];
  // arms relaxed with a small swing
  const sw=o.walk!=null?Math.sin(o.walk*Math.PI*2)*10:0;
  o.armL=aL(-60+sw,-72,1); o.armR=aR(62-sw,-74,1);
  // face + look
  if(t<k.k10){ o.face='happy'; o.lookX=4; }
  else if(t<k.h10){ o.face='neutral'; o.lookX=-5; o.lookY=-6; o.tilt=-5; }
  else if(t<k.h11){ o.face='grin'; o.lookX=-5; o.lookY=-6; o.tilt=-4+Math.sin(t*22)*7*(1-A(t,k.h10e,k.h11)); }
  else if(t<k.n20){ o.face='grin'; o.lookX=-3; o.lookY=-4; const p=E(t,k.h11-0.1,k.h11+0.2)*(1-E(t,k.h11e+0.1,k.h11e+0.4)); o.armR=aR(mix(62,40,p),mix(-74,-66,p),1); }
  else if(t<k.fly){ o.face='happy'; o.lookX=4; }
  else if(t<k.n30){ const q=t-k.fly; o.face=q<0.8?'shock':'sheepish'; o.lookX=q<0.25?2:6; o.lookY=-3; o.blink=0; const p=E(t,k.land,k.land+0.3); o.armR=aR(mix(62,40,p),mix(-74,-62,p),1); }
  else if(t<k.pull){ o.face='neutral'; o.lookX=5; o.lookY=2; }
  else { o.face=t<k.h20?'scared':'panic'; o.blink=0; o.lookX=t<k.h20?2:-4; o.lookY=t<k.h20?6:-4; o.shake=0.4*pullK;
    o.lean=-14*E(t,k.pull,k.pull+0.6); const w=t*9; o.armL=aL(-70+Math.sin(w)*40,-150+Math.cos(w)*60,1); o.armR=aR(80+Math.sin(w+2)*30,-170+Math.cos(w+2)*45,-1);
    fl=[-24,-6]; fr=[20,-10]; o.legsSvg=legsSvg(fl,fr,HERO,{rotL:-8,rotR:6}); }
  // belt + keys in the mid layer
  const glow=t>k.n31?clamp(0.4+0.6*Math.sin(t*18)**2)*A(t,k.n31,k.pull):0;
  let mid=beltSvg(glow);
  if(t<k.fly){ // keys hang on the right hip, pulled toward the machine
    const tug=t<k.n20?0.35+0.12*Math.sin(t*7):mix(0.5,1,A(t,k.n20,k.fly)); const jig=(t>k.h11&&t<k.h11e+0.2)?Math.sin(t*40):Math.sin(t*9)*0.3;
    mid+=keysSvg(40,-70,-(tug*85)+Math.sin(t*13)*3*tug,0.95,{jig,eyes:t>k.n11-0.1,look:4})+`<path d="M74,-74 q40,-10 80,-24" stroke="#5FD1F5" stroke-width="4" fill="none" stroke-dasharray="8 9" stroke-dashoffset="${f1(-(TREAL*60)%17)}" opacity=".8"/>`;
    if(tug>0.6) mid+=`<path d="M64,-80 l22,-6 M66,-62 l26,0 M64,-46 l22,6" stroke="#5FD1F5" stroke-width="4" stroke-linecap="round" opacity="${f1(A(t,k.n20,k.n21))}"/>`;
  }
  o.mid=mid; return person(o,HERO); }
function keysWorld(t){ const k=kt(); if(t<k.fly) return ''; const x0=HX(k.fly)+40*HS, y0=FY-66*HS; const tx=MX-78, ty=MY+28;
  if(t<k.land){ const u=Math.pow(L(t,k.fly,k.land),2.2); const x=mix(x0,tx,u), y=mix(y0,ty,u)-Math.sin(Math.PI*u)*40; let s='';
    for(let i=1;i<6;i++){ const uu=Math.max(0,u-i*0.06); s+=`<circle cx="${f1(mix(x0,tx,uu))}" cy="${f1(mix(y0,ty,uu)-Math.sin(Math.PI*uu)*40)}" r="${9-i}" fill="#FFE9A8" opacity="${f1(0.5-i*0.08)}"/>`; }
    return s+keysSvg(x,y,-90+u*20,1.0,{jig:Math.sin(t*50)}); }
  const q=t-k.land; const wob=Math.exp(-q*4)*Math.sin(q*40)*14;
  return keysSvg(tx,ty,-70+wob,1.0,{jig:Math.exp(-q*3)*Math.sin(q*30)})+(q<0.35?`<circle cx="${tx}" cy="${ty}" r="${f1(10+q*120)}" fill="none" stroke="#FFF2A8" stroke-width="${f1(8*(1-q/0.35))}"/>`:''); }
function staffBad(t){ const k=kt(); const sp=(t>k.k10-0.25&&t<k.k11e+0.3); let st={mic:sp,speak:sp?envOf('staff'):0,face:'neutral',lookX:sp?-2:-4};
  if(sp) st.armL=aL(-36,-116,1);
  if(t>k.h11&&t<k.fly) { st.face='suspicious'; }
  if(t>=k.fly){ st.face=t<k.pull?'shock':'panic'; st.lookX=3; st.armL=aL(-56,-206,1); st.armR=aR(56,-206,-1); st.dx=Math.sin(t*20)*1.5; }
  return st; }
function badWorld(t){ const k=kt(); const pulse=t>k.n20?A(t,k.n20,k.fly)+A(t,k.n31,k.pull):0;
  let s=room({staff:staffBad(t)})+boreBack()+keysWorld(t)+table()+housing({look:t<k.fly?-1:-0.5,wide:t>k.n20})+field(0.32+0.25*clamp(pulse),clamp(pulse));
  s+=heroBad(t); return s; }
function badPath(t){ const k=kt(); let over='';
  const cv=camK(t,[[0,[1.0,540,304]],[k.n11e,[1.06,560,312]],[k.s2,[1.06,560,312]],[k.s2+0.45,[1.28,470,350]],[k.s3,[1.28,470,350]],[k.s3+0.5,[1.12,620,340]],[k.land+0.2,[1.14,640,345]],[k.s4+0.4,[1.18,600,360]],[k.fz,[1.27,590,372]]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const panel=badWorld(t);
  // overlays
  if(t<k.k10-0.1) over+=badge(838,46,'MAGNET: ALWAYS ON',{sc:popS(t,0.05)*(1-A(t,k.k10-0.3,k.k10-0.1)),fs:28,bg:'#FFD43B'});
  const kx=SX(HX(t)+40*HS), ky=SY(FY-40*HS);
  if(t<k.k10-0.2){ const rr=34+6*Math.sin(TREAL*9); over+=`<circle cx="${f1(kx+14)}" cy="${f1(ky-14)}" r="${f1(rr*CAM.s)}" fill="none" stroke="#E5383B" stroke-width="5" opacity="${f1(0.85*(1-A(t,k.k10-0.5,k.k10-0.2)))}"/>`; }
  if(t>=k.n11-0.05&&t<k.k10) over+=tag2(kx+48,ky+20,'KEYS:','VERY INTERESTED',popS(t,k.n11)*(1-A(t,k.k10-0.25,k.k10)),'#fff','#2a2018',-3);
  if(t>=k.n20+0.1&&t<k.fly+0.4) over+=bubbleTxt(SX(MX)+30,SY(MY-215),popS(t,k.n20+0.15)*(1-A(t,k.fly+0.15,k.fly+0.4)),'COME CLOSER.','BRING FRIENDS.');
  if(t>=k.fly&&t<k.n30+0.2){ const z=popS(t,k.land); over+=badge(SX(MX-78),SY(MY-120),'CLANG!',{sc:z*(1-A(t,k.n30,k.n30+0.2)),fs:40,bg:'#fff',fg:'#E5383B',rot:-6}); }
  if(t>=k.land+0.3&&t<k.n31) over+=badge(830,60,'KEYS: GONE IN 0.3 S',{sc:popS(t,k.land+0.35)*(1-A(t,k.n31-0.25,k.n31)),fs:26,bg:'#141218',fg:'#FFD43B'});
  if(t>=k.n31+0.2&&t<k.fz){ const bx=SX(HX(t)), by=SY(FY-66*HS); over+=tag2(Math.max(bx+70,560),by-60,"I'M ONLY HOLDING","YOUR TROUSERS!",popS(t,k.n31+0.3),'#F6C945','#2a2018',2); }
  if(t>=k.pull) over+=`<g opacity="${f1(A(t,k.pull,k.pull+0.3))}">${[0,1,2].map(i=>{ const x=SX(HX(t))+70+i*36+((TREAL*160)%36); return `<path d="M${f1(x)},${f1(SY(FY-60*HS))} l22,0 m-9,-9 l9,9 l-9,9" stroke="#5FD1F5" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('')}</g>`;
  return {panel,over,shake:t>k.pull?1.2+1.5*A(t,k.h20,k.fz):(t>k.land&&t<k.land+0.3?4:0)}; }
// ================= PAUSE =================
function hairpin(x,y,sc,r=0){ return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${sc})"><path d="M-40,-6 L36,-6 Q46,0 36,6 L-40,6" fill="none" stroke="#2a2a30" stroke-width="7" stroke-linecap="round"/><path d="M-40,6 q8,4 16,0 q8,-4 16,0 q8,4 16,0 q8,-4 16,0" fill="none" stroke="#2a2a30" stroke-width="7" stroke-linecap="round"/></g>`; }
function speedo(x,y,v,max,lbl,col,sc=1){ const a=-120+240*clamp(v/max); let s=`<g transform="translate(${x},${y}) scale(${sc})"><path d="M-80,30 A90,90 0 1,1 80,30" fill="none" stroke="#2D3A48" stroke-width="22" stroke-linecap="round"/><path d="M-80,30 A90,90 0 1,1 80,30" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${f1(377*clamp(v/max))} 999"/>`;
  s+=`<path d="M0,0 L${f1(Math.sin(a*Math.PI/180)*70)},${f1(-Math.cos(a*Math.PI/180)*70)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle r="11" fill="#fff"/><text y="70" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">${lbl}</text></g>`; return s; }
function pauseTag(t){ const k=kt(), v=P_('m1.1'), c=P_('m5.0'); if(t<v) return ''; return tag2(SX(HX(k.fz))+70,SY(FY-150),'BELT: STILL ON.','FOR NOW.',popS(t,v+0.1)*(1-A(t,c-0.5,c-0.3)),'#fff','#2a2018',-3); }
function pauseDiagram(t){ const a=P_('m5.0'), e=PE('m5.0'), b=P_('m6.0'), be=PE('m6.0'); let s='';
  const k1=A(t,a-0.35,a)*(1-A(t,be+0.5,be+0.75)); if(k1<=0.01) return '';
  s+=`<g opacity="${f1(k1)}" clip-path="url(#pdc)">`;
  // a magnet ring on the right, hairpin flying in from the left
  const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#E9EEF2" stroke-width="30"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3FA7C2" stroke-width="6" stroke-dasharray="40 20"/>`;
  s+=ring(940,300,90);
  const fl=L(t,a+0.4,a+2.2), u=Math.pow(fl,2.2), px=mix(420,900,u);
  if(t<b-0.1){ for(let i=1;i<6;i++) s+=`<path d="M${f1(px-20-i*26)},${300+((i%2)*8-4)} l-24,0" stroke="#fff" stroke-width="4" opacity="${f1((0.6-i*0.1)*clamp(fl*5))}" stroke-linecap="round"/>`;
    s+=hairpin(px,300,1.2,fl>=1?Math.sin(t*30)*5:0);
    const v=65*E(t,a+0.4,P_('m5.0')+3.0); s+=speedo(560,180,v,100,`${Math.round(v)} KM/H`,'#FFD43B',0.95);
    s+=`<text x="420" y="440" font-size="32" font-weight="900" fill="#fff">TINY HAIRPIN</text><text x="420" y="480" font-size="24" font-weight="800" fill="#9FB3C4">weight: almost nothing</text>`; }
  else { const z=popS(t,b-0.05); s+=hairpin(440,520,0.6)+`<text x="480" y="560" font-size="20" font-weight="800" fill="#9FB3C4">hairpin</text>`;
    s+=`<g transform="translate(640,300) scale(${f1(z*2.6)})">${keysSvg(0,-40,0,1,{eyes:true,look:3,jig:Math.sin(t*9)*0.4})}</g>`;
    const v=kval(t,[[b,0],[b+0.6,100]]); s+=speedo(920,190,v,100,'???','#FF4D4D',0.9);
    if(t>be-0.3) s+=badge(870,470,'KEYS 1 : YOU 0',{sc:popS(t,be-0.25),fs:30,bg:'#E5383B',fg:'#fff',rot:-3}); }
  return s+`</g>`; }
// ================= RIGHT MOVE =================
function goodT(){ const h0=P_('h3.0'), h1=P_('h3.1'), h1e=PE('h3.1'), h2=P_('h3.2'), h2e=PE('h3.2'); return {h0,h0e:PE('h3.0'),h1,h1e,h2,h2e,n0:P_('n4.0'),n0e:PE('n4.0'),n1:P_('n4.1'),n1e:PE('n4.1'),n2:P_('n4.2'),n2e:PE('n4.2'),cut:P_('n4.2')+0.5}; }
const LKX=640, LKY=150;   // locker column left x, top y
function lockerRoom(o){ let s=`<rect x="-900" y="-400" width="3000" height="880" fill="#F1EADF"/>`;
  for(let x=-880;x<2100;x+=90) s+=`<path d="M${x},-400 L${x},470" stroke="#E7DED0" stroke-width="3"/>`;
  s+=`<rect x="-900" y="380" width="3000" height="92" fill="#CFE3D6"/><rect x="-900" y="376" width="3000" height="8" fill="#A9CBB5"/>`;
  s+=`<rect x="-900" y="470" width="3000" height="500" fill="#D9D2C6"/><path d="M-900,472 L2100,472" stroke="#B8AE9F" stroke-width="4"/>`; for(const y of [510,560,630]) s+=`<path d="M-900,${y} L2100,${y}" stroke="#CBC3B5" stroke-width="2"/>`;
  // MRI door with window + sign (left)
  s+=`<rect x="150" y="128" width="190" height="344" fill="#AFC0CE" stroke="${OL}" stroke-width="4"/><rect x="190" y="160" width="110" height="90" rx="6" fill="#2D4256" stroke="${OL}" stroke-width="3"/><circle cx="245" cy="214" r="26" fill="#E9EEF2"/><circle cx="245" cy="214" r="12" fill="#1E2A36"/><rect x="310" y="300" width="12" height="40" rx="5" fill="#5A6672"/>`;
  s+=`<g transform="translate(245,290)"><rect x="-80" y="-18" width="160" height="56" rx="6" fill="#FFD43B" stroke="${OL}" stroke-width="3"/><text y="4" text-anchor="middle" font-size="15" font-weight="900" fill="#141218">MRI: NO METAL</text><text y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#141218">NOT EVEN KEYS</text></g>`;
  // plant + bench
  s+=`<g transform="translate(450,472)"><rect x="-22" y="-44" width="44" height="44" rx="6" fill="#C9734A" stroke="${OL}" stroke-width="3"/>${[-30,-10,10,30].map((dx,i)=>`<path d="M0,-44 Q${dx},-90 ${dx*1.6},-${100+i%2*20}" stroke="#4E9A5A" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  // lockers
  for(let i=0;i<4;i++){ const x=LKX+i*104; s+=`<rect x="${x}" y="${LKY}" width="100" height="320" rx="4" fill="${i==0?'#5A7FA8':'#6E92B8'}" stroke="${OL}" stroke-width="4"/>`; if(i>0) s+=`<path d="M${x+20},${LKY+30} l60,0 M${x+20},${LKY+42} l60,0 M${x+20},${LKY+54} l60,0" stroke="#4C6E93" stroke-width="4"/><rect x="${x+78}" y="${LKY+150}" width="10" height="30" rx="4" fill="#E9EEF2"/><text x="${x+50}" y="${LKY+110}" text-anchor="middle" font-size="22" font-weight="900" fill="#DDE8F2">${i+1}</text>`; }
  // locker 1: inside + door
  const op=o.open; s+=`<rect x="${LKX+6}" y="${LKY+6}" width="88" height="308" fill="#2E3E50"/><path d="M${LKX+10},${LKY+120} l80,0" stroke="#7F93A8" stroke-width="5"/><circle cx="${LKX+66}" cy="${LKY+196}" r="5" fill="#C9D1D8"/><circle cx="${LKX+32}" cy="${LKY+182}" r="6" fill="#C9D1D8" stroke="${OL}" stroke-width="2"/>`;
  s+=(o.inside||'');
  const dw=100*Math.cos(op*Math.PI*0.48); if(dw>2){ s+=`<path d="M${LKX},${LKY} L${LKX+dw},${LKY+op*14} L${LKX+dw},${LKY+320-op*14} L${LKX},${LKY+320}Z" fill="#5A7FA8" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><text x="${LKX+dw/2}" y="${LKY+110}" text-anchor="middle" font-size="22" font-weight="900" fill="#DDE8F2" opacity="${f1(clamp(dw/100))}">1</text>`; }
  if(op>0.02){ const w=60*Math.sin(op*Math.PI*0.48); s+=`<path d="M${LKX},${LKY} L${LKX-w},${LKY-10} L${LKX-w},${LKY+330} L${LKX},${LKY+320}Z" fill="#7EA0C4" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }
  if(o.face) s+=`<g transform="translate(${LKX+50},${LKY+52})">${eyeOn(-16,0,0.6,1,0)}${eyeOn(16,0,0.6,1,0)}<path d="M-12,22 Q0,30 12,22" stroke="#DDE8F2" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  s+=`<rect x="560" y="430" width="420" height="20" rx="6" fill="#B98552" stroke="${OL}" stroke-width="4"/><path d="M590,450 l0,22 M950,450 l0,22" stroke="${OL}" stroke-width="8"/>`;
  return s; }
function goodPath(t){ let over='', shake=0; const q=goodT();
  if(t<q.cut){ CAM={s:1.12,x:560,y:330}; const hx=kval(t,[[q.h2-0.2,520],[q.n0+0.1,612]]), wk=t>q.h2-0.2&&t<q.n0+0.1, w2l=(wx,wy)=>[(wx-hx)/HS,(wy-FY)/HS];
    const o=heroO({x:hx,y:FY,s:HS,face:'neutral',mouth:envOf('hero'),blink:blinkAt(T,1),lookX:4}); if(wk) o.walk=(t*2.2)%1;
    let open=E(t,q.h2-0.1,q.h2+0.35)*(1-E(t,q.n1e+0.15,q.n1e+0.4)); let inside='', keysHand=null, beltHand=false, slip=0;
    // "Oh!": hand to the head
    const oh=E(t,q.h0-0.15,q.h0+0.15)*(1-E(t,q.h0e+0.2,q.h0e+0.5));
    o.face=t<q.h0e+0.2?'shock':t<q.h2?'sheepish':'happy'; o.lookX=t<q.h1?-2:4; o.lookY=t<q.h1?-3:0;
    let aLt=[-60,-72], aRt=[62,-74];
    if(oh>0) aLt=lerp2(aLt,[-46,-244],oh);
    // keys: reach hip, raise, put in the locker
    const hook=w2l(LKX+32,LKY+196);
    const r1=E(t,q.h1-0.15,q.h1+0.15), r2=E(t,q.h1+0.2,q.h1+0.55), r3=E(t,q.n0+0.05,q.n0+0.55), drop=q.n0+0.6;
    if(t<q.h1+0.15) aRt=lerp2(aRt,[40,-66],r1);
    else if(t<drop){ aRt=lerp2(lerp2([40,-66],[70,-150],r2),hook,r3); keysHand=1; }
    else aRt=lerp2(hook,[62,-74],E(t,drop+0.1,drop+0.45));
    
    // belt: both hands at the waist, pull it out, drop it in, then hold up the trousers
    const b0=q.n1-0.3, b1=q.n1+0.1, b2=q.n1+0.55, b3=q.n1e+0.05;
    if(t>=b0&&t<b3+0.4){ const u=E(t,b0,b0+0.25); if(t<b1){ aLt=lerp2([-60,-72],[-16,-70],u); aRt=lerp2([62,-74],[16,-70],u); }
      else if(t<b2){ aLt=lerp2([-16,-70],[-60,-72],E(t,b1,b1+0.3)); aRt=lerp2([16,-70],[100,-120],E(t,b1,b2)); beltHand=true; }
      else if(t<b3){ aRt=lerp2([100,-120],w2l(LKX+66,LKY+196),E(t,b2,b3)); beltHand=true; }
      else aRt=lerp2(w2l(LKX+66,LKY+196),[62,-74],E(t,b3,b3+0.4)); }
    if(t>=b3){ slip=6*E(t,b3,b3+0.25); aLt=lerp2([-60,-72],[-30,-62],E(t,b3+0.1,b3+0.35)); if(t>b3+0.3) o.face='sheepish'; }
    o.armL=aL(aLt[0],aLt[1],aLt[1]<-150?-1:1); o.armR=aR(aRt[0],aRt[1],aRt[0]>70&&aRt[1]<-120?-1:1);
    if(keysHand) o.holdR=(hx_,hy_)=>keysSvg(hx_,hy_,0,1.05,{jig:Math.sin(t*12)*0.5,eyes:true,look:-3})+handOver(hx_,hy_);
    if(beltHand) o.holdR=(hx_,hy_)=>`<path d="M${hx_},${hy_} q-10,40 6,80" stroke="${OL}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M${hx_},${hy_} q-10,40 6,80" stroke="#6B4026" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="${hx_-10}" y="${hy_-16}" width="20" height="16" rx="3" fill="#C9D1D8" stroke="${OL}" stroke-width="3"/>`+handOver(hx_,hy_);
    o.mid=(t<b1+0.05?beltSvg(0):'')+(t<q.h1+0.15?keysSvg(40,-70,-20+Math.sin(t*3)*4,0.8,{jig:0}):'')+(slip>0?`<rect x="-48" y="-64" width="96" height="${f1(slip+3)}" fill="${HERO.pants}" stroke="${OL}" stroke-width="3"/>`:'');
    // items inside the locker
    if(t>=drop){ const sw=Math.exp(-(t-drop)*3)*Math.sin((t-drop)*12)*18; inside+=keysSvg(LKX+32,LKY+188,sw,1.05,{eyes:true,look:0}); }
    if(t>=b3) inside+=`<path d="M${LKX+66},${LKY+204} q-6,50 6,100" stroke="${OL}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M${LKX+66},${LKY+204} q-6,50 6,100" stroke="#6B4026" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="${LKX+56}" y="${LKY+196}" width="20" height="16" rx="3" fill="#C9D1D8" stroke="${OL}" stroke-width="3"/>`;
    const closed=t>q.n1e+0.4;
    let s=lockerRoom({open,inside,face:closed}); const hp=person(o,HERO);
    s+=slip>0?`<g>${hp}</g>`:hp;
    over+=badge(800,56,'LOCKER FIRST',{sc:popS(t,q.h2+0.05)*(1-A(t,q.n0-0.1,q.n0+0.1)),fs:28,bg:'#3FB27F',fg:'#fff'});
    if(t>=q.n0+0.6&&t<q.n1) over+=badge(800,56,'KEYS: SAFE',{sc:popS(t,q.n0+0.65)*(1-A(t,q.n1-0.2,q.n1)),fs:28,bg:'#3FB27F',fg:'#fff'});
    if(t>=b3+0.2) over+=badge(SX(hx)+205,SY(FY-40),'TROUSERS: HOLDING ON',{sc:popS(t,b3+0.25),fs:22,bg:'#FFD43B'});
    if(closed) over+=tag2(SX(LKX+100)+14,SY(LKY+40),'I HAD ONE JOB.','NOW I HAVE TWO.',popS(t,q.n1e+0.45),'#fff','#2a2018',-2);
    return {panel:s,over,shake}; }
  // MRI room again: lying on the table, sliding in
  CAM={s:1.06,x:600,y:318}; const sl=E(t,q.cut+0.2,q.n2e+0.6); const px=MX-330+sl*150, py=MY+2;
  const o=heroO({x:0,y:0,s:HS,face:'happy',mouth:0,blink:blinkAt(T,1),lookX:0,lookY:-3,noLegs:false});
  o.armL=aL(-30,-96,-1); o.armR=aR(32,-92,1);
  const lying=`<g transform="translate(${f1(px)},${f1(py)}) rotate(90)">${person(o,HERO)}</g>`;
  let s=room({staff:{face:'happy',lookX:4,armR:aR(56,-200,-1)}})+boreBack({lit:1})+table(sl*150-150)+lying+housing({happy:1})+field(0.18,0);
  over+=badge(820,56,'METAL: 0',{sc:popS(t,q.cut+0.4),fs:30,bg:'#3FB27F',fg:'#fff'});
  if(t>=q.n2e+0.1) over+=tagUp(SX(MX-60),SY(MY-150),'FINALLY. A NORMAL DAY.','',popS(t,q.n2e+0.15),'#fff','#2a2018',2);
  over+=wipe(t,q.cut);
  return {panel:s,over,shake}; }
function wipe(t,c){ let k=(t-c)/0.38; if(k<-1||k>1) return ''; k=Math.sign(k)*Math.pow(Math.abs(k),2.4); const x=-200-k*1500; return `<rect x="${f1(x)}" y="-10" width="1400" height="630" fill="#DDEFF7"/><rect x="${f1(x)}" y="-10" width="30" height="630" fill="#3FA7C2"/><rect x="${f1(x+1370)}" y="-10" width="30" height="630" fill="#3FA7C2"/><text x="${f1(x+700)}" y="320" text-anchor="middle" font-size="64" font-weight="900" fill="#12465A">MRI ROOM</text>`; }
// ================= PUNCHLINE: THE SCAN RESULT =================
function brainScan(op){ let s=`<g opacity="${op}"><ellipse cx="0" cy="0" rx="150" ry="170" fill="#1A1F26" stroke="#9AA6B2" stroke-width="10"/><ellipse cx="0" cy="-10" rx="118" ry="134" fill="#6C7884"/>`;
  for(let i=0;i<7;i++) s+=`<path d="M${-100+i*30},-110 q20,40 0,80 q-20,40 0,80" stroke="#AEB9C3" stroke-width="7" fill="none" opacity=".8"/>`;
  s+=`<path d="M0,-120 L0,110" stroke="#1A1F26" stroke-width="8"/><ellipse cx="-50" cy="60" rx="26" ry="18" fill="#C9D1D8" opacity=".7"/><ellipse cx="50" cy="60" rx="26" ry="18" fill="#C9D1D8" opacity=".7"/></g>`; return s; }
function punch(t){ const a=P_('m2.0'), ae=PE('m2.0'), b=P_('m2.1'), be=PE('m2.1'), st=a-0.25; let s='';
  s+=`<rect width="1080" height="608" fill="#24303C"/>`; for(let i=0;i<8;i++) s+=`<rect x="${i*140}" y="0" width="70" height="608" fill="#283543"/>`;
  // desk + coffee + keyboard
  s+=`<rect x="300" y="520" width="800" height="90" fill="#7A5B43" stroke="${OL}" stroke-width="4"/><rect x="560" y="500" width="260" height="26" rx="6" fill="#3A3F48" stroke="${OL}" stroke-width="3"/>`;
  const glitch=t>=b-0.15&&t<b+0.2; const gx=glitch?Math.sin(T*90)*14:0;
  s+=`<g transform="translate(${720+gx},280)"><rect x="-330" y="-240" width="660" height="440" rx="20" fill="#141218" stroke="${OL}" stroke-width="5"/><rect x="-312" y="-222" width="624" height="404" rx="8" fill="#0B0F14"/>`;
  s+=`<text x="-290" y="-188" font-size="24" font-weight="900" fill="#6FF0FF">MRI SCAN</text><text x="290" y="-188" text-anchor="end" font-size="22" font-weight="800" fill="#6FF0FF">${t<b?'PATIENT: YOU':'PATIENT: KEYS'}</text>`;
  if(t<b){ s+=`<g transform="translate(-60,10) scale(.9)">${brainScan(f1(A(t,st,st+0.6)))}</g>`; const sc=L(t,a,ae); s+=`<rect x="-300" y="${f1(-160+sc*300)}" width="600" height="6" fill="#6FF0FF" opacity=".7"/>`;
    s+=`<text x="150" y="-60" font-size="22" font-weight="800" fill="#9FB3C4">brain: found</text><text x="150" y="-26" font-size="22" font-weight="800" fill="#9FB3C4">ideas: few</text>`; }
  else { const z=popS(t,b+0.05); s+=`<g transform="translate(-50,-40) scale(${f1(3.0*z)})">${keysSvg(0,-30,0,1,{eyes:true,look:0})}</g>`; s+=`<rect x="-312" y="-222" width="624" height="404" fill="#6FF0FF" opacity="${f1(0.15*(1-A(t,b,b+0.4)))}"/>`;
    s+=`<text x="150" y="-60" font-size="22" font-weight="800" fill="#FF8A8A">age: 3 years</text><text x="150" y="-26" font-size="22" font-weight="800" fill="#FF8A8A">status: very happy</text>`;
    if(t>be-0.4) s+=`<g transform="translate(200,120) rotate(6) scale(${popS(t,be-0.35)})"><rect x="-120" y="-40" width="240" height="84" fill="#FFE97A" stroke="${OL}" stroke-width="3"/><text y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="#2a2018">WHO BOOKED</text><text y="24" text-anchor="middle" font-size="22" font-weight="900" fill="#2a2018">THE KEYS?</text></g>`; }
  if(glitch) for(let i=0;i<6;i++) s+=`<rect x="-312" y="${f1(-222+hsh(i+Math.floor(T*30))*380)}" width="624" height="${f1(8+hsh(i+3)*20)}" fill="${i%2?'#FF4D7A':'#6FF0FF'}" opacity=".5"/>`;
  s+=`</g>`;
  // mug
  s+=`<g transform="translate(990,500)"><rect x="-26" y="-50" width="52" height="56" rx="8" fill="#E86A90" stroke="${OL}" stroke-width="4"/><path d="M26,-36 q22,6 0,28" stroke="${OL}" stroke-width="6" fill="none"/><path d="M-8,-62 q6,-10 0,-20 M8,-62 q6,-10 0,-20" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></g>`;
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${f1(1-L(t,st,st+0.15))}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ if(kind==='magnet') return `<path d="M-26,-26 L-26,6 A26,26 0 0,0 26,6 L26,-26" stroke="#fff" stroke-width="16" fill="none"/><path d="M-26,-26 l0,12 M26,-26 l0,12" stroke="#E5383B" stroke-width="17"/>`;
  if(kind==='locker') return `<rect x="-22" y="-34" width="44" height="68" rx="4" fill="none" stroke="#fff" stroke-width="7"/><path d="M-12,-22 l24,0 M-12,-12 l24,0" stroke="#fff" stroke-width="5"/><circle cx="12" cy="6" r="4" fill="#FFE14D"/>`;
  if(kind==='body') return `<circle cx="0" cy="-24" r="12" fill="#fff"/><rect x="-16" y="-8" width="32" height="44" rx="12" fill="#fff"/><circle cx="8" cy="10" r="6" fill="#FFE14D" stroke="#141218" stroke-width="2"/>`;
  return `<path d="M-30,-20 Q-30,-34 -16,-34 L16,-34 Q30,-34 30,-20 L30,4 Q30,18 16,18 L-4,18 L-18,32 L-16,18 Q-30,18 -30,4Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M-12,-10 l24,0" stroke="#FFE14D" stroke-width="6" stroke-linecap="round"/>`; }
function tip(t){ let over=''; const q=CLIP('m3').start, p0=P_('m3.0'), p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), e=PE('m3.3');
  over+=badge(710,42,'MRI RULES',{sc:popS(t,q-0.1),fs:30,bg:'#F6C945'});
  const tile=(x,y,ts,te,ic,l1,small,bgc)=>{ if(t<ts) return ''; const hl=t<te; const k=popS(t,ts)*(hl?1.015+0.01*Math.sin(T*6):1);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-56" width="660" height="112" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.05)">${tipIcon(ic)}</g><text x="46" y="${small?-4:11}" text-anchor="middle" font-size="29" font-weight="800" fill="#fff">${l1}</text>${small?`<text x="46" y="29" text-anchor="middle" font-size="21" font-weight="700" fill="#fff">${small}</text>`:''}</g>`; };
  over+=tile(705,146,p0,p1,'magnet','THE MAGNET IS ALWAYS ON','even when nobody is inside','#C8453A')+tile(705,268,p1,p2,'locker','ALL METAL IN THE LOCKER','keys, coins, belt, phone, pins','#3E6FC0')+tile(705,390,p2,p3,'body','METAL INSIDE YOUR BODY?','even something small','#2F9A6B')+tile(705,512,p3,e+0.3,'talk','TELL THE STAFF FIRST','before you walk in','#8E5BC2');
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), M6=CLIP('m6'), H3=CLIP('h3'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=H3.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.05) over+=badge(186,430,'BAD IDEA',{sc:popS(t,fz+0.08),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), c=P_('m5.0'), e=PE('m5.0'), d=P_('m6.0'), de=PE('m6.0');
    if(t>=c-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#0B1A26" opacity="${0.93*A(t,c-0.45,c-0.05)*(1-A(t,de+0.5,de+0.8))}"/>`;
    over+=pauseDiagram(t)+pauseTag(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,emo:'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v-0.1&&t<c-0.1){ o.emo='curious'; o.armR=[70,50]; }
    if(t>=c-0.1&&t<e+0.2){ o.emo='serious'; o.armR=[120,-10]; o.handR='point'; }
    if(t>=e+0.2&&t<de+0.3){ o.emo='serious'; o.armR=[70,50]; o.handR='remote'; o.wink=t>de+0.02; }
    if(t>=de+0.3){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote';o.emo='neutral'}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,0.7,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over+=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=goodT().n2) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const b1=P_('m2.1'), b1e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t<b1-0.1){ f.emo='curious'; f.armR=[120,-10]; f.handR='point'; }
    else { f.emo='neutral'; f.wink=t>b1e+0.2&&t<b1e+0.9; f.smile=t>b1e+0.1; }
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.0')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Your keys can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="lightCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></linearGradient>
<radialGradient id="boreG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7C8C9E"/><stop offset=".7" stop-color="#2B3440"/><stop offset="1" stop-color="#11161D"/></radialGradient>
<linearGradient id="mriG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#EEF2F5"/><stop offset="1" stop-color="#CBD4DC"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU TAKE YOUR KEYS</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">INTO AN MRI ROOM?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
