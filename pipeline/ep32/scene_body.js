// ---------- ep32: open the door in a hotel fire (X-RAY door hook, smoke fill, EMPLOYEE OF THE MONTH punchline) ----------
const HERO={skin:'#E8B894',hair:'#5A3524',top:'#F2EFEA',pants:'#6C7FB8',shoe:'#F4F1EC',hairStyle:'wavy'};
const HS=0.85, HX0=470, HD=330;            // hero scale, start spot, spot next to the door
const DX0=120, DX1=290, DTOP=-360;          // door opening (world)
const CEIL=-500;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), n10e:PE('n1.0'), n11:P_('n1.1'), n11e:PE('n1.1'), h10:P_('h1.0'), h10e:PE('h1.0'), h11:P_('h1.1'), h11e:PE('h1.1'),
  n20:P_('n2.0'), n20e:PE('n2.0'), n21:P_('n2.1'), n21e:PE('n2.1'), h20:P_('h2.0'), h20e:PE('h2.0'),
  n30:P_('n3.0'), n30e:PE('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1'), n32:P_('n3.2'), n32e:PE('n3.2') });
  KT.walk0=KT.h10e+0.1; KT.walk1=KT.h11+0.55;          // walks to the door during "Let me take a look!"
  KT.grab=KT.n20+0.45; KT.open0=KT.n21+0.75; KT.open1=KT.open0+0.55;   // grabs the handle, throws the door open on "wide open"
  KT.fz=KT.n32e+0.6; return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
const ARM1=50, ARM2=46;
const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);
const loc=(hx,wx,wy)=>[(wx-hx)/HS,wy/HS];   // world point -> hero local
// ================= STROBE / ALARM =================
function strobeOn(t){ const p=(t+0.2)%1.1; return p<0.14?1:0; }
// ================= CORRIDOR (seen through the doorway or the X-ray lens) =================
function corridor(x0,y0,w,h,smk,fire,cid){ // perspective hallway inside a clip
  const vx=x0+w*0.52, vy=y0+h*0.42, fw=w*0.26, fh=h*0.26; const fx0=vx-fw/2, fx1=vx+fw/2, fy0=vy-fh/2, fy1=vy+fh/2;
  let s='';
  s+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#3A2A30"/>`;
  s+=`<path d="M${x0},${y0} L${fx0},${fy0} L${fx0},${fy1} L${x0},${y0+h}Z" fill="#8C6A58"/><path d="M${x0+w},${y0} L${fx1},${fy0} L${fx1},${fy1} L${x0+w},${y0+h}Z" fill="#7A5A4A"/>`;
  s+=`<path d="M${x0},${y0} L${x0+w},${y0} L${fx1},${fy0} L${fx0},${fy0}Z" fill="#B8A694"/>`;
  s+=`<path d="M${x0},${y0+h} L${x0+w},${y0+h} L${fx1},${fy1} L${fx0},${fy1}Z" fill="#8E2E36"/>`;
  for(let i=1;i<6;i++){ const k=i/6, yy=mix(y0+h,fy1,k*k*0.9+k*0.1); s+=`<path d="M${mix(x0,fx0,k*k*0.9+k*0.1)},${yy} L${mix(x0+w,fx1,k*k*0.9+k*0.1)},${yy}" stroke="#C9A24A" stroke-width="${3*(1-k)+1}" opacity=".55"/>`; }
  // side doors (dark slabs in perspective)
  for(let i=0;i<3;i++){ const k0=0.12+i*0.27, k1=k0+0.12; const L=(k)=>mix(x0,fx0,k), R=(k)=>mix(x0+w,fx1,k), T_=(k)=>mix(y0,fy0,k)+ (mix(y0+h,fy1,k)-mix(y0,fy0,k))*0.25, B=(k)=>mix(y0+h,fy1,k);
    s+=`<path d="M${L(k0)},${T_(k0)} L${L(k1)},${T_(k1)} L${L(k1)},${B(k1)} L${L(k0)},${B(k0)}Z" fill="#5A3A2C" stroke="#2a1d18" stroke-width="1.5"/>`;
    s+=`<path d="M${R(k0)},${T_(k0)} L${R(k1)},${T_(k1)} L${R(k1)},${B(k1)} L${R(k0)},${B(k0)}Z" fill="#4E3226" stroke="#2a1d18" stroke-width="1.5"/>`;
    s+=`<circle cx="${mix(vx,vx,0)}" cy="${mix(y0,fy0,k0+0.06)+4}" r="${6*(1-k0)+2}" fill="#FFE9A8" opacity=".8"/>`; }
  // far end: fire glow + flames
  s+=`<rect x="${fx0}" y="${fy0}" width="${fw}" height="${fh}" fill="#FF8A2A"/>`;
  s+=`<circle cx="${vx}" cy="${fy1-fh*0.2}" r="${fw*1.3}" fill="url(#fireGlow)" opacity="${0.9*fire}"/>`;
  for(let i=0;i<6;i++){ const hh=fh*(0.55+0.35*Math.sin(T*13+i*1.7))*fire, xx=fx0+fw*(0.1+i*0.16);
    s+=`<path d="M${xx-fw*0.09},${fy1} Q${xx-fw*0.1},${fy1-hh*0.6} ${xx},${fy1-hh} Q${xx+fw*0.1},${fy1-hh*0.6} ${xx+fw*0.09},${fy1}Z" fill="${i%2?'#FFD23F':'#FF5A1F'}"/>`; }
  // EXIT sign (green) near the end, ELEVATOR sign on the right wall
  s+=`<rect x="${vx-fw*0.45}" y="${fy0-fh*0.32}" width="${fw*0.9}" height="${fh*0.22}" rx="2" fill="#1F9E5A" stroke="#0E3A22" stroke-width="1.5"/><text x="${vx}" y="${fy0-fh*0.16}" text-anchor="middle" font-size="${fh*0.17}" font-weight="900" fill="#fff">EXIT</text>`;
  const ex=mix(x0+w,fx1,0.45), ey=mix(y0,fy0,0.45)+h*0.18; s+=`<g transform="translate(${ex},${ey}) skewY(18)"><rect x="-${w*0.17}" y="-${h*0.025}" width="${w*0.17}" height="${h*0.05}" fill="#C9CED6" stroke="#3A404A" stroke-width="1.5"/><text x="-${w*0.085}" y="${h*0.012}" text-anchor="middle" font-size="${h*0.028}" font-weight="900" fill="#2a2018">ELEVATOR</text></g>`;
  // smoke filling from the top
  if(smk>0.01){ const sd=h*clamp(smk)*0.95; s+=`<rect x="${x0}" y="${y0}" width="${w}" height="${sd}" fill="#4A4850" opacity=".88"/>`;
    for(let i=0;i<9;i++){ const xx=x0+hsh(i+cid)*w, yy=y0+sd+Math.sin(T*1.4+i)*8; s+=`<circle cx="${xx+Math.sin(T*0.7+i)*10}" cy="${yy}" r="${w*0.12+hsh(i+3)*w*0.08}" fill="${lc('#4A4850','#6E6A74',hsh(i+5))}" opacity=".85"/>`; }
    s+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#55525C" opacity="${0.35*smk}"/>`; }
  return s; }
// ================= ROOM =================
function wall(){ let s=`<rect x="-900" y="${CEIL-200}" width="3200" height="200" fill="#2A2430"/><rect x="-900" y="${CEIL}" width="3200" height="${-CEIL}" fill="url(#wallp)"/>`;
  for(let x=-880;x<2300;x+=46) s+=`<path d="M${x},${CEIL+14} L${x},-70" stroke="#C9B48E" stroke-width="2" opacity=".35"/>`;
  for(let x=-860;x<2300;x+=92) for(let y=CEIL+60;y<-90;y+=86) s+=`<path d="M${x},${y} l6,-8 l6,8 l-6,8Z" fill="#C9B48E" opacity=".35"/>`;
  s+=`<rect x="-900" y="${CEIL}" width="3200" height="16" fill="#F0E6D4" stroke="#8A7A64" stroke-width="2"/>`;
  s+=`<rect x="-900" y="-70" width="3200" height="70" fill="#7A5A44"/><rect x="-900" y="-74" width="3200" height="8" fill="#5A4030"/>`;
  s+=`<rect x="-900" y="0" width="3200" height="260" fill="url(#carpet)"/>`;
  for(let i=0;i<40;i++){ const x=-880+i*80; s+=`<path d="M${x},40 l20,14 l-20,14 l-20,-14Z" fill="#B7444C" opacity=".35"/><path d="M${x+40},110 l20,14 l-20,14 l-20,-14Z" fill="#B7444C" opacity=".3"/>`; }
  return s; }
function lightSwitch(x){ return `<rect x="${x-14}" y="-262" width="28" height="44" rx="4" fill="#F4F1EC" stroke="${OL}" stroke-width="2.5"/><rect x="${x-6}" y="-252" width="12" height="20" rx="2" fill="#E2DCD3" stroke="${OL}" stroke-width="2"/><rect x="${x-16}" y="-320" width="32" height="46" rx="4" fill="#3A404A" stroke="${OL}" stroke-width="2.5"/><rect x="${x-10}" y="-310" width="20" height="5" fill="#141218"/><circle cx="${x}" cy="-292" r="3" fill="#7CF0A0"/>`; }
function strobe(x,y,on){ return `<g transform="translate(${x},${y})"><rect x="-26" y="-34" width="52" height="68" rx="8" fill="#D8433C" stroke="${OL}" stroke-width="3"/><text y="-14" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">FIRE</text><rect x="-17" y="-4" width="34" height="26" rx="6" fill="${on?'#FFFFFF':'#F2D6D3'}" stroke="${OL}" stroke-width="2.5"/>${on?`<circle r="110" cy="9" fill="url(#strobeGlow)"/>`:''}</g>`; }
function smokeDet(x){ return `<g transform="translate(${x},${CEIL+16})"><ellipse cx="0" cy="4" rx="30" ry="10" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><circle cx="14" cy="8" r="4" fill="${Math.sin(T*16)>0?'#FF3B30':'#7A2E2E'}"/></g>`; }
function door(ang,o={}){ // ang 0 closed .. 1 wide open (swings into the room, hinge on the left)
  let s=''; const w=DX1-DX0, h=-DTOP, a=ang*Math.PI*0.47;
  s+=`<rect x="${DX0-16}" y="${DTOP-16}" width="${w+32}" height="${h+16}" fill="#E9DFCC" stroke="${OL}" stroke-width="3"/>`;
  s+=`<g><clipPath id="dclip"><rect x="${DX0}" y="${DTOP}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#dclip)">${corridor(DX0,DTOP,w,h,o.smk==null?0.6:o.smk,1,3)}</g></g>`;
  if(o.underSmoke>0.01&&ang<0.05){ /* drawn later as wisps */ }
  const fx=DX0+w*Math.cos(a), grow=40*Math.sin(a);
  const col=lc('#8A5A3A','#5E3C26',Math.sin(a)*0.6);
  s+=`<path d="M${DX0},${DTOP} L${fx},${DTOP-grow*0.6} L${fx},${grow*0.25} L${DX0},0Z" fill="${col}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  if(ang<0.35){ const k=Math.cos(a); // panels, map, handle, peephole, heat
    const px=(u)=>DX0+(u-DX0)*k;
    s+=`<rect x="${px(DX0+18)}" y="${DTOP+20}" width="${(w-36)*k}" height="130" rx="4" fill="none" stroke="#6E4428" stroke-width="4"/><rect x="${px(DX0+18)}" y="-196" width="${(w-36)*k}" height="166" rx="4" fill="none" stroke="#6E4428" stroke-width="4"/>`;
    s+=`<circle cx="${px(DX0+w/2)}" cy="${DTOP+20}" r="${5*k+1}" fill="#C9A24A" stroke="${OL}" stroke-width="2"/>`;
    s+=`<g transform="translate(${px(DX0+30)},${DTOP+36}) scale(${k},1)"><rect width="110" height="84" rx="4" fill="#FFFDF8" stroke="${OL}" stroke-width="2.5"/><text x="55" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#D8433C">FIRE ESCAPE</text><path d="M12,30 L98,30 L98,72 L12,72Z M12,52 L98,52 M40,30 L40,72 M70,30 L70,52" stroke="#2a2018" stroke-width="2" fill="none"/><path d="M55,64 L18,64 L18,38" stroke="#E5383B" stroke-width="3" fill="none"/><path d="M18,36 l-5,8 l10,0Z" fill="#E5383B"/><circle cx="55" cy="64" r="4" fill="#3FB27F"/></g>`;
    const hx=px(DX0+w-26); s+=`<rect x="${hx-6}" y="-180" width="12" height="28" rx="4" fill="#C9A24A" stroke="${OL}" stroke-width="2.5"/><path d="M${hx},-170 L${hx-30*k},-170" stroke="#C9A24A" stroke-width="9" stroke-linecap="round"/><path d="M${hx},-170 L${hx-30*k},-170" stroke="${OL}" stroke-width="2" opacity=".4"/>`;
    if(o.dnd!==false) s+=`<g transform="translate(${hx-14*k},-162) rotate(${Math.sin(T*2)*3})"><path d="M-14,0 L14,0 L18,96 L-18,96Z" fill="#E5383B" stroke="${OL}" stroke-width="2.5"/><circle cy="10" r="7" fill="#C9A24A" stroke="${OL}" stroke-width="2"/><text y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">DO NOT</text><text y="58" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">DISTURB</text></g>`;
    if(o.heat>0.01){ const p=0.75+0.25*Math.sin(T*9); s+=`<path d="M${DX0},${DTOP} L${fx},${DTOP} L${fx},0 L${DX0},0Z" fill="url(#heatDoor)" opacity="${o.heat*p}"/>`;
      for(let i=0;i<4;i++){ const pp=(T*0.9+i/4)%1; s+=`<path d="M${DX0+30+i*36},${-60-pp*300} q8,-14 0,-28 q-8,-14 0,-28" stroke="#FF8A1F" stroke-width="4" fill="none" opacity="${o.heat*0.7*Math.sin(pp*Math.PI)}" stroke-linecap="round"/>`; } }
  } else s+=`<path d="M${fx},${DTOP-grow*0.6} L${fx},${grow*0.25}" stroke="#3E2618" stroke-width="10"/>`;
  return s; }
