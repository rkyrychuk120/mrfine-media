// ---------- ep21: brakes fail -> yank the handbrake (side-view city street + FOOT CAM / HAND CAM insets + DRONE CAM spin) ----------
const HERO={skin:'#E2A77E',hair:'#2E2420',top:'#2F9C95',pants:'#2D3550',shoe:'#F4F1EC',hairStyle:'short'};
const FY=470, PXM=25, V0=420;           // ground line, px per metre, start speed (px/s = 60 km/h)
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304}; let NOZOOM=false;
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
// ---------- key times ----------
const YANK=()=>P_('n2.1')+0.05, LOCK=()=>P_('n2.2')+0.25, DRONE=()=>P_('n3.0')-0.06, FZ=()=>P_('n3.2')+0.32;
// bad-path speed (px/s) + position (integrated table)
function vBad(t){ const y=YANK(); if(t<y) return V0+Math.sin(t*1.3)*4; return Math.max(150,V0-52*(t-y)); }
const DT=1/120; let XT=null;
function buildX(){ XT=[0]; let x=0; for(let i=1;i<=Math.ceil(16/DT);i++){ x+=vBad((i-0.5)*DT)*DT; XT.push(x);} }
function carX(t){ if(!XT) buildX(); const f=clamp(t,0,16)/DT, i=Math.floor(f); return mix(XT[i],XT[Math.min(XT.length-1,i+1)],f-i); }
let XV=0, XL=0;  // van centre, traffic light x (set on first use)
function setWorld(){ const xf=carX(FZ()); XV=xf+235+95+260; XL=XV+260+120; }
// ---------- side-view world ----------
function sky(){ return `<rect x="${CAM.x-4000}" y="-1600" width="8000" height="${FY+1600}" fill="url(#citySky)"/><circle cx="${CAM.x+300-CAM.x*0.02}" cy="40" r="60" fill="#FFE7A8" opacity=".9"/><circle cx="${CAM.x+300-CAM.x*0.02}" cy="40" r="120" fill="#FFE7A8" opacity=".18"/>`; }
function cloudsL(){ let s=''; const p=0.08; for(let i=-4;i<12;i++){ const bx=i*700+CAM.x*(1-p); const y=-40+hsh(i+77)*90; s+=`<g transform="translate(${bx},${y})" opacity=".85"><ellipse rx="90" ry="26" fill="#fff"/><ellipse cx="-40" cy="-16" rx="46" ry="26" fill="#fff"/><ellipse cx="34" cy="-20" rx="52" ry="30" fill="#fff"/></g>`; } return s; }
function skyline(){ const p=0.22; let s=''; const i0=Math.floor((CAM.x*p-2400)/150), i1=i0+36;
  for(let i=i0;i<i1;i++){ const bx=i*150+CAM.x*(1-p), h=160+hsh(i+5)*230, w=120+hsh(i+9)*40; s+=`<rect x="${bx}" y="${FY-100-h}" width="${w}" height="${h}" fill="#A9BCD0"/>`;
    if(hsh(i+3)>0.7) s+=`<rect x="${bx+w/2-4}" y="${FY-100-h-40}" width="8" height="40" fill="#A9BCD0"/>`; }
  return s; }
const SHOPC=['#E8A87C','#C38D9E','#85CDCA','#E27D60','#F2C57C','#7FA7D9','#B5C99A','#D9A5B3'];
const SIGNS=['CAFE','PIZZA','BOOKS','GYM','FLOWERS','SALE','BAKERY','PHONES','SUSHI','BANK'];
function buildings(){ const p=0.55; let s=''; const W=280; const i0=Math.floor((CAM.x*p-2200)/W), i1=i0+20;
  for(let i=i0;i<i1;i++){ const bx=i*W+CAM.x*(1-p), h=230+hsh(i+21)*190, c=SHOPC[((i%8)+8)%8], top=FY-96-h;
    s+=`<rect x="${bx}" y="${top}" width="${W-12}" height="${h}" fill="${c}" stroke="${OL}" stroke-width="3"/><rect x="${bx-6}" y="${top-12}" width="${W}" height="16" fill="${lc(c,'#3a2a24',0.25)}" stroke="${OL}" stroke-width="3"/>`;
    const rows=Math.floor((h-120)/72); for(let r=0;r<rows;r++) for(let k=0;k<3;k++){ const wx=bx+22+k*82, wy=top+26+r*72; const lit=hsh(i*9+r*3+k)>0.75;
      s+=`<rect x="${wx}" y="${wy}" width="52" height="44" fill="${lit?'#FFE6A6':'#4B5E7A'}" stroke="#F4F1EC" stroke-width="4"/>`; if(hsh(i+r+k*2)>0.6) s+=`<path d="M${wx+4},${wy+40} L${wx+48},${wy+40}" stroke="#7FB069" stroke-width="7"/>`; }
    // shopfront: awning + window + sign
    const gy=FY-96; const aw=lc(c,'#E5383B',0.55);
    s+=`<rect x="${bx+14}" y="${gy-84}" width="${W-40}" height="78" fill="#3E5470" stroke="${OL}" stroke-width="3"/><rect x="${bx+24}" y="${gy-76}" width="${(W-60)/2}" height="62" fill="#9FC7E8" opacity=".55"/><rect x="${bx+W/2+4}" y="${gy-76}" width="34" height="70" fill="#6B4428"/>`;
    s+=`<path d="M${bx+8},${gy-112} L${bx+W-20},${gy-112} L${bx+W-8},${gy-88} L${bx-4},${gy-88}Z" fill="${aw}" stroke="${OL}" stroke-width="3"/>`;
    for(let k=0;k<6;k++) s+=`<path d="M${bx+8+k*((W-28)/6)},${gy-112} L${bx-4+k*((W-28)/6)+((W-28)/12)},${gy-88}" stroke="#fff" stroke-width="10" opacity=".55"/>`;
    s+=`<rect x="${bx+40}" y="${gy-146}" width="${W-92}" height="30" rx="6" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><text x="${bx+W/2-6}" y="${gy-123}" text-anchor="middle" font-size="22" font-weight="800" fill="${OL}">${SIGNS[((i%10)+10)%10]}</text>`; }
  return s; }
function street(){ let s=''; const x0=CAM.x-3000, x1=CAM.x+3000;
  // far sidewalk
  s+=`<rect x="${x0}" y="${FY-100}" width="6000" height="22" fill="#CFC8BC"/><path d="M${x0},${FY-78} L${x1},${FY-78}" stroke="${OL}" stroke-width="3"/>`;
  for(let x=Math.floor(x0/90)*90;x<x1;x+=90) s+=`<path d="M${x},${FY-100} L${x-8},${FY-78}" stroke="#B5AD9F" stroke-width="2"/>`;
  // road
  s+=`<rect x="${x0}" y="${FY-78}" width="6000" height="168" fill="#5B5F6B"/>`;
  for(let x=Math.floor(x0/160)*160;x<x1;x+=160) s+=`<rect x="${x}" y="${FY-44}" width="86" height="7" fill="#F4F1EC" opacity=".85"/>`;
  // near curb + sidewalk + ground
  s+=`<rect x="${x0}" y="${FY+90}" width="6000" height="16" fill="#E2DCD3" stroke="${OL}" stroke-width="3"/><rect x="${x0}" y="${FY+106}" width="6000" height="1400" fill="#BDB5A8"/>`;
  for(let x=Math.floor(x0/120)*120;x<x1;x+=120) s+=`<path d="M${x},${FY+106} L${x-30},${FY+170}" stroke="#A89F91" stroke-width="3"/>`;
  return s; }
function lampPost(x){ return `<g transform="translate(${x},${FY-90})"><rect x="-5" y="-300" width="10" height="300" fill="#3a3f4e"/><path d="M0,-300 Q0,-322 26,-322 L46,-322" stroke="#3a3f4e" stroke-width="9" fill="none"/><path d="M34,-328 L64,-328 L58,-312 L40,-312Z" fill="#F4E3B8" stroke="${OL}" stroke-width="3"/></g>`; }
function tree(x,k){ const c=k%2?'#4E9A5B':'#3E8A55'; return `<g transform="translate(${x},${FY-92})"><rect x="-9" y="-120" width="18" height="120" fill="#7A5230" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-160" r="62" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="-40" cy="-130" r="40" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="42" cy="-128" r="42" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="-14" cy="-182" r="20" fill="#fff" opacity=".12"/></g>`; }
function streetProps(){ let s=''; const x0=CAM.x-2600, x1=CAM.x+2600;
  for(let x=Math.floor(x0/640)*640;x<x1;x+=640){ if(Math.abs(x-XL)<380) continue; s+=tree(x+170,Math.round(x/640)); s+=lampPost(x+470); }
  return s; }
