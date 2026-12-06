// ---------- ep27: never-watered Christmas tree (daytime living room, heater, lights, cat, PET CAM danger phase, air-freshener punchline) ----------
const HERO={skin:'#E2A77E',hair:'#4A2E1E',top:'#D9902E',pants:'#2D3550',shoe:'#3A3F4A',hairStyle:'full',scarf:'#D8433C'};
const HS=0.9, FY=540, TREEX=640, DOORX=1390;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
let GOOD=0, DRY=1, LIGHTS=1, HEATX=455, GLOWN=0, FLAME=0, WATER=0, PLUG=1, DOOR=0, CRKHOT=0;
const CRK=[512,FY-78]; // the cracked spot on the light wire (lower left branch, next to the heater)
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  heat:P_('n1.1'), lights:P_('n1.2'), late:P_('h1.0'), bye:P_('h1.1'), exit:PE('h1.1')+0.05, cam:CLIP('n2').start-0.35,
  dry:P_('n2.0'), wire:P_('n2.1'), glow:P_('n2.2'), flame:PE('n2.2')-0.25, wide:PE('n2.2')+0.05, fz:PE('n2.2')+0.6 }); return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
// ================= ROOM =================
function outside(x,y,w,h){ let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#daySky)"/>`;
  // houses across the street with snowy roofs + string lights
  const hs=[[x-10,0.8,'#C9705A'],[x+70,1,'#7FA7C9'],[x+160,0.85,'#E2C27A']];
  hs.forEach(([hx,k,c],i)=>{ const hy=y+h-20, hw=90*k, hh=80*k; s+=`<rect x="${hx}" y="${hy-hh}" width="${hw}" height="${hh}" fill="${c}"/><path d="M${hx-8},${hy-hh} L${hx+hw/2},${hy-hh-40*k} L${hx+hw+8},${hy-hh}Z" fill="#8A5A4A"/><path d="M${hx-8},${hy-hh} L${hx+hw/2},${hy-hh-40*k} L${hx+hw+8},${hy-hh} L${hx+hw},${hy-hh+8} L${hx+hw/2},${hy-hh-30*k} L${hx},${hy-hh+8}Z" fill="#fff"/><rect x="${hx+hw*0.2}" y="${hy-hh*0.6}" width="${hw*0.22}" height="${hh*0.25}" fill="#FFE7A3"/><rect x="${hx+hw*0.6}" y="${hy-hh*0.6}" width="${hw*0.22}" height="${hh*0.25}" fill="#FFE7A3"/>`;
    for(let j=0;j<6;j++){ const lx=hx+j*hw/5, on=(Math.floor(T*2)+j+i)%3; s+=`<circle cx="${lx}" cy="${hy-hh+4}" r="3" fill="${['#FF5A5A','#FFD84A','#5AE07A'][on]}"/>`; } });
  s+=`<rect x="${x}" y="${y+h-22}" width="${w}" height="22" fill="#F4F8FC"/>`;
  for(let i=0;i<22;i++){ const p=((T*0.12+i*0.137)%1), sx=x+((i*53+T*14)%w), sy=y+p*h; s+=`<circle cx="${sx+Math.sin(T+i)*4}" cy="${sy}" r="${1.6+(i%3)}" fill="#fff" opacity=".9"/>`; }
  return s; }