function underWisps(k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<10;i++){ const p=((T*0.45+i/10)%1); const x=DX0+10+hsh(i)*(DX1-DX0-20)+p*60, y=-6-p*70-Math.sin(p*6+i)*8;
  s+=`<circle cx="${x}" cy="${y}" r="${10+p*32}" fill="url(#puff)" opacity="${k*(1-p*0.7)}"/>`; } return s; }
function shelf(x,towels){ let s=`<rect x="${x}" y="-130" width="130" height="12" rx="3" fill="#7A5A44" stroke="${OL}" stroke-width="3"/><path d="M${x+12},-118 L${x+12},0 M${x+118},-118 L${x+118},0" stroke="#5A4030" stroke-width="8"/><rect x="${x+8}" y="-58" width="114" height="10" rx="3" fill="#7A5A44" stroke="${OL}" stroke-width="2.5"/>`;
  for(let i=0;i<towels;i++) s+=`<rect x="${x+16}" y="${-152-i*20}" width="70" height="20" rx="9" fill="#FFFFFF" stroke="${OL}" stroke-width="2.5"/><path d="M${x+20},${-142-i*20} L${x+82},${-142-i*20}" stroke="#D8D2C8" stroke-width="2"/>`;
  s+=`<path d="M${x+92},-130 L${x+96},-168 L${x+122},-168 L${x+126},-130Z" fill="#C9CED6" stroke="${OL}" stroke-width="2.5"/><rect x="${x+92}" y="-174" width="34" height="8" rx="3" fill="#9AA6B4" stroke="${OL}" stroke-width="2"/>`;
  s+=`<rect x="${x+30}" y="-48" width="70" height="44" rx="4" fill="#3A404A" stroke="${OL}" stroke-width="2.5"/><text x="${x+65}" y="-20" text-anchor="middle" font-size="12" font-weight="900" fill="#FFB347">MINIBAR</text>`;
  return s; }