function trafficLight(x,state='red'){ const on=c=>state===c; return `<g transform="translate(${x},${FY-92})"><rect x="-7" y="-360" width="14" height="360" fill="#2a2730"/><rect x="-34" y="-470" width="68" height="170" rx="14" fill="#2a2730" stroke="${OL}" stroke-width="4"/>
  <circle cx="0" cy="-440" r="21" fill="${on('red')?'#FF4B3E':'#5a2622'}"/>${on('red')?`<circle cx="0" cy="-440" r="56" fill="#FF4B3E" opacity="${0.22+0.08*Math.sin(T*6)}"/>`:''}
  <circle cx="0" cy="-386" r="21" fill="#5a4a1e"/><circle cx="0" cy="-332" r="21" fill="${on('green')?'#45D07A':'#1f4a2e'}"/>${on('green')?`<circle cx="0" cy="-332" r="56" fill="#45D07A" opacity=".25"/>`:''}</g>`; }
function crossing(){ let s=''; const x=XL+40; for(let k=0;k<6;k++){ const yy=FY-74+k*28; s+=`<path d="M${x+k*-10},${yy} L${x+150+k*-10},${yy} L${x+146+k*-10},${yy+16} L${x-4+k*-10},${yy+16}Z" fill="#F4F1EC" opacity=".9"/>`; }
  s+=`<rect x="${XL-26}" y="${FY-78}" width="12" height="168" fill="#F4F1EC" opacity=".9"/>`; return s; }
function pedestrian(x){ // waits at the corner, looks at phone (background action)
  const st={skin:'#C98D63',hair:'#3a2418',top:'#F6C945',pants:'#4A3B5C',shoe:'#F4F1EC',hairStyle:'long'};
  return person({x,y:FY-88,s:0.62,face:'bored',lookY:5,seed:9,blink:blinkAt(T,9),armR:armR(14,-150),armL:armL(-10,-60),holdR:(hx,hy)=>`<rect x="${hx-9}" y="${hy-18}" width="18" height="30" rx="4" fill="#24222A" stroke="${OL}" stroke-width="3"/>`},st); }