function windowW(x,y,w,h){ let s=`<rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="6" fill="#F4EFE6" stroke="${OL}" stroke-width="4"/>`;
  s+=`<clipPath id="winc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#winc)">${outside(x,y,w,h)}</g>`;
  s+=`<path d="M${x+w/2},${y} L${x+w/2},${y+h} M${x},${y+h/2} L${x+w},${y+h/2}" stroke="#F4EFE6" stroke-width="10"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="${x-24}" y="${y+h+12}" width="${w+48}" height="14" rx="4" fill="#E9E1D3" stroke="${OL}" stroke-width="3"/>`;
  // garland over the window
  s+=`<path d="M${x-20},${y-10} Q${x+w/2},${y+30} ${x+w+20},${y-10}" stroke="#2F6B52" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<=8;i++){ const k=i/8, gx=mix(x-20,x+w+20,k), gy=y-10+40*4*k*(1-k)*0.5; s+=`<circle cx="${gx}" cy="${gy+6}" r="5" fill="${['#E5383B','#F6C945','#5EC8FF'][i%3]}" stroke="${OL}" stroke-width="2"/>`; }
  // curtains
  s+=`<path d="M${x-40},${y-24} L${x+8},${y-24} Q${x-4},${y+h/2} ${x+6},${y+h+20} L${x-40},${y+h+20}Z" fill="#B8432E" stroke="${OL}" stroke-width="4"/><path d="M${x+w+40},${y-24} L${x+w-8},${y-24} Q${x+w+4},${y+h/2} ${x+w-6},${y+h+20} L${x+w+40},${y+h+20}Z" fill="#B8432E" stroke="${OL}" stroke-width="4"/>`;
  return s; }
function frame(x,y,w,h,inner){ return `<g transform="translate(${x},${y})"><rect x="${-w/2-8}" y="${-h/2-8}" width="${w+16}" height="${h+16}" rx="4" fill="#8A5A3A" stroke="${OL}" stroke-width="3"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#F4EFE6"/>${inner}</g>`; }
function wallClock(x,y,hr,mn){ const ha=(hr%12+mn/60)*30, ma=mn*6; return `<g transform="translate(${x},${y})"><circle r="40" fill="#FFFDF8" stroke="${OL}" stroke-width="5"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M0,-32 L0,-${i%3?28:24}" transform="rotate(${i*30})" stroke="${OL}" stroke-width="${i%3?2:4}"/>`).join('')}<path d="M0,0 L0,-20" transform="rotate(${ha})" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M0,0 L0,-30" transform="rotate(${ma})" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#E5383B"/></g>`; }
function heater(x,on){ let s=`<g transform="translate(${x},${FY})">`;
  s+=`<rect x="-46" y="-128" width="92" height="118" rx="14" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<5;i++) s+=`<rect x="${-36+i*16}" y="-112" width="8" height="86" rx="4" fill="#DCD6CC"/>`;
  s+=`<rect x="-30" y="-122" width="60" height="12" rx="5" fill="${on?'#FF7A2E':'#9A948C'}" opacity=".95"/><circle cx="30" cy="-20" r="7" fill="#3A3F4A"/><rect x="-40" y="-10" width="10" height="10" fill="#3A3F4A"/><rect x="30" y="-10" width="10" height="10" fill="#3A3F4A"/>`;
  s+=`<path d="M-44,-136 L-44,-150 Q0,-160 44,-150 L44,-136" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  if(on){ s+=`<rect x="-46" y="-128" width="92" height="118" rx="14" fill="#FF8A3D" opacity="${0.12+0.05*Math.sin(T*5)}"/>`;
    for(let i=0;i<4;i++){ const p=((T*0.7+i/4)%1), xx=-30+i*20; s+=`<path d="M${xx},${-150-p*90} q8,-12 0,-24 q-8,-12 0,-24" stroke="#FF8A3D" stroke-width="4" fill="none" stroke-linecap="round" opacity="${0.6*Math.sin(p*Math.PI)}"/>`; } }
  return s+`</g>`; }
function sideTable(x){ return `<g transform="translate(${x},${FY})"><rect x="-44" y="-112" width="88" height="14" rx="4" fill="#9A6A42" stroke="${OL}" stroke-width="4"/><path d="M-34,-98 L-38,0 M34,-98 L38,0" stroke="${OL}" stroke-width="10"/><path d="M-34,-98 L-38,0 M34,-98 L38,0" stroke="#9A6A42" stroke-width="5"/><path d="M-36,-40 L36,-40" stroke="#9A6A42" stroke-width="5"/>
  <path d="M-14,-112 L-8,-170 L8,-170 L14,-112Z" fill="#5EA9A0" stroke="${OL}" stroke-width="3"/><path d="M-34,-170 L34,-170 L24,-214 L-24,-214Z" fill="#FFF3D1" stroke="${OL}" stroke-width="3"/>
  <rect x="18" y="-136" width="20" height="24" rx="4" fill="#E5383B" stroke="${OL}" stroke-width="3"/><path d="M38,-130 q10,4 0,12" stroke="${OL}" stroke-width="3" fill="none"/></g>`; }
function sofa(x){ return `<g transform="translate(${x},${FY})"><rect x="-150" y="-150" width="300" height="80" rx="26" fill="#4F7FB0" stroke="${OL}" stroke-width="4"/><rect x="-160" y="-92" width="320" height="64" rx="18" fill="#5B8DC0" stroke="${OL}" stroke-width="4"/><rect x="-176" y="-120" width="44" height="100" rx="18" fill="#4F7FB0" stroke="${OL}" stroke-width="4"/><rect x="132" y="-120" width="44" height="100" rx="18" fill="#4F7FB0" stroke="${OL}" stroke-width="4"/><path d="M0,-92 L0,-30" stroke="${OL}" stroke-width="3" opacity=".5"/><rect x="-150" y="-26" width="12" height="26" fill="#3A3F4A"/><rect x="138" y="-26" width="12" height="26" fill="#3A3F4A"/>
  <g transform="translate(90,-112) rotate(10)"><rect x="-36" y="-30" width="72" height="56" rx="16" fill="#F6C945" stroke="${OL}" stroke-width="3.5"/><path d="M-20,-4 L20,-4" stroke="#E0AE2A" stroke-width="5"/></g></g>`; }
function door(x,open){ const W=130,H=330, top=FY-H; let s=`<rect x="${x-W/2-14}" y="${top-14}" width="${W+28}" height="${H+14}" fill="#F4EFE6" stroke="${OL}" stroke-width="4"/>`;
  s+=`<clipPath id="doorc"><rect x="${x-W/2}" y="${top}" width="${W}" height="${H}"/></clipPath><g clip-path="url(#doorc)">${outside(x-W/2,top,W,H)}<rect x="${x-W/2}" y="${FY-30}" width="${W}" height="30" fill="#E8EEF4"/></g>`;
  const lw=W*(1-0.82*open); s+=`<rect x="${x-W/2}" y="${top}" width="${lw}" height="${H}" fill="#8A5A3A" stroke="${OL}" stroke-width="4"/>`;
  if(open<0.5) s+=`<rect x="${x-W/2+16}" y="${top+24}" width="${lw-32}" height="120" rx="6" fill="none" stroke="#6E4A30" stroke-width="4"/><rect x="${x-W/2+16}" y="${top+170}" width="${lw-32}" height="130" rx="6" fill="none" stroke="#6E4A30" stroke-width="4"/><circle cx="${x-W/2+lw-18}" cy="${top+180}" r="7" fill="#F6C945" stroke="${OL}" stroke-width="3"/>`;
  // wreath
  if(open<0.3) s+=`<g transform="translate(${x-W/2+lw/2},${top+90})"><circle r="30" fill="none" stroke="#2F6B52" stroke-width="16"/><circle r="30" fill="none" stroke="#3E8A68" stroke-width="6" stroke-dasharray="6 8"/><path d="M-10,22 L0,32 L10,22" fill="#E5383B" stroke="${OL}" stroke-width="2"/></g>`;
  return s; }
function coatHooks(x,coat){ let s=`<rect x="${x-60}" y="${FY-300}" width="120" height="14" rx="4" fill="#8A5A3A" stroke="${OL}" stroke-width="3"/>`; for(let i=0;i<3;i++) s+=`<circle cx="${x-40+i*40}" cy="${FY-280}" r="5" fill="${OL}"/>`;
  s+=`<path d="M${x+34},${FY-278} q-14,10 -10,60 l26,0 q2,-50 -10,-60Z" fill="#3E6FC0" stroke="${OL}" stroke-width="3"/>`; // umbrella/scarf
  if(coat) s+=`<path d="M${x-40},${FY-280} l-24,24 l4,110 l40,0 l4,-110Z" fill="${HERO.top}" stroke="${OL}" stroke-width="3.5"/>`;
  return s; }
function room(){ let s=`<rect x="-600" y="-400" width="2800" height="${FY+400}" fill="#E9D8C0"/>`;
  for(let x=-600;x<2200;x+=46) s+=`<rect x="${x}" y="-400" width="18" height="${FY+400}" fill="#E2CDB2"/>`;
  for(let x=-600;x<2200;x+=92) s+=`<circle cx="${x+32}" cy="${60+((x/92)%2)*70}" r="5" fill="#D8BF9E"/>`;
  s+=`<rect x="-600" y="${FY-120}" width="2800" height="120" fill="#C9A57E"/><rect x="-600" y="${FY-126}" width="2800" height="10" fill="#B08A62" stroke="${OL}" stroke-width="2"/>`;
  for(let x=-600;x<2200;x+=120) s+=`<rect x="${x+12}" y="${FY-104}" width="96" height="88" rx="4" fill="none" stroke="#B08A62" stroke-width="3"/>`;
  s+=`<rect x="-600" y="${FY}" width="2800" height="500" fill="#B9814F"/>`;
  for(let i=0;i<6;i++) s+=`<path d="M-600,${FY+12+i*22} L2200,${FY+12+i*22}" stroke="#A06E40" stroke-width="2"/>`;
  s+=`<path d="M-600,${FY} L2200,${FY}" stroke="${OL}" stroke-width="4"/>`;
  s+=windowW(150,130,210,240);
  // window light beam on the floor
  s+=`<path d="M150,${FY+4} L360,${FY+4} L520,${FY+70} L230,${FY+70}Z" fill="#FFF6D8" opacity=".35"/>`;
  s+=frame(910,190,90,70,`<circle cx="-14" cy="6" r="14" fill="${HERO.skin}"/><path d="M-28,0 Q-14,-18 0,0" fill="${HERO.hair}"/><path d="M8,24 Q14,0 26,6 Q32,14 26,24Z" fill="#E8954A"/><circle cx="22" cy="2" r="9" fill="#E8954A"/>`);
  s+=frame(1180,200,70,90,`<path d="M-26,30 L-6,-10 L8,14 L16,2 L28,30Z" fill="#7FA7C9"/><circle cx="14" cy="-20" r="8" fill="#F6C945"/>`);
  s+=wallClock(1045,150,clockH(),clockM());
  // rug
  s+=`<ellipse cx="760" cy="${FY+34}" rx="330" ry="30" fill="#B8432E" stroke="${OL}" stroke-width="4"/><ellipse cx="760" cy="${FY+34}" rx="300" ry="22" fill="none" stroke="#F6C945" stroke-width="4" stroke-dasharray="14 10"/>`;
  // wall outlet with the light plug
  s+=`<rect x="${794}" y="${FY-102}" width="28" height="40" rx="5" fill="#FFFDF8" stroke="${OL}" stroke-width="3"/><circle cx="808" cy="${FY-90}" r="3" fill="${OL}"/><circle cx="808" cy="${FY-74}" r="3" fill="${OL}"/>`;
  return s; }
function clockH(){ if(GOOD) return 8; const k=kt(); return T<k.cam?8:12; }
function clockM(){ if(GOOD) return 15+(T-CLIP('n4').start)*0.6; const k=kt(); return T<k.cam?50+T*0.05:41+(T-k.cam)*0.08; }
// ================= TREE =================
const TIERS=[[FY-62,152,112],[FY-140,128,104],[FY-212,104,96],[FY-280,80,86],[FY-340,56,74]];
function treeCol(i,d){ return lc(i%2?'#2F7A52':'#2A6B48',i%2?'#9A8A3E':'#8A7434',d); }
function tierPath(x,yb,w,h){ let d=`M${x-w},${yb}`; const n=7; for(let i=1;i<=n;i++){ const xx=x-w+i*2*w/n; d+=` L${xx-w/n},${yb+10} L${xx},${yb}`; } d+=` Q${x+w*0.5},${yb-h*0.4} ${x},${yb-h-26} Q${x-w*0.5},${yb-h*0.4} ${x-w},${yb}Z`; return d; }
function tree(x,o={}){ const d=o.dry==null?DRY:o.dry, lit=o.lights==null?LIGHTS:o.lights; let s='';
  // stand bowl
  s+=`<g transform="translate(${x},${FY})"><path d="M-62,-44 L62,-44 L52,-4 Q0,6 -52,-4Z" fill="#B8302A" stroke="${OL}" stroke-width="4"/><ellipse cx="0" cy="-44" rx="62" ry="10" fill="${WATER>0.02?'#4A90D0':'#5A2A24'}" stroke="${OL}" stroke-width="3"/>`;
  if(WATER>0.02) s+=`<ellipse cx="0" cy="-44" rx="${56*clamp(WATER)}" ry="${8*clamp(WATER)}" fill="#7CC4F4" opacity=".8"/>`;
  if(!GOOD&&CAM.s<2) s+=`<path d="M-58,-46 L-30,-60 M-58,-46 L-36,-36 M-58,-46 L-48,-24 M-44,-53 Q-46,-44 -42,-40" stroke="#fff" stroke-width="1.6" opacity=".85" fill="none"/><circle cx="-36" cy="-36" r="3" fill="${OL}"/><g transform="translate(-74,-20) rotate(-8)"><path d="M0,-14 L0,0" stroke="${OL}" stroke-width="2"/><rect x="-46" y="0" width="92" height="34" rx="5" fill="#FFF8E6" stroke="${OL}" stroke-width="2.5"/><text x="0" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="${OL}">LAST FILLED:</text><text x="0" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#E5383B">NEVER</text></g>`;
  s+=`</g><rect x="${x-13}" y="${FY-74}" width="26" height="34" fill="#6B4630" stroke="${OL}" stroke-width="4"/>`;
  TIERS.forEach(([yb,w,h],i)=>{ const sw=Math.sin(T*1.3+i)*0.6*(1-d*0.5); const droop=d*6*(4-i)/4;
    s+=`<g transform="rotate(${sw},${x},${yb})"><path d="${tierPath(x,yb+droop,w-d*6,h)}" fill="${treeCol(i,d)}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
    // needle texture
    for(let j=0;j<7;j++){ const k=(j+0.5)/7, nx=x-w*0.8+k*w*1.6, ny=yb-8-hsh(i*9+j)*h*0.45; s+=`<path d="M${nx-8},${ny+6} L${nx},${ny} L${nx+8},${ny+6}" stroke="${lc('#3E9466','#B39A50',d)}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
    s+=`</g>`; });
  // garlands + lights
  TIERS.forEach(([yb,w,h],i)=>{ const y0=yb-h*0.28, ww=w*0.86; s+=`<path d="M${x-ww},${y0} Q${x},${y0+30} ${x+ww*0.9},${y0-6}" stroke="${OL}" stroke-width="2" fill="none" opacity=".6"/>`;
    for(let j=0;j<6;j++){ const k=(j+0.5)/6, bx=mix(x-ww,x+ww*0.9,k), by=y0+30*4*k*(1-k)*0.5*2*0.5+ (k*-6); const col=['#FF4D4D','#FFD84A','#4DD8FF','#7CF07A','#FF8AD8'][(i+j)%5]; const on=lit>0.5&&((Math.floor(T*3)+i+j)%4!==0);
      if(on) s+=`<circle cx="${bx}" cy="${by+4}" r="13" fill="${col}" opacity=".28"/>`;
      s+=`<ellipse cx="${bx}" cy="${by+5}" rx="5" ry="7" fill="${on?col:'#8A8A8A'}" stroke="${OL}" stroke-width="2"/>`; } });
  // ornaments
  [[-80,-90,'#E5383B'],[70,-100,'#F6C945'],[-40,-170,'#3E6FC0'],[50,-178,'#E5383B'],[-20,-250,'#F6C945'],[30,-305,'#3E6FC0'],[100,-40,'#8E5BC2'],[-115,-48,'#3E6FC0']].forEach(([ox,oy,c],i)=>{ s+=`<circle cx="${x+ox}" cy="${FY+oy}" r="11" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="${x+ox-3}" cy="${FY+oy-4}" r="3" fill="#fff" opacity=".7"/>`; });
  // star
  const sy=FY-438, glowS=lit>0.5?0.5+0.2*Math.sin(T*4):0; s+=`<circle cx="${x}" cy="${sy}" r="30" fill="#FFE27A" opacity="${glowS*0.6}"/><path d="M${x},${sy-24} L${x+7},${sy-7} L${x+24},${sy-6} L${x+11},${sy+5} L${x+15},${sy+22} L${x},${sy+12} L${x-15},${sy+22} L${x-11},${sy+5} L${x-24},${sy-6} L${x-7},${sy-7}Z" fill="#F6C945" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
  // light wire down to the outlet (with the cracked spot on the lower left branch)
  if(PLUG>0.5) s+=`<path d="M${x+100},${FY-70} Q${x+140},${FY-20} 790,${FY-60} L808,${FY-82}" stroke="#2A2A2A" stroke-width="4" fill="none"/><rect x="800" y="${FY-92}" width="16" height="20" rx="3" fill="#2A2A2A"/>`;
  else s+=`<path d="M${x+100},${FY-70} Q${x+140},${FY-10} 790,${FY-4}" stroke="#2A2A2A" stroke-width="4" fill="none"/><rect x="786" y="${FY-12}" width="20" height="12" rx="3" fill="#2A2A2A"/>`;
  if(!GOOD){ s+=`<path d="M${x-60},${FY-96} Q${CRK[0]+30},${CRK[1]-10} ${CRK[0]},${CRK[1]}" stroke="#2A2A2A" stroke-width="4" fill="none"/><rect x="${CRK[0]-12}" y="${CRK[1]-5}" width="20" height="10" rx="3" fill="#C9C1B2" stroke="${OL}" stroke-width="1.5"/>`;
    { const cx=CRK[0], cy=CRK[1]; s+=`<g transform="translate(${cx},${cy}) scale(1.7) translate(${-cx},${-cy})">`; s+=`<path d="M${cx-30},${cy+6} Q${cx-10},${cy+2} ${cx+2},${cy}" stroke="#2A2A2A" stroke-width="5" fill="none"/><path d="M${cx-14},${cy-2.5} l4,5 l4,-5 l4,5" stroke="#C77A3A" stroke-width="1.6" fill="none"/><path d="M${cx-16},${cy-4} l3,-3 M${cx-4},${cy+4} l3,3" stroke="#fff" stroke-width="1" opacity=".8"/>`;
    if(CRKHOT>0){ s+=`<circle cx="${CRK[0]-4}" cy="${CRK[1]}" r="${10+CRKHOT*8}" fill="#FF7A2E" opacity="${0.35*CRKHOT}"/><path d="M${CRK[0]-14},${CRK[1]-2.5} l4,5 l4,-5 l4,5" stroke="${lc('#C77A3A','#FFE07A',CRKHOT)}" stroke-width="2.2" fill="none"/>`;
      for(let i=0;i<3;i++){ const p=((T*1.4+i/3)%1); s+=`<path d="M${CRK[0]-10+i*5},${CRK[1]-8-p*16} q3,-4 0,-8" stroke="#FF8A3D" stroke-width="1.5" fill="none" opacity="${CRKHOT*(1-p)}"/>`; }
      if(CRKHOT>0.6&&Math.sin(T*23)>0.6) s+=`<path d="M${CRK[0]-8},${CRK[1]-3} l-5,-6 M${CRK[0]-6},${CRK[1]-3} l2,-8 M${CRK[0]-4},${CRK[1]-2} l6,-5" stroke="#FFF0A0" stroke-width="1.5"/>`; }
    s+=`</g>`; } }
  return s; }
function needles(x,t0,t,rate,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<rate;i++){ const p=((t*0.55+hsh(i)*1.0+i/rate)%1); const tier=TIERS[i%5]; const nx=x+(hsh(i+3)-0.5)*tier[1]*1.7, ny=tier[0]-hsh(i+7)*30+p*(FY-tier[0]+20);
  if(ny>FY+6) continue; s+=`<path d="M${nx-5},${ny} L${nx+5},${ny+3}" transform="rotate(${p*400+i*40},${nx},${ny})" stroke="${lc('#6E8E3E','#A8864A',DRY)}" stroke-width="3" stroke-linecap="round" opacity="${k}"/>`; }
  for(let i=0;i<14;i++){ const nx=x-150+hsh(i+20)*300; s+=`<path d="M${nx-5},${FY+4+hsh(i)*16} l10,2" stroke="#A8864A" stroke-width="3" stroke-linecap="round" opacity="${k*0.9}"/>`; }
  return s; }
function gifts(x){ let s=''; [[x+70,60,48,'#3E6FC0','#F6C945'],[x+122,44,38,'#E5383B','#fff'],[x+176,50,40,'#3FB27F','#E5383B']].forEach(([gx,w,h,c,r],i)=>{ s+=`<rect x="${gx-w/2}" y="${FY-h}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="${OL}" stroke-width="3.5"/><path d="M${gx},${FY-h} L${gx},${FY} M${gx-w/2},${FY-h/2} L${gx+w/2},${FY-h/2}" stroke="${r}" stroke-width="6"/><path d="M${gx},${FY-h} q-14,-14 -18,-2 q4,8 18,2 q14,-14 18,-2 q-4,8 -18,2" fill="${r}" stroke="${OL}" stroke-width="2"/>`; });
  if(!GOOD&&CAM.s<2) s+=`<g transform="translate(${x+70},${FY-30}) rotate(-6)"><rect x="-38" y="-10" width="76" height="26" rx="4" fill="#FFF8E6" stroke="${OL}" stroke-width="2"/><text x="0" y="1" text-anchor="middle" font-size="8.5" font-weight="800" fill="${OL}">TO: THE</text><text x="0" y="12" text-anchor="middle" font-size="8.5" font-weight="800" fill="#E5383B">FIREFIGHTERS</text></g>`;
  return s; }