function windowW(x0,x1,o={}){ const y0=-440, y1=-150; let s=`<rect x="${x0-14}" y="${y0-14}" width="${x1-x0+28}" height="${y1-y0+28}" fill="#F0E6D4" stroke="${OL}" stroke-width="3"/>`;
  s+=`<g><clipPath id="wclip"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/></clipPath><g clip-path="url(#wclip)"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="url(#nightSky)"/>`;
  for(let i=0;i<14;i++) s+=`<circle cx="${x0+hsh(i)*(x1-x0)}" cy="${y0+10+hsh(i+4)*120}" r="${1+hsh(i+2)*1.5}" fill="#fff" opacity="${0.4+0.4*Math.sin(T*3+i)}"/>`;
  s+=`<circle cx="${x1-50}" cy="${y0+60}" r="22" fill="#F4F1DE"/>`;
  for(let i=0;i<6;i++){ const bx=x0-20+i*50+hsh(i)*10, bh=90+hsh(i+3)*110; s+=`<rect x="${bx}" y="${y1-bh}" width="44" height="${bh}" fill="#232B4A"/>`;
    for(let j=0;j<Math.floor(bh/26);j++) for(let k=0;k<2;k++) if(hsh(i*13+j*5+k)>0.5) s+=`<rect x="${bx+8+k*18}" y="${y1-bh+10+j*26}" width="9" height="12" fill="#FFD98A" opacity=".75"/>`; }
  if(o.rescue>0.01){ const r=Math.sin(T*12)>0; s+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="${r?'#FF3B30':'#2F7BFF'}" opacity="${0.28*o.rescue}"/>`;
    s+=`<g opacity="${o.rescue}"><path d="M${x0+30},${y1} L${x0+150},${y0+120}" stroke="#C9CED6" stroke-width="10"/><path d="M${x0+46},${y1} L${x0+166},${y0+120}" stroke="#C9CED6" stroke-width="10"/>${[0,1,2,3,4].map(i=>`<path d="M${mix(x0+30,x0+150,i/5)},${mix(y1,y0+120,i/5)} l16,0" stroke="#C9CED6" stroke-width="6"/>`).join('')}</g>`; }
  s+=`</g></g><path d="M${(x0+x1)/2},${y0} L${(x0+x1)/2},${y1} M${x0},${(y0+y1)/2} L${x1},${(y0+y1)/2}" stroke="#F0E6D4" stroke-width="8"/>`;
  s+=`<path d="M${x0-40},${y0-30} Q${x0-60},${(y0+y1)/2} ${x0-36},${y1+60} L${x0+10},${y1+60} Q${x0-6},${(y0+y1)/2} ${x0+14},${y0-30}Z" fill="#8E2E36" stroke="${OL}" stroke-width="3"/><path d="M${x1+40},${y0-30} Q${x1+60},${(y0+y1)/2} ${x1+36},${y1+60} L${x1-10},${y1+60} Q${x1+6},${(y0+y1)/2} ${x1-14},${y0-30}Z" fill="#8E2E36" stroke="${OL}" stroke-width="3"/><rect x="${x0-60}" y="${y0-38}" width="${x1-x0+120}" height="12" rx="5" fill="#C9A24A" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<rect x="${x0+20}" y="-120" width="${x1-x0-40}" height="70" rx="6" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${x0+36+i*((x1-x0-72)/7)},-108 L${x0+36+i*((x1-x0-72)/7)},-62" stroke="#B9B2A8" stroke-width="3"/>`).join('')}`;
  return s; }
function bed(x){ let s=`<rect x="${x}" y="-300" width="360" height="200" rx="14" fill="#6B4A36" stroke="${OL}" stroke-width="3.5"/><rect x="${x+16}" y="-286" width="328" height="70" rx="10" fill="#8A6248" stroke="${OL}" stroke-width="2"/>`;
  s+=`<rect x="${x-6}" y="-128" width="372" height="96" rx="14" fill="#FFFFFF" stroke="${OL}" stroke-width="3.5"/><path d="M${x},-96 Q${x+180},-72 ${x+360},-96 L${x+360},-36 L${x},-36Z" fill="#E9E4DC"/><rect x="${x-6}" y="-74" width="372" height="22" fill="#8E2E36" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<rect x="${x+30}" y="-170" width="130" height="54" rx="20" fill="#FFFFFF" stroke="${OL}" stroke-width="3"/><rect x="${x+200}" y="-170" width="130" height="54" rx="20" fill="#FFFFFF" stroke="${OL}" stroke-width="3"/>`;
  s+=`<path d="M${x+40},-110 Q${x+120},-140 ${x+180},-112" stroke="#D8D2C8" stroke-width="3" fill="none"/><rect x="${x+6}" y="-32" width="16" height="32" fill="#5A4030"/><rect x="${x+338}" y="-32" width="16" height="32" fill="#5A4030"/>`;
  s+=`<rect x="${x+90}" y="-430" width="180" height="110" fill="#C9A24A" stroke="${OL}" stroke-width="3"/><rect x="${x+102}" y="-418" width="156" height="86" fill="#6FA8C9"/><path d="M${x+102},-350 Q${x+150},-380 ${x+190},-360 Q${x+230},-340 ${x+258},-366 L${x+258},-332 L${x+102},-332Z" fill="#3E7A5A"/><circle cx="${x+220}" cy="-395" r="12" fill="#FFE07A"/>`;
  return s; }
function nightstand(x){ const tm='3:02'; return `<rect x="${x}" y="-130" width="90" height="130" rx="6" fill="#6B4A36" stroke="${OL}" stroke-width="3"/><rect x="${x+10}" y="-110" width="70" height="40" rx="4" fill="#5A3E2C" stroke="${OL}" stroke-width="2"/><rect x="${x+12}" y="-164" width="64" height="32" rx="6" fill="#141218" stroke="${OL}" stroke-width="2.5"/><text x="${x+44}" y="-141" text-anchor="middle" font-size="20" font-weight="900" fill="#FF6B5E" font-family="monospace">${tm}</text>`; }
function suitcase(x){ return `<path d="M${x},-6 L${x+140},-6 M${x+10},-6 L${x+30},-70 M${x+130},-6 L${x+110},-70" stroke="#5A4030" stroke-width="6"/><rect x="${x-4}" y="-80" width="148" height="12" rx="4" fill="#7A5A44" stroke="${OL}" stroke-width="2.5"/><rect x="${x+6}" y="-196" width="128" height="118" rx="14" fill="#3E6FC0" stroke="${OL}" stroke-width="3.5"/><path d="M${x+40},-196 L${x+40},-78 M${x+100},-196 L${x+100},-78" stroke="#2D5296" stroke-width="5"/><rect x="${x+50}" y="-214" width="40" height="20" rx="6" fill="none" stroke="${OL}" stroke-width="4"/><rect x="${x+20}" y="-170" width="30" height="20" rx="3" fill="#F6C945" stroke="${OL}" stroke-width="2"/>`; }
function room(o){ let s=wall();
  s+=suitcase(-170)+door(o.door||0,{smk:o.corrSmk,heat:o.heat,dnd:o.dnd});
  s+=lightSwitch(330)+strobe(400,-430,o.strobe)+smokeDet(640);
  s+=shelf(380,o.towels==null?3:o.towels)+windowW(560,820,{rescue:o.rescue||0})+bed(880)+nightstand(1258);
  s+=`<rect x="1370" y="-150" width="230" height="16" rx="4" fill="#7A5A44" stroke="${OL}" stroke-width="3"/><rect x="1400" y="-330" width="170" height="104" rx="6" fill="#141218" stroke="${OL}" stroke-width="3"/><path d="M1485,-226 L1485,-150" stroke="#3A404A" stroke-width="8"/>`;
  if(o.towelGap) s+=`<rect x="${DX0+4}" y="-26" width="${DX1-DX0-8}" height="28" rx="13" fill="#FFFFFF" stroke="${OL}" stroke-width="3"/><path d="M${DX0+20},-12 L${DX1-20},-12" stroke="#BFD9EA" stroke-width="3"/>`+[0,1,2].map(i=>{const p=(T*1.2+i/3)%1; return `<circle cx="${DX0+40+i*50}" cy="${4+p*18}" r="3.5" fill="#7FC4F0" opacity="${1-p}"/>`;}).join('');
  s+=underWisps(o.under||0);
  if(o.hero) s+=o.hero;
  s+=`<rect x="-900" y="-800" width="3200" height="1200" fill="#0B1030" opacity=".2"/>`;
  if(o.strobe) s+=`<rect x="-900" y="-800" width="3200" height="1200" fill="#FF2A2A" opacity=".12"/>`;
  if(o.lamp!==false) s+=`<circle cx="1300" cy="-200" r="60" fill="url(#lampGlow)"/>`;
  return s; }
function roomSmoke(lv,burst){ // smoke rolling out of the top of the doorway and along the ceiling (soft puffs, stops at face height)
  let s=''; if(lv<=0.01&&burst<=0.01) return s;
  if(burst>0.01){ for(let i=0;i<16;i++){ const p=clamp(burst*1.3-i*0.035); if(p<=0) continue; const sp=hsh(i)*1.0;
    const x=mix(DX0+20+hsh(i+5)*(DX1-DX0-40), DX1+40+sp*420, p*p*0.8+p*0.2), y=mix(DTOP+40+hsh(i+3)*80, CEIL+30+hsh(i+8)*80, Math.min(1,p*1.5));
    const r=(26+hsh(i+4)*30)*(0.6+0.9*p);
    s+=`<circle cx="${x+Math.sin(T*1.3+i)*8}" cy="${y}" r="${r}" fill="url(#puff)" opacity="${Math.min(1,p*3)}"/>`; } }
  if(lv>0.01){ const depth=30+lv*245, reach=260+lv*1500; let d=`M${DX0-40},${CEIL}`;
    for(let x=DX0-40;x<=DX0+reach;x+=24){ const k=clamp((DX0+reach-x)/260); d+=` L${x},${CEIL+depth*(0.25+0.6*k)*(0.9+0.1*Math.sin(x/37+T*1.4))}`; }
    d+=` L${DX0+reach},${CEIL} Z`; s+=`<path d="${d}" fill="#4E4C55" opacity="${Math.min(0.92,lv*2.2)}"/>`;
    for(let i=0;i<40;i++){ const x=DX0-40+hsh(i+2)*(reach+40), k=clamp((DX0+reach-x)/260); const y=CEIL+depth*(0.25+0.6*k)+Math.sin(T*1.1+i)*7-10;
      s+=`<circle cx="${x+Math.sin(T*0.5+i)*12}" cy="${y}" r="${(34+hsh(i+11)*36)*(0.5+0.5*k)}" fill="url(#puff)" opacity="${Math.min(1,lv*2.2)}"/>`; } }
  return s; }
// ================= HERO =================
function robeMid(extra=''){ return `<path d="M-30,-174 L0,-112 L30,-174Z" fill="#9FB7E6" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M-6,-160 L-2,-150 M6,-150 L2,-140" stroke="#fff" stroke-width="3"/><path d="M-36,-176 L2,-104 M36,-176 L-2,-104" stroke="#D8D2C8" stroke-width="7" stroke-linecap="round"/><rect x="-48" y="-106" width="96" height="13" rx="5" fill="#E3DED6" stroke="${OL}" stroke-width="2.5"/><circle cx="10" cy="-99" r="8" fill="#E3DED6" stroke="${OL}" stroke-width="2.5"/><path d="M6,-92 L0,-66 M14,-92 L20,-68" stroke="#E3DED6" stroke-width="8" stroke-linecap="round"/><path d="M6,-92 L0,-66 M14,-92 L20,-68" stroke="${OL}" stroke-width="1.5" opacity=".35"/><path d="M-34,-84 L-14,-84" stroke="#D8D2C8" stroke-width="3"/>`+extra; }
function heroO(o){ return Object.assign({x:HX0,y:0,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),armL:aL(-60,-72),armR:aR(62,-74)},o); }
function towelH(hx,hy,rot,wet){ return `<g transform="translate(${hx},${hy}) rotate(${rot||0})"><rect x="-12" y="-6" width="24" height="70" rx="8" fill="#FFFFFF" stroke="${OL}" stroke-width="3"/><path d="M-12,14 L12,14 M-12,40 L12,40" stroke="#D8D2C8" stroke-width="2"/></g>`+(wet?[0,1].map(i=>{const p=(T*1.5+i/2)%1; return `<circle cx="${hx-4+i*8}" cy="${hy+70+p*30}" r="3" fill="#7FC4F0" opacity="${1-p}"/>`;}).join(''):''); }
function towelFlag(hx,hy,wv){ return `<g transform="translate(${hx},${hy}) rotate(${-55+wv*1.6})"><path d="M0,-6 L${58+wv*0.3},${-14+wv*0.4} Q${66},${30} ${52+wv*0.5},${70} L4,${62} Q12,30 0,-6Z" fill="#FFFFFF" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M10,14 L56,8 M10,40 L54,36" stroke="#D8D2C8" stroke-width="3"/></g>`; }
function phoneH(hx,hy){ return `<rect x="${hx-8}" y="${hy-26}" width="16" height="32" rx="4" fill="#1E1A24" stroke="${OL}" stroke-width="2.5"/><rect x="${hx-5}" y="${hy-22}" width="10" height="20" rx="2" fill="#7FC4F0"/>`; }
function heroBad(t){ const k=kt(); let o=heroO({}); const st=Object.assign({},HERO);
  let x=HX0;
  if(t<k.walk0){ // sleepy: rubs eye, yawns, shrugs
    o.face='bored'; o.lookY=2; o.tilt=-3;
    const rub=t<k.n11e? (t>0.6&&t<2.4?1:0):0; if(rub){ o.armR=aR(30+Math.sin(T*14)*4,-226,1); }
    if(t>=k.n11e-0.1&&t<k.h10){ o.face='neutral'; o.lookX=-4; }  // looks at the door (smoke)
    if(t>=k.h10&&t<k.h10e){ const sh=E(t,k.h10,k.h10+0.35)*(1-E(t,k.h10e-0.2,k.h10e+0.1)); o.armL=aL(mix(-60,-96,sh),mix(-72,-140,sh)); o.armR=aR(mix(62,96,sh),mix(-74,-140,sh)); o.face='bored'; o.lookX=0; o.tilt=-6*sh; }
  } else if(t<k.walk1){ const u=E(t,k.walk0,k.walk1); x=mix(HX0,HD,u); o.walk=(x/70)%1; o.face='neutral'; o.lookX=-4; o.armL=aL(-56,-76); o.armR=aR(58,-78); }
  else { x=HD; o.face='grin'; o.lookX=-4; }
  if(t>=k.walk1&&t<k.open1+0.1){ // reach the handle and throw the door open
    const hw=handleW(t); const r=E(t,k.grab-0.35,k.grab); const L0=[-60,-72], L1=loc(x,hw[0],hw[1]);
    const tg=t<k.open1-0.15? lerpA(L0,L1,r): L1; o.armL=aL(tg[0],tg[1],-1); o.face=t<k.open0?'grin':'shock'; }
  if(t>=k.open0+0.2){ // burst: staggers back, coughs
    const u=E(t,k.open0+0.2,k.open0+0.7); x=mix(HD,HD+70,u); o.lean=-7*u*(1-E(t,k.h20-0.2,k.h20+0.2)); o.face='shock';
    o.armR=aR(10,-210,1); o.armL=aL(mix(-60,-96,u),mix(-72,-200,u),1); o.shake=0.5; }
  if(t>=k.h20-0.15&&t<k.n30){ // points to the hallway: "The elevator!"
    const p=E(t,k.h20-0.1,k.h20+0.3); o.armL=aL(mix(-96,-110,p),mix(-200,-196,p),-1); o.armR=aR(62,-74); o.face=t<k.h20+1.0?'yell':'grin'; o.lookX=-5; o.shake=0.2;
    if(t>=k.h20e-0.4){ const w=E(t,k.h20e-0.4,k.n30+0.2); x=mix(HD+70,HD+40,w); } }
  if(t>=k.n30-0.1){ // smoke everywhere: hunched, hand over mouth, feeling around
    const c=A(t,k.n30-0.1,k.n31); x=HD+40; o.lean=mix(0,9,c); o.face=t<k.n31?'scared':'panic'; o.armR=aR(10,-208,1);
    const sw=Math.sin(T*3.2); o.armL=aL(-96+sw*14,-150+sw*10,1); o.lookX=sw>0?-5:4; o.shake=0.35+0.4*c; o.mouth=Math.max(o.mouth,0); }
  o.x=x; o.mid=robeMid(); return {o,st}; }