function sideWorld(){ return sky()+cloudsL()+skyline()+buildings()+street()+streetProps()+crossing()+trafficLight(XL)+pedestrian(XL+150); }
// ---------- vehicles (side view) ----------
function wheel(x,y,ang,r=46){ let sp=''; for(let k=0;k<5;k++){ const a=ang+k*Math.PI*2/5; sp+=`<path d="M${x},${y} L${x+Math.cos(a)*24},${y+Math.sin(a)*24}" stroke="#8A8F9E" stroke-width="7" stroke-linecap="round"/>`; }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#24222A" stroke="${OL}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r*0.6}" fill="#D7DBE3" stroke="${OL}" stroke-width="3"/>${sp}<circle cx="${x}" cy="${y}" r="7" fill="#5B5F6B"/>`; }
function carSide(o){ // centre o.x, ground FY, facing right; o.angF/angR wheel angles; o.hz hazards on; o.face etc for the hero
  const x=o.x, y=FY, pit=o.pitch||0, bump=o.bump||0, body='#E5484D', dark='#B8363B';
  let s='';
  const hzOn=o.hz&&((T*1.6)%1<0.5);
  let c=`<path d="M-215,-62 L-215,-128 Q-214,-150 -190,-154 L-120,-160 L-70,-236 Q-62,-246 -46,-246 L92,-246 Q110,-246 120,-234 L170,-162 L196,-156 Q220,-150 222,-126 L224,-70 Q224,-48 202,-46 L-196,-46 Q-215,-46 -215,-62Z" fill="${body}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  // windows: rear (empty seat) + front (hero)
  c+=`<path d="M-104,-162 L-62,-228 L6,-228 L6,-162Z" fill="#2E3A4C"/><rect x="-40" y="-214" width="26" height="40" rx="8" fill="#5B4A7A"/>`;
  c+=`<path d="M18,-162 L18,-228 L96,-228 Q104,-228 110,-220 L152,-162Z" fill="#2E3A4C"/>`;
  // hero inside (head + shoulders + hands)
  const ho=Object.assign({face:'neutral',lookX:6,blink:blinkAt(T,2),mouth:envOf('hero')},o.hero||{});
  c+=`<rect x="34" y="-176" width="80" height="40" rx="18" fill="${HERO.top}" stroke="${OL}" stroke-width="3"/>`;
  c+=g(`translate(${72+(ho.dx||0)},${-82+(ho.dy||0)}) scale(.42) rotate(${ho.tilt||0},0,-236)`,head(ho,HERO));
  // steering wheel + hands
  c+=`<ellipse cx="124" cy="-176" rx="10" ry="30" fill="none" stroke="#24222A" stroke-width="8" transform="rotate(${-18+(o.steer||0)},124,-176)"/>`;
  if(!ho.handsUp){ c+=`<circle cx="${122+(ho.handDX||0)}" cy="${-198+(ho.handDY||0)}" r="9" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/>`; if(!ho.oneHand) c+=`<circle cx="126" cy="-156" r="9" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/>`; }
  else c+=`<circle cx="44" cy="-216" r="9" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/><circle cx="104" cy="-218" r="9" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/>`;
  // glass sheen + pillars
  c+=`<path d="M-104,-162 L-62,-228 L6,-228 L6,-162Z M18,-162 L18,-228 L96,-228 Q104,-228 110,-220 L152,-162Z" fill="#BFE3FF" opacity=".18"/><path d="M40,-226 L24,-166 M60,-226 L44,-166" stroke="#fff" stroke-width="6" opacity=".35"/>`;
  c+=`<path d="M6,-230 L6,-158 L18,-158 L18,-230Z" fill="${body}" stroke="${OL}" stroke-width="3"/><path d="M-110,-160 L160,-160" stroke="${OL}" stroke-width="4"/>`;
  // door lines, handles, mirror, lights
  c+=`<path d="M12,-158 L12,-52 M-120,-150 Q-124,-100 -120,-52" stroke="${dark}" stroke-width="4" fill="none"/><rect x="-60" y="-136" width="30" height="8" rx="4" fill="${dark}"/><rect x="56" y="-136" width="30" height="8" rx="4" fill="${dark}"/>`;
  c+=`<path d="M150,-168 L174,-170 L176,-150 L156,-150Z" fill="${body}" stroke="${OL}" stroke-width="3"/>`;
  c+=`<path d="M200,-138 L222,-134 L222,-112 L204,-114Z" fill="#FFF2B8" stroke="${OL}" stroke-width="3"/><path d="M-215,-136 L-200,-138 L-200,-108 L-215,-106Z" fill="${o.brake?'#FF3B30':'#C42A2A'}" stroke="${OL}" stroke-width="3"/>`;
  if(o.brake) c+=`<circle cx="-210" cy="-122" r="30" fill="#FF3B30" opacity="${0.45*o.brake}"/>`;
  c+=`<rect x="-190" y="-96" width="400" height="10" fill="${dark}" opacity=".5"/><path d="M-212,-60 L222,-60" stroke="#24222A" stroke-width="10" opacity=".4"/>`;
  if(hzOn) c+=`<circle cx="214" cy="-98" r="10" fill="#FFB020" stroke="${OL}" stroke-width="3"/><circle cx="214" cy="-98" r="30" fill="#FFB020" opacity=".35"/><circle cx="-210" cy="-98" r="10" fill="#FFB020" stroke="${OL}" stroke-width="3"/><circle cx="-210" cy="-98" r="30" fill="#FFB020" opacity=".35"/>`;
  else if(o.hz) c+=`<circle cx="214" cy="-98" r="8" fill="#C98A20" stroke="${OL}" stroke-width="3"/><circle cx="-210" cy="-98" r="8" fill="#C98A20" stroke="${OL}" stroke-width="3"/>`;
  c+=`<rect x="-226" y="-62" width="18" height="8" rx="3" fill="#8A8F9E"/>`;
  s+=`<ellipse cx="${x}" cy="${y+4}" rx="220" ry="12" fill="#000" opacity=".22"/>`;
  s+=g(`translate(${x},${y-bump}) rotate(${pit},0,-60)`,c);
  s+=wheel(x-140,y-46,o.angR||0)+wheel(x+142,y-46,o.angF||0);
  return s; }
function van(x){ let s=`<ellipse cx="${x}" cy="${FY+4}" rx="270" ry="12" fill="#000" opacity=".22"/>`;
  s+=`<g transform="translate(${x},${FY})"><path d="M-260,-60 L-260,-300 Q-260,-312 -246,-312 L150,-312 Q176,-312 186,-292 L240,-176 L256,-160 Q264,-150 264,-130 L264,-66 Q264,-48 244,-48 L-246,-48 Q-260,-48 -260,-60Z" fill="#F1F1F4" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  s+=`<path d="M150,-292 L178,-292 L228,-182 L150,-182Z" fill="#2E3A4C"/><path d="M152,-290 L176,-290 L224,-184" stroke="#BFE3FF" stroke-width="5" opacity=".4" fill="none"/>`;
  s+=g(`translate(186,-112) scale(.36)`,head({face:'bored',lookX:7,blink:blinkAt(T,4)},{skin:'#F0C29C',hair:'#7A4A2A',hairStyle:'short'}));
  s+=`<path d="M150,-182 L238,-182" stroke="${OL}" stroke-width="4"/><path d="M140,-300 L140,-56" stroke="#C9CCD6" stroke-width="4"/>`;
  s+=`<rect x="-220" y="-250" width="300" height="80" rx="12" fill="#3E6FC0"/><text x="-70" y="-198" text-anchor="middle" font-size="40" font-weight="800" fill="#fff">FAST BOX</text><path d="M-210,-160 L60,-160" stroke="#F6C945" stroke-width="10"/>`;
  s+=`<rect x="-266" y="-146" width="14" height="40" rx="4" fill="#FF4B3E" stroke="${OL}" stroke-width="3"/><circle cx="-262" cy="-126" r="28" fill="#FF4B3E" opacity="${0.3+0.1*Math.sin(T*5)}"/><rect x="240" y="-140" width="24" height="22" rx="5" fill="#FFF2B8" stroke="${OL}" stroke-width="3"/>`;
  s+=`</g>`+wheel(x-170,FY-46,0)+wheel(x+170,FY-46,0);
  return s; }
// tyre smoke + skid streak (side)
function tyreSmoke(x,y,k,seed=0){ if(k<=0.01) return ''; let s=''; for(let i=0;i<9;i++){ const p=((T*1.8+i/9+seed)%1); const r=16+p*46; s+=`<circle cx="${x-p*170-hsh(i+seed)*20}" cy="${y-p*60-hsh(i+3)*20}" r="${r}" fill="#E9E6EE" opacity="${(1-p)*0.75*k}"/>`; } return s; }
function speedLines(k){ if(k<=0.02) return ''; let s=''; for(let i=0;i<9;i++){ const y=60+hsh(i+11)*500, x=((hsh(i)*1400-T*1600*(0.8+hsh(i+4)*0.6))%1400+1400)%1400-160; s+=`<path d="M${x},${y} L${x+90+hsh(i+2)*80},${y}" stroke="#fff" stroke-width="${3+hsh(i)*3}" opacity="${0.35*k}" stroke-linecap="round"/>`; } return s; }
// ---------- overlays ----------
function speedGauge(kmh,k=1,red=false){ if(k<=0.01) return ''; const a=-210+clamp(kmh/80)*240; const r=Math.PI/180;
  let s=`<g transform="translate(36,24) scale(${k})"><rect x="0" y="0" width="250" height="78" rx="16" fill="#1d1b24" stroke="${red?'#FF6B5E':'#5EC8FF'}" stroke-width="3"/>`;
  s+=`<g transform="translate(46,48)"><path d="M${Math.cos(-210*r)*30},${Math.sin(-210*r)*30} A30,30 0 1 1 ${Math.cos(30*r)*30},${Math.sin(30*r)*30}" stroke="#4a4752" stroke-width="7" fill="none"/><path d="M0,0 L${Math.cos(a*r)*26},${Math.sin(a*r)*26}" stroke="#FF6B5E" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="#fff"/></g>`;
  s+=`<text x="92" y="30" font-size="19" font-weight="800" fill="#9FD6FF">SPEED</text><text x="92" y="64" font-size="34" font-weight="800" fill="#fff">${Math.round(kmh)}<tspan font-size="20" fill="#9FD6FF"> km/h</tspan></text>`;
  return s+`</g>`; }
function distStrip(m,k=1,stopAt=null){ if(k<=0.01) return ''; const fr=clamp(1-m/240);
  let s=`<g transform="translate(320,24) scale(${k})"><rect x="0" y="0" width="420" height="78" rx="16" fill="#1d1b24" stroke="#FF6B5E" stroke-width="3"/>`;
  s+=`<text x="16" y="30" font-size="19" font-weight="800" fill="#FF9A90">RED LIGHT AHEAD</text><text x="404" y="30" text-anchor="end" font-size="24" font-weight="800" fill="#fff">${Math.max(0,Math.round(m))} m</text>`;
  s+=`<rect x="16" y="46" width="340" height="14" rx="7" fill="#3a3744"/><rect x="16" y="46" width="${340*fr}" height="14" rx="7" fill="#FF6B5E" opacity=".75"/>`;
  s+=`<g transform="translate(${16+340*fr},53)"><rect x="-16" y="-10" width="32" height="20" rx="6" fill="#E5484D" stroke="#fff" stroke-width="2"/></g>`;
  s+=`<g transform="translate(386,52)"><rect x="-10" y="-22" width="20" height="44" rx="6" fill="#2a2730" stroke="#fff" stroke-width="2"/><circle cy="-11" r="6" fill="#FF4B3E"/><circle cy="3" r="5" fill="#5a4a1e"/><circle cy="15" r="5" fill="#1f4a2e"/></g>`;
  return s+`</g>`; }
function insetFrame(x,y,w,h,label,k,inner){ if(k<=0.01) return ''; return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="ic${Math.round(x)}${Math.round(y)}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#ic${Math.round(x)}${Math.round(y)})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="#E5383B"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
// FOOT CAM: p = pedal depth 0 (up) .. 1 (floor)
function footCam(p,o={}){ const w=260,h=200; let s=`<rect width="${w}" height="${h}" fill="#2b2a33"/><path d="M0,0 L${w},0 L${w},40 Q130,60 0,40Z" fill="#24222A"/><rect y="${h-30}" width="${w}" height="30" fill="#1a1920"/><path d="M0,${h-30} L${w},${h-30}" stroke="#4a4752" stroke-width="3"/>`;
  for(let i=0;i<8;i++) s+=`<path d="M${i*36},${h-30} L${i*36-14},${h}" stroke="#2a2930" stroke-width="3"/>`;
  // gas pedal (right, small) + brake pedal (big, pivot top)
  s+=`<path d="M214,44 L214,112" stroke="#5B5F6B" stroke-width="6"/><rect x="200" y="108" width="30" height="50" rx="6" fill="#3a3744" stroke="#111" stroke-width="3"/><text x="215" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#8a8590">GAS</text>`;
  const ang=mix(0,50,p); const px=118, py=36;
  const bx=px+Math.sin(ang*Math.PI/180)*92, by=py+Math.cos(ang*Math.PI/180)*92;
  s+=`<path d="M${px},${py} L${bx},${by}" stroke="#6B6F7C" stroke-width="10" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="8" fill="#8a8f9e"/>`;
  s+=`<g transform="translate(${bx},${by}) rotate(${-ang*0.6})"><rect x="-40" y="-14" width="80" height="30" rx="8" fill="#6a6774" stroke="#111" stroke-width="3"/><path d="M-30,-4 L30,-4 M-30,5 L30,5" stroke="#8d8996" stroke-width="3"/></g>`;
  s+=`<text x="${bx-44}" y="${by+4}" text-anchor="end" font-size="15" font-weight="800" fill="#FFD27A">BRAKE</text>`;
  if(o.floor) s+=`<path d="M10,${h-36} L${w-10},${h-36}" stroke="#FF4B3E" stroke-width="4" stroke-dasharray="10 6" opacity="${o.floor}"/><text x="${w-12}" y="${h-42}" text-anchor="end" font-size="18" font-weight="800" fill="#FF6B5E" opacity="${o.floor}">FLOOR</text>`;
  // shoe pressing the pad from above-left (toe on the pad), leg from the top edge
  const tx=bx+6, ty=by-18;
  s+=`<path d="M-30,-60 L${tx-70},${ty-46}" stroke="#2D3550" stroke-width="40" stroke-linecap="round"/><path d="M${tx-84},${ty-60} L${tx-58},${ty-32}" stroke="#F4F1EC" stroke-width="34" stroke-linecap="round" opacity=".0"/>`;
  s+=`<g transform="translate(${tx},${ty}) rotate(${24-ang*0.25})"><path d="M-74,-30 Q-82,4 -58,10 L18,12 Q34,12 34,0 Q32,-12 12,-14 L-40,-34Z" fill="#F4F1EC" stroke="#111" stroke-width="4"/><path d="M-70,6 L30,8" stroke="#E5383B" stroke-width="5"/></g>`;
  if(o.press!=null){ s+=`<text x="${w-10}" y="24" text-anchor="end" font-size="15" font-weight="800" fill="#9FD6FF">PRESSURE</text><rect x="${w-26}" y="34" width="14" height="60" rx="7" fill="#3a3744"/><rect x="${w-26}" y="${34+60*(1-o.press)}" width="14" height="${60*o.press}" rx="7" fill="${o.press>0.5?'#3FB27F':'#F6C945'}"/>`; }
  return s; }
// HAND CAM: side view of the console; lever up amount u 0..1, hand grips the end
function handCam(u,o={}){ const w=260,h=200; let s=`<rect width="${w}" height="${h}" rx="0" fill="#3b3644"/><rect x="0" y="150" width="${w}" height="50" fill="#24222A"/><path d="M0,150 L${w},150" stroke="#111" stroke-width="3"/>`;
  s+=`<rect x="150" y="128" width="90" height="26" rx="8" fill="#2a2730" stroke="#111" stroke-width="3"/>`;
  if(o.teeth){ for(let i=0;i<7;i++){ const a=(-8-i*6)*Math.PI/180; const r=46; s+=`<circle cx="${200-Math.cos(a)*r}" cy="${140+Math.sin(a)*r}" r="3" fill="#9AA7B4"/>`; } }
  const ang=mix(8,52,u); const px=200, py=140; const L_=140; const ex=px-Math.cos(ang*Math.PI/180)*L_, ey=py-Math.sin(ang*Math.PI/180)*L_;
  s+=`<path d="M${px},${py} L${ex},${ey}" stroke="#2a2730" stroke-width="26" stroke-linecap="round"/><path d="M${px},${py} L${ex},${ey}" stroke="#6B6F7C" stroke-width="16" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="12" fill="#9AA7B4" stroke="#111" stroke-width="3"/>`;
  const gx=mix(px,ex,0.82), gy=mix(py,ey,0.82);
  s+=`<rect x="${ex-4}" y="${ey-10}" width="14" height="20" rx="5" fill="#E5383B" transform="rotate(${-ang},${ex},${ey})"/>`;
  if(o.hand!==false){ s+=`<path d="M${gx-60},-40 Q${gx-70},${gy-60} ${gx-8},${gy-14}" stroke="${HERO.top}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M${gx-60},-40 Q${gx-70},${gy-60} ${gx-8},${gy-14}" stroke="#111" stroke-width="3" fill="none" opacity=".4"/>`;
    s+=`<g transform="translate(${gx},${gy}) rotate(${-ang})"><rect x="-26" y="-20" width="52" height="40" rx="16" fill="${HERO.skin}" stroke="#111" stroke-width="4"/><path d="M-12,-20 L-12,4 M2,-20 L2,4 M16,-20 L16,4" stroke="#a8724e" stroke-width="3"/></g>`; }
  if(o.arrow) s+=`<path d="M40,150 L40,70" stroke="#F6C945" stroke-width="8" stroke-linecap="round" opacity="${o.arrow}"/><path d="M26,84 L40,62 L54,84Z" fill="#F6C945" opacity="${o.arrow}"/>`;
  return s; }
// GEAR CAM: knob path in an H pattern; gp = gear position (float, 4 -> 2)
function gearCam(gp){ const w=260,h=200; let s=`<rect width="${w}" height="${h}" fill="#34323c"/><rect x="34" y="34" width="192" height="150" rx="20" fill="#24222A" stroke="#111" stroke-width="3"/>`;
  const pos={1:[80,70],2:[80,150],3:[130,70],4:[130,150],5:[180,70]};
  s+=`<path d="M80,70 L80,150 M130,70 L130,150 M180,70 L180,110 M80,110 L180,110" stroke="#4a4752" stroke-width="10" stroke-linecap="round"/>`;
  [1,2,3,4,5].forEach(n=>{ const [x,y]=pos[n]; s+=`<text x="${x+(n===5?0:0)}" y="${y<100?y-14:y+28}" text-anchor="middle" font-size="20" font-weight="800" fill="${Math.round(gp)===n?'#F6C945':'#8a8590'}">${n}</text>`; });
  const K_=[[4,[130,150]],[3.5,[130,110]],[3,[130,70]],[2.6,[130,110]],[2.3,[80,110]],[2,[80,150]]];
  let p=K_[0][1]; for(let i=0;i<K_.length-1;i++){ const [g0,p0]=K_[i],[g1,p1]=K_[i+1]; if(gp<=g0&&gp>=g1){ const k=(g0-gp)/(g0-g1); p=lerp2(p0,p1,k); } } if(gp<2) p=[80,150];
  // hand from the top-right holds the knob from the side; knob stays visible
  s+=`<path d="M${w+30},-20 Q${p[0]+80},${p[1]-60} ${p[0]+24},${p[1]-6}" stroke="${HERO.top}" stroke-width="28" fill="none" stroke-linecap="round"/><ellipse cx="${p[0]+22}" cy="${p[1]-2}" rx="20" ry="16" fill="${HERO.skin}" stroke="#111" stroke-width="4"/>`;
  s+=`<circle cx="${p[0]}" cy="${p[1]}" r="20" fill="#2a2730" stroke="#C9CCD6" stroke-width="5"/><circle cx="${p[0]-6}" cy="${p[1]-6}" r="5" fill="#fff" opacity=".4"/>`;
  return s; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-280" y="-96" width="560" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">NO BRAKES. NOW WHAT?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-256" y="${yy-24}" width="512" height="48" rx="14" fill="#F1ECE6"/><rect x="-256" y="${yy-24}" width="${512*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-238" y="${yy+10}" font-size="26" font-weight="800" fill="#2a2018">${txt}</text><text x="242" y="${yy+10}" text-anchor="end" font-size="26" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-250,${yy} L${-250+500*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(272,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,'YANK THE HANDBRAKE',0.78,st.cross||0,0)+row(56,'PUMP + GEAR DOWN',0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018'){ if(sc<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-txt.length*9.5-18}" y="-62" width="${txt.length*19+36}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="-31" text-anchor="middle" font-size="27" font-weight="800" fill="${fg}">${txt}</text><path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/></g>`; }
// ---------- DRONE CAM (top-down) ----------
function carTop(x,y,yaw,sc=1){ return `<g transform="translate(${x},${y}) rotate(${yaw}) scale(${sc})"><rect x="-206" y="-96" width="36" height="22" rx="6" fill="#24222A"/><rect x="-206" y="74" width="36" height="22" rx="6" fill="#24222A"/><rect x="128" y="-96" width="36" height="22" rx="6" fill="#24222A"/><rect x="128" y="74" width="36" height="22" rx="6" fill="#24222A"/>
  <rect x="-222" y="-86" width="444" height="172" rx="46" fill="#E5484D" stroke="${OL}" stroke-width="6"/><path d="M80,-70 Q120,0 80,70 L30,62 Q52,0 30,-62Z" fill="#2E3A4C"/><path d="M-150,-62 Q-176,0 -150,62 L-114,56 Q-130,0 -114,-56Z" fill="#2E3A4C"/><rect x="-104" y="-62" width="128" height="124" rx="20" fill="#C93C41"/><rect x="-60" y="-34" width="56" height="68" rx="12" fill="#2E3A4C"/><circle cx="-32" cy="0" r="22" fill="${HERO.hair}"/>
  <rect x="204" y="-72" width="14" height="30" rx="5" fill="#FFF2B8"/><rect x="204" y="42" width="14" height="30" rx="5" fill="#FFF2B8"/><rect x="-220" y="-72" width="10" height="28" rx="4" fill="#E33"/><rect x="-220" y="44" width="10" height="28" rx="4" fill="#E33"/></g>`; }
function vanTop(x,y){ return `<g transform="translate(${x},${y})"><rect x="-262" y="-104" width="530" height="208" rx="26" fill="#F1F1F4" stroke="${OL}" stroke-width="6"/><rect x="-240" y="-84" width="380" height="168" rx="12" fill="#E2E4EA"/><text x="-50" y="12" text-anchor="middle" font-size="44" font-weight="800" fill="#3E6FC0">FAST BOX</text><path d="M160,-84 Q210,0 160,84 L212,80 Q240,0 212,-80Z" fill="#2E3A4C"/><rect x="-268" y="-80" width="10" height="36" rx="4" fill="#FF4B3E"/><rect x="-268" y="44" width="10" height="36" rx="4" fill="#FF4B3E"/><circle cx="-262" cy="-62" r="26" fill="#FF4B3E" opacity=".3"/><circle cx="-262" cy="62" r="26" fill="#FF4B3E" opacity=".3"/></g>`; }
function droneWorld(){ let s=''; const x0=CAM.x-2600, x1=CAM.x+2600, X0=XL+60; // our lane centre y=0
  s+=`<rect x="${x0}" y="-1400" width="5200" height="2800" fill="#9CB98A"/>`;
  // building roofs top + bottom (gap for cross street)
  for(let x=Math.floor(x0/300)*300;x<x1;x+=300){ if(x>X0-100&&x<X0+620) continue; const c=['#C9A27E','#B0846A','#A3B7C9','#C6B4A0'][((Math.round(x/300))%4+4)%4];
    s+=`<rect x="${x+10}" y="-620" width="270" height="300" fill="${c}" stroke="${OL}" stroke-width="4"/><rect x="${x+50}" y="-560" width="60" height="40" fill="#8A8F9E"/><rect x="${x+10}" y="330" width="270" height="300" fill="${c}" stroke="${OL}" stroke-width="4"/><circle cx="${x+200}" cy="420" r="18" fill="#8A8F9E"/>`; }
  // sidewalks
  s+=`<rect x="${x0}" y="-320" width="5200" height="110" fill="#CFC8BC"/><rect x="${x0}" y="100" width="5200" height="230" fill="#CFC8BC"/>`;
  // road (2 lanes) + cross street
  s+=`<rect x="${x0}" y="-210" width="5200" height="310" fill="#5B5F6B"/><rect x="${X0+170}" y="-1400" width="380" height="2800" fill="#5B5F6B"/>`;
  for(let x=Math.floor(x0/160)*160;x<x1;x+=160){ if(x>X0-20&&x<X0+560) continue; s+=`<rect x="${x}" y="-58" width="86" height="8" fill="#F6E05E"/>`; }
  // stop line + zebra
  s+=`<rect x="${XL-26}" y="-50" width="14" height="150" fill="#F4F1EC"/>`;
  for(let k=0;k<9;k++) s+=`<rect x="${X0}" y="${-200+k*34}" width="130" height="20" fill="#F4F1EC" opacity=".9"/>`;
  // trees (top view) + lamp heads
  for(let x=Math.floor(x0/640)*640;x<x1;x+=640){ if(Math.abs(x+170-X0-300)<420) continue; s+=`<circle cx="${x+170}" cy="200" r="72" fill="#3E8A55" stroke="${OL}" stroke-width="4"/><circle cx="${x+150}" cy="180" r="26" fill="#fff" opacity=".12"/><circle cx="${x+470}" cy="-266" r="62" fill="#4E9A5B" stroke="${OL}" stroke-width="4"/>`; }
  // traffic light heads (top view) + pedestrian on the zebra corner
  s+=`<rect x="${XL-30}" y="122" width="40" height="70" rx="10" fill="#2a2730"/><circle cx="${XL-10}" cy="140" r="12" fill="#FF4B3E"/><circle cx="${XL-10}" cy="140" r="34" fill="#FF4B3E" opacity=".25"/>`;
  s+=`<g transform="translate(${X0+230},170)"><ellipse rx="30" ry="22" fill="#F6C945" stroke="${OL}" stroke-width="3"/><circle r="17" fill="#3a2418" stroke="${OL}" stroke-width="3"/></g>`;
  // a car waiting on the cross street (top lane going down)
  s+=g(`translate(${X0+440},-560) rotate(90)`,`<rect x="-180" y="-74" width="360" height="148" rx="40" fill="#5EC8FF" stroke="${OL}" stroke-width="5"/><path d="M60,-60 Q96,0 60,60 L20,52 Q38,0 20,-52Z" fill="#2E3A4C"/>`);
  return s; }
// pose of the hero car in the drone view
function dronePose(t){ const a=DRONE(), b=P_('n3.1'), f=FZ(); const tt=Math.min(t,f);
  const yaw=kval(tt,[[a-1,0],[a+0.55,-24],[b+0.1,-78],[b+0.7,-150],[f,-196]]);
  const y=kval(tt,[[a-1,0],[a+0.6,-14],[b+0.4,-52],[f,-70]]);
  return {x:carX(tt),y,yaw}; }
function skidTrail(t){ const a=LOCK(), f=FZ(); const tt=Math.min(t,f); if(tt<=a) return ''; let pL='',pR='';
  for(let i=0;i<=40;i++){ const tau=mix(a,tt,i/40); const p=dronePose(tau); const r=p.yaw*Math.PI/180; const lx=-188, ly=85;
    const wx1=p.x+Math.cos(r)*lx-Math.sin(r)*ly, wy1=p.y+Math.sin(r)*lx+Math.cos(r)*ly, wx2=p.x+Math.cos(r)*lx+Math.sin(r)*ly, wy2=p.y+Math.sin(r)*lx-Math.cos(r)*ly;
    pL+=`${i?'L':'M'}${wx1},${wy1} `; pR+=`${i?'L':'M'}${wx2},${wy2} `; }
  return `<path d="${pL}" stroke="#1e1d24" stroke-width="18" fill="none" opacity=".55" stroke-linecap="round"/><path d="${pR}" stroke="#1e1d24" stroke-width="18" fill="none" opacity=".55" stroke-linecap="round"/>`; }
function droneSmoke(t,p){ let s=''; const r=p.yaw*Math.PI/180; for(let i=0;i<10;i++){ const q=((T*1.5+i/10)%1); const lx=-200-q*120, ly=(i%2?1:-1)*(80+q*50); const x=p.x+Math.cos(r)*lx-Math.sin(r)*ly, y=p.y+Math.sin(r)*lx+Math.cos(r)*ly; s+=`<circle cx="${x}" cy="${y}" r="${30+q*70}" fill="#EEEAF2" opacity="${(1-q)*0.6}"/>`; } return s; }
// ---------- BAD PATH ----------
function heroBadFace(t){ const k={n11:P_('n1.1'),n12:P_('n1.2'),h10:P_('h1.0'),h11:P_('h1.1'),h12:P_('h1.2'),n20:P_('n2.0')};
  let h={face:'neutral',lookX:7};
  if(t<k.n11) h={face:'bored',lookX:7};
  else if(t<k.n12) h={face:'neutral',lookX:8,lookY:2};
  else if(t<k.h10) h={face:'shock',lookX:6,lookY:6,dy:-3};
  else if(t<k.h11) h={face:'shock',lookX:7,tilt:Math.sin(t*9)*4,sweat:true};
  else if(t<k.h12) h={face:'panic',lookX:6,handsUp:true,tilt:Math.sin(t*14)*6,sweat:true};
  else if(t<YANK()) h={face:'yell',lookX:-4,lookY:6,oneHand:true,handDY:20,sweat:true};
  else h={face:'panic',lookX:5,oneHand:true,handDY:20,sweat:true,tilt:Math.sin(t*20)*3};
  return h; }
function badPath(t){ let panel='', over='', shake=0; const n10=P_('n1.0'), n11=P_('n1.1'), n12=P_('n1.2'), h10=P_('h1.0'), h11=P_('h1.1'), h12=P_('h1.2'), n20=P_('n2.0'), n21=P_('n2.1'), n22=P_('n2.2'), n30=P_('n3.0'), n31=P_('n3.1'), n32=P_('n3.2');
  if(!XV) setWorld();
  const cx=carX(t), v=vBad(t), kmh=v/PXM*3.6; const Y=YANK(), LK=LOCK();
  const dist=(XL-(cx+222))/PXM;
  if(t<DRONE()){
    // camera: establishing on the red light + van, whip-pan to the car, then follow / zoom to window / zoom to rear wheel
    const est=[0.8,XV+90,190], fol=[1.0,cx+40,300];
    let cv;
    if(t<0.7) cv=[mix(est[0],0.84,t/0.7),est[1]-40*t,est[2]];
    else if(t<1.15){ const e=E(t,0.7,1.15); cv=[mix(0.84,1.0,e),mix(XV+62,cx+40,e),mix(190,300,e)]; }
    else { cv=fol.slice();
      const z1=E(t,h10-0.3,h10+0.25)*(1-E(t,h12+0.2,n20+0.1)); cv=[mix(cv[0],1.7,z1),mix(cv[1],cx+60,z1),mix(cv[2],FY-205,z1)];
      const z2=E(t,n22-0.25,n22+0.25)*(1-E(t,n30-0.4,n30)); cv=[mix(cv[0],1.45,z2),mix(cv[1],cx-60,z2),mix(cv[2],FY-120,z2)];
      const z3=E(t,n20-0.1,n20+0.3)*(1-z2); cv=[mix(cv[0],1.18,z3*(1-z1)),cv[1],cv[2]]; }
    CAM={s:cv[0],x:cv[1],y:cv[2]};
    panel+=sideWorld();
    panel+=van(XV);
    // skid streak behind the locked rear wheel
    if(t>=LK){ const xr0=carX(LK)-140, xr1=cx-140; panel+=`<path d="M${xr0},${FY-3} L${xr1},${FY-3}" stroke="#1e1d24" stroke-width="12" opacity=".55" stroke-linecap="round"/>`; }
    const angF=cx/46, angR=(t<LK?cx:carX(LK))/46;
    const pit=t>=Y? -2.2*E(t,Y,Y+0.25)+Math.sin(t*30)*0.5*(t>=LK?1:0):0;
    panel+=carSide({x:cx,angF,angR,pitch:pit,bump:Math.abs(Math.sin(t*7))*1.5,hero:heroBadFace(t),steer:t>=LK?Math.sin(t*9)*20:0});
    if(t>=LK) panel+=tyreSmoke(cx-150,FY-30,E(t,LK,LK+0.4),0.3);
    if(t>=Y&&t<Y+0.12) shake=4;
    panel=panel; // world
    // overlays
    if(t>0.7&&t<1.25) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.18*Math.sin(Math.PI*L(t,0.7,1.25))}"/>`;
    if(t<0.95) over+=badge(SX(XL)-150,SY(FY-460),'RED LIGHT ▶',{sc:(t<0.05?1:popS(t,0))*(1-A(t,0.7,0.95)),fs:30,bg:'#FF4B3E',fg:'#fff',rot:-3});
    over+=speedLines(t>1.1&&t<DRONE()?0.6:0);
    over+=speedGauge(kmh,t<0.05?1:popS(t,0),t>=n12);
    over+=distStrip(dist,(t<0.05?1:popS(t,0.05))*(1-A(t,h10-0.3,h10-0.05)+A(t,n20-0.3,n20)));
    // foot cam (n1.1 -> h1.1), hand cam (n2.0 -> n2.2)
    const pd=t<n11? 0 : t<n12? mix(0,0.42,E(t,n11,n11+0.35))+0.02*Math.sin(t*20)*(t>n11+0.35?1:0) : mix(0.44,1,E(t,n12+0.15,n12+0.55));
    const fk=popS(t,0.25)*(1-A(t,h11-0.1,h11+0.15));
    if(t<h11+0.2) over+=insetFrame(30,112,260,200,'FOOT CAM',fk,footCam(pd,{floor:A(t,n12+0.4,n12+0.7)}));
    if(t>=n12+0.5&&t<h11+0.2) over+=badge(160,334,'BRAKES: 0%',{sc:popS(t,n12+0.55)*fk,fs:28,bg:'#E5383B',fg:'#fff',rot:-3});
    if(t>=n20-0.25&&t<n22+0.4){ const hk=popS(t,n20-0.2)*(1-A(t,n22+0.1,n22+0.4)); const u=t<n21? mix(0,0.12,E(t,n20+0.3,n21)) : mix(0.12,1,E(t,n21,n21+0.18));
      over+=insetFrame(30,112,260,200,'HAND CAM',hk,handCam(u)); if(t>=n21) over+=badge(160,334,'YANK!',{sc:popS(t,n21+0.05)*hk,fs:34,bg:'#F6C945',rot:-4}); }
    // poll during the panic
    if(t>=h10-0.1&&t<n20){ const pk=popS(t,h10-0.05)*(1-A(t,n20-0.3,n20)); over+=poll(660,120,0.7*pk,{fill:A(t,h10,h10+1.2)}); }
    // locked / rolling labels on the wheels
    if(t>=LK-0.05&&t<DRONE()){ const lk=popS(t,LK); over+=arrowLbl(SX(cx-140),SY(FY-100),'LOCKED',lk,'#E5383B','#fff'); over+=arrowLbl(SX(cx+142),SY(FY-100),'ROLLING',popS(t,LK+0.25),'#3FB27F','#fff'); }
  } else {
    // ---- DRONE CAM
    const p=dronePose(t); const f=FZ();
    const vx=(p.x+XV)/2-60;
    CAM={s:kval(t,[[DRONE(),0.62],[f,0.58]]),x:kval(t,[[DRONE(),p.x+300],[f,vx]]),y:-70};
    panel+=droneWorld()+skidTrail(t)+vanTop(XV,0)+droneSmoke(t,p)+carTop(p.x,p.y,p.yaw);
    over+=`<g><rect x="760" y="20" width="290" height="44" rx="12" fill="#00000088"/><circle cx="784" cy="42" r="9" fill="#FF4B3E" opacity="${0.5+0.5*Math.sin(T*9)}"/><text x="802" y="51" font-size="25" font-weight="800" fill="#fff">DRONE CAM</text></g>`;
    over+=`<path d="M30,120 L30,90 L60,90 M1050,120 L1050,90 L1020,90 M30,488 L30,518 L60,518 M1050,488 L1050,518 L1020,518" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>`;
    if(t<DRONE()+0.18) over+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,DRONE(),DRONE()+0.18)}"/>`;
    over+=speedGauge(vBad(t)/PXM*3.6,1,true);
    if(t>=n31-0.1&&t<f) over+=badge(SX(p.x),SY(p.y)-140,'SPIN!',{sc:popS(t,n31),fs:40,bg:'#fff',rot:-6});
    if(t>=n30+0.2) over+=arrowLbl(SX(XV-120),SY(-110),'STOPPED VAN',popS(t,n30+0.25)*(1-A(t,n32-0.2,n32)),'#fff');
    if(t>=n32) over+=badge(560,548,'BAD IDEA',{sc:popS(t,n32+0.02),bg:'#E5383B',fg:'#fff',fs:46,rot:-3});
  }
  return {panel,over,shake}; }
