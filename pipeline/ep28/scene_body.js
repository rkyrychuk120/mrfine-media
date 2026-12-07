// ---------- ep28: dog on a frozen lake (side cutaway lake: ice band + water below, snowy right bank; twist: the dog runs back alone; VS fighting-game punchline) ----------
const HERO={skin:'#C98D63',hair:'#2B1D18',top:'#2F7F9E',pants:'#4A6FA5',shoe:'#5A3A2A',hairStyle:'full',scarf:'#F6C945'};
const HS=0.9, FY=540, BANK=1310, GY=FY-40, DOGX0=420;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
let HXI=null, BEND=0, DCRK=0, HCRK=0, RING=0, SEEP=0, GOOD=0;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), crack:P_('n1.1'), bis:P_('h1.0'), go:P_('h1.1'), w15:P_('n2.0'), w80:P_('n2.1'), feel:P_('n2.2'),
  twist:P_('n3.0'), himself:PE('n3.0')-0.9, you:P_('n3.1'), bark:PE('n3.1')+0.12, big:PE('n3.1')+0.75, fz:PE('n3.1')+1.12 }); return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
// ================= DOG (Ep 17 rig, recoloured 'biscuit') =================
const FUR='#E2B36E', FURD='#C48B47', CREAM='#FBF0DC', EAR='#8A5A30';
function dogHead(o){ const ears=o.ears||0, eyes=o.eyes||'normal', m=clamp(o.mouth||0), lx=o.lookX||0, ly=o.lookY||0; let s='';
  const earRot=12+ears*22+Math.sin(T*3+1)*2;
  s+=`<g transform="rotate(${earRot},2,-78)"><path d="M6,-82 C-26,-84 -34,-26 -18,-6 C-6,6 12,-34 16,-74Z" fill="#6E4524" stroke="${OL}" stroke-width="4"/></g>`;
  s+=`<circle cx="18" cy="-50" r="47" fill="${FUR}" stroke="${OL}" stroke-width="4.5"/>`;
  s+=`<path d="M30,-96 Q22,-60 40,-30 Q52,-40 50,-64 Q46,-88 30,-96Z" fill="${CREAM}"/>`;
  if(m>0.04) s+=`<path d="M34,-24 Q60,-26 86,-30 Q76,${-8+m*24} 40,${-6+m*20}Z" fill="#6B2430" stroke="${OL}" stroke-width="3"/>`;
  if(o.tongue) s+=`<path d="M52,${-10+m*14} q10,${18+o.tongue*10} 22,0" fill="#F27C93" stroke="${OL}" stroke-width="3"/>`;
  s+=`<g transform="rotate(${m*24},36,-24)"><ellipse cx="58" cy="-14" rx="24" ry="9" fill="${CREAM}" stroke="${OL}" stroke-width="3.5"/></g>`;
  s+=`<ellipse cx="58" cy="-34" rx="32" ry="21" fill="${CREAM}" stroke="${OL}" stroke-width="4"/>`;
  s+=`<path d="M60,-22 Q70,-16 82,-22" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="84" cy="-44" rx="12" ry="9" fill="#2A1E1C"/><ellipse cx="80" cy="-48" rx="4" ry="2.6" fill="#fff" opacity=".7"/>`;
  const eye=(ex,ey,r)=>{
    if(eyes==='closed'||o.blink) return `<path d="M${ex-r},${ey} Q${ex},${ey+r*0.6} ${ex+r},${ey}" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if(eyes==='happy') return `<path d="M${ex-r},${ey+2} Q${ex},${ey-r} ${ex+r},${ey+2}" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    const sad=eyes==='sad', big=sad?1.25:1;
    let e=`<circle cx="${ex}" cy="${ey}" r="${r*big}" fill="#fff" stroke="${OL}" stroke-width="3.5"/><circle cx="${ex+lx}" cy="${ey+ly}" r="${r*big*(sad?0.78:0.6)}" fill="#2A1E1C"/>`;
    e+=`<circle cx="${ex+lx+r*0.3}" cy="${ey+ly-r*0.35}" r="${r*0.32*big}" fill="#fff"/>`;
    if(sad) e+=`<path d="M${ex-r},${ey-r*1.7} Q${ex},${ey-r*2.1-2} ${ex+r*0.9},${ey-r*2.4}" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    return e; };
  s+=eye(24,-62,11)+eye(52,-64,9.5);
  s+=`<g transform="rotate(${earRot},0,-80)"><path d="M2,-86 C-34,-88 -44,-20 -24,2 C-10,14 10,-36 12,-78Z" fill="${EAR}" stroke="${OL}" stroke-width="4.5"/><path d="M-6,-70 C-20,-56 -24,-30 -18,-12" stroke="#A8743E" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  return s; }
function tailSvg(x,y,wag,base){ const a=base+wag; return `<g transform="translate(${x},${y}) rotate(${a})"><path d="M0,0 C-26,-6 -44,-30 -46,-66" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M0,0 C-26,-6 -44,-30 -46,-66" stroke="${FUR}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="-46" cy="-66" r="7" fill="${CREAM}"/></g>`; }
const DOGS=0.62;
function dog(o){ const pose=o.pose||'sit', s=o.s||DOGS; let b='';
  const wag=(o.wag||0)*Math.sin(T*(o.wagSpd||18))*24;
  const collar=(x,y,r)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-30" y="-8" width="60" height="16" rx="7" fill="#D8433C" stroke="${OL}" stroke-width="3.5"/><circle cx="18" cy="14" r="8" fill="#F6C945" stroke="${OL}" stroke-width="3"/></g>`;
  const legC=(x1,y1,x2,y2,c,w=22)=>`<path d="M${x1},${y1} L${x2},${y2}" stroke="${OL}" stroke-width="${w+8}" stroke-linecap="round"/><path d="M${x1},${y1} L${x2},${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><ellipse cx="${x2+5}" cy="${y2+2}" rx="15" ry="8" fill="${CREAM}" stroke="${OL}" stroke-width="3"/>`;
  const head=(nx,ny,ang)=>g(`translate(${nx},${ny}) rotate(${ang})`,dogHead(o));
  const breath=Math.sin(T*(o.breathSpd||3))*1.5;
  if(pose==='sit'){ const rise=o.rise||0;
    b+=tailSvg(-62,-24,wag,o.tailBase==null?-10:o.tailBase);
    b+=`<ellipse cx="-30" cy="-50" rx="56" ry="50" fill="${FURD}" stroke="${OL}" stroke-width="4.5"/>`;
    b+=`<ellipse cx="2" cy="-8" rx="32" ry="11" fill="${CREAM}" stroke="${OL}" stroke-width="3.5"/>`;
    b+=legC(30,-90-rise*20,34,-8,FURD);
    b+=`<g transform="rotate(${-58-rise*14},10,-100)"><ellipse cx="10" cy="-100" rx="${72+breath}" ry="${44+breath}" fill="${FUR}" stroke="${OL}" stroke-width="4.5"/></g>`;
    b+=`<g transform="rotate(-18,40,-118)"><ellipse cx="40" cy="-118" rx="22" ry="34" fill="${CREAM}"/></g>`;
    const pawUp=o.pawUp||0;
    b+=legC(54,-96-rise*20,mix(60,84,pawUp),mix(-8,-70,pawUp),FUR);
    b+=collar(44,-152-rise*24,-24);
    b+=head(48,-150-rise*26,(o.headAng||0)-rise*10);
  } else { // walk / run / stand (stand = walk without phase)
    const run=pose==='run', ph=o.walk||0, amp=run?26:16, sw=k=>pose==='stand'?0:Math.sin(ph*Math.PI*2+k)*amp, lf=k=>pose==='stand'?0:Math.max(0,Math.sin(ph*Math.PI*2+k))*(run?12:7);
    const bob=pose==='stand'?0:Math.abs(Math.sin(ph*Math.PI*2))*(run?6:3), stretch=run?1.06:1;
    b+=legC(-54,-80,-54+sw(Math.PI),-8-lf(Math.PI),FURD)+legC(42,-80,42+sw(0),-8-lf(0),FURD);
    b+=tailSvg(-80,-108-bob,wag,o.tailBase==null?30:o.tailBase);
    b+=`<ellipse cx="0" cy="${-98-bob}" rx="${88*stretch+breath}" ry="${40+breath}" fill="${FUR}" stroke="${OL}" stroke-width="4.5"/><ellipse cx="18" cy="${-74-bob}" rx="50" ry="14" fill="${CREAM}" opacity=".9"/>`;
    b+=legC(-38,-80,-38+sw(0),-8-lf(0),FUR)+legC(58,-80,58+sw(Math.PI),-8-lf(Math.PI),FUR);
    b+=collar(74,-124-bob,-60);
    b+=head(76,-126-bob,o.headAng||0);
  }
  if(o.snow) b+=`<circle cx="-20" cy="-120" r="5" fill="#fff"/><circle cx="20" cy="-108" r="4" fill="#fff"/><circle cx="-50" cy="-96" r="4" fill="#fff"/>`;
  if(o.shake){ let d=''; for(let i=0;i<10;i++){ const a=i*0.63+T*3, r=90+((T*240+i*30)%60); d+=`<circle cx="${Math.cos(a)*r}" cy="${-90+Math.sin(a)*r*0.6}" r="4" fill="#DFF3FF" stroke="${OL}" stroke-width="1.5" opacity="${o.shake}"/>`; } b+=d; }
  return g(`translate(${o.x},${o.y}) scale(${(o.flip?-1:1)*s},${s})`,b); }
function collarPt(o){ const s=o.s||DOGS, f=o.flip?-1:1; if(o.pose==='sit') return [o.x+44*s*f,o.y-152*s]; return [o.x+74*s*f,o.y-124*s]; }
// ================= DUCK =================
function duck(o){ const fl=o.fly||0, wk=o.walk||0, wob=Math.sin(wk*Math.PI*2)*5*(1-fl), flap=Math.sin(T*26)*fl;
  let s=`<g transform="translate(${o.x},${o.y-fl*0}) scale(${(o.flip?-1:1)*(o.s||0.7)},${o.s||0.7}) rotate(${wob})">`;
  if(fl<0.5) s+=`<path d="M-8,-10 L-10,0 M8,-10 L10,0" stroke="#E8902E" stroke-width="6" stroke-linecap="round"/>`;
  s+=`<ellipse cx="0" cy="-34" rx="38" ry="24" fill="#8A6A4A" stroke="${OL}" stroke-width="4"/><path d="M-34,-40 L-52,-52 L-40,-30Z" fill="#6E5236" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
  s+=`<g transform="rotate(${-20-flap*50},-4,-40)"><path d="M-4,-40 C-30,-50 -36,-26 -10,-24Z" fill="#6E5236" stroke="${OL}" stroke-width="3.5"/><rect x="-26" y="-38" width="12" height="6" fill="#3E6FC0"/></g>`;
  s+=`<circle cx="26" cy="-66" r="17" fill="#2E7A52" stroke="${OL}" stroke-width="4"/><path d="M14,-52 Q26,-46 38,-52" stroke="#fff" stroke-width="4" fill="none"/>`;
  s+=`<path d="M40,-68 L60,-64 L40,-58Z" fill="#F2B233" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
  s+=o.annoyed?`<path d="M24,-72 L36,-70" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/><circle cx="31" cy="-66" r="3" fill="${OL}"/>`:`<circle cx="31" cy="-68" r="4" fill="${OL}"/><circle cx="32" cy="-69.5" r="1.4" fill="#fff"/>`;
  return s+`</g>`; }
// ================= WORLD =================
function sag(x){ let v=0; if(HXI!=null) v+=BEND*Math.exp(-Math.pow((x-HXI)/170,2)); return v; }
function TH(x){ return x<BANK-260?24:mix(24,52,clamp((x-(BANK-260))/220)); }
function sky(){ let s=`<rect x="-3000" y="-1200" width="8000" height="${FY-46+1200}" fill="url(#lakeSky2)"/>`;
  const px=f=>CAM.x*(1-f);
  s+=`<g transform="translate(${px(0.1)},0)"><circle cx="1150" cy="150" r="46" fill="#FFF6D8"/><circle cx="1150" cy="150" r="90" fill="#FFF6D8" opacity=".25"/>`;
  for(let i=0;i<5;i++){ const cx=-500+i*620+((T*6)%620), cy=80+hsh(i)*90; s+=`<g opacity=".9"><ellipse cx="${cx}" cy="${cy}" rx="90" ry="26" fill="#fff"/><ellipse cx="${cx+40}" cy="${cy-16}" rx="54" ry="24" fill="#fff"/><ellipse cx="${cx-46}" cy="${cy-8}" rx="40" ry="18" fill="#fff"/></g>`; }
  s+=`</g>`;
  // far mountains
  s+=`<g transform="translate(${px(0.2)},0)"><path d="M-2400,${FY-46} L-2000,250 L-1700,360 L-1300,200 L-950,330 L-600,230 L-250,360 L150,210 L520,340 L880,190 L1250,330 L1600,230 L1950,350 L2300,220 L2700,340 L3100,240 L3500,${FY-46}Z" fill="#B7CCE0"/>`;
  s+=`<path d="M-1300,200 L-1220,250 L-1180,232 L-1120,262 L-1050,262 Z M880,190 L950,236 L990,222 L1050,250 Z M150,210 L220,252 L260,240 L320,266 Z M2300,220 L2370,262 L2410,248 L2470,272Z" fill="#fff" opacity=".9"/></g>`;
  // far forest + far shore
  s+=`<g transform="translate(${px(0.45)},0)"><path d="M-3000,${FY-46} L-3000,${FY-92} L4000,${FY-92} L4000,${FY-46}Z" fill="#E9F2F8"/>`;
  for(let i=0;i<70;i++){ const x=-2600+i*86+hsh(i)*30, h=60+hsh(i+5)*50, y=FY-80; s+=`<path d="M${x},${y-h} L${x+22},${y} L${x-22},${y}Z" fill="${i%3?'#4E7A6A':'#5E8A78'}"/><path d="M${x},${y-h} L${x+9},${y-h*0.6} L${x-9},${y-h*0.6}Z" fill="#fff" opacity=".85"/>`; }
  // a small cabin with chimney smoke on the far shore
  s+=`<g transform="translate(-380,${FY-84})"><rect x="-40" y="-40" width="80" height="40" fill="#8A4E3A" stroke="${OL}" stroke-width="3"/><path d="M-50,-40 L0,-74 L50,-40Z" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="-10" y="-24" width="18" height="16" fill="#FFD98A"/><rect x="22" y="-80" width="12" height="26" fill="#6B3E2E"/>`;
  for(let i=0;i<4;i++){ const p=((T*0.35+i/4)%1); s+=`<circle cx="${28+Math.sin(p*5+i)*8}" cy="${-86-p*80}" r="${6+p*12}" fill="#fff" opacity="${0.7*(1-p)}"/>`; }
  s+=`</g></g>`;
  return s; }
function water(x0,x1){ let s=`<rect x="${x0}" y="${FY}" width="${x1-x0}" height="900" fill="url(#lakeWater)"/>`;
  // light rays
  for(let i=0;i<9;i++){ const x=x0+200+i*260+Math.sin(T*0.6+i)*20; s+=`<path d="M${x},${FY+20} L${x+60},${FY+20} L${x+150},${FY+340} L${x+40},${FY+340}Z" fill="#9FD6F5" opacity=".07"/>`; }
  // bottom: stones, weeds
  s+=`<path d="M${x0},${FY+330} Q${x0+400},${FY+300} ${x0+900},${FY+340} T${x1},${FY+320} L${x1},${FY+900} L${x0},${FY+900}Z" fill="#1A3A52"/>`;
  for(let i=0;i<26;i++){ const x=x0+60+i*140+hsh(i)*60, y=FY+318+hsh(i+2)*18; s+=`<ellipse cx="${x}" cy="${y}" rx="${18+hsh(i+4)*20}" ry="${9+hsh(i+6)*6}" fill="#2A4E68" stroke="#14304A" stroke-width="3"/>`; }
  for(let i=0;i<14;i++){ const x=x0+120+i*250+hsh(i+9)*80, h=80+hsh(i+11)*90, sw=Math.sin(T*1.4+i)*12; s+=`<path d="M${x},${FY+330} Q${x+sw},${FY+330-h*0.5} ${x+sw*1.6},${FY+330-h}" stroke="#2F7A5A" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`; }
  // fish
  for(let i=0;i<3;i++){ const fx=x0+((T*(40+i*14)+i*700)%(x1-x0)), fy=FY+120+i*60+Math.sin(T*2+i)*8; s+=`<g transform="translate(${fx},${fy}) scale(${0.9+i*0.15})"><ellipse rx="22" ry="10" fill="#E9A23B" stroke="#14304A" stroke-width="3"/><path d="M-20,0 L-36,-10 L-36,10Z" fill="#E9A23B" stroke="#14304A" stroke-width="3"/><circle cx="12" cy="-2" r="2.5" fill="#14304A"/></g>`; }
  // bubbles
  for(let i=0;i<14;i++){ const p=((T*0.3+hsh(i))%1); const bx=x0+hsh(i+20)*(x1-x0); s+=`<circle cx="${bx+Math.sin(p*8+i)*6}" cy="${FY+320-p*290}" r="${2+hsh(i+3)*3}" fill="none" stroke="#BFE6F5" stroke-width="2" opacity="${0.5*(1-p)}"/>`; }
  return s; }
function crackStar(cx,k,seed,r,yTop,yBot){ if(k<=0.01) return ''; let s='';
  for(let i=0;i<8;i++){ const a=(i/8)*Math.PI*2+hsh(seed+i)*0.5, L=r*(0.55+0.45*hsh(seed+i+9))*k; let d=`M${cx},${(yTop+yBot)/2+6}`; let px=cx, py=(yTop+yBot)/2+6;
    for(let j=1;j<=4;j++){ const q=j/4; px=cx+Math.cos(a)*L*q+(hsh(seed+i*7+j)-0.5)*14; py=clamp((yTop+yBot)/2+6+Math.sin(a)*L*q*0.22+(hsh(seed+i*3+j)-0.5)*6,yTop+3,yBot-2); d+=` L${px},${py}`; }
    s+=`<path d="${d}" stroke="#5B8FB2" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`; }
  return s; }
function ice(x0,x1){ // top strip (where they stand) + front face cross-section
  const top=FY-46; let s='';
  let near='', face='', bot='';
  const xs=[]; for(let x=x0;x<=x1;x+=20) xs.push(x);
  near=xs.map((x,i)=>`${i?'L':'M'}${x},${FY+sag(x)}`).join(' ');
  s+=`<path d="M${x0},${top} L${x1},${top} L${x1},${FY+sag(x1)} ${near.replace('M','L').split(' ').reverse().join(' ')} Z" fill="url(#iceTop)"/>`;
  s+=`<path d="M${x0},${top} L${x1},${top}" stroke="#F4FBFF" stroke-width="4"/>`;
  // streaks + snow patches on the surface
  for(let i=0;i<30;i++){ const x=x0+i*130+hsh(i)*60, y=top+8+hsh(i+3)*28; s+=`<path d="M${x},${y} L${x+40+hsh(i+5)*50},${y-2}" stroke="#fff" stroke-width="2.5" opacity=".7" stroke-linecap="round"/>`; if(i%3==0) s+=`<ellipse cx="${x+30}" cy="${y+4}" rx="${30+hsh(i)*30}" ry="5" fill="#fff" opacity=".85"/>`; }
  // front face band
  face=xs.map((x,i)=>`${i?'L':'M'}${x},${FY+sag(x)}`).join(' ');
  bot=xs.slice().reverse().map(x=>`L${x},${FY+sag(x)+TH(x)}`).join(' ');
  s+=`<path d="${face} ${bot} Z" fill="url(#iceFace)" stroke="#2A5A7A" stroke-width="3" stroke-linejoin="round"/>`;
  for(let i=0;i<40;i++){ const x=x0+hsh(i+40)*(x1-x0); s+=`<circle cx="${x}" cy="${FY+sag(x)+6+hsh(i+41)*(TH(x)-10)}" r="${1.5+hsh(i+42)*2}" fill="#fff" opacity=".7"/>`; }
  s+=`<path d="${face}" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/><path d="${bot.replace('L','M')}" stroke="#163E5C" stroke-width="4" fill="none"/>`;
  return s; }
function bank(){ let s='';
  // soil cross-section under the bank
  s+=`<path d="M${BANK-80},${FY+60} C${BANK-40},${FY+20} ${BANK-10},${GY+6} ${BANK+50},${GY} L3200,${GY} L3200,1600 L${BANK-260},1600 L${BANK-260},${FY+330} Q${BANK-150},${FY+200} ${BANK-80},${FY+60}Z" fill="#6B4A36" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<22;i++){ const x=BANK-120+hsh(i)*1600, y=GY+50+hsh(i+3)*360; s+=`<ellipse cx="${x}" cy="${y}" rx="${10+hsh(i+4)*16}" ry="${7+hsh(i+5)*8}" fill="#8A6650" stroke="#4A3224" stroke-width="2.5"/>`; }
  s+=`<path d="M${BANK-100},${FY+30} C${BANK-50},${FY-6} ${BANK-10},${GY-6} ${BANK+50},${GY-8} L3200,${GY-8} L3200,${GY+26} L${BANK+60},${GY+26} C${BANK},${GY+30} ${BANK-50},${FY+40} ${BANK-100},${FY+46}Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  s+=`<path d="M${BANK+80},${GY+4} L3200,${GY+4}" stroke="#D6E8F2" stroke-width="5"/>`;
  // reeds at the edge
  for(let i=0;i<7;i++){ const x=BANK-30+i*14, h=50+hsh(i)*30, sw=Math.sin(T*1.6+i)*4; s+=`<path d="M${x},${GY+10} Q${x+sw},${GY-h*0.5} ${x+sw*2},${GY-h}" stroke="#A88A4A" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="${x+sw*2}" cy="${GY-h-6}" rx="5" ry="12" fill="#7A5A30"/>`; }
  return s; }
function pine(x,y,sc){ let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect x="-12" y="-40" width="24" height="44" fill="#6B4630" stroke="${OL}" stroke-width="3"/>`;
  [[-40,110,90],[-110,90,80],[-170,66,70]].forEach(([yb,w,h])=>{ s+=`<path d="M${-w},${yb} L0,${yb-h-40} L${w},${yb}Z" fill="#2F6B52" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${-w*0.7},${yb-12} Q0,${yb-30} ${w*0.7},${yb-12} L${w*0.45},${yb-h*0.55} L0,${yb-h-40} L${-w*0.45},${yb-h*0.55}Z" fill="#fff" opacity=".9"/>`; });
  return s+`</g>`; }
function bankProps(){ let s='';
  s+=pine(2050,GY,1.15)+pine(2380,GY,0.95)+pine(1760,GY-4,0.8);
  // snowy bench
  s+=`<g transform="translate(1900,${GY})"><rect x="-80" y="-58" width="160" height="12" rx="4" fill="#8A5A3A" stroke="${OL}" stroke-width="3"/><rect x="-80" y="-96" width="160" height="12" rx="4" fill="#8A5A3A" stroke="${OL}" stroke-width="3"/><path d="M-66,-46 L-66,0 M66,-46 L66,0 M-66,-96 L-66,-58 M66,-96 L66,-58" stroke="${OL}" stroke-width="6"/><path d="M-84,-60 Q0,-72 84,-60" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-84,-98 Q0,-108 84,-98" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  // THIN ICE warning sign, half under snow
  s+=`<g transform="translate(1680,${GY}) rotate(-5) scale(.92)"><rect x="-6" y="-150" width="12" height="150" fill="#6B4630" stroke="${OL}" stroke-width="3"/><path d="M0,-226 L64,-160 L0,-94 L-64,-160Z" fill="#F6C945" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text x="0" y="-168" text-anchor="middle" font-size="19" font-weight="800" fill="#2a2018">THIN</text><text x="0" y="-146" text-anchor="middle" font-size="19" font-weight="800" fill="#2a2018">ICE</text><path d="M-40,-196 Q-10,-214 30,-200 L44,-184 Q0,-196 -52,-178Z" fill="#fff" stroke="${OL}" stroke-width="2.5"/></g>`;
  s+=`<g transform="translate(1790,${GY})"><rect x="-22" y="-60" width="44" height="60" rx="6" fill="#4F7F5A" stroke="${OL}" stroke-width="3.5"/><rect x="-26" y="-66" width="52" height="10" rx="4" fill="#fff" stroke="${OL}" stroke-width="3"/></g>`;
  return s; }
function snowfall(){ let s=''; for(let i=0;i<46;i++){ const x=CAM.x-900+((hsh(i)*1800+T*(14+hsh(i+2)*10))%1800), y=CAM.y-500+((hsh(i+5)*1000+T*(40+hsh(i+7)*30))%1000); s+=`<circle cx="${x}" cy="${y}" r="${2+hsh(i+9)*2.5}" fill="#fff" opacity=".85"/>`; } return s; }
function world(){ let s=sky(); s+=water(-1600,BANK+200); s+=ice(-1600,BANK); s+=bank(); s+=bankProps();
  if(DCRK>0) s+=crackStar(DOGX0,DCRK,3,120,FY-46,FY);
  if(HCRK>0&&HXI!=null) s+=crackStar(HXI,HCRK,11,170,FY-46,FY+sag(HXI));
  if(HXI!=null&&(HCRK>0.3)){ // vertical cracks in the front face under the hero
    for(let i=0;i<3;i++){ const cx=HXI-50+i*50, y0=FY+sag(cx), y1=y0+TH(cx); const k=clamp(HCRK*1.5-i*0.2); if(k<=0) continue; s+=`<path d="M${cx},${y0} L${cx+6},${mix(y0,y1,0.35*k)} L${cx-5},${mix(y0,y1,0.7*k)} L${cx+3},${mix(y0,y1,k)}" stroke="#2A5A7A" stroke-width="3.5" fill="none"/>`; } }
  if(DCRK>0.3){ for(let i=0;i<2;i++){ const cx=DOGX0-20+i*44, y0=FY, y1=FY+TH(cx); s+=`<path d="M${cx},${y0} L${cx+5},${mix(y0,y1,0.4)} L${cx-4},${mix(y0,y1,0.75*DCRK)}" stroke="#2A5A7A" stroke-width="3" fill="none"/>`; } }
  if(RING>0&&HXI!=null){ s+=`<ellipse cx="${HXI}" cy="${FY-20+sag(HXI)*0.5}" rx="${110*RING}" ry="${17*RING}" fill="none" stroke="#3E6E92" stroke-width="6"/><ellipse cx="${HXI}" cy="${FY-20+sag(HXI)*0.5}" rx="${110*RING}" ry="${17*RING}" fill="none" stroke="#fff" stroke-width="2"/>`; }
  if(SEEP>0&&HXI!=null){ for(let i=0;i<4;i++){ const sx=HXI-90+i*60+hsh(i)*10; s+=`<ellipse cx="${sx}" cy="${FY-12+sag(sx)*0.6}" rx="${22*SEEP}" ry="${5*SEEP}" fill="#2E6E96" opacity=".75"/>`; } }
  return s; }
function heroP(o){ return person(Object.assign({s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero')},o),HERO); }
function treat(hx,hy){ return `<g transform="translate(${hx+6},${hy-4}) rotate(-20)"><path d="M-14,-5 a6,6 0 1 1 0,-6 L14,-6 a6,6 0 1 1 0,6 L14,5 a6,6 0 1 1 0,6 L-14,6 a6,6 0 1 1 0,-6Z" fill="#C98A4A" stroke="${OL}" stroke-width="3"/></g>`; }
// ================= BAD PATH =================
const HB=[[0,1420],[3.9,1420],[5.55,1300],[8.4,700],[10.3,560]]; // hero x keyframes (times patched with KT below)
function heroXBad(t){ const k=kt(); const K=[[k.go-0.05,1420],[k.go+0.75,1300],[k.feel-0.2,900],[k.twist-0.2,770]]; return kval(t,K); }
function dogBad(t){ const k=kt(); let o={x:DOGX0,y:FY-10,pose:'stand',flip:true,eyes:'normal',lookX:4,mouth:0,wag:0.3,blink:blinkAt(T,4)};
  if(t<k.bis){ // barking at the duck, facing left
    o.pose='stand'; o.flip=true; const bk=[0.35,0.75,1.2]; let m=0; bk.forEach(b=>{ if(t>=b&&t<b+0.22) m=Math.sin((t-b)/0.22*Math.PI); }); o.mouth=m; o.headAng=-4; o.wag=0.8;
    if(t>=k.crack){ o.eyes='normal'; o.lookY=4; o.ears=A(t,k.crack,k.crack+0.3); o.headAng=10; o.mouth=0; o.wag=0.1; } }
  else if(t<k.twist+0.15){ o.flip=false; o.pose='stand'; o.lookX=5; o.ears=0.6; o.wag=0.6*(t>k.go?1:0); o.tongue=t>k.w15?0.6:0; o.mouth=t>k.w15?0.5:0; o.headAng=-4; }
  else { const r0=k.twist+0.15, r1=k.himself-0.35; const r=E(t,r0,r1);
    // runs right past the hero, hops up the bank, shakes, sits
    o.x=mix(DOGX0,1500,r); o.flip=false; o.pose=r<1?'run':'stand'; o.walk=(t*3.2)%1; o.lookX=6; o.ears=0.2; o.wag=1; o.tongue=0.8; o.mouth=0.5;
    const hop=clamp((o.x-1240)/120); o.y=mix(FY-10,GY-4,hop)-Math.sin(hop*Math.PI)*40;
    if(t>=r1){ const sh=A(t,r1,r1+0.15)*(1-A(t,r1+0.9,r1+1.1)); o.pose=t<r1+1.15?'stand':'sit'; o.shake=sh; o.headAng=sh*Math.sin(T*40)*10; o.eyes=sh>0.2?'closed':'happy'; o.flip=true; o.wag=1;
      if(t>=r1+1.15){ o.eyes='happy'; o.tongue=0.8; o.mouth=0.5; o.flip=true; }
      if(t>=k.bark-0.05){ o.eyes='normal'; o.lookX=4; o.tongue=0; let m=0; [k.bark,k.bark+0.38].forEach(b=>{ if(t>=b&&t<b+0.24) m=Math.sin((t-b)/0.24*Math.PI); }); o.mouth=m; o.rise=m*0.3; o.wag=0.4; } } }
  return o; }
function heroBad(t){ const k=kt(); let o={x:1420,y:GY-4,face:'neutral',lookX:-6,armL:armL(-50,-80),armR:armR(52,-80),flip:true};
  o.x=heroXBad(t); const onIce=o.x<BANK+10; o.y=onIce?FY-22+sag(o.x)*0.6+RING*8:mix(FY-22,GY-4,clamp((o.x-BANK+10)/80));
  if(t<k.bis-0.1){ o.face='suspicious'; o.lookX=-6; o.armR=armR(30,-120); o.armL=armL(-46,-84); }
  else if(t<k.go){ o.face='yell'; o.mouth=envOf('hero'); const r=A(t,k.bis-0.1,k.bis+0.1); o.armL=lerpA(armL(-50,-80),armL(-14,-196),r); o.armR=lerpA(armR(52,-80),armR(14,-196,1),r); }
  else if(t<k.feel-0.2){ o.walk=(t*2.3)%1; o.face=t<k.go+0.6?'yell':'neutral'; o.lean=-6; o.armL=armL(-62,-100); o.armR=armR(66,-86); o.lookX=-6;
    if(t>k.w80) { o.face='sheepish'; o.lookY=4; } }
  else if(t<k.twist+0.2){ o.walk=(t*1.3)%1*(t<k.twist-0.2?1:0); if(t>=k.twist-0.2) o.walk=null; o.face='scared'; o.lookY=6; o.armL=armL(-96,-128); o.armR=armR(98,-126,1); o.lean=-3+Math.sin(T*5)*1.5; }
  else { o.walk=null; const tt=t-k.twist; o.armL=armL(-96,-128); o.armR=armR(98,-126,1);
    // head follows the dog as it runs past (turns right)
    if(t<k.himself){ o.face='shock'; o.lookX=tt<0.8?-4:6; o.flip=tt<1.1; }
    else if(t<k.you){ o.face='sheepish'; o.flip=false; o.lookX=6; }
    else { o.face='panic'; o.flip=false; o.lookX=-2; o.lookY=6; o.shake=t>k.big?0.9:0.35; o.sweat=1; o.armL=armL(-110,-118); o.armR=armR(110,-114,1); o.lean=Math.sin(T*6)*2; }
  }
  return o; }
function iceLoad(k,dogOn,youOn,good){ if(k<=0.01) return ''; const tot=(dogOn?15:0)+(youOn?80:0), lim=40, W=290, sc=W/100; const over=tot>lim;
  let s=`<g transform="translate(24,18) scale(${k})"><rect width="330" height="100" rx="16" fill="#1d1b24" stroke="${over?'#FF6B5E':'#7CF0A0'}" stroke-width="3"/>`;
  s+=`<text x="20" y="34" font-size="20" font-weight="800" fill="#fff">ON THE ICE</text><text x="310" y="34" text-anchor="end" font-size="20" font-weight="800" fill="${over?'#FF6B5E':'#7CF0A0'}">${tot} kg</text>`;
  s+=`<rect x="20" y="46" width="${W}" height="24" rx="8" fill="#2f2c38"/>`;
  let x=20; if(dogOn){ s+=`<rect x="${x}" y="46" width="${15*sc}" height="24" rx="8" fill="#E2B36E"/><text x="${x+21}" y="63" text-anchor="middle" font-size="14" font-weight="800" fill="#2a2018">DOG</text>`; x+=15*sc; }
  if(youOn){ s+=`<rect x="${x}" y="46" width="${80*sc}" height="24" rx="8" fill="#FF6B5E"/><text x="${x+40}" y="63" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">YOU</text>`; }
  const lx=20+lim*sc; s+=`<path d="M${lx},40 L${lx},76" stroke="#F6C945" stroke-width="4" stroke-dasharray="5 3"/><text x="${lx}" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#F6C945">ICE LIMIT</text>`;
  s+=`<text x="310" y="92" text-anchor="end" font-size="15" font-weight="800" fill="${over?'#FF6B5E':'#7CF0A0'}">${tot===0?'SAFE':over?'TOO MUCH!':'OK'}</text>`;
  return s+`</g>`; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0; GOOD=0;
  const hx=heroXBad(t); HXI=hx<BANK+10?hx:null;
  BEND=HXI==null?0:mix(3,9,clamp((BANK-hx)/600))+ (t>k.you?A(t,k.you,k.big)*5:0)+(t>k.big?A(t,k.big,k.big+0.2)*7:0);
  DCRK=(0.3+0.7*E(t,k.crack,k.crack+0.7))*(1-0.3*A(t,k.twist,k.twist+1));
  HCRK=t<k.feel?0:mix(0,0.55,E(t,k.feel+0.2,k.feel+1.4))+(t>k.you?E(t,k.you+0.2,k.big)*0.35:0)+(t>k.big?0.25*A(t,k.big,k.big+0.15):0);
  RING=t<k.big?0:E(t,k.big,k.big+0.18); SEEP=t<k.big?0:E(t,k.big+0.05,k.fz);
  // camera [s,x,y]
  const hookA=[1.18,350,430], hookB=[1.24,400,440], wide=[0.6,930,400], track=[0.68,1010,410], dogFol=[0.62,1060,400], close=[1.2,790,440], closeB=[1.25,780,446];
  const K=[[0,hookA],[k.crack,hookA],[k.bis-0.15,hookB],[k.bis+0.25,wide],[k.go+0.4,wide],[k.w80+0.3,track],[k.twist,track],[k.twist+0.9,dogFol],[k.you-0.1,dogFol],[k.you+0.5,close],[k.fz,closeB]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  let s=world();
  // duck (waddles away, then takes off when the dog runs past)
  const dk={x:150-t*18,y:FY-16,walk:(t*1.6)%1,flip:true,s:0.62,annoyed:true};
  if(t>k.go){ const fl=A(t,k.go,k.go+0.4); dk.fly=fl; dk.y=FY-16-E(t,k.go,k.go+2.5)*360; dk.x=150-k.go*18-E(t,k.go,k.go+2.5)*500; }
  if(t<k.go+2.6) s+=duck(dk);
  const d=dogBad(t), h=heroBad(t);
  s+=heroP(h)+dog(d);
  panel=s+snowfall();
  // ---- overlays (screen space) ----
  if(t>=0.45&&t<k.bis+0.2) over+=arrowLbl(SX(140-t*18),SY(FY-80)-8,'NOT IMPRESSED',popS(t,0.5)*(1-A(t,k.bis-0.1,k.bis+0.2))*0.9,'#fff','#2a2018');
  if(t<k.bis+0.3){ const kk=(t<0.1?1:popS(t,0.0))*(1-A(t,k.bis,k.bis+0.3)); over+=arrowLbl(SX(DOGX0+30),SY(FY+60),'ICE: THIN',kk,'#E5383B','#fff',true); }
  if(t>=k.bis-0.2&&t<k.feel+0.2) over+=poll(726,118,0.52*popS(t,k.bis-0.1)*(1-A(t,k.feel-0.1,k.feel+0.2)),{fill:A(t,k.bis,k.bis+1.2)});
  if(t>=k.w15&&t<k.twist+0.4){ const kk=popS(t,k.w15)*(1-A(t,k.twist+0.1,k.twist+0.4)); over+=badge(SX(DOGX0+10),SY(FY-150),'15 kg',{sc:kk,fs:26,bg:'#7CF0A0'}); }
  if(t>=k.w80&&t<k.you){ const kk=popS(t,k.w80)*(1-A(t,k.you-0.3,k.you)); over+=badge(SX(hx)+(SX(hx)>760?-130:130),SY(FY-250),'80 kg',{sc:kk,fs:28,bg:'#FF6B5E',fg:'#fff'}); }
  if(t>=k.himself-0.2&&t<k.you+0.1){ const kk=popS(t,k.himself-0.1)*(1-A(t,k.you-0.2,k.you+0.1)); over+=bubble(SX(1500)-10,SY(GY-250),300,96,`<text x="0" y="-8" text-anchor="middle" font-size="22" font-weight="800" fill="#2a2018">I WEIGH 15 KG.</text><text x="0" y="22" text-anchor="middle" font-size="22" font-weight="800" fill="#2a2018">YOU HAD PIZZA.</text>`,kk);
    over+=badge(SX(1500),SY(GY+40),'SAFE ✓',{sc:kk,fs:24,bg:'#3FB27F',fg:'#fff'}); }
  // bark inset (dog on the bank while the camera is on the hero)
  if(t>=k.bark-0.35&&t<k.fz+0.3){ const kk=popS(t,k.bark-0.3); const inner=bankCam(t); over+=insetFrame(740,96,300,210,'ON THE BANK',kk,inner,'#3FB27F'); }
  if(t>=k.bark&&t<k.fz+0.3){ over+=badge(905,334,'WOOF! WOOF!',{sc:popS(t,k.bark)*(t<k.bark+0.9?1:1),fs:26,bg:'#fff',rot:-5}); }
  if(t>=k.big-0.05) over+=starburstBig(SX(hx)+150,SY(FY-30),popS(t,k.big,0.2),'CRACK!');
  over+=iceLoad(t<0.2?popS(t,0.05):1,t<k.himself-0.6,t>=k.go+0.75,0);
  if(t>=k.big&&t<k.fz) shake=1.6; else if(t>=k.feel+0.1&&t<k.feel+0.5) shake=0.6;
  return {panel,over,shake}; }
function bankCam(t){ const keep=CAM; CAM={s:1.0,x:1460,y:GY-87}; let s=`<g transform="translate(150,105) scale(1.0) translate(-1460,${-(GY-87)})">`+sky()+bank()+bankProps()+dog(dogBad(t))+`</g>`; CAM=keep; return s; }
function starburstBig(x,y,k,txt){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:50; d+=(i?'L':'M')+(Math.cos(a)*rr*1.5)+','+(Math.sin(a)*rr); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="36" font-weight="900" fill="#2A5A7A">${txt}</text></g>`; }
// ================= HUD / overlays =================
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">YOUR DOG IS ON THE ICE...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+460*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"RUN OUT AND GRAB HIM",0.78,st.cross||0,0)+row(56,"STAY ON THE BANK, CALL HIM",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',up=false){ if(sc<=0.01) return ''; const w=txt.length*15+36; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="${up?18:-62}" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="${up?49:-31}" text-anchor="middle" font-size="23" font-weight="800" fill="${fg}">${txt}</text>${up?`<path d="M-14,18 L14,18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`}</g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function insetFrame(x,y,w,h,label,k,inner,col='#E5383B'){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="${col}"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
// ================= PAUSE DIAGRAM =================
function miniMan(x,y,sc,col='#2F7F9E',op=1){ return `<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><circle cx="0" cy="-92" r="18" fill="#C98D63" stroke="#fff" stroke-width="3"/><path d="M-12,-104 Q0,-118 14,-104" stroke="#2B1D18" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-16" y="-72" width="32" height="44" rx="10" fill="${col}" stroke="#fff" stroke-width="3"/><path d="M-8,-28 L-10,0 M8,-28 L10,0" stroke="#4A6FA5" stroke-width="10" stroke-linecap="round"/></g>`; }
function miniDog(x,y,sc,flip){ return dog({x,y,s:sc,pose:'stand',flip,eyes:'normal',lookX:3,wag:0.6}); }
function slab(x,y,w,bend,cr){ const b=bend; return `<path d="M${x-w/2},${y} Q${x},${y+b*2} ${x+w/2},${y} L${x+w/2},${y+20} Q${x},${y+20+b*2} ${x-w/2},${y+20}Z" fill="#BFE6F5" stroke="#fff" stroke-width="3"/>`+(cr>0?`<path d="M${x-6},${y+b} L${x+6},${y+b+8} L${x-4},${y+b+14} L${x+4},${y+b+22}" stroke="#E5383B" stroke-width="4" fill="none" opacity="${cr}"/>`:'')+`<rect x="${x-w/2}" y="${y+22+b}" width="${w}" height="60" fill="#1D5A86" opacity=".6"/>`; }
function phone(x,y,sc,t,t0){ let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect x="-80" y="-140" width="160" height="280" rx="24" fill="#1d1b24" stroke="#fff" stroke-width="4"/><rect x="-68" y="-118" width="136" height="230" rx="10" fill="#F4F1EC"/>`;
  s+=`<text x="0" y="-92" text-anchor="middle" font-size="16" font-weight="800" fill="#2a2018">CALL FOR HELP</text>`;
  const msgs=['WOOF','WOOF WOOF','WOOF?!']; msgs.forEach((m,i)=>{ const k=popS(t,t0+0.25+i*0.35); if(k>0.01) s+=`<g transform="translate(-10,${-62+i*44}) scale(${k})"><rect x="-48" y="-16" width="110" height="32" rx="12" fill="#3E6FC0"/><text x="7" y="7" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${m}</text></g>`; });
  const pk=Math.abs(Math.sin(T*9))*(t>t0?1:0); s+=`<g transform="translate(36,${90-pk*10})"><ellipse rx="26" ry="20" fill="${FUR}" stroke="${OL}" stroke-width="3"/><circle cx="-14" cy="-16" r="7" fill="${CREAM}"/><circle cx="0" cy="-20" r="7" fill="${CREAM}"/><circle cx="14" cy="-16" r="7" fill="${CREAM}"/></g>`;
  return s+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), bk=P_('m1.4'), rw=P_('m1.5'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lfg='#2a2018', lk=0;
  if(t<b){ // fire crews say: dog on the ice -> you stay on the bank
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/>`;
    s+=`<rect x="390" y="330" width="460" height="22" fill="#BFE6F5"/><rect x="390" y="352" width="460" height="160" fill="#1D5A86" opacity=".7"/><path d="M850,320 Q900,300 1030,300 L1030,512 L850,512Z" fill="#fff" opacity=".95"/>`;
    s+=miniDog(520,334,0.5,true)+badge(520,240,'DOG ON THE ICE',{sc:popS(t,a+0.2),fs:20,bg:'#fff'});
    s+=miniMan(950,300,1.2)+check(950,140,popS(t,a+2.4)*1.3)+badge(950,190,'STAY HERE',{sc:popS(t,a+2.3),fs:20,bg:'#3FB27F',fg:'#fff'});
    const gk=A(t,a+1.4,a+2.0); s+=miniMan(mix(900,720,gk),mix(300,326,gk),1.2,'#2F7F9E',0.55*gk)+stampX(720,250,44,popS(t,a+2.0));
    s+=`<path d="M880,420 L720,420" stroke="#E5383B" stroke-width="7" stroke-dasharray="14 10" opacity="${gk}"/><path d="M736,406 L716,420 L736,434" stroke="#E5383B" stroke-width="7" fill="none" opacity="${gk}"/>`;
    s+=badge(710,500,"DON'T GO AFTER IT",{sc:popS(t,a+2.2),fs:24,bg:'#E5383B',fg:'#fff'});
    label='FIRE CREWS SAY'; lk=popS(t,a); }
  else if(t<c){ // ice that holds a dog may not hold you
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/><path d="M710,120 L710,516" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".5"/>`;
    const bend=A(t,b+0.8,b+1.6)*12, cr=A(t,b+1.3,b+1.6);
    s+=slab(540,380,280,0,0)+miniDog(540,382,0.55,false)+badge(540,180,'15 kg',{sc:popS(t,b+0.1),fs:30,bg:'#7CF0A0'})+check(540,470,popS(t,b+0.6)*1.2);
    s+=slab(880,380,280,bend,cr)+`<g transform="translate(0,${bend*2})">${miniMan(880,380,1.45)}</g>`+badge(880,180,'80 kg',{sc:popS(t,b+0.6),fs:30,bg:'#FF6B5E',fg:'#fff'})+stampX(880,470,30,popS(t,b+1.5));
    label='SAME ICE'; lk=popS(t,b); }
  else { // Biscuit can't call for help. He can only bark.
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#16203A" stroke="#fff" stroke-width="4"/>`;
    s+=phone(530,330,1.05,t,c);
    const row=(y,txt,val,col,k)=>k<=0.01?'':`<g transform="translate(680,${y}) scale(${k})"><rect x="0" y="-26" width="340" height="52" rx="14" fill="#1d1b24" stroke="#fff" stroke-width="3"/><text x="18" y="9" font-size="22" font-weight="800" fill="#fff">${txt}</text><text x="322" y="9" text-anchor="end" font-size="24" font-weight="800" fill="${col}">${val}</text></g>`;
    s+=row(200,'CAN SWIM:','YES','#7CF0A0',popS(t,c+0.3))+row(270,'CAN BARK:','YES','#7CF0A0',popS(t,bk))+row(340,'CAN CALL FOR HELP:','NO','#FF6B5E',popS(t,c+0.9))+row(410,'CAN SAVE YOU:','NO','#FF6B5E',popS(t,bk+0.4));
    label="BISCUIT'S PHONE"; lk=popS(t,c); lcol='#fff'; }
  s+=badge(710,52,label,{sc:lk,fs:28,bg:lcol,fg:lfg});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ================= RIGHT MOVE =================
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="320" height="${30+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=36+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+5}" font-size="20" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function goodT(){ const G0=CLIP('n4').start; return {G0, stay:P_('n4.0'), call:P_('n4.1'), callE:PE('n4.1'), b:P_('h2.0'), come:P_('h2.1'), tr:P_('h2.2'), trE:PE('h2.2')}; }
function goodState(t){ const q=goodT(); const st={};
  // hero: stands at the bank edge, plants feet; on 'call' steps back + pats knees; crouch-lean with treat; clips the lead
  let h={x:1400,y:GY-4,face:'happy',flip:true,lookX:-6,armL:armL(-50,-80),armR:armR(52,-80)};
  const back=E(t,q.call+1.0,q.call+2.0); h.x=mix(1400,1540,back); if(back>0&&back<1){ h.walk=((t*2)%1); }
  if(t<q.call){ h.face='neutral'; h.lookX=-6; const r=A(t,q.stay+0.2,q.stay+0.6); h.armL=lerpA(armL(-50,-80),armL(-40,-92),r); h.armR=lerpA(armR(52,-80),armR(40,-92),r); }
  else if(t<q.b){ h.face='happy'; h.mouth=0; const r=A(t,q.call,q.call+0.3); h.armL=lerpA(armL(-50,-80),armL(-14,-196),r); h.armR=lerpA(armR(52,-80),armR(14,-196,1),r); if(t>q.call+1.0){ const p=A(t,q.call+1.0,q.call+1.3); h.armL=lerpA(h.armL,armL(-34,-66),p); h.armR=lerpA(h.armR,armR(34,-66),p); h.lean=-8*p; } }
  else { h.face=t<q.tr+0.2?'grin':'happy'; h.lean=-10; h.armL=armL(-34,-66); h.armR=armR(60,-76); h.holdR=t<q.trE+0.35?treat:null; if(Math.floor(t*4)%2&&t<q.come) h.armL=armL(-30,-60); }
  // dog: perks up on 'call', turns, trots across the ice to the hero, gets the treat, lead clipped
  const r0=q.call+0.7, r1=q.trE-0.15; let d={x:DOGX0,y:FY-10,pose:'stand',flip:true,eyes:'normal',lookX:4,wag:0.4,blink:blinkAt(T,4)};
  if(t<q.call+0.2){ d.flip=true; d.headAng=-4; }
  else if(t<r0){ d.ears=1-A(t,q.call+0.2,q.call+0.5)*0.4; d.flip=t>q.call+0.45?false:true; d.lookX=5; d.wag=1; d.headAng=-10; }
  else { const r=E(t,r0,r1); d.x=mix(DOGX0,1405,r); d.flip=false; d.pose=r<1?'run':'stand'; d.walk=(t*3)%1; d.wag=1.2; d.tongue=0.8; d.mouth=0.5; d.lookX=6;
    const hop=clamp((d.x-1240)/120); d.y=mix(FY-10,GY-4,hop)-Math.sin(hop*Math.PI)*36;
    if(t>=r1){ d.pose='sit'; d.eyes=t<q.trE+0.6?'happy':'happy'; d.rise=Math.max(0,Math.sin((t-r1)*8))*0.5*(t<r1+0.8?1:0); d.mouth=t>q.trE&&t<q.trE+0.5?Math.abs(Math.sin(T*16))*0.6:0.4; d.tongue=t>q.trE+0.5?0.8:0; d.headAng=-10; } }
  st.lead=t>=q.trE+0.45?A(t,q.trE+0.45,q.trE+0.8):0;
  st.hero=h; st.dog=d; return st; }
function goodPath(t){ let panel='', over='', shake=0; const q=goodT(); GOOD=1;
  HXI=null; BEND=0; HCRK=0; RING=0; SEEP=0; DCRK=t<q.call+1?0.55:0.55*(1-A(t,q.call+1,q.call+3));
  const st=goodState(t);
  const wide=[0.62,880,400], mid=[0.95,1330,350], mid2=[1.0,1360,350];
  const K=[[q.G0,wide],[q.tr-0.9,wide],[q.tr+0.1,mid],[q.trE+1.4,mid2]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  let s=world();
  const dk={x:80-(t-q.G0)*14,y:FY-16,walk:(t*1.6)%1,flip:true,s:0.62,annoyed:false}; s+=duck(dk);
  s+=heroP(st.hero)+dog(st.dog);
  if(st.lead>0){ const [cx,cy]=collarPt(st.dog); const hx=st.hero.x-60*HS, hy=st.hero.y-150*HS; s+=`<path d="M${cx},${cy} Q${mix(cx,hx,0.5)},${Math.max(cy,hy)+40} ${mix(cx,hx,st.lead)},${mix(cy,hy,st.lead)}" stroke="#D8433C" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  panel=s+snowfall();
  // overlays
  if(t>=q.stay&&t<q.call+2.4){ const kk=popS(t,q.stay+0.1)*(1-A(t,q.call+2.0,q.call+2.4)); over+=arrowLbl(SX(BANK+10),SY(GY+30),'STAY ON THE BANK ✓',kk,'#3FB27F','#fff',true); }
  if(t>=q.call+0.25&&t<q.call+1.6){ const kk=popS(t,q.call+0.3)*(1-A(t,q.call+1.3,q.call+1.6)); over+=badge(SX(DOGX0)+20,SY(FY-160),'!',{sc:kk*1.2,fs:36,bg:'#F6C945'}); }
  if(t>=q.call+1.0&&t<q.call+2.4){ const kk=popS(t,q.call+1.0)*(1-A(t,q.call+2.0,q.call+2.4)); over+=badge(SX(st.hero.x),SY(GY-330),'STEP BACK',{sc:kk,fs:22,bg:'#fff'}); }
  if(t>=q.trE+0.45&&t<q.trE+1.6) over+=badge(SX(st.hero.x)-150,SY(GY-200),'CLICK. LEAD ON.',{sc:popS(t,q.trE+0.5),fs:22,bg:'#fff',rot:-4});
  over+=checklist(392,22,0.82*popS(t,q.stay),[['STAY ON THE BANK',popS(t,q.stay+0.4)],['CALL HIM',popS(t,q.call+0.2)],['STEP BACK',popS(t,q.call+1.4)],['LEAD ON',popS(t,q.trE+0.6)]]);
  const onIce=st.dog.x<BANK-20; over+=iceLoad(1,onIce,false,1);
  return {panel,over,shake}; }
// ================= PUNCHLINE: VS screen =================
function vsCard(x,y,w,h,name,col,portrait,rows,hp,k){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})">`;
  s+=`<rect x="${-w/2}" y="0" width="${w}" height="${h}" rx="18" fill="#1d1b24" stroke="${col}" stroke-width="6"/>`;
  s+=`<rect x="${-w/2+16}" y="16" width="${w-32}" height="22" rx="8" fill="#3a3646"/><rect x="${-w/2+16}" y="16" width="${(w-32)*clamp(hp)}" height="22" rx="8" fill="${hp>0.3?'#7CF0A0':'#FF6B5E'}"/>`;
  s+=`<clipPath id="pc${name}"><rect x="${-w/2+16}" y="48" width="${w-32}" height="150" rx="12"/></clipPath><rect x="${-w/2+16}" y="48" width="${w-32}" height="150" rx="12" fill="${col}" opacity=".35"/><g clip-path="url(#pc${name})">${portrait}</g>`;
  s+=`<text x="0" y="230" text-anchor="middle" font-size="30" font-weight="900" fill="${col}">${name}</text>`;
  rows.forEach(([l,v,vc,rk],i)=>{ if(rk<=0.01) return; s+=`<g transform="translate(0,${268+i*40}) scale(${rk})"><text x="${-w/2+18}" y="0" font-size="20" font-weight="800" fill="#fff">${l}</text><text x="${w/2-18}" y="0" text-anchor="end" font-size="21" font-weight="900" fill="${vc}">${v}</text></g>`; });
  return s+`</g>`; }
function jeansIcon(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-22,-24 L22,-24 L26,26 L6,26 L0,-4 L-6,26 L-26,26Z" fill="#4A6FA5" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-22,-16 L22,-16" stroke="#F6C945" stroke-width="2"/></g>`; }
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="#2A1F4A"/>`;
  let r=''; for(let i=0;i<14;i++){ const a=(i/14)*360+T*12; r+=`<path d="M0,0 L900,-90 L900,90Z" transform="rotate(${a})" fill="#3B2C66" opacity=".8"/>`; } s+=`<g transform="translate(710,300)">${r}</g>`;
  for(let i=0;i<24;i++) s+=`<circle cx="${(hsh(i)*1080+T*60*(0.5+hsh(i+3)))%1080}" cy="${hsh(i+5)*608}" r="${1.5+hsh(i+4)*2.5}" fill="#fff" opacity=".7"/>`;
  s+=badge(710,40,'SURVIVAL FIGHT: ROUND 1',{sc:popS(t,st+0.1),fs:26,bg:'#F6C945'});
  const dogP=dog({x:-10,y:196,s:0.6,pose:'sit',flip:false,eyes:'happy',tongue:0.8,mouth:0.5,wag:1,headAng:-6});
  const KO=t>=m21e-0.05;
  const youP=person({x:0,y:340,s:0.72,face:KO?'shock':t>=m21?'sheepish':'neutral',seed:2,blink:blinkAt(T,2),mouth:0,armL:armL(-50,-80),armR:armR(52,-80),shake:KO?0.6:0},HERO);
  const rA=popS(t,m20+0.9), rB=popS(t,m20+1.9);
  s+=vsCard(530,84,280,380,'BISCUIT','#E2B36E',dogP,[['LEGS','4','#7CF0A0',rA],['FUR COAT','YES','#7CF0A0',rB],['WEIGHT','15 kg','#7CF0A0',popS(t,m20+2.6)]],1,popS(t,st+0.2));
  const youHP=t<m21?1:mix(1,0.03,E(t,m21+0.2,m21e-0.05));
  s+=vsCard(890,84,280,380,'YOU','#5EC8FF',youP,[['LEGS','2','#F6C945',rA],['FUR COAT',t>=m21+0.25?'JEANS':'NO',t>=m21+0.25?'#FF6B5E':'#FF6B5E',rB],['WEIGHT','80 kg','#FF6B5E',popS(t,m20+2.6)]],youHP,popS(t,st+0.35));
  s+=jeansIcon(980,250,1.4*popS(t,m21+0.3)*(1+0.08*Math.sin(T*10)));
  const vk=popS(t,st+0.5); s+=`<g transform="translate(710,300) scale(${vk*(1+0.05*Math.sin(T*8))}) rotate(-8)"><text x="0" y="22" text-anchor="middle" font-size="84" font-weight="900" fill="#F6C945" stroke="#2a2018" stroke-width="10" paint-order="stroke">VS</text></g>`;
  if(KO){ const k=popS(t,m21e-0.05,0.25); s+=`<g transform="translate(710,330) scale(${k}) rotate(-6)"><rect x="-250" y="-50" width="500" height="100" rx="18" fill="#E5383B" stroke="#fff" stroke-width="6"/><text x="0" y="20" text-anchor="middle" font-size="52" font-weight="900" fill="#fff">WINNER: BISCUIT</text></g>`; }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='noice') s=`<rect x="-34" y="10" width="68" height="12" fill="#BFE6F5"/><circle cx="0" cy="-22" r="10" fill="#fff"/><rect x="-9" y="-12" width="18" height="22" rx="5" fill="#fff"/><path d="M-30,-34 L30,24" stroke="#E5383B" stroke-width="7" stroke-linecap="round"/>`;
  if(kind==='lead') s=`<ellipse cx="-10" cy="6" rx="22" ry="14" fill="${FUR}" stroke="#fff" stroke-width="3"/><circle cx="12" cy="-10" r="12" fill="${FUR}" stroke="#fff" stroke-width="3"/><path d="M12,0 Q30,-10 30,-34" stroke="#E5383B" stroke-width="5" fill="none"/>`;
  if(kind==='call') s=`<path d="M-18,-30 Q-30,-30 -30,-18 Q-26,14 10,30 Q22,32 26,22 L18,10 Q12,8 6,14 Q-10,4 -14,-10 Q-8,-16 -10,-22Z" fill="#7CF0A0" stroke="#fff" stroke-width="3"/><path d="M8,-28 Q24,-24 28,-8 M10,-16 Q18,-14 20,-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.2');
  over+=badge(710,52,'DOG + ICE SAFETY',{sc:popS(t,q),fs:28,bg:'#2F6B8E',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.05+0.02*Math.sin(T*6):1); const fs=24; const y0=lines.length==1?8:-6;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-62" width="660" height="124" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-270,0) scale(1.2)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="40" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(705,165,q+0.05,'noice',['NEVER GO ON THE ICE','AFTER A PET'],'#3E6FC0',t<p1);
  over+=tile(705,305,p1,'lead',['NEAR ICE: DOG','ON A LEAD'],'#C8653A',t>=p1&&t<p2);
  over+=tile(705,445,p2,'call',['STILL STUCK? CALL','THE FIRE DEPARTMENT'],'#C8453A',t>=p2&&t<e+0.2);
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
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), bk=P_('m1.4'), rw=P_('m1.5');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.045*pk),x:cam.x+40*pk,y:cam.y-6*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'serious':t<ho?'worried':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=bk&&t<rw){ o.emo='curious'; o.smile=t>PE('m1.4')-0.4; o.wink=t>PE('m1.4')-0.35&&t<PE('m1.4')+0.2; }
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
    if(t>=P_('h2.2')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.4&&t<m21e+0.3){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21e+0.5) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Being a hero can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="lakeSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB6DE"/><stop offset=".7" stop-color="#CFE5F3"/><stop offset="1" stop-color="#EAF4FA"/></linearGradient>
<linearGradient id="lakeWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F5F8E"/><stop offset=".45" stop-color="#174C74"/><stop offset="1" stop-color="#0E2E48"/></linearGradient>
<linearGradient id="iceTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4F4FB"/><stop offset="1" stop-color="#B9DFF0"/></linearGradient>
<linearGradient id="iceFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4E6F8"/><stop offset=".5" stop-color="#7EC6E6"/><stop offset="1" stop-color="#4E98C4"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOUR DOG RUNS</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">ONTO A FROZEN LAKE?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