function handleW(t){ const k=kt(); const a=Math.PI*0.47*doorAng(t); const hx=DX0+(DX1-26-DX0)*Math.cos(a)-24; return [hx,-170]; }
function doorAng(t){ const k=kt(); return E(t,k.open0,k.open1); }
// ================= WIDGETS =================
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">FIRE ALARM AT NIGHT. FIRST?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+300*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"OPEN THE DOOR AND LOOK",0.78,st.cross||0,0)+row(56,"TOUCH THE DOOR FIRST",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0,left=false){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; const ox=left?-w:0;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${ox}" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/>${left?`<path d="M0,-8 L16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-9" width="6" height="18" fill="${col}"/>`:`<path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/>`}<text x="${ox+w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${ox+w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="330" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function card(x,y,k,l1,l2,bg='#141218'){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-230" y="-58" width="460" height="116" rx="18" fill="${bg}" stroke="#fff" stroke-width="5"/><text y="-6" text-anchor="middle" font-size="38" font-weight="900" fill="#fff">${l1}</text><text y="36" text-anchor="middle" font-size="24" font-weight="800" fill="#9FD9F5">${l2}</text></g>`; }
function alarmPill(x,y,k){ if(k<=0.01) return ''; const on=Math.sin(T*7)>0; return `<g transform="translate(${x},${y}) scale(${k})"><rect width="300" height="54" rx="27" fill="#141218" stroke="#E5383B" stroke-width="4"/><circle cx="30" cy="27" r="11" fill="${on?'#FF3B30':'#5A1E1E'}"/><text x="52" y="36" font-size="24" font-weight="900" fill="#fff">FIRE ALARM</text><text x="284" y="36" text-anchor="end" font-size="22" font-weight="900" fill="#FFB347" font-family="monospace">3:02</text></g>`; }
function airW(x,y,k,v,secs){ if(k<=0.01) return ''; const col=v>0.6?'#3FB27F':v>0.35?'#F6C945':'#E5383B'; return `<g transform="translate(${x},${y}) scale(${k})"><rect width="280" height="112" rx="16" fill="#1d1b24" stroke="#F6C945" stroke-width="3"/><text x="16" y="34" font-size="21" font-weight="900" fill="#fff">ROOM AIR</text><text x="264" y="34" text-anchor="end" font-size="24" font-weight="900" fill="${col}">${Math.round(v*100)}%</text><rect x="16" y="46" width="248" height="18" rx="9" fill="#3A404A"/><rect x="16" y="46" width="${248*v}" height="18" rx="9" fill="${col}"/><text x="16" y="96" font-size="20" font-weight="900" fill="#fff">SMOKE IN</text><text x="264" y="96" text-anchor="end" font-size="24" font-weight="900" fill="#FF6B5E" font-family="monospace">0:${String(Math.min(10,Math.floor(secs))).padStart(2,'0')}</text></g>`; }
function xray(cx,cy,r,k,smk){ if(k<=0.01) return ''; const id='xr'+Math.round(cx); const R_=r*k; let s=`<g opacity="${k}"><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R_}"/></clipPath><g clip-path="url(#${id})">`;
  s+=`<rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="#4A2228"/><path d="M${cx-r},${cy-r*0.2} L${cx+r},${cy-r*0.2}" stroke="#6A3238" stroke-width="${r*0.06}"/>`;
  s+=`<rect x="${cx-r*0.95}" y="${cy-r*0.75}" width="${r*0.42}" height="${r*1.2}" fill="#3A1A1E" stroke="#2a1018" stroke-width="2"/><rect x="${cx+r*0.5}" y="${cy-r*0.75}" width="${r*0.42}" height="${r*1.2}" fill="#3A1A1E" stroke="#2a1018" stroke-width="2"/>`;
  s+=`<rect x="${cx-r}" y="${cy+r*0.45}" width="${2*r}" height="${r*0.6}" fill="#8E2E36"/><circle cx="${cx}" cy="${cy+r*0.3}" r="${r*1.1}" fill="url(#fireGlow)"/>`;
  for(let i=0;i<7;i++){ const xx=cx-r*0.9+i*r*0.3, hh=r*(0.55+0.3*Math.sin(T*12+i*1.9))*(i%2?0.8:1.1);
    s+=`<path d="M${xx-r*0.17},${cy+r*0.6} Q${xx-r*0.2},${cy+r*0.6-hh*0.6} ${xx},${cy+r*0.6-hh} Q${xx+r*0.2},${cy+r*0.6-hh*0.6} ${xx+r*0.17},${cy+r*0.6}Z" fill="${i%2?'#FFD23F':'#FF5A1F'}" stroke="#8A2A10" stroke-width="2"/>`; }
  for(let i=0;i<6;i++){ s+=`<circle cx="${cx-r+hsh(i+1)*2*r+Math.sin(T+i)*6}" cy="${cy-r*0.85+hsh(i+4)*r*0.25}" r="${r*0.32}" fill="url(#puff)"/>`; }
  s+=`</g><circle cx="${cx}" cy="${cy}" r="${R_}" fill="none" stroke="#7FD8FF" stroke-width="5" stroke-dasharray="12 8"/><circle cx="${cx}" cy="${cy}" r="${R_+8}" fill="none" stroke="#7FD8FF" stroke-width="2" opacity="${0.5+0.5*Math.sin(T*6)}"/></g>`; return s; }