// ---------- PAUSE DIAGRAM ----------
function bigWheel(x,y,r,ang,o={}){ let sp=''; for(let k=0;k<6;k++){ const a=ang+k*Math.PI/3; sp+=`<path d="M0,0 L${Math.cos(a)*r*0.55},${Math.sin(a)*r*0.55}" stroke="#8A8F9E" stroke-width="${r*0.12}" stroke-linecap="round"/>`; }
  return `<g transform="translate(${x},${y})"><circle r="${r}" fill="#24222A" stroke="#fff" stroke-width="5"/><circle r="${r*0.62}" fill="#D7DBE3" stroke="#2a2018" stroke-width="4"/>${sp}<circle r="${r*0.12}" fill="#5B5F6B"/>${o.lock?`<rect x="${-r*0.75}" y="${-r*0.12}" width="${r*1.5}" height="${r*0.24}" rx="6" fill="#E5383B" opacity=".9" transform="rotate(30)"/>`:''}</g>`; }
function steeringWheel(x,y,r,rot){ return `<g transform="translate(${x},${y}) rotate(${rot})"><circle r="${r}" fill="none" stroke="#F4F1EC" stroke-width="${r*0.18}"/><circle r="${r*0.22}" fill="#F4F1EC"/><path d="M${-r},0 L${r},0 M0,0 L0,${r}" stroke="#F4F1EC" stroke-width="${r*0.14}"/></g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), lk=P_('m1.2'), sl=P_('m1.3'), st=P_('m1.4'), rw=P_('m1.5'); let s='';
  s+=`<g clip-path="url(#pdc)" opacity="${A(t,a-0.45,a-0.05)}">`;
  // part A: lever yanked -> cable -> back wheel locks
  const pa=1-A(t,sl-0.25,sl+0.05);
  if(pa>0.01){ s+=`<g opacity="${pa}">`;
    s+=badge(705,52,'HANDBRAKE = BACK WHEELS',{sc:popS(t,a),fs:27,bg:'#fff'});
    const u=E(t,a+0.3,a+0.6);
    s+=`<g transform="translate(420,150) scale(.95)"><clipPath id="pdh"><rect width="260" height="200" rx="18"/></clipPath><g clip-path="url(#pdh)">${handCam(u,{arrow:1-u})}</g><rect width="260" height="200" rx="18" fill="none" stroke="#fff" stroke-width="4"/></g>`;
    const ck=A(t,a+0.5,lk); s+=`<path d="M612,292 Q720,${430} ${mix(640,880,ck)},${mix(330,330,ck)}" stroke="#F6C945" stroke-width="7" stroke-dasharray="14 10" fill="none" opacity="${ck>0?1:0}"/>`;
    const lockK=t>=lk?1:0; const ang=lockK? 0.6 : T*9;
    s+=bigWheel(890,330,92,ang,{lock:lockK&&((T*3)%1<0.7)});
    if(t>=lk) s+=badge(890,470,'LOCKED',{sc:popS(t,lk+0.05),fs:34,bg:'#E5383B',fg:'#fff',rot:-3});
    if(t<lk) s+=`<path d="M820,220 A110,110 0 0 1 980,240" stroke="#3FB27F" stroke-width="7" fill="none"/><path d="M970,226 L986,244 L962,250Z" fill="#3FB27F"/>`;
    s+=`</g>`; }
  // part B: rolling wheel = grip (steer) vs locked wheel = slide (no steer)
  if(t>=sl-0.25){ const pb=A(t,sl-0.25,sl+0.1); s+=`<g opacity="${pb}">`;
    s+=badge(705,52,'LOCKED WHEELS SLIDE',{sc:popS(t,sl-0.1),fs:30,bg:'#E5383B',fg:'#fff'});
    s+=`<path d="M380,300 L1060,300" stroke="#8A8F9E" stroke-width="6"/><path d="M380,520 L1060,520" stroke="#8A8F9E" stroke-width="6"/>`;
    const ph=(T*0.45)%1;
    // rolling wheel (top row): moves and rotates, green
    const x1=mix(420,1000,ph); s+=bigWheel(x1,236,62,x1/62)+`<text x="400" y="140" font-size="28" font-weight="800" fill="#3FB27F">ROLLING = GRIP ✓</text>`;
    // locked wheel (bottom row): slides with skid streak + smoke
    const x2=mix(420,1000,ph); s+=`<path d="M420,516 L${x2},516" stroke="#1e1d24" stroke-width="12" opacity=".7"/>`+bigWheel(x2,456,62,0.6,{lock:true})+`<text x="400" y="360" font-size="28" font-weight="800" fill="#FF6B5E">LOCKED = SLIDE</text>`;
    for(let i=0;i<4;i++){ const q=(T*1.6+i/4)%1; s+=`<circle cx="${x2-40-q*90}" cy="${500-q*40}" r="${14+q*26}" fill="#EEEAF2" opacity="${(1-q)*0.6}"/>`; }
    if(t>=st-0.05){ const sk=popS(t,st); s+=`<g transform="translate(960,420) scale(${sk})"><circle r="70" fill="#141218" stroke="#fff" stroke-width="4"/>${steeringWheel(0,0,46,Math.sin(T*8)*45)}<path d="M-56,-56 L56,56" stroke="#E5383B" stroke-width="10" stroke-linecap="round"/></g>`+badge(960,540,"CAN'T STEER",{sc:popS(t,st+0.1),fs:28,bg:'#E5383B',fg:'#fff',rot:-3}); }
    s+=`</g>`; }
  s+=`</g>`;
  if(t>=rw-0.2) s+=poll(712,500,0.5*popS(t,rw-0.2),{cross:A(t,rw,rw+0.35),ok:popS(t,rw+0.3)});
  return s; }
// ---------- RIGHT MOVE ----------
let RT=null;
function vGood(t){ const N4=CLIP('n4').start; return kval(t,[[N4,V0],[P_('n4.1'),V0],[P_('h2.0'),395],[P_('h2.2'),370],[P_('n5.0'),325],[P_('n5.1'),295],[PE('n5.2'),175],[PE('n5.3'),70],[PE('n5.4')-0.05,0]]); }
const GOODX0=()=>carX(1.4);
function goodX(t){ const N4=CLIP('n4').start; if(!RT){ RT=[]; let x=0; for(let i=0;i<=Math.ceil(16/DT);i++){ RT.push(x); x+=vGood(N4+(i+0.5)*DT)*DT; } }
  const f=clamp(t-N4,0,16)/DT, i=Math.floor(f); const raw=mix(RT[i],RT[Math.min(RT.length-1,i+1)],f-i); const tot=RT[RT.length-1];
  const target=(XV-262-235-520)-GOODX0(); return GOODX0()+raw*(target/tot); }
function goodMove(t){ let panel='', over=''; if(!XV) setWorld();
  const N4=CLIP('n4').start, a1=P_('n4.1'), a2=P_('n4.2'), h0=P_('h2.0'), h1=P_('h2.1'), h2=P_('h2.2'), h2e=PE('h2.2'), z0=P_('n5.0'), z1=P_('n5.1'), z2=P_('n5.2'), z2e=PE('n5.2'), z3=P_('n5.3'), z4=P_('n5.4'), z4e=PE('n5.4');
  const cx=goodX(t), v=vGood(t), kmh=v/PXM*3.6; const stopped=t>=z4e-0.05;
  const wide=E(t,z3,z4e+0.3);
  CAM={s:mix(1.0,0.56,wide),x:mix(cx-70,cx+286,wide),y:mix(300,250,wide)};
  panel+=sideWorld()+van(XV);
  let h={face:'serious',lookX:7,oneHand:false};
  if(t<a1) h={face:'scared',lookX:7,sweat:true};
  else if(t<h2) h={face:'serious',lookX:6,lookY:5,dy:Math.sin(t*18)*2};
  else if(t<z0) h={face:'serious',lookX:-2,lookY:6,oneHand:true,handDX:-40,handDY:30};
  else if(t<z1) h={face:'serious',lookX:4};
  else if(t<z3) h={face:'serious',lookX:-3,lookY:6,oneHand:true,handDY:20};
  else if(!stopped) h={face:'neutral',lookX:7};
  else h={face:'happy',lookX:6};
  const pumpA=a1-0.05, pumpB=h2-0.1; let pd=0, pr=0;
  if(t>=pumpA&&t<pumpB+0.3){ const q=(t-pumpA)/0.42; pd=0.5-0.5*Math.cos(Math.min(q,Math.floor((pumpB-pumpA)/0.42)+0.0)*Math.PI*2); pd=pd*mix(0.85,0.55,A(t,pumpA,pumpB)); pr=A(t,pumpA,pumpB)*0.8; }
  const BRK=clamp((pd-0.2)*2.5);
  const pit=-1.4*BRK;
  panel+=carSide({x:cx,angF:cx/46,angR:cx/46,pitch:pit,brake:BRK,bump:stopped?0:Math.abs(Math.sin(t*7))*1.2,hz:t>=z0+0.3,hero:h});
  // overlays
  over+=speedGauge(kmh,popS(t,N4),false);
  over+=distStrip((XL-(cx+222))/PXM,popS(t,N4+0.05));
  over+=speedLines(v>300?0.5:0);
  // foot cam: pumping
  const fk=popS(t,N4+0.1)*(1-A(t,pumpB,pumpB+0.25));
  if(t<pumpB+0.3) over+=insetFrame(30,112,260,200,'FOOT CAM',fk,footCam(pd,{press:pr}));
  if(t>=a1&&t<pumpB+0.2) over+=badge(160,334,'PUMP! PUMP!',{sc:popS(t,a1+0.05)*fk,fs:28,bg:'#3FB27F',fg:'#fff',rot:-3});
  // gear cam
  if(t>=pumpB-0.05&&t<z0+0.05){ const gk=popS(t,pumpB)*(1-A(t,z0-0.25,z0+0.05)); const gp=mix(4,2,E(t,h2-0.05,h2e+0.05)); over+=insetFrame(30,112,260,200,'GEAR',gk,gearCam(gp)); over+=badge(160,334,`GEAR ${Math.round(gp)}`,{sc:gk*popS(t,h2),fs:30,bg:'#F6C945',rot:-3}); }
  // hazard button
  if(t>=z0-0.05&&t<z1+0.2){ const zk=popS(t,z0)*(1-A(t,z1-0.1,z1+0.2)); const on=t>=z0+0.3&&((T*1.6)%1<0.5);
    over+=`<g transform="translate(160,212) scale(${zk})"><rect x="-110" y="-90" width="220" height="180" rx="22" fill="#34323c" stroke="#fff" stroke-width="5"/><circle r="56" fill="${on?'#E5383B':'#8E2A2D'}" stroke="#111" stroke-width="5" transform="scale(${t>=z0+0.25&&t<z0+0.4?0.9:1})"/><path d="M0,-30 L28,20 L-28,20Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></g>`+badge(160,334,'HAZARD LIGHTS',{sc:zk,fs:26,bg:'#FFB020',rot:-3}); }
  // hand cam: handbrake up bit by bit
  if(t>=z1-0.1&&t<z3+0.3){ const hk=popS(t,z1-0.05)*(1-A(t,z3,z3+0.3)); const steps=[z1+0.5,z1+1.2,z2,z2+0.4]; let u=0; steps.forEach((s0,i)=>{ u+=0.2*E(t,s0,s0+0.18); });
    over+=insetFrame(30,112,260,200,'HAND CAM',hk,handCam(u,{teeth:true})); over+=badge(160,334,'SLOWLY...',{sc:hk*popS(t,z1+0.2),fs:30,bg:'#5EC8FF',rot:-3});
    steps.forEach((s0)=>{ if(t>=s0&&t<s0+0.35) over+=badge(250,150,'CLICK',{sc:popS(t,s0)*(1-A(t,s0+0.2,s0+0.35)),fs:22,bg:'#fff',rot:8}); }); }
  if(stopped){ over+=arrowLbl(SX(cx),SY(FY-280),'STOPPED ✓',popS(t,z4e-0.05),'#3FB27F','#fff');
    const gx0=SX(cx+222), gx1=SX(XV-262); const gy=SY(FY+40); over+=`<g opacity="${A(t,z4e,z4e+0.3)}"><path d="M${gx0+6},${gy} L${gx1-6},${gy}" stroke="#3FB27F" stroke-width="6" stroke-dasharray="12 8"/><path d="M${gx0},${gy-14} L${gx0},${gy+14} M${gx1},${gy-14} L${gx1},${gy+14}" stroke="#3FB27F" stroke-width="6"/></g>`+badge((gx0+gx1)/2,gy+36,'SAFE GAP',{sc:popS(t,z4e+0.1),fs:24,bg:'#3FB27F',fg:'#fff'}); }
  return {panel,over}; }