function flame(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<4;i++){ const h=(18+hsh(i)*16)*k*(0.85+0.2*Math.sin(T*16+i*2)), dx=(i-1.5)*6*k;
  s+=`<path d="M${x+dx-6*k},${y} Q${x+dx-8*k},${y-h*0.5} ${x+dx},${y-h} Q${x+dx+8*k},${y-h*0.5} ${x+dx+6*k},${y}Z" fill="${i%2?'#FF8A2E':'#FFC23A'}" stroke="#E5383B" stroke-width="1.5"/>`; }
  return `<circle cx="${x}" cy="${y-10*k}" r="${30*k}" fill="#FF7A2E" opacity=".3"/>`+s; }
function ember(x,y,k){ if(k<=0.01) return ''; return `<circle cx="${x}" cy="${y}" r="${14*k}" fill="#FF7A2E" opacity="${0.4*k}"/><path d="M${x-9},${y+4} L${x+9},${y-3}" stroke="${lc('#B39A50','#FFB23A',k)}" stroke-width="4" stroke-linecap="round"/><circle cx="${x+3}" cy="${y}" r="${3*k}" fill="#FFF0A0"/>`; }
function smokeWisp(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<5;i++){ const p=((T*0.6+i/5)%1); s+=`<circle cx="${x+Math.sin(p*6+i)*8}" cy="${y-20-p*90}" r="${6+p*16}" fill="#8A8590" opacity="${k*0.45*(1-p)}"/>`; } return s; }
// ================= CAT =================
function cat(o){ const s=o.s||0.9, puff=o.puff||0, ears=o.ears||0, eyes=o.eyes||'normal', m=clamp(o.mouth||0), lx=o.lookX==null?-3:o.lookX, ly=o.lookY||0;
  const FUR='#E8954A', FURD='#C46F2C', CR='#F6E3C6'; let b='';
  const tailA=(o.tail==null?0:o.tail)+Math.sin(T*(o.tailSpd||2.2))*10*(o.tailAmp==null?1:o.tailAmp);
  const tw=puff>0?18+puff*10:14;
  b+=`<g transform="rotate(${tailA},40,-14)"><path d="M40,-14 C90,-10 96,-60 70,-${96+puff*10}" stroke="${OL}" stroke-width="${tw+8}" fill="none" stroke-linecap="round"/><path d="M40,-14 C90,-10 96,-60 70,-${96+puff*10}" stroke="${FUR}" stroke-width="${tw}" fill="none" stroke-linecap="round"/><path d="M84,-40 l10,0 M88,-62 l10,-2" stroke="${FURD}" stroke-width="5" stroke-linecap="round"/></g>`;
  const sc=1+puff*0.12;
  let body=`<ellipse cx="12" cy="-56" rx="46" ry="56" fill="${FUR}" stroke="${OL}" stroke-width="4.5"/>`;
  if(puff>0) { let d=''; for(let i=0;i<=20;i++){ const a=Math.PI*2*i/20, r=(i%2?1:1.12); d+=(i?'L':'M')+(12+Math.cos(a)*48*r)+','+(-56+Math.sin(a)*58*r); } body=`<path d="${d}Z" fill="${FUR}" stroke="${OL}" stroke-width="4.5" stroke-linejoin="round"/>`; }
  b+=`<g transform="translate(12,-30) scale(${sc}) translate(-12,30)">${body}<ellipse cx="34" cy="-26" rx="30" ry="26" fill="${FURD}" opacity=".5"/><path d="M30,-96 q14,6 20,22 M36,-70 q12,4 16,16" stroke="${FURD}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  b+=`<ellipse cx="-12" cy="-60" rx="22" ry="36" fill="${CR}"/>`;
  b+=`<path d="M-22,-46 L-24,-6 M-2,-44 L-4,-6" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M-22,-46 L-24,-6 M-2,-44 L-4,-6" stroke="${FUR}" stroke-width="15" stroke-linecap="round"/><ellipse cx="-27" cy="-4" rx="12" ry="7" fill="${CR}" stroke="${OL}" stroke-width="3"/><ellipse cx="-7" cy="-4" rx="12" ry="7" fill="${CR}" stroke="${OL}" stroke-width="3"/>`;
  // head
  const hy=-124-(o.up||0)*6; let h='';
  const ea=ears*40;
  h+=`<g transform="rotate(${-ea},-44,-20)"><path d="M-44,-20 L-48,-66 L-14,-36Z" fill="${FUR}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-40,-28 L-43,-54 L-24,-36Z" fill="#F5A3B5"/></g>`;
  h+=`<g transform="rotate(${ea},14,-24)"><path d="M14,-24 L22,-68 L-12,-38Z" fill="${FUR}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M12,-30 L18,-56 L-2,-38Z" fill="#F5A3B5"/></g>`;
  h+=`<ellipse cx="-14" cy="0" rx="40" ry="35" fill="${FUR}" stroke="${OL}" stroke-width="4.5"/><path d="M-22,-32 l2,12 M-10,-34 l0,12 M2,-32 l-2,12" stroke="${FURD}" stroke-width="5" stroke-linecap="round"/>`;
  h+=`<ellipse cx="-24" cy="16" rx="22" ry="14" fill="${CR}"/>`;
  const eye=(ex,ey,r)=>{ if(eyes==='closed'||o.blink) return `<path d="M${ex-r},${ey} Q${ex},${ey+r*0.7} ${ex+r},${ey}" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    if(eyes==='happy') return `<path d="M${ex-r},${ey+2} Q${ex},${ey-r} ${ex+r},${ey+2}" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const wide=eyes==='wide', rr=wide?r*1.35:r; return `<ellipse cx="${ex}" cy="${ey}" rx="${rr}" ry="${rr*1.1}" fill="#D7F07A" stroke="${OL}" stroke-width="3"/><ellipse cx="${ex+lx}" cy="${ey+ly}" rx="${wide?rr*0.55:rr*0.28}" ry="${rr*0.85}" fill="${OL}"/><circle cx="${ex+lx+2}" cy="${ey+ly-3}" r="2" fill="#fff"/>`; };
  h+=eye(-34,-4,9)+eye(-4,-6,8.5);
  h+=`<path d="M-24,8 L-16,8 L-20,13Z" fill="#E8656B" stroke="${OL}" stroke-width="2"/>`;
  if(m>0.08) h+=`<ellipse cx="-20" cy="${22}" rx="${6+m*3}" ry="${3+m*8}" fill="#7A2E2E" stroke="${OL}" stroke-width="2.5"/>`;
  else h+=`<path d="M-28,18 Q-24,22 -20,17 Q-16,22 -12,18" stroke="${OL}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  h+=`<path d="M-40,12 L-70,6 M-40,18 L-70,20 M0,12 L28,6 M0,18 L28,20" stroke="${OL}" stroke-width="1.8" opacity=".7"/>`;
  b+=g(`translate(-14,${hy}) rotate(${o.headAng||0})`,h);
  return g(`translate(${o.x},${o.y}) scale(${(o.flip?-1:1)*s},${s})`,b); }
// ================= HERO =================
function keys(hx,hy){ return `<g transform="translate(${hx},${hy+10})"><circle r="7" fill="none" stroke="#C9CED6" stroke-width="3"/><path d="M4,6 L10,20 L14,18 M8,14 L12,12" stroke="#C9CED6" stroke-width="3" fill="none"/></g>`; }
function can(hx,hy,tilt){ return `<g transform="translate(${hx},${hy}) rotate(${tilt}) scale(1.35)"><path d="M-6,-6 L-6,-18 Q8,-26 22,-18 L22,-6" fill="none" stroke="${OL}" stroke-width="4"/><rect x="-12" y="-6" width="46" height="40" rx="8" fill="#3FB27F" stroke="${OL}" stroke-width="3.5"/><path d="M-12,24 L-56,2 L-58,8 L-12,32Z" fill="#3FB27F" stroke="${OL}" stroke-width="3"/></g>`; }
function heroP(o){ return person(Object.assign({s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero')},o),HERO); }
// ================= BAD PATH =================
function catBad(t){ const k=kt(); let o={x:1000,y:FY-92,s:0.62,flip:false,eyes:'normal',lookX:-3,mouth:0,blink:blinkAt(T,4)};
  if(t<k.late){ o.eyes=t<k.lights?'closed':'normal'; o.tailAmp=0.4; }
  else if(t<k.cam){ o.lookX=4; o.headAng=-6; if(t>k.bye) o.eyes='happy'; }
  else if(t<k.glow){ o.eyes=t<k.dry+1.0?'closed':'normal'; o.tailAmp=0.5; }
  else { o.eyes='wide'; o.ears=A(t,k.glow+0.4,k.glow+0.8); o.puff=A(t,k.flame,k.flame+0.3); o.up=A(t,k.flame,k.flame+0.3); o.tailAmp=0.2; o.lookX=-5; }
  return o; }
function heroBad(t){ const k=kt(); if(t<k.late-0.6||t>k.exit+0.6) return null;
  let o={x:930,y:FY,face:'neutral',lookX:4,armL:armL(-50,-80),armR:armR(52,-80)};
  // rushes from the sofa area to the door, turns at the door, points at the tree + waves, goes out
  const w0=k.late-0.6, w1=k.bye-0.15;
  if(t<w1){ const r=E(t,w0,w1); o.x=mix(900,1320,r); o.walk=(t*2.4)%1; o.face=t<k.late?'shock':'grin'; o.lookX=6; o.armR=armR(60,-100); o.holdR=keys; o.lean=3;
    if(t>=k.late&&t<k.late+0.6){ o.armL=lerpA(armL(-50,-80),armL(-40,-200),A(t,k.late,k.late+0.25)); o.face='shock'; } }
  else if(t<k.exit){ o.x=1320; o.face='happy'; o.lookX=-6; o.flip=false; const r=A(t,w1,w1+0.3);
    o.armL=lerpA(armL(-50,-80),armL(-110,-140),r); o.armR=lerpA(armR(60,-100),armR(100,-190,1),r); o.armR=[o.armR[0]+Math.sin(t*16)*8*r,o.armR[1]]; o.holdR=null; o.face=t>P_('h1.1')+0.55?'grin':'happy'; }
  else { const r=E(t,k.exit,k.exit+0.6); o.x=mix(1320,1410,r); o.walk=(t*2.4)%1; o.lookX=6; o.op=1-A(t,k.exit+0.25,k.exit+0.55); }
  return o; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0;
  GOOD=0; WATER=0; PLUG=1; HEATX=455;
  DRY=t<k.dry?0.72:mix(0.72,1,E(t,k.dry,k.dry+2.0)); LIGHTS=1;
  CRKHOT=t<k.wire?0:E(t,k.wire+0.3,k.wire+1.1); GLOWN=t<k.glow?0:E(t,k.glow+0.3,k.glow+1.4); FLAME=t<k.flame?0:E(t,k.flame,k.fz-0.1);
  DOOR=t<k.exit-0.15?0:t<k.exit+0.7?A(t,k.exit-0.15,k.exit+0.15):1-A(t,k.exit+0.7,k.exit+1.0);
  // camera
  const hookA=[1.12,600,372], hookB=[1.22,585,382], hookC=[1.18,640,360], wide=[0.75,1000,300], pc=[0.8,760,330], wire=[3.4,CRK[0]+34,CRK[1]-10], glow=[2.3,CRK[0]+30,CRK[1]-30], fzc=[1.1,650,375];
  const K=[[0,hookA],[k.heat-0.2,hookB],[k.lights-0.1,hookB],[k.lights+0.5,hookC],[k.late-0.75,hookC],[k.late-0.35,wide],[k.cam,wide],[k.cam+0.001,pc],[k.wire-0.05,pc],[k.wire+0.5,wire],[k.glow-0.1,wire],[k.glow+0.4,glow],[k.wide,glow],[k.wide+0.35,fzc]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  let s=room()+sideTable(880)+sofa(1060)+coatHooks(1235,false)+door(DOORX,DOOR)+heater(HEATX,true);
  s+=tree(TREEX)+gifts(TREEX);
  s+=needles(TREEX,0,t,t<k.dry?10:22,1);
  if(GLOWN>0) s+=ember(CRK[0]-8,CRK[1]-6,GLOWN);
  if(FLAME>0) s+=flame(CRK[0]-6,CRK[1]+2,0.8+FLAME*1.1)+smokeWisp(CRK[0],CRK[1]-30,FLAME);
  s+=cat(catBad(t));
  const h=heroBad(t); if(h){ const hs=heroP(h); s+=h.op!=null?`<g opacity="${h.op}">${hs}</g>`:hs; }
  panel=s;
  // ---- overlays ----
  const tag=(n,x,y,txt,t0,col,end)=>{ if(t<t0||t>end) return ''; const kk=popS(t,t0)*(1-A(t,end-0.25,end)); return `<g opacity="${kk>0?1:0}">${arrowLbl(x,y,txt,kk*1.05,col,'#fff')}<g transform="translate(${x-txt.length*8.5-36},${y-40}) scale(${kk})"><circle r="20" fill="#fff" stroke="#2a2018" stroke-width="4"/><text y="8" text-anchor="middle" font-size="24" font-weight="800" fill="#2a2018">${n}</text></g></g>`; };
  over+=tag(1,SX(TREEX),SY(FY-40)+8,'NO WATER: 14 DAYS',0.15,'#E5383B',k.late-0.6);
  over+=tag(2,SX(HEATX),SY(FY-160)-4,'HEATER',k.heat,'#E07A2E',k.late-0.6);
  over+=tag(3,SX(TREEX+60),SY(FY-300),'LIGHTS: ON',k.lights,'#3E6FC0',k.late-0.6);
  if(t>=k.late-0.4&&t<k.cam) over+=poll(726,120,0.52*popS(t,k.late-0.3)*(1-A(t,k.cam-0.3,k.cam)),{fill:A(t,k.late-0.3,k.late+1.0)});
  if(t>=k.bye+0.2&&t<k.exit+0.4){ const kk=popS(t,k.bye+0.3)*(1-A(t,k.exit+0.1,k.exit+0.4)); over+=badge(SX(1000),SY(FY-200),'SECURITY: 1 CAT',{sc:kk,fs:22,bg:'#fff',rot:-4}); }
  // PET CAM phase
  if(t>=k.cam){ over+=petCam(t,t<k.wire+0.2?1:t<k.glow?4:t<k.wide+0.2?3:1);
    if(t>=k.dry&&t<k.wire+0.1){ const kk=popS(t,k.dry+0.1)*(1-A(t,k.wire-0.2,k.wire+0.1)); over+=insetFrame(690,110,350,200,'INSIDE A NEEDLE',kk,needleX(350,200,t,k.dry),'#3E6FC0'); }
    if(t>=k.wire+0.35&&t<k.glow+0.3){ const kk=popS(t,k.wire+0.45)*(1-A(t,k.glow,k.glow+0.3)); over+=arrowLbl(SX(CRK[0]-4),SY(CRK[1]-14),'OLD WIRE: CRACKED',kk*1.05,'#E5383B','#fff'); over+=badge(SX(CRK[0])+40,SY(CRK[1]+26)+60,'HOT',{sc:popS(t,k.wire+1.0)*(1-A(t,k.glow,k.glow+0.3)),fs:30,bg:'#FF7A2E',fg:'#fff',rot:6}); }
    if(t>=k.glow+0.5&&t<k.wide+0.1){ const kk=popS(t,k.glow+0.6)*(1-A(t,k.wide-0.2,k.wide+0.1)); over+=arrowLbl(SX(CRK[0]-8),SY(CRK[1]-30),'DRY NEEDLE',kk*1.05,'#FF7A2E','#fff'); }
    if(t>=k.wide+0.35&&t<k.fz+0.4){ over+=badge(SX(1000)+20,SY(FY-250),'!',{sc:popS(t,k.wide+0.4)*1.3,fs:40,bg:'#E5383B',fg:'#fff'}); }
  }
  // HUD
  const owner=t<k.exit?'HOME':'AT WORK';
  over+=statusW(t<k.cam?1:1,0,owner,t);
  if(t>=k.flame&&t<k.fz) shake=1.2;
  return {panel,over,shake}; }
// X-ray of one needle: water drops leave, the needle turns into dry paper
function needleX(w,h,t,t0){ const p=E(t,t0+0.2,t0+2.0); let s=`<rect width="${w}" height="${h}" fill="#0E1A33"/>`; for(let i=0;i<8;i++) s+=`<path d="M0,${i*30} L${w},${i*30}" stroke="#1B2B4E" stroke-width="1"/>`;
  s+=`<g transform="translate(${w/2},${h/2+14}) rotate(-8)"><rect x="-140" y="-26" width="280" height="52" rx="26" fill="${lc('#3FA06A','#C9A35A',p)}" stroke="#fff" stroke-width="4"/><path d="M-120,0 L120,0" stroke="${lc('#2A7A50','#A8864A',p)}" stroke-width="4"/>`;
  for(let i=0;i<9;i++){ const ox=-110+i*27, leave=clamp(p*1.4-hsh(i)*0.4); s+=`<circle cx="${ox}" cy="${-8+(i%2)*14 - leave*60}" r="7" fill="#5EC8FF" opacity="${1-leave}"/>`; }
  if(p>0.7) s+=`<path d="M-60,-26 l8,14 l-6,10 l10,14 M50,-26 l-6,12 l8,12" stroke="#7A5A30" stroke-width="3" fill="none" opacity="${A(p,0.7,0.9)}"/>`;
  s+=`</g><text x="${w-14}" y="${h-14}" text-anchor="end" font-size="22" font-weight="800" fill="${lc('#5EC8FF','#FF8A5E',p)}">WATER: ${Math.round((1-p)*30)}%</text>`;
  s+=`<text x="16" y="${h-14}" font-size="20" font-weight="800" fill="#fff" opacity="${A(p,0.75,0.95)}">= PAPER</text>`;
  return s; }
// pet camera overlay (screen space)
function petCam(t,zoom){ const k=kt(); const on=A(t,k.cam,k.cam+0.2); let s='';
  s+=`<rect width="1080" height="608" fill="url(#vign)" opacity="${on}"/>`;
  s+=`<rect width="1080" height="608" fill="url(#scan)" opacity="${0.6*on}"/>`;
  s+=`<rect x="12" y="12" width="1056" height="584" rx="34" fill="none" stroke="#fff" stroke-width="3" opacity="${0.55*on}"/>`;
  const sec=Math.floor((t-k.cam)*1)%60; const tm=`12:41:${String(7+sec).padStart(2,'0')}`;
  s+=`<g opacity="${on}"><circle cx="44" cy="568" r="10" fill="#FF3B30" opacity="${0.5+0.5*Math.sin(T*6)}"/><text x="64" y="577" font-size="24" font-weight="800" fill="#fff" stroke="#000" stroke-width="4" paint-order="stroke">REC · PET CAM</text><text x="1040" y="577" text-anchor="end" font-size="24" font-weight="800" fill="#fff" stroke="#000" stroke-width="4" paint-order="stroke">${tm}</text>`;
  if(zoom>1) s+=`<text x="1040" y="546" text-anchor="end" font-size="22" font-weight="800" fill="#F6C945" stroke="#000" stroke-width="4" paint-order="stroke">ZOOM ${zoom}x</text>`;
  s+=`</g>`;
  if(t<k.cam+0.25){ const g2=1-L(t,k.cam,k.cam+0.25); s+=`<rect width="1080" height="608" fill="#fff" opacity="${g2*0.8}"/>`; for(let i=0;i<6;i++) s+=`<rect x="0" y="${hsh(i+Math.floor(T*30))*608}" width="1080" height="${4+hsh(i)*10}" fill="#fff" opacity="${g2}"/>`; }
  if(t>=k.cam&&t<k.cam+1.4) s+=badge(540,300,'3 HOURS LATER',{sc:popS(t,k.cam+0.1)*(1-A(t,k.cam+1.1,k.cam+1.4)),fs:34,bg:'#141218',fg:'#fff',stroke:'#fff'});
  return s; }
// ================= HUD =================
function statusW(k,good,owner,t){ if(k<=0.01) return ''; const wl=good?clamp(WATER):0; const wc=good?'#5EC8FF':'#FF6B5E';
  let s=`<g transform="translate(24,18) scale(${k})"><rect width="330" height="96" rx="16" fill="#1d1b24" stroke="${good?'#5EC8FF':'#FF6B5E'}" stroke-width="3"/>`;
  s+=`<g transform="translate(30,36)"><path d="M0,-16 C8,-4 12,2 12,8 A12,12 0 0 1 -12,8 C-12,2 -8,-4 0,-16Z" fill="${wc}"/></g><text x="56" y="44" font-size="20" font-weight="800" fill="#fff">WATER</text><rect x="140" y="28" width="110" height="20" rx="8" fill="#2f2c38"/><rect x="140" y="28" width="${110*wl}" height="20" rx="8" fill="#5EC8FF"/><text x="306" y="45" text-anchor="end" font-size="19" font-weight="800" fill="${wc}">${good?(wl>0.95?'FULL':Math.round(wl*100)+'%'):(owner==='HOME'?'0%':'CRISPY')}</text>`;
  s+=`<text x="22" y="80" font-size="19" font-weight="800" fill="#fff">OWNER:</text><text x="112" y="80" font-size="19" font-weight="800" fill="${owner==='HOME'?'#7CF0A0':'#F6C945'}">${owner}</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">A REAL TREE NEEDS...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+460*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"NOTHING. TREES ARE TOUGH",0.78,st.cross||0,0)+row(56,"WATER EVERY DAY",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',up=false){ if(sc<=0.01) return ''; const w=txt.length*15+36; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="${up?18:-62}" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="${up?49:-31}" text-anchor="middle" font-size="23" font-weight="800" fill="${fg}">${txt}</text>${up?`<path d="M-14,18 L14,18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`}</g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function insetFrame(x,y,w,h,label,k,inner,col='#E5383B'){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="${col}"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
// ================= PAUSE DIAGRAM =================
function miniTree(x,y,sc,d,lab){ let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect x="-8" y="-20" width="16" height="22" fill="#6B4630"/>`;
  [[-20,70,60],[-70,56,56],[-116,42,52],[-158,28,46]].forEach(([yb,w,h],i)=>{ s+=`<path d="${tierPath(0,yb,w,h)}" fill="${treeCol(i,d)}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`; });
  return s+`</g>`; }