function smokeFace(x,y,k,txt){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle cx="-34" cy="6" r="38" fill="#6E6A74"/><circle cx="30" cy="0" r="44" fill="#77737E"/><circle cx="0" cy="-26" r="40" fill="#7A7680"/><circle cx="-14" cy="-24" r="6" fill="#141218"/><circle cx="16" cy="-24" r="6" fill="#141218"/><path d="M-16,-6 Q0,10 16,-6" stroke="#141218" stroke-width="4" fill="none" stroke-linecap="round"/>${txt?`<g transform="translate(0,-108)"><rect x="-108" y="-26" width="216" height="52" rx="24" fill="#fff" stroke="#2a2018" stroke-width="4"/><path d="M-10,24 L0,44 L12,24Z" fill="#fff" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-14" y="18" width="30" height="8" fill="#fff"/><text y="9" text-anchor="middle" font-size="26" font-weight="900" fill="#2a2018">${txt}</text></g>`:''}</g>`; }
// ================= BAD PATH =================
function badPath(t){ const k=kt(); let panel='', over='', shake=0;
  const h=heroBad(t); const ho=person(h.o,h.st);
  const C0=[1.1,330,-232], C1=[1.18,300,-240], C2=[1.02,330,-222], C3=[1.22,300,-246], C4=[1.12,330,-232], C5=[1.32,345,-262];
  const cv=camK(t,[[0,C0],[k.walk0,C0],[k.n20,C1],[k.open0-0.05,C1],[k.open1+0.1,C2],[k.h20,C2],[k.h20+0.5,C3],[k.n30,C3],[k.n30+0.6,C4],[k.n31e,C4],[k.n32e+0.1,C5]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const ang=doorAng(t); const burst=A(t,k.open0+0.15,k.open0+1.6); const lv=t<k.open0?0:mix(0,0.35,A(t,k.open0+0.3,k.h20e))+mix(0,0.65,A(t,k.n30,k.n32e));
  panel=room({door:ang,corrSmk:0.42,strobe:strobeOn(t),under:t<k.open0?mix(0.6,1,A(t,0,1.5)):0,hero:ho});
  panel+=roomSmoke(lv,burst);
  if(lv>0.3) panel+=`<rect x="-900" y="-800" width="3200" height="1200" fill="#55525C" opacity="${0.16*clamp((lv-0.3)/0.7)}"/>`;
  // X-ray lens on the door: the other side
  const xk=popS(t,0.1)*(1-A(t,k.open0-0.25,k.open0)); over+=xray(SX(192),SY(-250),58*CAM.s,xk,0.5);
  if(xk>0.05) over+=sideLbl(SX(192)+58*CAM.s+14,SY(-250),'X-RAY: THE HALLWAY',xk*0.82*(1-A(t,k.walk0+0.4,k.walk0+0.8)),'#7FD8FF','#141218',true);
  if(t<k.open0) over+=sideLbl(SX(DX1)+12,SY(-40),'SMOKE',popS(t,k.n11+0.2)*(1-A(t,k.h10e,k.h10e+0.3)),'#5A5660','#fff',true);
  // pill + poll in the hook
  over+=alarmPill(22,22,popS(t,-0.3)*(1-A(t,k.open0,k.open0+0.3)));
  over+=poll(812,96,0.5*popS(t,k.n10+0.3)*(1-A(t,k.h11-0.2,k.h11+0.1)),{fill:A(t,k.n10+0.4,k.h10+0.8)});
  // dark humour tags
  if(t>=k.h10&&t<k.walk1) over+=tag2(SX(150)+0,SY(-320),'EVACUATION MAP:','UNREAD',popS(t,k.h10+0.3)*(1-A(t,k.walk1-0.3,k.walk1)),'#fff','#2a2018',0,true);
  if(t>=k.grab-0.1&&t<k.open0) over+=tag2(SX(DX1)+40,SY(-300),'HANDLE:','HOT. VERY HOT.',popS(t,k.grab)*(1-A(t,k.open0-0.2,k.open0)),'#FF8A1F','#fff');
  if(t>=k.open0+0.5&&t<k.h20+0.2) over+=smokeFace(SX(330),SY(-410),0.85*popS(t,k.open0+0.55)*(1-A(t,k.h20-0.1,k.h20+0.2)),'THANK YOU!');
  if(t>=k.h20+0.2&&t<k.n30+0.2) over+=tag2(SX(DX1)+40,SY(-330),'ELEVATOR:','MIGHT STOP AT THE FIRE.',popS(t,k.h20+0.3)*(1-A(t,k.n30-0.1,k.n30+0.2)),'#C9CED6','#2a2018');
  if(t>=k.open0+0.6) over+=airW(22,20,popS(t,k.open0+0.6),1-0.75*clamp(lv),Math.max(0,(t-k.open0)*(10/(k.n32e-k.open0))));
  if(t>=k.n30-0.1&&t<k.n31+0.3) over+=card(720,110,popS(t,k.n30)*(1-A(t,k.n31,k.n31+0.3)),'10 SECONDS LATER','check-out time: now');
  if(t>=k.n32-0.1) over+=tag2(SX(DX0)+10,SY(-330),'EXIT:','???',popS(t,k.n32)*1,'#1F9E5A','#fff',0,true);
  if(t>=k.open0-0.05&&t<k.open0+0.6) over+=starburst(SX(DX1)+120,SY(-380),popS(t,k.open0,0.2)*(1-A(t,k.open0+0.35,k.open0+0.6)),'WHOOSH',undefined,'#5A5660',32);
  if(t>=k.open0&&t<k.open0+0.5) shake=4*(1-A(t,k.open0,k.open0+0.5));
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function miniRoom(x,y,open,k,smk){ // tiny room with a hallway fire on the left
  let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="-150" y="-110" width="300" height="220" rx="10" fill="${open?lc('#DCEBF5','#5E5B66',smk):'#DCEBF5'}" stroke="#fff" stroke-width="4"/>`;
  s+=`<rect x="-150" y="-110" width="40" height="220" fill="#3A2A30"/>`;
  for(let i=0;i<3;i++){ const hh=40+18*Math.sin(T*12+i*2); s+=`<path d="M${-146+i*12},40 Q${-150+i*12},${40-hh*0.6} ${-140+i*12},${40-hh} Q${-130+i*12},${40-hh*0.6} ${-134+i*12},40Z" fill="${i%2?'#FFD23F':'#FF5A1F'}"/>`; }
  if(open){ s+=`<path d="M-110,-40 L-60,-70 L-60,90 L-110,100Z" fill="#8A5A3A" stroke="#fff" stroke-width="3"/>`;
    for(let i=0;i<8;i++){ const p=(T*0.6+i/8)%1; s+=`<circle cx="${-100+p*230}" cy="${-80+hsh(i)*60+p*40*smk}" r="${20+p*26}" fill="#77737E" opacity="${smk*0.9*(1-p*0.4)}"/>`; } }
  else s+=`<rect x="-114" y="-40" width="12" height="140" fill="#8A5A3A" stroke="#fff" stroke-width="3"/>`;
  s+=`<g transform="translate(70,0)"><rect x="-10" y="-60" width="20" height="96" rx="10" fill="#fff" stroke="#2a2018" stroke-width="3"/><circle cy="44" r="18" fill="${open?'#E5383B':'#3FB27F'}" stroke="#2a2018" stroke-width="3"/><rect x="-5" y="${open?-52:6}" width="10" height="${open?92:36}" fill="${open?'#E5383B':'#3FB27F'}"/></g>`;
  s+=`<text x="0" y="146" text-anchor="middle" font-size="30" font-weight="900" fill="${open?'#FF6B5E':'#7CF0A0'}">${open?'OVER 500°C':'UNDER 38°C'}</text>`;
  s+=`<text x="0" y="-130" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">${open?'DOOR OPEN':'DOOR CLOSED'}</text>`;
  return s+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), e=PE('m1.3'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,e+0.3,e+0.6)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  s+=`<rect x="360" y="88" width="700" height="462" rx="24" fill="#120A2E" stroke="#fff" stroke-width="4"/>`;
  if(t<b-0.15){ s+=badge(710,60,'SAME FIRE. ONE DOOR.',{sc:popS(t,a-0.2),fs:28,bg:'#F6C945'});
    s+=miniRoom(540,300,false,popS(t,a-0.4)*0.95,0); s+=miniRoom(880,300,true,popS(t,a+0.35)*0.95,A(t,a+0.6,a+2.2));
    s+=`<text x="1040" y="536" text-anchor="end" font-size="15" font-weight="700" fill="#fff" opacity=".7">UL fire tests (FSRI)</text>`; }
  else { // "You opened it... and basically said: come in!"
    const k1=popS(t,b-0.15), op=E(t,b+0.1,b+0.6);
    s+=badge(710,60,'YOU, AT 3 A.M.',{sc:k1,fs:28,bg:'#fff'});
    s+=`<g transform="translate(600,330) scale(${k1})"><rect x="-90" y="-190" width="180" height="300" fill="#3A2A30" stroke="#fff" stroke-width="4"/><circle cx="0" cy="-40" r="120" fill="url(#fireGlow)" opacity=".7"/>`;
    s+=`<path d="M-90,-190 L${mix(90,-60,op)},${mix(-190,-206,op)} L${mix(90,-60,op)},${mix(110,122,op)} L-90,110Z" fill="#8A5A3A" stroke="#fff" stroke-width="4"/>`;
    s+=`<path d="M-120,112 L120,112 L104,150 L-104,150Z" fill="#B7444C" stroke="#fff" stroke-width="3"/><text y="140" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">WELCOME</text></g>`;
    const wk=E(t,b+0.4,c+0.9); s+=smokeFace(mix(660,820,wk),mix(300,410,wk),k1*0.9*(0.8+0.2*wk),t>=c+0.1?'COME IN? OK!':null);
    s+=`<g transform="translate(910,180) scale(${popS(t,c+0.2)}) rotate(8)"><rect x="-90" y="-30" width="180" height="60" rx="12" fill="#FF3D6E" stroke="#fff" stroke-width="4"/><text y="10" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">OPEN 24/7</text></g>`; }
  s+=`</g>`;
  if(t>=e+0.25) s+=poll(705,320,0.62*popS(t,e+0.25),{cross:A(t,e+0.5,e+0.85),ok:popS(t,e+0.8)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const G0=CLIP('n4').start; return {G0, t0:P_('n4.0'), t1:P_('n4.1'), t1e:PE('n4.1'), h0:P_('h4.0'), h0e:PE('h4.0'), h1:P_('h4.1'), h1e:PE('h4.1'),
  w0:P_('n5.0'), w0e:PE('n5.0'), c0:P_('n5.1'), c0e:PE('n5.1'), v0:P_('n5.2'), v0e:PE('n5.2'), end:P_('m2.0')-0.25}; }
function goodPath(t){ let panel='', over='', shake=0; const q=goodT();
  let o=heroO({face:'neutral'}); const st=Object.assign({},HERO);
  let x=HX0, heat=0, towels=3, gap=false, under=0.8, rescue=0;
  // walk to the door, look at it
  if(t<q.t0+0.9){ const u=E(t,q.G0+0.1,q.t0+0.9); x=mix(HX0,HD,u); if(u<1) o.walk=(x/70)%1; o.face='suspicious'; o.lookX=-4; }
  else x=HD;
  // back of the hand on the door
  const touch=[260,-104];
  if(t>=q.t1-0.3&&t<q.h0+0.15){ const r=E(t,q.t1-0.3,q.t1+0.25); const L1=loc(x,touch[0],touch[1]); const tg=lerpA([-60,-72],L1,r); o.armL=aL(tg[0],tg[1],-1); o.face='suspicious'; o.lookX=-5;
    if(r>0.9) o.handL=''; }
  if(t>=q.t1+0.25) heat=A(t,q.t1+0.25,q.t1+0.8)*(1-0.6*A(t,q.h1e,q.h1e+0.8));
  // "Ow! It's hot!" pull back + shake the hand
  if(t>=q.h0+0.15&&t<q.h1-0.1){ const p=E(t,q.h0+0.15,q.h0+0.4); const sw=Math.sin(T*22)*8; o.armL=aL(mix(-96,-84,p)+sw,mix(-118,-110,p)); o.face='shock'; o.lean=-4*p; o.lookX=-3; }
  // "The door stays closed." palm out
  if(t>=q.h1-0.1&&t<q.w0){ const p=E(t,q.h1-0.1,q.h1+0.3); o.armL=aL(mix(-84,-104,p),mix(-110,-128,p),-1); o.face='proud'; o.lookX=-3; }
  // wet towels in the gap: grab from the shelf, throw to the door
  let holdL=null, holdR=null;
  if(t>=q.w0-0.15){ const g1=E(t,q.w0-0.15,q.w0+0.35), g2=E(t,q.w0+0.5,q.w0+0.95); x=mix(HD,410,g1)+mix(0,HD-410,g2); if(g1>0&&g1<1||g2>0&&g2<1) o.walk=(x/70)%1;
    o.face='neutral'; if(t>=q.w0+0.25) towels=2;
    const thr=E(t,q.w0+0.95,q.w0e+0.2);
    if(t>=q.w0+0.25&&thr<0.7){ o.armL=aL(mix(-60,-96,thr),mix(-80,-100,thr),1); holdL=(hx,hy)=>towelH(hx,hy,mix(0,-70,thr),true); }
    if(thr>=0.7){ gap=true; } }
  if(gap) under=0; else if(t>=q.w0+1.0) under=mix(0.8,0,A(t,q.w0+1.0,q.w0e+0.3));
  // call the firefighters: phone to the ear, then walk to the window
  if(t>=q.c0-0.2){ const p=E(t,q.c0-0.2,q.c0+0.2); o.armR=aR(mix(62,40,p),mix(-74,-226,p),1); holdR=(hx,hy)=>phoneH(hx,hy); o.face='serious'===''?'':'neutral'; o.lookX=2;
    const wk=E(t,q.c0+0.5,q.v0+0.3); x=mix(HD,690,wk); if(wk>0&&wk<1) o.walk=(x/70)%1; }
  // wave a towel at the window
  if(t>=q.v0+0.2){ const wv=Math.sin(T*12)*14; o.armR=aR(104+wv*0.5,-236,-1); holdR=(hx,hy)=>towelFlag(hx,hy,wv); o.armL=aL(-60,-72); o.face='yell'; o.lookX=0; }
  rescue=A(t,q.c0+0.6,q.v0);
  if(holdL) o.holdL=holdL; if(holdR) o.holdR=holdR;
  o.x=x; o.mid=robeMid();
  const winCam=E(t,q.c0+0.4,q.v0+0.4);
  const cv=camK(t,[[q.G0,[1.1,330,-232]],[q.t1-0.3,[1.1,330,-232]],[q.t1+0.3,[1.3,300,-262]],[q.h1+0.4,[1.3,300,-262]],[q.w0,[1.12,350,-232]]]);
  const cw=[1.12,640,-236]; CAM={s:mix(cv[0],cw[0],winCam),x:mix(cv[1],cw[1],winCam),y:mix(cv[2],cw[2],winCam)};
  panel=room({door:0,corrSmk:0.65,strobe:strobeOn(t),under,heat,towels,towelGap:gap,rescue,hero:person(o,st)});
  over+=xray(SX(195),SY(-255),60*CAM.s,popS(t,q.t1-0.2)*(1-A(t,q.h1+0.3,q.h1+0.6)),0.6);
  over+=checklist(22,112,0.8*popS(t,q.G0+0.15),[['BACK OF HAND',popS(t,q.t1e)],['HOT? KEEP IT CLOSED',popS(t,q.h1e)],['WET TOWELS',popS(t,q.w0e+0.2)],['CALL FOR HELP',popS(t,q.c0e)],['WAVE AT WINDOW',popS(t,q.v0e)]]);
  if(t>=q.t1+0.35&&t<q.h1) over+=starburst(SX(205),SY(-250)-20,0.9*popS(t,q.t1+0.4,0.2)*(1-A(t,q.h1-0.3,q.h1)),'HOT!',undefined,'#E5383B',40);
  if(t>=q.h1+0.1&&t<q.w0+0.2) over+=tag2(SX(DX1)+50,SY(-330),'DOOR:','STAYS CLOSED ✓',popS(t,q.h1+0.2)*(1-A(t,q.w0-0.1,q.w0+0.2)),'#3FB27F','#fff');
  if(t>=q.w0e&&t<q.c0e) over+=tag2(SX(DX1)+150,SY(-30),'WET TOWEL:','FINALLY, A REAL JOB.',popS(t,q.w0e+0.1)*(1-A(t,q.c0e-0.3,q.c0e)),'#fff');
  if(t>=q.c0&&t<q.v0+0.3){ const hx=SX(x)+60; over+=`<g transform="translate(${hx},${SY(-330)}) scale(${popS(t,q.c0+0.1)*(1-A(t,q.v0,q.v0+0.3))})"><rect x="0" y="-34" width="250" height="68" rx="16" fill="#fff" stroke="#2a2018" stroke-width="4"/><path d="M8,30 L-6,46 L26,32Z" fill="#fff" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="10" y="22" width="22" height="10" fill="#fff"/><text x="125" y="-6" text-anchor="middle" font-size="21" font-weight="900" fill="#2a2018">ROOM 412.</text><text x="125" y="22" text-anchor="middle" font-size="21" font-weight="900" fill="#2a2018">SMOKE AT MY DOOR.</text></g>`; }
  if(t>=q.v0+0.4) over+=tag2(SX(820)+30,SY(-380),'FIREFIGHTERS:','WE SEE YOU!',popS(t,q.v0+0.5)*(1-A(t,q.end-0.25,q.end)),'#E5383B','#fff');
  return {panel,over,shake}; }
// ================= PUNCHLINE: EMPLOYEE OF THE MONTH =================
function doorFace(k){ return `<g><rect x="-60" y="-100" width="120" height="200" rx="4" fill="#8A5A3A" stroke="${OL}" stroke-width="4"/><rect x="-46" y="-86" width="92" height="70" rx="3" fill="none" stroke="#6E4428" stroke-width="3"/><rect x="-46" y="-6" width="92" height="90" rx="3" fill="none" stroke="#6E4428" stroke-width="3"/><path d="M34,0 L18,0" stroke="#C9A24A" stroke-width="7" stroke-linecap="round"/>
  <circle cx="-18" cy="-48" r="7" fill="#141218"/><circle cx="18" cy="-48" r="7" fill="#141218"/><circle cx="-16" cy="-50" r="2.2" fill="#fff"/><circle cx="20" cy="-50" r="2.2" fill="#fff"/><path d="M-16,-30 Q0,${-20+k*6} 16,-30" stroke="#141218" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-30" cy="-34" rx="8" ry="4" fill="#F08A8A" opacity=".6"/><ellipse cx="30" cy="-34" rx="8" ry="4" fill="#F08A8A" opacity=".6"/></g>`; }
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m22=P_('m2.2'), m23=P_('m2.3'), m23e=PE('m2.3'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="#5E2632"/>`;
  for(let x=0;x<1080;x+=54) s+=`<rect x="${x}" y="0" width="27" height="460" fill="#6B2E3A"/>`;
  for(let x=27;x<1080;x+=108) for(let y=30;y<450;y+=90) s+=`<path d="M${x},${y} l10,-14 l10,14 l-10,14Z" fill="#C9A24A" opacity=".35"/>`;
  s+=`<rect x="0" y="440" width="1080" height="168" fill="#5A3E2C"/><rect x="0" y="436" width="1080" height="10" fill="#C9A24A"/><rect x="0" y="560" width="1080" height="48" fill="#3A2A20"/>`;
  [380,1020].forEach(x=>{ s+=`<circle cx="${x}" cy="120" r="80" fill="url(#lampGlow)"/><rect x="${x-6}" y="110" width="12" height="40" fill="#C9A24A"/><path d="M${x-26},90 L${x+26},90 L${x+18},116 L${x-18},116Z" fill="#FFE7A3" stroke="${OL}" stroke-width="3"/>`; });
  // velvet rope + plant
  s+=`<g transform="translate(960,560)"><rect x="-8" y="-120" width="16" height="120" fill="#C9A24A" stroke="${OL}" stroke-width="2.5"/><circle cy="-126" r="12" fill="#C9A24A" stroke="${OL}" stroke-width="2.5"/></g><path d="M960,-0 M968,452 Q900,500 840,456" stroke="#B7303A" stroke-width="12" fill="none"/>`;
  s+=`<g transform="translate(410,560)"><path d="M-30,0 L-24,-60 L24,-60 L30,0Z" fill="#7A5A44" stroke="${OL}" stroke-width="3"/>${[-40,-15,10,35].map((a,i)=>`<path d="M0,-60 Q${a},-120 ${a*1.6},-150" stroke="#3E8A55" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  const ck=popS(t,st+0.05); s+=`<g transform="translate(660,300) scale(${ck*0.9})">`;
  s+=`<rect x="-150" y="-200" width="300" height="300" rx="8" fill="#C9A24A" stroke="${OL}" stroke-width="5"/><rect x="-130" y="-180" width="260" height="260" fill="#F2E8D4" stroke="#8A6A2A" stroke-width="3"/><rect x="-130" y="-180" width="260" height="260" fill="url(#cardbg)" opacity=".5"/>`;
  s+=`<g transform="translate(0,-48) scale(.95)">${doorFace(A(t,m22,m22+0.6))}</g>`;
  s+=`<g transform="translate(0,-232)"><path d="M-200,-28 L200,-28 L180,0 L200,28 L-200,28 L-180,0Z" fill="#E5383B" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">EMPLOYEE OF THE MONTH</text></g>`;
  const pk=popS(t,P_('m2.1')-0.05); s+=`<g transform="translate(0,130) scale(${pk})"><rect x="-130" y="-24" width="260" height="48" rx="6" fill="#C9A24A" stroke="${OL}" stroke-width="3"/><text y="9" text-anchor="middle" font-size="24" font-weight="900" fill="#2a2018">THE DOOR · ROOM 412</text></g>`;
  // medal on the frame
  const mk=popS(t,m21+0.2); s+=`<g transform="translate(120,-150) scale(${mk}) rotate(${Math.sin(T*3)*6})"><path d="M-14,-40 L0,0 L14,-40Z" fill="#2F6B8E" stroke="${OL}" stroke-width="3"/><circle r="26" fill="#F6C945" stroke="${OL}" stroke-width="4"/><path d="M0,-14 L4,-4 L14,-4 L6,3 L9,13 L0,7 L-9,13 L-6,3 L-14,-4 L-4,-4Z" fill="#fff"/></g>`;
  s+=`</g>`;
  // stats card
  const sk=popS(t,m22-0.05); s+=`<g transform="translate(945,250) scale(${sk*0.95})"><rect x="-120" y="-90" width="240" height="180" rx="14" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/><text x="-104" y="-52" font-size="20" font-weight="900" fill="#2a2018">SKILL:</text><text x="-104" y="-26" font-size="20" font-weight="800" fill="#3FB27F">STAYING CLOSED</text><text x="-104" y="14" font-size="20" font-weight="900" fill="#2a2018">EFFORT:</text><text x="-104" y="40" font-size="20" font-weight="800" fill="#5A5660">NONE AT ALL</text><text x="-104" y="72" font-size="18" font-weight="800" fill="#9A8F84">salary: \$0</text></g>`;
  for(let i=0;i<8;i++){ const p=(T*0.8+i/8)%1; const a=i*0.8; s+=`<path d="M0,-10 L3,-3 L10,0 L3,3 L0,10 L-3,3 L-10,0 L-3,-3Z" transform="translate(${660+Math.cos(a)*175},${290+Math.sin(a)*160}) scale(${ck*Math.sin(p*Math.PI)*1.4})" fill="#FFE07A"/>`; }
  if(t>=m23-0.05){ const k=popS(t,m23,0.25); s+=`<g transform="translate(440,300) scale(${k}) rotate(-12)"><circle r="70" fill="none" stroke="#E5383B" stroke-width="9"/><circle r="56" fill="none" stroke="#E5383B" stroke-width="3"/><text y="-6" text-anchor="middle" font-size="26" font-weight="900" fill="#E5383B">SAVED</text><text y="24" text-anchor="middle" font-size="26" font-weight="900" fill="#E5383B">1 LIFE</text></g>`; }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='hand') s=`<rect x="-30" y="-40" width="40" height="80" rx="4" fill="#8A5A3A" stroke="#fff" stroke-width="3"/><g transform="translate(18,0) rotate(-10)"><rect x="-14" y="-26" width="30" height="40" rx="12" fill="#E8B894" stroke="#fff" stroke-width="3"/><rect x="-12" y="10" width="24" height="24" rx="6" fill="#F2EFEA" stroke="#fff" stroke-width="3"/></g>`;
  if(kind==='stairs') s=`<path d="M-36,30 L-36,14 L-16,14 L-16,-4 L4,-4 L4,-22 L24,-22 L24,-40 L40,-40 L40,30Z" fill="#3FB27F" stroke="#fff" stroke-width="3"/><rect x="-40" y="-40" width="26" height="34" rx="3" fill="#9AA6B4" stroke="#fff" stroke-width="2"/><path d="M-42,-42 L-12,-4 M-12,-42 L-42,-4" stroke="#FF6B5E" stroke-width="5" stroke-linecap="round"/>`;
  if(kind==='closed') s=`<rect x="-30" y="-40" width="44" height="80" rx="4" fill="#8A5A3A" stroke="#fff" stroke-width="3"/><path d="M-26,36 L10,36" stroke="#fff" stroke-width="8" stroke-linecap="round"/><g transform="translate(26,-8)"><rect x="-10" y="-18" width="20" height="36" rx="4" fill="#1E1A24" stroke="#fff" stroke-width="3"/><path d="M14,-14 q8,8 0,16 M20,-20 q14,14 0,28" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.3');
  over+=badge(710,44,'HOTEL FIRE ALARM?',{sc:popS(t,q),fs:28,bg:'#C8453A',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1); const fs=26; const y0=small?-14:(lines.length==1?9:-6);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-74" width="660" height="148" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.3)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+6)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}${small?`<text x="50" y="${y0+lines.length*(fs+6)+4}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".88">${small}</text>`:''}</g>`; };
  over+=tile(705,168,q+0.05,'hand',['BACK OF YOUR HAND','ON THE DOOR'],'(before you open it)','#3E6FC0',t<p1);
  over+=tile(705,330,p1,'stairs',['COOL? STAY LOW','TAKE THE STAIRS'],'never the elevator','#2E8A6E',t>=p1&&t<p2);
  over+=tile(705,492,p2,'closed',['HOT? KEEP IT CLOSED','CALL FOR HELP'],'wet towels in the gaps','#C8453A',t>=p2&&t<e+0.2);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.2) over+=badge(820,520,'BAD IDEA',{sc:popS(t,fz+0.25),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), e=PE('m1.3');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v+0.2&&t<sq-0.1){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    if(t>=sq-0.1&&t<P_('m1.3')){ o.emo='worried'; }
    if(t>=P_('m1.3')&&t<e+0.5){ o.emo='neutral'; o.smile=true; o.armR=[120,-10]; o.handR='point'; o.wink=t>e-0.35&&t<e+0.3; }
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
    if(t>=P_('h4.1')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m22=P_('m2.2'), m23e=PE('m2.3');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.1&&t<m22) { f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m22&&t<m23e) { f.emo='neutral'; f.smile=true; }
    f.wink=t>m23e-0.1&&t<m23e+0.55; if(f.wink) f.smile=true;
    if(t>=m23e+0.3) f.smile=true;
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
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Curiosity can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1030"/><stop offset=".6" stop-color="#1E2A5A"/><stop offset="1" stop-color="#3A4A7A"/></linearGradient>
<linearGradient id="wallp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B08C"/><stop offset="1" stop-color="#B89C78"/></linearGradient>
<linearGradient id="carpet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7E2A33"/><stop offset="1" stop-color="#9A3A42"/></linearGradient>
<radialGradient id="fireGlow"><stop offset="0" stop-color="#FFB347" stop-opacity=".9"/><stop offset=".5" stop-color="#FF5A1F" stop-opacity=".45"/><stop offset="1" stop-color="#FF5A1F" stop-opacity="0"/></radialGradient>
<radialGradient id="strobeGlow"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".8"/><stop offset=".4" stop-color="#FFE0E0" stop-opacity=".3"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<radialGradient id="heatDoor" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#FFD23F" stop-opacity=".75"/><stop offset=".5" stop-color="#FF5A1F" stop-opacity=".55"/><stop offset="1" stop-color="#C8202A" stop-opacity=".25"/></radialGradient>
<radialGradient id="puff"><stop offset="0" stop-color="#55525C" stop-opacity=".95"/><stop offset=".6" stop-color="#5E5B66" stop-opacity=".85"/><stop offset="1" stop-color="#6E6A74" stop-opacity="0"/></radialGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="48" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU OPEN THE DOOR</text>
      <text x="540" y="618" text-anchor="middle" font-size="48" font-weight="800" fill="#fff" letter-spacing="-1">IN A HOTEL FIRE?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