// ---------- PUNCHLINE: the PANIC button ----------
function punch(t){ let s=''; const m0=P_('m2.0'), m0e=PE('m2.0'), m1=P_('m2.1'), m1e=PE('m2.1'), st=CLIP('m2').start;
  // interior close-up from the back seat: windshield (stopped van ahead), dashboard, front seats, console + handbrake
  s+=`<rect width="1080" height="608" fill="#3b3644"/><path d="M90,30 L990,30 L1040,200 L40,200Z" fill="url(#citySky)" stroke="#111" stroke-width="6"/>`;
  s+=`<rect x="44" y="150" width="992" height="50" fill="#5B5F6B"/><g transform="translate(540,150)"><rect x="-130" y="-110" width="260" height="120" rx="10" fill="#F1F1F4" stroke="#111" stroke-width="4"/><rect x="-120" y="-20" width="24" height="16" fill="#FF4B3E"/><rect x="96" y="-20" width="24" height="16" fill="#FF4B3E"/><text x="0" y="-48" text-anchor="middle" font-size="30" font-weight="800" fill="#3E6FC0">FAST BOX</text><circle cx="-80" cy="14" r="18" fill="#24222A"/><circle cx="80" cy="14" r="18" fill="#24222A"/></g>`;
  s+=`<path d="M0,200 L1080,200 L1080,262 L0,262Z" fill="#24222A"/><rect x="380" y="214" width="320" height="34" rx="10" fill="#34323c"/><circle cx="540" cy="231" r="12" fill="#8E2A2D"/>`;
  s+=`<path d="M110,608 L140,330 Q150,272 230,272 L370,272 Q430,272 436,330 L466,608Z" fill="#5B4A7A" stroke="#111" stroke-width="5"/><rect x="200" y="236" width="170" height="60" rx="22" fill="#6A5A8A" stroke="#111" stroke-width="4"/><path d="M714,608 L744,330 Q754,272 834,272 L974,272 Q1034,272 1040,330 L1070,608Z" fill="#5B4A7A" stroke="#111" stroke-width="5"/><rect x="804" y="236" width="170" height="60" rx="22" fill="#6A5A8A" stroke="#111" stroke-width="4"/>`;
  s+=`<g transform="translate(889,226)"><circle cx="-34" cy="8" r="9" fill="${HERO.skin}" stroke="#111" stroke-width="3"/><circle cx="34" cy="8" r="9" fill="${HERO.skin}" stroke="#111" stroke-width="3"/><ellipse cx="0" cy="0" rx="36" ry="38" fill="${HERO.hair}" stroke="#111" stroke-width="4"/><path d="M-10,-24 q10,-8 20,0" stroke="#4a3a34" stroke-width="4" fill="none"/></g>`;
  s+=`<rect x="470" y="420" width="230" height="188" rx="20" fill="#24222A" stroke="#111" stroke-width="5"/><rect x="500" y="452" width="170" height="36" rx="10" fill="#34323c"/>`;
  // lever -> morphs into a big red PANIC button
  const morph=E(t,m0+0.55,m0+1.0)*(1-E(t,m1+0.2,m1+0.6));
  const wob=1+0.05*Math.sin(T*10)*morph;
  s+=`<g transform="translate(585,420)"><path d="M0,0 L-110,-150" stroke="#55525e" stroke-width="${44*(1-morph)+0.01}" stroke-linecap="round" opacity="${1-morph}"/><path d="M0,0 L-110,-150" stroke="#6B6F7C" stroke-width="${28*(1-morph)+0.01}" stroke-linecap="round" opacity="${1-morph}"/>`;
  if(morph>0.01) s+=`<g transform="translate(0,-40) scale(${morph*wob})"><ellipse cx="0" cy="40" rx="150" ry="44" fill="#2a2730" stroke="#111" stroke-width="6"/><path d="M-120,40 L-120,0 A120,80 0 0 1 120,0 L120,40 A120,36 0 0 1 -120,40Z" fill="#E5383B" stroke="#111" stroke-width="6"/><ellipse cx="0" cy="0" rx="120" ry="36" fill="#FF5A50" stroke="#111" stroke-width="5"/><ellipse cx="-40" cy="-8" rx="40" ry="10" fill="#fff" opacity=".5"/><text x="0" y="12" text-anchor="middle" font-size="40" font-weight="800" fill="#fff">PANIC</text></g>`;
  s+=`</g>`;
  if(morph>0.3) for(let i=0;i<8;i++){ const a=i*Math.PI/4+T*0.8; const r=200+18*Math.sin(T*6+i); s+=`<path d="M${585+Math.cos(a)*r},${340+Math.sin(a)*r*0.6} l0,-14 M${585+Math.cos(a)*r-7},${333+Math.sin(a)*r*0.6} l14,0" stroke="#FFE45C" stroke-width="4" opacity="${morph}"/>`; }
  // NOPE stamp on the button, then the label
  if(t>=m0e-0.45){ const nk=popS(t,m0e-0.4)*(1-A(t,m1+0.25,m1+0.5)); s+=stampX(585,380,95,nk)+badge(585,300,'NOT A PANIC BUTTON',{sc:nk,fs:38,bg:'#141218',fg:'#fff',rot:-6}); }
  if(t>=m1+0.45){ s+=arrowLbl(475,270,'HANDBRAKE',popS(t,m1+0.5),'#F6C945'); s+=badge(560,560,'(JUST LOOKS LIKE ONE)',{sc:popS(t,m1+0.7),fs:26,bg:'#fff'}); }
  return s; }