function bigFlames(x,y,w,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<9;i++){ const fx=x-w/2+i*w/8, h=(50+hsh(i)*60)*k*(0.85+0.2*Math.sin(T*12+i*1.7));
  s+=`<path d="M${fx-22},${y} Q${fx-26},${y-h*0.55} ${fx},${y-h} Q${fx+26},${y-h*0.55} ${fx+22},${y}Z" fill="${i%2?'#FF8A2E':'#FFB23A'}" stroke="#E5383B" stroke-width="2"/>`; } return s; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), rw=P_('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lfg='#2a2018', lk=0;
  if(t<b){ // fresh vs dry
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/>`;
    s+=`<path d="M710,120 L710,516" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".5"/>`;
    s+=miniTree(540,440,1.15,0,'')+badge(540,486,'FRESH',{sc:popS(t,a+0.1),fs:24,bg:'#3FB27F',fg:'#fff'});
    s+=`<g transform="translate(600,250)"><path d="M0,-18 C9,-5 13,2 13,8 A13,13 0 0 1 -13,8 C-13,2 -9,-5 0,-18Z" fill="#5EC8FF" stroke="#fff" stroke-width="3"/></g>`;
    s+=badge(540,160,'HARD TO LIGHT',{sc:popS(t,a+0.5),fs:20,bg:'#fff'});
    const fk=A(t,a+1.4,a+2.6); s+=miniTree(880,440,1.15,1,'')+bigFlames(880,440,170,fk*0.9)+badge(880,486,'DRY',{sc:popS(t,a+0.3),fs:24,bg:'#C9A35A',fg:'#fff'});
    s+=badge(880,160,'BURNS LIKE A FOREST',{sc:popS(t,a+2.4),fs:20,bg:'#E5383B',fg:'#fff'});
    label='FIRE EXPERTS SAY'; lk=popS(t,a); }
  else if(t<c){ // in your living room: a whole forest fire inside a house outline
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#2A1A1A" stroke="#fff" stroke-width="4"/>`;
    s+=`<path d="M420,500 L420,260 L710,140 L1000,260 L1000,500Z" fill="#3A2626" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;
    for(let i=0;i<6;i++){ const tx=470+i*100; s+=miniTree(tx,490,0.62+hsh(i)*0.2,1,''); }
    s+=bigFlames(710,490,520,A(t,b+0.1,b+0.6));
    // living-room props in front: sofa + lamp outline
    s+=`<g opacity=".95"><rect x="660" y="300" width="100" height="70" rx="4" fill="#3A2626" stroke="#fff" stroke-width="4"/><circle cx="690" cy="330" r="10" fill="#fff" opacity=".6"/></g>`;
    s+=badge(710,226,'FOREST FIRE',{sc:popS(t,b+0.05),fs:26,bg:'#E5383B',fg:'#fff',rot:-3})+badge(710,282,'INDOOR EDITION',{sc:popS(t,b+0.35),fs:20,bg:'#fff',rot:2});
    label='IN YOUR LIVING ROOM'; lk=popS(t,b); lcol='#E5383B'; lfg='#fff'; }
  else { // the only one watching is a cat
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#16203A" stroke="#fff" stroke-width="4"/>`;
    s+=`<rect x="400" y="150" width="250" height="300" rx="20" fill="#F4F1EC"/>`+cat({x:530,y:420,s:1.25,eyes:'wide',lookX:2,puff:0,blink:0,tailAmp:0.3});
    const row=(y,txt,val,col,k)=>k<=0.01?'':`<g transform="translate(690,${y}) scale(${k})"><rect x="0" y="-26" width="330" height="52" rx="14" fill="#1d1b24" stroke="#fff" stroke-width="3"/><text x="18" y="9" font-size="22" font-weight="800" fill="#fff">${txt}</text><text x="312" y="9" text-anchor="end" font-size="24" font-weight="800" fill="${col}">${val}</text></g>`;
    s+=row(190,'SECURITY GUARDS:','1 CAT','#F6C945',popS(t,c+0.2))+row(260,'HANDS:','0','#FF6B5E',popS(t,c+0.7))+row(330,'PHONE:','NO','#FF6B5E',popS(t,c+1.1))+row(400,'CAN CALL FOR HELP:','✗','#FF6B5E',popS(t,c+1.5));
    label='HOME SECURITY'; lk=popS(t,c); lcol='#fff'; }
  s+=badge(710,52,label,{sc:lk,fs:label.length>18?24:28,bg:lcol,fg:lfg});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ================= RIGHT MOVE =================
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="320" height="${30+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=36+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+5}" font-size="20" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function water(x0,y0,x1,y1,k){ if(k<=0.01) return ''; let s=`<path d="M${x0},${y0} Q${x0-6},${(y0+y1)/2} ${x1},${y1}" stroke="#4FA8E8" stroke-width="${8*k}" fill="none" stroke-linecap="round" opacity=".9"/>`; for(let i=0;i<4;i++){ const p=((T*3+i/4)%1); s+=`<circle cx="${mix(x0,x1,p)-3}" cy="${mix(y0,y1,p)}" r="3" fill="#BFE4FF"/>`; } return s; }
function goodState(t){ const G0=CLIP('n4').start, n40=P_('n4.0'), n41=P_('n4.1'), n42=P_('n4.2'), n42e=PE('n4.2'), h20=P_('h2.0'), c10=P_('c1.0');
  const st={}; let o={x:760,y:FY,face:'happy',lookX:-6,armL:armL(-50,-80),armR:armR(52,-80)};
  // 1) waters the tree (G0 .. n41)
  if(t<n41-0.05){ const pour=A(t,n40-0.3,n40+0.2)*(1-A(t,n41-0.4,n41-0.1)); o.x=800; o.armL=lerpA(armL(-50,-80),armL(-74,-112),pour); const tl=mix(0,-26,pour); o.holdL=(hx,hy)=>{ const a=tl*Math.PI/180, tx=hx+1.35*(-56*Math.cos(a)-6*Math.sin(a)), ty=hy+1.35*(-56*Math.sin(a)+6*Math.cos(a)); const bx=(TREEX+18-800)/HS, by=-50/HS; return can(hx,hy,tl)+(pour>0.6?water(tx,ty,bx,by,pour):''); }; o.lean=0; o.face='happy'; o.lookY=4;
    st.pour=pour; }
  // 2) walks to the heater, pulls it 1 m away
  else if(t<n42-0.1){ const w=E(t,n41-0.05,n41+0.55), pull=E(t,n41+0.6,n42-0.3); o.x=mix(800,540,w)-mix(0,220,pull); o.walk=(w>0&&w<1)||(pull>0&&pull<1)?(t*2.2)%1:null; o.lookX=-6; o.face=pull>0?'neutral':'happy';
    if(t>n41+0.45){ const r=A(t,n41+0.45,n41+0.65); o.armL=lerpA(armL(-50,-80),armL(-80,-100),r); o.armR=lerpA(armR(52,-80),armR(-40,-102,1),r); o.lean=-6*r; }
    st.heatX=455-mix(0,220,pull); }
  // 3) walks to the outlet, pulls the plug
  else if(t<h20-0.6){ const w=E(t,n42-0.1,n42+0.9); o.x=mix(320,885,w); o.walk=w<1?(t*2.4)%1:null; o.lookX=w<1?6:-4; st.heatX=235;
    const pl=A(t,n42+0.9,n42+1.3); if(pl>0){ o.armL=lerpA(armL(-50,-80),armL(-82,-96),pl); o.lean=-3*pl; }
    st.plug=t<n42e-0.25?1:0; if(t>=n42e-0.25){ o.armL=lerpA(armL(-82,-96),armL(-96,-150),A(t,n42e-0.25,n42e)); o.holdL=(hx,hy)=>`<rect x="${hx-8}" y="${hy-6}" width="16" height="20" rx="3" fill="#2A2A2A"/>`; o.face='happy'; } }
  // 4) at the door, waves to the cat, leaves
  else { st.heatX=235; st.plug=0; const ex=PE('c1.0')+0.15; o.x=1320; o.lookX=-6; o.face='happy';
    const r=A(t,h20-0.2,h20+0.1); o.armR=lerpA(armR(52,-80),armR(100,-190,1),r); o.armR=[o.armR[0]+Math.sin(t*15)*8*r*(t<ex?1:0),o.armR[1]];
    if(t>=ex){ const q=E(t,ex,ex+0.6); o.x=mix(1320,1410,q); o.walk=(t*2.4)%1; o.lookX=6; o.op=1-A(t,ex+0.25,ex+0.55); o.armR=armR(52,-80); }
    st.door=t<ex-0.15?0:t<ex+0.7?A(t,ex-0.15,ex+0.15):1-A(t,ex+0.7,ex+1.0); }
  st.hero=o; return st; }
function goodPath(t){ let panel='', over='', shake=0; const G0=CLIP('n4').start, n40=P_('n4.0'), n41=P_('n4.1'), n42=P_('n4.2'), n42e=PE('n4.2'), h20=P_('h2.0'), c10=P_('c1.0');
  GOOD=1; DRY=0; FLAME=0; GLOWN=0; CRKHOT=0; const st=goodState(t);
  WATER=t<n40?0.15:mix(0.15,1,E(t,n40,n40+1.6)); HEATX=st.heatX==null?455:st.heatX; PLUG=st.plug==null?1:st.plug; LIGHTS=PLUG; DOOR=st.door||0;
  let s=room()+sideTable(880)+sofa(1060)+coatHooks(1235,false)+door(DOORX,DOOR)+heater(HEATX,true)+tree(TREEX)+gifts(TREEX);
  const co={x:1000,y:FY-92,s:0.62,eyes:'happy',lookX:-3,mouth:envOf('cat'),tailAmp:0.6,blink:blinkAt(T,4)};
  if(t>=h20-0.4){ co.eyes='normal'; co.lookX=5; co.headAng=-6; if(t>=c10-0.05&&t<PE('c1.0')+0.3){ co.eyes='happy'; co.up=1; co.tail=-10; co.tailSpd=8; } }
  s+=cat(co);
  const h=st.hero; const hs=heroP(h); s+=h.op!=null?`<g opacity="${h.op}">${hs}</g>`:hs;
  panel=s;
  const camA=[1.05,640,380], camB=[0.95,520,370], camC=[1.05,800,380], camW=[0.75,1000,300];
  const K=[[G0,camA],[n41,camA],[n41+0.6,camB],[n42-0.1,camB],[n42+0.9,camC],[h20-0.62,camC],[h20-0.6199,camW]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  // calendar ticks while watering
  if(t<n41+0.1){ const kk=popS(t,n40-0.1)*(1-A(t,n41-0.2,n41+0.1)); if(kk>0.01){ let c=`<g transform="translate(700,40) scale(${kk})"><rect width="350" height="96" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/><text x="175" y="30" text-anchor="middle" font-size="20" font-weight="800" fill="#2a2018">WATER IT EVERY DAY</text>`;
    ['M','T','W','T','F','S','S'].forEach((d,i)=>{ const x=30+i*48, on=popS(t,n40+0.1+i*0.2); c+=`<rect x="${x-18}" y="44" width="36" height="40" rx="8" fill="${on>0.5?'#5EC8FF':'#F1ECE6'}" stroke="#2a2018" stroke-width="2.5"/><text x="${x}" y="70" text-anchor="middle" font-size="18" font-weight="800" fill="#2a2018">${d}</text>`+(on>0.5?`<path d="M${x-8},62 L${x-2},70 L${x+10},54" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`:''); });
    over+=c+`</g>`; } }
  if(t>=n41+0.4&&t<h20-0.6) over+=checklist(740,24,popS(t,n41+0.4),[['WATER: EVERY DAY',1],['HEATER: 1 METRE AWAY',popS(t,n42-0.35)],['LIGHTS: OFF',popS(t,n42e-0.1)]]);
  if(t>=n42-0.45&&t<n42+0.8){ const kk=popS(t,n42-0.4)*(1-A(t,n42+0.5,n42+0.8)); const ax=SX(HEATX+48), bx=SX(TREEX-150), y=SY(FY+22);
    over+=`<g opacity="${kk}"><path d="M${ax},${y} L${bx},${y}" stroke="#3FB27F" stroke-width="7"/><path d="M${ax},${y-18} L${ax},${y+18} M${bx},${y-18} L${bx},${y+18}" stroke="#3FB27F" stroke-width="7"/></g>`+badge((ax+bx)/2,y+40,'1 METRE ✓',{sc:kk,fs:24,bg:'#3FB27F',fg:'#fff'}); }
  if(t>=n42e-0.3&&t<h20-0.6) over+=badge(SX(820)+60,SY(FY-180),'CLICK. OFF.',{sc:popS(t,n42e-0.2),fs:24,bg:'#fff',rot:-4});
  if(t>=h20-0.6) over+=badge(SX(TREEX),SY(FY-470),'LIGHTS: OFF ✓',{sc:popS(t,h20-0.5)*(1-A(t,PE('c1.0')+0.6,PE('c1.0')+0.9)),fs:22,bg:'#3FB27F',fg:'#fff'});
  over+=statusW(1,1,t<PE('c1.0')+0.3?'HOME':'AT WORK',t);
  return {panel,over,shake}; }
// ================= PUNCHLINE: air freshener =================
function freshener(x,y,ang,smoky,lab1,lab2){ const c=smoky?'#2A2A2E':'#3FB27F', c2=smoky?'#4A4A50':'#5ED39A';
  let s=`<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0,-210 L0,-120" stroke="#E5383B" stroke-width="5"/><circle cx="0" cy="-118" r="8" fill="none" stroke="${OL}" stroke-width="4"/>`;
  s+=`<path d="M0,-110 L40,-60 L22,-60 L66,-6 L40,-6 L90,56 L12,56 L12,96 L-12,96 L-12,56 L-90,56 L-40,-6 L-66,-6 L-22,-60 L-40,-60Z" fill="${c}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`;
  s+=`<path d="M0,-96 L28,-62 M0,-40 L50,-8 M0,20 L70,52" stroke="${c2}" stroke-width="5" opacity=".7"/>`;
  s+=`<rect x="-74" y="2" width="148" height="56" rx="10" fill="#FFFDF8" stroke="${OL}" stroke-width="4"/><text x="0" y="26" text-anchor="middle" font-size="22" font-weight="800" fill="${smoky?'#2A2A2E':'#2F6B52'}">${lab1}</text><text x="0" y="50" text-anchor="middle" font-size="22" font-weight="800" fill="${smoky?'#E5383B':'#2F6B52'}">${lab2}</text>`;
  return s+`</g>`; }
function starburst(x,y,r,col,txt,fs,rot,k){ if(k<=0.01) return ''; let d=''; for(let i=0;i<24;i++){ const a=Math.PI*2*i/24, rr=i%2?r:r*0.78; d+=(i?'L':'M')+(Math.cos(a)*rr)+','+(Math.sin(a)*rr); }
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>${txt.map((l,i)=>`<text y="${(i-(txt.length-1)/2)*fs*1.05+fs*0.36}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; }
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), st=m20-0.25, flip=m21+0.75;
  const smoky=t>=flip+0.25, gk=A(t,flip+0.1,flip+0.5);
  s+=`<rect width="1080" height="608" fill="${lc('#FFF3DA','#B9B4BC',gk)}"/>`;
  // rotating ad rays behind the product
  let r=''; for(let i=0;i<16;i++){ const a=(i/16)*360+T*8; r+=`<path d="M0,0 L900,-110 L900,110Z" transform="rotate(${a})" fill="${lc('#FFE2A0','#9A949E',gk)}" opacity=".55"/>`; } s+=`<g transform="translate(730,300)">${r}</g>`;
  s+=`<circle cx="730" cy="300" r="190" fill="${lc('#FFF8E6','#CFCBD2',gk)}" opacity=".8"/>`;
  for(let i=0;i<26;i++) s+=`<circle cx="${hsh(i)*1080}" cy="${(hsh(i+30)*640+T*28*(0.5+hsh(i+9)))%640}" r="${2+hsh(i+4)*3}" fill="#fff" opacity=".8"/>`;
  const sw=Math.sin(T*2.2)*6*(t<flip?1:0.3); const spin=t<flip?1:Math.cos(clamp((t-flip)/0.5)*Math.PI);
  const pk=popS(t,st+0.05);
  s+=`<g transform="translate(730,360) scale(${1.3*pk*Math.max(0.06,Math.abs(spin))},${1.3*pk}) translate(-730,-360)">${freshener(730,360,sw,smoky,smoky?'SMOKY':'FRESH','PINE')}</g>`;
  if(smoky){ for(let i=0;i<7;i++){ const p=((T*0.5+i/7)%1); s+=`<circle cx="${730+Math.sin(p*5+i)*34+(i-3)*16}" cy="${330-p*260}" r="${12+p*30}" fill="#5A5560" opacity="${0.55*(1-p)}"/>`; }
    s+=starburst(450,150,95,'#2A2A2E',['LIMITED','EDITION'],24,-12,popS(t,flip+0.45)); }
  else s+=starburst(450,150,95,'#E5383B',['REAL','TREE','SMELL!'],22,-10,popS(t,m20+0.35));
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='water') s=`<path d="M0,-34 C16,-10 24,4 24,14 A24,24 0 0 1 -24,14 C-24,4 -16,-10 0,-34Z" fill="#5EC8FF" stroke="#fff" stroke-width="3"/>`;
  if(kind==='heater') s=`<rect x="-30" y="-20" width="34" height="44" rx="6" fill="#FF8A3D" stroke="#fff" stroke-width="3"/><path d="M10,0 L40,0 M32,-8 L40,0 L32,8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><text x="22" y="-12" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">1 m</text>`;
  if(kind==='bulb') s=`<circle cx="0" cy="-8" r="20" fill="#8A8A8A" stroke="#fff" stroke-width="3"/><rect x="-10" y="12" width="20" height="14" fill="#fff"/><path d="M-30,-34 L30,30" stroke="#E5383B" stroke-width="6"/>`;
  if(kind==='exit') s=`<rect x="-24" y="-34" width="36" height="66" rx="4" fill="none" stroke="#fff" stroke-width="5"/><path d="M4,0 L38,0 M28,-10 L38,0 L28,10" stroke="#7CF0A0" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), e=PE('m3.3');
  over+=badge(710,52,'REAL TREE SAFETY',{sc:popS(t,q),fs:28,bg:'#2F6B52',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.05+0.02*Math.sin(T*6):1); const fs=21; const y0=lines.length==1?8:-6;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-160" y="-70" width="320" height="140" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-108,0) scale(1.1)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="44" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(545,190,q+0.05,'water',['WATER IT','EVERY DAY'],'#3E6FC0',t<p1);
  over+=tile(885,190,p1,'heater',['1 METRE FROM','HEATERS'],'#C8653A',t>=p1&&t<p2);
  over+=tile(545,370,p2,'bulb',['LIGHTS OFF: SLEEP','OR GO OUT'],'#5B4A8C',t>=p2&&t<p3);
  over+=tile(885,370,p3,'exit',['FIRE? GET OUT,','CALL FIREFIGHTERS'],'#C8453A',t>=p3&&t<e+0.2);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.2) over+=badge(700,548-60,'BAD IDEA',{sc:popS(t,fz+0.25),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.045*pk),x:cam.x-12*pk,y:cam.y-6*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'serious':t<ho?'worried':t<rw?'neutral':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=ho&&t<rw){ o.emo='curious'; o.smile=t>PE('m1.3')-0.5; o.wink=t>PE('m1.3')-0.45&&t<PE('m1.3')+0.15; }
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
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
    if(t>=P_('h2.0')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.4&&t<m21e+0.3){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21+0.9) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=P_('c1.0'); const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Christmas lights can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EC3E6"/><stop offset="1" stop-color="#DDEEF9"/></linearGradient>
<radialGradient id="vign" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
<radialGradient id="punchBg" cx=".6" cy=".45" r=".8"><stop offset="0" stop-color="#FFF6E6"/><stop offset="1" stop-color="#E9D8C0"/></radialGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU NEVER WATER</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">YOUR CHRISTMAS TREE?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