// ---------- TIP ----------
function tipIcon(kind){ let s='';
  if(kind==='pedal') s=`<path d="M-6,-34 L10,14" stroke="#9AA7B4" stroke-width="7" stroke-linecap="round"/><rect x="-18" y="8" width="46" height="20" rx="6" fill="#d7dbe3" transform="rotate(-18,5,18)"/><path d="M-30,-14 l-8,0 M-30,-2 l-10,0 M-30,10 l-8,0" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M26,-30 L26,-6 M18,-14 L26,-4 L34,-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(kind==='gear') s=`<path d="M-20,-24 L-20,24 M10,-24 L10,24 M-20,0 L10,0" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="24" r="12" fill="#F6C945" stroke="#2a2018" stroke-width="3"/><text x="24" y="10" font-size="22" font-weight="800" fill="#fff">↓</text>`;
  if(kind==='lever') s=`<path d="M22,26 L-18,-18" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M28,-30 q8,10 0,20 M38,-36 q12,16 0,32" stroke="#fff" stroke-width="3" fill="none"/>`;
  if(kind==='hazard') s=`<circle r="30" fill="#E5383B"/><path d="M0,-16 L16,12 L-16,12Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), p4=P_('m3.4');
  over+=badge(650,64,'NO BRAKES?',{sc:popS(t,q),fs:32,bg:'#E5383B',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.06+0.025*Math.sin(T*6):1); const fs=lines.length>2?22:25; const y0=lines.length==1?10:lines.length==2?-8:-22;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-176" y="-80" width="352" height="160" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?8:5}"/><g transform="translate(-116,0) scale(1.25)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(470,200,p1,'pedal',['PUMP THE','PEDAL FAST'],'#3FB27F',t>=p1&&t<p2);
  over+=tile(830,200,p2,'gear',['SHIFT TO A','LOWER GEAR'],'#3E6FC0',t>=p2&&t<p3);
  over+=tile(470,380,p3,'lever',['HANDBRAKE','SLOWLY,','BIT BY BIT'],'#D9682F',t>=p3&&t<p4);
  over+=tile(830,380,p4,'hazard',['HAZARDS ON,','STEER TO A SAFE,','OPEN SPACE'],'#6A4FB0',t>=p4);
  return over; }
// ---------- scene ----------
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0;
  const M1=CLIP('m1'), N4=CLIP('n4'), N5=CLIP('n5'), M2=CLIP('m2'), M3=CLIP('m3'), M4=CLIP('m4');
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0;
  const fz=FZ();
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t<fz?b.shake:0;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.5*(1-A(t,fz,fz+0.25))}"/>`; }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sl=P_('m1.3'), rw=P_('m1.5');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.9*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sl?'curious':t<rw?'serious':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o;
  }
  else if(t<rwEnd){
    const k=L(t,rwStart,rwEnd); const back=mix(fz,1.4,Math.pow(k,0.8));
    const keep=T; T=back; NOZOOM=true; const b=badPath(back); NOZOOM=false; T=keep;
    panel=b.panel; cam=CAM; gray=k<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'};
  }
  else if(t<M2.start){ const r=goodMove(t); panel=r.panel; over=r.over; cam=CAM;
    const a1=P_('n4.1'); fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:t<a1?'serious':'neutral'};
    if(t>=P_('h2.0')&&t<P_('n5.0')){ fine.mouth=0; fine.emo='happy'; fine.armR=[30,150]; fine.handR='thumb'; }
    if(t>=PE('n5.4')){ fine.emo='happy'; fine.armR=[30,150]; fine.handR='thumb'; fine.mouth=0; }
  }
  else if(t<M3.start){ panel+=punch(t); cam={s:1,x:540,y:304};
    const m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=P_('m2.0')+0.5&&t<m21){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21){ f.smile=true; f.armR=[120,-10]; f.handR='point'; }
    f.wink=t>m21e-0.25&&t<m21e+0.45; if(f.wink) f.smile=true;
    fine=f;
    if(t<M2.start+0.15) over+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,M2.start,M2.start+0.15)}"/>`;
  }
  else if(t<M4.start){
    const keep=T; const tEnd=PE('n5.4')+0.2; const r=goodMove(tEnd); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o;
  }
  else {
    const e0=M4.start-0.2;
    panel+=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/>`;
    panel+=`<g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Panic can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    cam={s:1.0,x:540,y:304};
    return {panel,cam,gray,over:mrFine(fine)+over,raw:true,shake,rot};
  }
  over=(fine?mrFine(fine):'')+over;
  return {panel,cam,gray,over,shake,rot};
}
const DEFS2=`<defs><linearGradient id="citySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB1E3"/><stop offset=".65" stop-color="#BFDDF0"/><stop offset="1" stop-color="#FCE3B8"/></linearGradient><clipPath id="pdc"><rect x="330" y="0" width="750" height="608"/></clipPath></defs>`;
function render(t){
  TREAL=t; T=t;
  const sc=scene(T);
  const c=sc.cam; const sh=sc.shake||0; const tr=`translate(${540+Math.sin(t*60)*sh},${304+Math.cos(t*53)*sh}) scale(${c.s}) rotate(${sc.rot||0}) translate(${-c.x},${-c.y})`;
  let base=g(tr,sc.panel);
  if(sc.gray) base=`<g filter="url(#gray)">${base}</g><rect width="1080" height="608" fill="url(#scan)"/>`;
  let panelInner=base+sc.over;
  const tilt=sc.gray? -0.6:0;
  let s=DEFS+DEFS2;
  s+=`<rect width="1080" height="1920" fill="#08070a"/>`;
  s+=`<g transform="translate(0,652) rotate(${tilt},540,304)"><g clip-path="url(#pc)">${panelInner}</g></g>`;
  s+=`<rect x="160" y="474" width="760" height="172" rx="12" fill="#DC273B"/>
      <text x="540" y="548" text-anchor="middle" font-size="52" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOUR BRAKES</text>
      <text x="540" y="618" text-anchor="middle" font-size="52" font-weight="800" fill="#fff" letter-spacing="-1">STOP WORKING?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
