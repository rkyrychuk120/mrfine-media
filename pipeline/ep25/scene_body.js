// ---------- ep25: e-bike charging overnight (night flat dollhouse cutaway, split-screen sleeper vs battery, X-ray cells, lock-screen punchline) ----------
const HERO={skin:'#D9A07A',hair:'#2E211B',top:'#E07A2E',pants:'#2D3550',shoe:'#F4F1EC',hairStyle:'full'};
const HEROPJ={skin:'#D9A07A',hair:'#2E211B',top:'#5B7BC4',pants:'#4A5A8C',shoe:'#F4F1EC',hairStyle:'full',pj:'#8FA8E0'};
const FY=700, CEIL=40, PART=600, BIKEX=1150, DOORX=1424, OUTX=1322, HS=1.1;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
let NIGHT=0, LAMP=1, HEAT=0, SMK=0, UNDER=0, FLAME=0, EVE=0, ALARM=0;
// ----- key times -----
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  plug:0.55, look:P_('h1.0')-0.1, walk0:P_('h1.1')+0.05, walk1:P_('h1.1')+2.0, off:PE('h1.1')+0.62,
  three:P_('n2.0'), split0:P_('n2.1')-0.2, split1:P_('n3.0')-0.1, hiss:P_('n3.0')+0.25, fill:P_('n3.1'), path:P_('n3.2'),
  wake:P_('h2.0')-0.05, fz:PE('h2.1')+0.32 }); return KT; }
// ----- small helpers -----
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
function glow(x,y,r,col,op){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gl_${col})" opacity="${op}"/>`; }
// ----- flat: walls -----
function windowNight(x,y,w,h,eve=0){ let s=`<rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="6" fill="#E9E4DC" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#nightSky)"/>`;
  if(eve>0) s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#eveSky)" opacity="${eve}"/>`;
  const mx=x+w*mix(0.25,0.75,NIGHT>0.5?clamp((T-kt().off)/6):0);
  if(eve<0.9){ s+=`<circle cx="${mx}" cy="${y+h*0.28}" r="${h*0.12}" fill="#FFF6D8" opacity="${1-eve}"/><circle cx="${mx}" cy="${y+h*0.28}" r="${h*0.24}" fill="#FFF6D8" opacity="${0.15*(1-eve)}"/>`;
    for(let i=0;i<10;i++) s+=`<circle cx="${x+hsh(i+x)*w}" cy="${y+hsh(i+y)*h*0.5}" r="1.6" fill="#fff" opacity="${(0.4+0.4*Math.sin(T*2+i))*(1-eve)}"/>`; }
  else s+=`<circle cx="${x+w*0.3}" cy="${y+h*0.72}" r="${h*0.16}" fill="#FFB25A"/>`;
  let sk=`M${x},${y+h}`; for(let i=0;i<7;i++){ const bx=x+i*w/7, bh=h*(0.25+hsh(i+x*3)*0.35); sk+=` L${bx},${y+h-bh} L${bx+w/7},${y+h-bh}`; }
  s+=`<path d="${sk} L${x+w},${y+h}Z" fill="${eve>0.5?'#5A3E5E':'#232A4E'}"/>`;
  for(let i=0;i<9;i++) if(hsh(i+w)>0.4) s+=`<rect x="${x+8+hsh(i+5)*(w-20)}" y="${y+h-12-hsh(i+9)*h*0.2}" width="6" height="7" fill="#FFD27A" opacity=".8"/>`;
  s+=`<path d="M${x+w/2},${y} L${x+w/2},${y+h} M${x},${y+h/2} L${x+w},${y+h/2}" stroke="#E9E4DC" stroke-width="8"/><rect x="${x-18}" y="${y+h+8}" width="${w+36}" height="14" rx="4" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function frontDoor(x){ const H=440, W=150, top=FY-H; let s=`<rect x="${x-W/2-12}" y="${top-14}" width="${W+24}" height="${H+14}" fill="#E9E4DC" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${x-W/2}" y="${top}" width="${W}" height="${H}" fill="#7A4E30" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${x-W/2+16}" y="${top+20}" width="${W-32}" height="170" rx="6" fill="none" stroke="#5E3A22" stroke-width="5"/><rect x="${x-W/2+16}" y="${top+210}" width="${W-32}" height="200" rx="6" fill="none" stroke="#5E3A22" stroke-width="5"/>`;
  s+=`<circle cx="${x+W/2-22}" cy="${FY-220}" r="9" fill="#F6C945" stroke="${OL}" stroke-width="3"/><rect x="${x-14}" y="${top+60}" width="28" height="8" rx="3" fill="#3a2a24"/><circle cx="${x}" cy="${top+100}" r="6" fill="#DCC9A0" stroke="${OL}" stroke-width="2"/>`;
  s+=`<rect x="${x-W/2-10}" y="${FY-8}" width="${W+20}" height="10" fill="#6E6158"/>`;
  return s; }
function bedroom(){ let s='';
  s+=`<rect x="0" y="${CEIL}" width="${PART}" height="${FY-CEIL}" fill="#C9C3E0"/>`;
  for(let x=20;x<PART;x+=48) s+=`<path d="M${x},${CEIL} L${x},${FY-110}" stroke="#B9B2D6" stroke-width="12" opacity=".6"/>`;
  s+=`<rect x="0" y="${FY-110}" width="${PART}" height="110" fill="#ADA5CC"/><path d="M0,${FY-110} L${PART},${FY-110}" stroke="${OL}" stroke-width="3" opacity=".5"/>`;
  s+=windowNight(300,180,170,190);
  // posters
  s+=`<g transform="translate(110,170) rotate(-4)"><rect width="110" height="150" fill="#1E2A4F" stroke="${OL}" stroke-width="3"/><circle cx="55" cy="60" r="30" fill="#E05A47"/><path d="M15,120 L95,120" stroke="#F6C945" stroke-width="8"/><text x="55" y="142" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">RIDE FAST</text></g>`;
  s+=`<g transform="translate(500,200) rotate(3)"><rect width="74" height="96" fill="#FFE8A3" stroke="${OL}" stroke-width="3"/><path d="M14,70 L30,40 L44,58 L60,30" stroke="#3E6FC0" stroke-width="5" fill="none"/></g>`;
  // shelf
  s+=`<rect x="80" y="400" width="170" height="10" fill="#7A5230" stroke="${OL}" stroke-width="3"/>`;
  ['#E5484D','#3E6FC0','#F6C945','#3FB27F'].forEach((c,i)=>s+=`<rect x="${92+i*18}" y="${358+(i%2)*6}" width="16" height="${42-(i%2)*6}" fill="${c}" stroke="${OL}" stroke-width="2.5"/>`);
  s+=`<rect x="180" y="370" width="42" height="30" rx="4" fill="#8A8F9E" stroke="${OL}" stroke-width="2.5"/>`;
  // light switch by the door
  s+=`<g transform="translate(565,420)"><rect x="-14" y="-20" width="28" height="40" rx="5" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><rect x="-5" y="${NIGHT>0.5?0:-12}" width="10" height="12" rx="2" fill="#fff" stroke="${OL}" stroke-width="2"/></g>`;
  // ceiling lamp
  s+=`<path d="M300,${CEIL} L300,${CEIL+40}" stroke="#2a2730" stroke-width="4"/><path d="M270,${CEIL+40} L330,${CEIL+40} L318,${CEIL+70} L282,${CEIL+70}Z" fill="#F4E3B8" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function bedBack(){ // headboard + mattress + pillow (behind the sleeper)
  return `<rect x="56" y="${FY-300}" width="34" height="300" rx="10" fill="#7A5230" stroke="${OL}" stroke-width="4"/><rect x="64" y="${FY-150}" width="440" height="96" rx="18" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/><rect x="70" y="${FY-58}" width="430" height="24" fill="#7A5230" stroke="${OL}" stroke-width="3"/><path d="M80,${FY-34} L80,${FY} M490,${FY-34} L490,${FY}" stroke="#5E3E22" stroke-width="10"/><ellipse cx="150" cy="${FY-166}" rx="72" ry="28" fill="#FFF8EA" stroke="${OL}" stroke-width="4"/>`; }
function blanket(k){ // k 1 = lying (covers chest..feet), 0 = sitting (covers legs)
  const x0=mix(410,250,k), top=FY-mix(190,208,k);
  return `<path d="M${x0},${top+10} Q${x0+10},${top-12} ${x0+60},${top-6} L500,${top-2} Q512,${top+40} 504,${FY-50} L${x0-6},${FY-50} Q${x0-16},${top+40} ${x0},${top+10}Z" fill="#3FA796" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M${x0+20},${top+20} Q${(x0+500)/2},${top+6} 490,${top+22}" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/><path d="M${x0+30},${top+44} L480,${top+44}" stroke="#2E8576" stroke-width="5" opacity=".6"/>`; }
function nightstand(){ return `<g transform="translate(548,${FY})"><rect x="-38" y="-96" width="76" height="96" rx="6" fill="#B07A4A" stroke="${OL}" stroke-width="4"/><path d="M-30,-60 L30,-60" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-36" r="5" fill="${OL}"/><path d="M-10,-96 L-14,-140 L14,-140 L10,-96Z" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/><path d="M-26,-140 L26,-140 L18,-178 L-18,-178Z" fill="#F6C945" stroke="${OL}" stroke-width="3"/></g>`; }
function partition(){ // edge-on wall with a closed door + gap under it
  return `<rect x="${PART}" y="${CEIL}" width="28" height="${FY-CEIL-6}" fill="#B8A487" stroke="${OL}" stroke-width="3"/><rect x="${PART+4}" y="${FY-430}" width="20" height="424" fill="#8A5A36" stroke="${OL}" stroke-width="2.5"/><circle cx="${PART+14}" cy="${FY-220}" r="6" fill="#F6C945" stroke="${OL}" stroke-width="2"/>`; }
function hallway(eve){ let s='';
  s+=`<rect x="${PART+28}" y="${CEIL}" width="${1500-PART-28}" height="${FY-CEIL}" fill="#E3D3B4"/>`;
  for(let x=PART+50;x<1500;x+=60) s+=`<path d="M${x},${CEIL} L${x},${FY-120}" stroke="#D6C29C" stroke-width="3"/>`;
  s+=`<rect x="${PART+28}" y="${FY-120}" width="${1500-PART-28}" height="120" fill="#8FA88C"/><path d="M${PART+28},${FY-120} L1500,${FY-120}" stroke="${OL}" stroke-width="3" opacity=".5"/>`;
  s+=windowNight(780,170,140,150,eve);
  // wall clock
  const ca=clockAng(); s+=`<g transform="translate(1040,170)"><circle r="34" fill="#F4F1EC" stroke="${OL}" stroke-width="5"/>${[0,1,2,3].map(k=>`<path d="M0,-27 L0,-21" stroke="${OL}" stroke-width="4" transform="rotate(${k*90})"/>`).join('')}<path d="M0,0 L0,-16" stroke="${OL}" stroke-width="5" stroke-linecap="round" transform="rotate(${ca/12})"/><path d="M0,0 L0,-25" stroke="#E5383B" stroke-width="3.5" stroke-linecap="round" transform="rotate(${ca})"/><circle r="4" fill="${OL}"/></g>`;
  // bench under window + plant
  s+=`<g transform="translate(850,${FY})"><rect x="-110" y="-84" width="220" height="18" rx="6" fill="#B07A4A" stroke="${OL}" stroke-width="4"/><path d="M-96,-66 L-96,0 M96,-66 L96,0" stroke="#7A5230" stroke-width="10"/><rect x="-80" y="-56" width="60" height="40" rx="6" fill="#3E6FC0" stroke="${OL}" stroke-width="3"/><rect x="20" y="-46" width="44" height="30" rx="6" fill="#E5484D" stroke="${OL}" stroke-width="3"/></g>`;
  s+=`<g transform="translate(700,${FY})"><path d="M-24,0 L-28,-50 L28,-50 L24,0Z" fill="#C8653A" stroke="${OL}" stroke-width="4"/>${[-40,-14,12,36].map((a,i)=>`<path d="M0,-50 Q${a*0.6},${-110-i*8} ${a},${-140-(i%2)*24}" stroke="#2E7D4F" stroke-width="14" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  // coat hooks + jacket + helmet above the bike
  s+=`<path d="M1170,300 L1300,300" stroke="#7A5230" stroke-width="9"/><path d="M1186,300 q-10,40 -30,70 l50,0 q-6,-34 -20,-70Z" fill="#3E6FC0" stroke="${OL}" stroke-width="3"/><path d="M1250,302 q-34,6 -34,40 q0,22 34,22 q34,0 34,-22 q0,-34 -34,-40Z" fill="#F6C945" stroke="${OL}" stroke-width="3"/><path d="M1222,340 L1278,340" stroke="${OL}" stroke-width="3"/>`;
  // shoes by the door
  s+=`<ellipse cx="1330" cy="${FY-8}" rx="22" ry="9" fill="#E5484D" stroke="${OL}" stroke-width="3"/><ellipse cx="1360" cy="${FY-8}" rx="22" ry="9" fill="#E5484D" stroke="${OL}" stroke-width="3"/>`;
  s+=frontDoor(DOORX);
  // wall outlet
  s+=`<rect x="${OUTX-16}" y="${FY-92}" width="32" height="44" rx="5" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><path d="M${OUTX-5},${FY-78} L${OUTX-5},${FY-70} M${OUTX+5},${FY-78} L${OUTX+5},${FY-70}" stroke="${OL}" stroke-width="3"/>`;
  // ceiling lamp + smoke alarm
  s+=`<path d="M960,${CEIL} L960,${CEIL+36}" stroke="#2a2730" stroke-width="4"/><path d="M928,${CEIL+36} L992,${CEIL+36} L980,${CEIL+64} L940,${CEIL+64}Z" fill="#F4E3B8" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function shell(){ let s=`<rect x="-900" y="-600" width="3400" height="2000" fill="#141826"/>`;
  s+=`<rect x="-30" y="0" width="1560" height="${CEIL}" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="-30" y="${FY}" width="1560" height="190" fill="#A8774A"/>`; for(let x=-30;x<1540;x+=80) s+=`<path d="M${x},${FY} L${x-50},${FY+190}" stroke="#8E6038" stroke-width="3"/>`;
  s+=`<rect x="-30" y="${FY+40}" width="1560" height="150" fill="#5E4A3A"/><path d="M-30,${FY} L1530,${FY}" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="-30" y="0" width="30" height="${FY+40}" fill="#C8BBA6" stroke="${OL}" stroke-width="3"/><rect x="1500" y="0" width="30" height="${FY+40}" fill="#C8BBA6" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function clockAng(){ const k=kt(); if(EVE>0) return 19*30*12+ (T-CLIP('n4').start)*400; if(T<k.three-0.3) return 23*360+(T*2); return 23*360+40*6+ E(T,k.three-0.3,k.three+0.6)*(3*360+20*6)+ (T-k.three)*3; }
function smokeAlarm(x,y,k){ const on=ALARM>0&&Math.sin(T*18)>0; let s=`<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="34" ry="11" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><path d="M-26,4 Q0,20 26,4" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/><circle cx="16" cy="9" r="4" fill="${on?'#FF3B30':'#7A2E2E'}"/>`;
  if(ALARM>0){ s+=`<circle cx="-8" cy="10" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="6" cy="10" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="-8" cy="11" r="2.4" fill="${OL}"/><circle cx="6" cy="11" r="2.4" fill="${OL}"/>`; if(on) s+=`<circle cx="16" cy="9" r="18" fill="#FF3B30" opacity=".25"/>`; }
  return s+`</g>`; }
// ----- e-bike + charger -----
function wheel(x,y,r,rot){ let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${OL}" stroke-width="14"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3A3A44" stroke-width="9"/><circle cx="${x}" cy="${y}" r="${r-8}" fill="none" stroke="#B9C0C9" stroke-width="3"/>`;
  for(let i=0;i<8;i++){ const a=rot+i*Math.PI/4; s+=`<path d="M${x},${y} L${x+Math.cos(a)*(r-8)},${y+Math.sin(a)*(r-8)}" stroke="#9AA3AD" stroke-width="2"/>`; }
  return s+`<circle cx="${x}" cy="${y}" r="9" fill="#5C6670" stroke="${OL}" stroke-width="3"/>`; }
const BAT={x:BIKEX-14, y:FY-118, rot:-32, w:104, h:36};
const batPt=(lx,ly)=>{ const a=BAT.rot*Math.PI/180; return [BAT.x+lx*Math.cos(a)-ly*Math.sin(a), BAT.y+lx*Math.sin(a)+ly*Math.cos(a)]; };
function bike(o={}){ const r=62, wy=FY-r, rx=BIKEX-112, fx=BIKEX+118; let s='';
  s+=wheel(rx,wy,r,0.3)+wheel(fx,wy,r,1.1);
  const C='#2BA39A', CD='#1E7D76', th=12;
  const seat=[BIKEX-70,FY-206], crank=[BIKEX-20,wy+4], head=[BIKEX+86,FY-200];
  const tube=(a,b,w=th,c=C)=>`<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="${OL}" stroke-width="${w+7}" stroke-linecap="round"/><path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  s+=tube([rx,wy],crank,9,CD)+tube([rx,wy],seat,9,CD)+tube(crank,seat)+tube(crank,head)+tube(head,[fx,wy],10,'#5C6670');
  // rear rack + mudguard
  s+=`<path d="M${rx-50},${FY-150} L${seat[0]+10},${FY-150}" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M${rx-50},${FY-150} L${seat[0]+10},${FY-150}" stroke="#5C6670" stroke-width="5"/><path d="M${rx-40},${FY-150} L${rx},${wy}" stroke="#5C6670" stroke-width="5"/>`;
  s+=`<path d="M${fx-70},${wy-30} Q${fx},${wy-r-22} ${fx+70},${wy-30}" stroke="${OL}" stroke-width="9" fill="none"/><path d="M${fx-70},${wy-30} Q${fx},${wy-r-22} ${fx+70},${wy-30}" stroke="#E9E4DC" stroke-width="4" fill="none"/>`;
  // seat post, saddle, stem, bars, light
  s+=tube(seat,[seat[0]-6,seat[1]-24],7,'#5C6670')+`<path d="M${seat[0]-44},${seat[1]-28} Q${seat[0]-6},${seat[1]-44} ${seat[0]+30},${seat[1]-30} L${seat[0]+24},${seat[1]-18} L${seat[0]-40},${seat[1]-18}Z" fill="#2a2730" stroke="${OL}" stroke-width="3"/>`;
  s+=tube(head,[head[0]-14,head[1]-46],7,'#5C6670')+`<path d="M${head[0]-40},${head[1]-46} L${head[0]+6},${head[1]-50}" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M${head[0]-36},${head[1]-46} L${head[0]-20},${head[1]-47}" stroke="#2a2730" stroke-width="8" stroke-linecap="round"/>`;
  s+=`<rect x="${head[0]+6}" y="${head[1]+8}" width="22" height="16" rx="5" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/>`;
  // crank + pedal
  s+=`<circle cx="${crank[0]}" cy="${crank[1]}" r="18" fill="#9AA3AD" stroke="${OL}" stroke-width="3"/><path d="M${crank[0]},${crank[1]} L${crank[0]+20},${crank[1]+26}" stroke="#2a2730" stroke-width="7"/><rect x="${crank[0]+8}" y="${crank[1]+22}" width="28" height="9" rx="3" fill="#2a2730"/>`;
  // battery pack on the down tube
  const hcol=lc('#3B4452','#C9472F',clamp(HEAT*1.2-0.2));
  s+=`<g transform="translate(${BAT.x},${BAT.y}) rotate(${BAT.rot})"><rect x="${-BAT.w/2}" y="${-BAT.h/2}" width="${BAT.w}" height="${BAT.h}" rx="10" fill="${hcol}" stroke="${OL}" stroke-width="4"/><rect x="${-BAT.w/2+8}" y="${-BAT.h/2+6}" width="${BAT.w-16}" height="7" rx="3" fill="#fff" opacity=".18"/>`;
  const lvl=o.charge==null?0.05:o.charge; for(let i=0;i<5;i++) s+=`<rect x="${-30+i*12}" y="4" width="9" height="7" rx="2" fill="${i<Math.ceil(lvl*5)?(lvl>=1?'#3FE08A':'#7CF0A0'):'#2a2730'}" opacity="${i===Math.ceil(lvl*5)-1&&lvl<1&&o.plugged?0.4+0.6*Math.abs(Math.sin(T*4)):1}"/>`;
  if(HEAT>0.55){ const p=clamp((HEAT-0.55)/0.45); s+=`<path d="M-30,-18 L-20,-12 L-10,-19 M8,-18 L18,-11" stroke="${OL}" stroke-width="3" opacity="${p}"/>`; }
  s+=`</g>`;
  if(HEAT>0.3) s+=glow(BAT.x,BAT.y,80+HEAT*60,'red',clamp((HEAT-0.3)*1.3)*(0.7+0.3*Math.sin(T*6)));
  return s; }
// charger brick on the floor + cables. o.own: original charger (teal, matches bike)
function charger(o={}){ const bx=1218, by=FY-16; const port=batPt(-BAT.w/2+6,8); let s='';
  if(o.plugged!==false){ const px=o.plugX!=null?o.plugX:port[0], py=o.plugY!=null?o.plugY:port[1];
    s+=`<path d="M${px},${py} C${px-6},${FY-20} ${bx-60},${FY-4} ${bx-26},${by}" stroke="${OL}" stroke-width="7" fill="none"/><path d="M${px},${py} C${px-6},${FY-20} ${bx-60},${FY-4} ${bx-26},${by}" stroke="#2a2730" stroke-width="4" fill="none"/>`;
    s+=`<rect x="${px-7}" y="${py-6}" width="14" height="12" rx="3" fill="#2a2730" stroke="${OL}" stroke-width="2"/>`; }
  else if(o.loose){ const [px,py]=o.loose; s+=`<path d="M${px},${py} C${px+10},${FY-10} ${bx-50},${FY-2} ${bx-26},${by}" stroke="${OL}" stroke-width="7" fill="none"/><path d="M${px},${py} C${px+10},${FY-10} ${bx-50},${FY-2} ${bx-26},${by}" stroke="#2a2730" stroke-width="4" fill="none"/><rect x="${px-7}" y="${py-6}" width="14" height="12" rx="3" fill="#2a2730" stroke="${OL}" stroke-width="2"/>`; }
  s+=`<path d="M${bx+26},${by} C${bx+60},${FY-2} ${OUTX-10},${FY-20} ${OUTX},${FY-72}" stroke="${OL}" stroke-width="7" fill="none"/><path d="M${bx+26},${by} C${bx+60},${FY-2} ${OUTX-10},${FY-20} ${OUTX},${FY-72}" stroke="#2a2730" stroke-width="4" fill="none"/>`;
  const col=o.own?'#2BA39A':'#1E1C22', hc=o.own?'#2BA39A':lc('#1E1C22','#7A2A1E',clamp(HEAT*1.4-0.3));
  s+=`<rect x="${bx-30}" y="${by-16}" width="60" height="30" rx="8" fill="${hc}" stroke="${OL}" stroke-width="3"/><circle cx="${bx+18}" cy="${by-5}" r="4" fill="${o.plugged===false?'#555':(o.full?'#3FE08A':'#FF4B3E')}"/>`;
  if(o.own) s+=`<path d="M${bx-16},${by} L${bx-6},${by-8} L${bx+2},${by}" stroke="#fff" stroke-width="3" fill="none"/>`;
  else { s+=`<text x="${bx-6}" y="${by+4}" text-anchor="middle" font-size="9" font-weight="800" fill="#bbb">UNI</text>`; }
  if(o.tag){ const k=o.tag; s+=`<g transform="translate(${bx-28},${by-14}) rotate(${-14+Math.sin(T*2)*4})"><path d="M0,0 L-34,-30" stroke="#C9B48A" stroke-width="2"/><g transform="translate(-60,-44) scale(${k})"><rect x="-44" y="-18" width="88" height="34" rx="6" fill="#FFF3C4" stroke="${OL}" stroke-width="2.5"/><text x="0" y="-3" text-anchor="middle" font-size="11" font-weight="800" fill="${OL}">FITS ALL!</text><text x="0" y="11" text-anchor="middle" font-size="11" font-weight="800" fill="#E5383B">$4.99</text></g></g>`; }
  return s; }
// smoke: column from the battery to the ceiling, a band under the ceiling that spreads left, wisps under the bedroom door
function smoke(level,under){ if(level<=0.01&&under<=0.01) return ''; let s=''; const src=batPt(0,-10);
  const col=(i)=>lc('#55545C','#7A7680',hsh(i)), reach=clamp(level)*720, depth=70+level*330;
  // rising column
  for(let i=0;i<14;i++){ const p=((T*0.55+i/14)%1); if(level<0.05) break; const y=mix(src[1],CEIL+30,p), x=src[0]+Math.sin(p*5+i)*20*p-p*30; const r=18+p*60*Math.min(1,level*3);
    s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${col(i)}" opacity="${Math.min(0.75,level*3)*(p<0.1?p*10:1)}"/>`; }
  // band
  let d=`M1500,${CEIL}`; const X0=1500, x1=Math.max(PART+28,1340-reach);
  for(let x=X0;x>=x1;x-=20){ const k=clamp((x-x1)/180); const dep=depth*(0.35+0.65*k)*(0.85+0.15*Math.sin(x/40+T*1.3)); d+=` L${x},${CEIL+dep}`; }
  d+=` L${x1},${CEIL} Z`;
  s+=`<path d="${d}" fill="url(#smokeBand)" opacity="${Math.min(0.96,level*2.2)}"/>`;
  for(let i=0;i<42;i++){ const x=X0-hsh(i+2)*(X0-x1); const k=clamp((x-x1)/180); const y=CEIL+depth*(0.35+0.65*k)*(0.6+hsh(i+7)*0.4)+Math.sin(T*1.1+i)*10; const r=38+hsh(i+11)*52;
    s+=`<circle cx="${x+Math.sin(T*0.6+i)*14}" cy="${y}" r="${r*(0.6+0.4*k)}" fill="${col(i+40)}" opacity="${Math.min(0.7,level*1.8)}"/>`; }
  // creeping under the bedroom door + bedroom ceiling
  if(under>0.01){ for(let i=0;i<8;i++){ const p=((T*0.5+i/8)%1); const x=PART+10-p*260*under, y=FY-14-p*90-Math.sin(p*6+i)*10; s+=`<circle cx="${x}" cy="${y}" r="${14+p*34}" fill="#6E6A74" opacity="${0.7*under*(1-p*0.8)}"/>`; }
    s+=`<path d="M${PART+2},${CEIL} L${PART-340*under},${CEIL} Q${PART-260*under},${CEIL+90*under} ${PART+2},${CEIL+120*under}Z" fill="#5E5B66" opacity="${0.75*under}"/>`; for(let i=0;i<6;i++){ s+=`<circle cx="${PART-20-hsh(i+5)*300*under}" cy="${CEIL+20+hsh(i+9)*60*under+Math.sin(T+i)*6}" r="${24+hsh(i)*20}" fill="#6E6A74" opacity="${0.5*under}"/>`; } }
  return s; }
function flames(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<5;i++){ const h=(26+hsh(i)*30)*k*(0.8+0.25*Math.sin(T*14+i*2)), dx=(i-2)*12;
    s+=`<path d="M${x+dx-10},${y} Q${x+dx-12},${y-h*0.6} ${x+dx},${y-h} Q${x+dx+12},${y-h*0.6} ${x+dx+10},${y}Z" fill="${i%2?'#FFB13B':'#FF6A2B'}" stroke="${OL}" stroke-width="2" opacity=".95"/>`; }
  return glow(x,y-20,90*k,'red',0.6*k)+s; }
// ----- hero -----
function heroStand(o){ return person(Object.assign({x:990,y:FY,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero')},o),o.st||HERO); }
function legsBed(th){ const a=90-th; return {aL:a-3,aR:a+3,lL:0,lR:0}; }
function heroBed(th,o){ // th 90 = lying (head left), 0 = sitting up
  const k=th/90, P={x:mix(372,372,k),y:mix(FY-168,FY-196,k),th,S:HS,seed:1,o:Object.assign({face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),armL:armL(-50,-80),armR:armR(52,-80)},o)};
  const oo=Object.assign({x:0,y:0,s:1,seed:1},P.o); oo.legsSvg=legsSvg2(legsBed(th),HEROPJ); return g(bodyTr(P),person(oo,HEROPJ)); }
function legsSvg2(L,st){ let s=''; const hip=[[-18,-66],[18,-66]];
  [[L.aL,L.lL],[L.aR,L.lR]].forEach(([a,lift],i)=>{ const r=a*Math.PI/180, len=66; const fx=hip[i][0]+Math.sin(r)*len, fy=hip[i][1]+Math.cos(r)*len;
    s+=`<path d="M${hip[i][0]},${hip[i][1]} L${fx},${fy}" stroke="${OL}" stroke-width="32" stroke-linecap="round"/><path d="M${hip[i][0]},${hip[i][1]} L${fx},${fy}" stroke="${st.pants}" stroke-width="24" stroke-linecap="round"/>`; });
  return s; }
function bodyTr(P){ return `translate(${P.x},${P.y}) rotate(${-(P.th||0)}) scale(${P.S||1}) translate(0,66)`; }
function seated(o){ // sitting on the hallway bench, front view
  const P={x:o.x||850,y:FY-84,S:HS}; const oo=Object.assign({x:0,y:0,s:1,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero')},o); delete oo.x; oo.x=0;
  let legs=''; const hip=[[-18,-66],[18,-66]]; hip.forEach(([hx,hy],i)=>{ const sd=i?1:-1, kx=hx+sd*10, ky=-58, fx=hx+sd*8, fy=8; legs+=`<path d="M${hx},${hy} L${kx},${ky} L${fx},${fy}" stroke="${OL}" stroke-width="36" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${hx},${hy} L${kx},${ky} L${fx},${fy}" stroke="${HERO.pants}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="${kx}" cy="${ky-2}" rx="18" ry="15" fill="${HERO.pants}" stroke="${OL}" stroke-width="3"/><ellipse cx="${fx+sd*5}" cy="${fy+2}" rx="19" ry="10" fill="${HERO.shoe}" stroke="${OL}" stroke-width="4"/>`; });
  oo.legsSvg=legs; return g(`translate(${P.x},${P.y}) scale(${P.S}) translate(0,66)`,person(oo,HERO)); }
// ----- HUD -----
function batWidget(k,charge,heat,line2){ if(k<=0.01) return ''; const hc=heat>0.66?'#FF6B5E':heat>0.33?'#F6C945':'#3FB27F'; let s=`<g transform="translate(24,18) scale(${k})"><rect width="330" height="92" rx="16" fill="#1d1b24" stroke="${hc}" stroke-width="3"/>`;
  s+=`<g transform="translate(40,46)"><rect x="-24" y="-14" width="44" height="28" rx="5" fill="none" stroke="#fff" stroke-width="3"/><rect x="20" y="-6" width="5" height="12" fill="#fff"/><rect x="-21" y="-11" width="${38*clamp(charge)}" height="22" rx="3" fill="${charge>=1?'#3FE08A':'#7CF0A0'}"/></g>`;
  s+=`<text x="80" y="36" font-size="21" font-weight="800" fill="#fff">CHARGE: ${Math.round(charge*100)}%${charge>=1?' ✓':''}</text>`;
  s+=`<text x="80" y="70" font-size="18" font-weight="800" fill="${hc}">HEAT</text><rect x="134" y="54" width="180" height="20" rx="8" fill="#2f2c38"/><rect x="134" y="54" width="${180*clamp(heat)}" height="20" rx="8" fill="${hc}"/>`;
  if(line2) s+=`<text x="224" y="70" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" stroke="#141218" stroke-width="3" paint-order="stroke">${line2}</text>`;
  if(heat>0.66) s+=`<circle cx="310" cy="22" r="7" fill="#FF6B5E" opacity="${0.5+0.5*Math.sin(T*10)}"/>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">E-BIKE AT 5%. CHARGE IT...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+10}" font-size="25" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+10}" text-anchor="end" font-size="25" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+520*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"WHILE I SLEEP",0.78,st.cross||0,0)+row(56,"ONLY WHEN I'M AWAKE",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',up=false){ if(sc<=0.01) return ''; const w=txt.length*17+36; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="${up?18:-62}" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="${up?49:-31}" text-anchor="middle" font-size="25" font-weight="800" fill="${fg}">${txt}</text>${up?`<path d="M-14,18 L14,18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`}</g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function insetFrame(x,y,w,h,label,k,inner,col='#E5383B'){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="${col}"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
// X-ray of the battery pack: 3 x 6 cells heat up one after another (heat 0..1)
function xrayCells(w,h,heat,hiss){ let s=`<rect width="${w}" height="${h}" fill="#0E1A33"/>`; for(let i=0;i<8;i++) s+=`<path d="M0,${i*30} L${w},${i*30}" stroke="#1B2B4E" stroke-width="1"/>`;
  const bx=26, by=54, bw=w-52, bh=h-80; s+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="16" fill="none" stroke="#7FD3FF" stroke-width="4" stroke-dasharray="10 6"/>`;
  const cols=6, rows=3, cw=bw/cols, ch=bh/rows; for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){ const order=(cols-1-c)*rows+((c%2)?rows-1-r:r); const on=clamp(heat*cols*rows*1.15-order); const cx=bx+cw*(c+0.5), cy=by+ch*(r+0.5);
    const col=lc(lc('#3FB27F','#F6C945',clamp(on*2)),'#FF3B30',clamp(on*2-1)); s+=`<circle cx="${cx}" cy="${cy}" r="${Math.min(cw,ch)*0.36}" fill="${col}" opacity=".9" stroke="#CFEFFF" stroke-width="2"/>`;
    if(on>0.7) s+=`<circle cx="${cx}" cy="${cy}" r="${Math.min(cw,ch)*0.36+6+3*Math.sin(T*10+order)}" fill="none" stroke="#FF6B5E" stroke-width="2" opacity=".7"/>`; }
  // domino arrow
  if(heat>0.15&&heat<0.95){ const ax=bx+bw*(1-heat)+10; s+=`<path d="M${ax+40},${by-14} L${ax},${by-14}" stroke="#FFB13B" stroke-width="5" stroke-linecap="round"/><path d="M${ax+8},${by-22} L${ax},${by-14} L${ax+8},${by-6}" stroke="#FFB13B" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  if(hiss){ for(let i=0;i<4;i++){ const p=((T*1.6+i/4)%1); s+=`<circle cx="${bx+bw*0.2+i*40}" cy="${by-p*50}" r="${8+p*16}" fill="#9A97A0" opacity="${0.7*(1-p)}"/>`; } }
  return s; }
// dream bubble over the sleeper: he rides the bike; at the end the dream bike smokes
function dream(x,y,k,smk){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><circle cx="-80" cy="96" r="10" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="-100" cy="122" r="6" fill="#fff" stroke="${OL}" stroke-width="3"/><ellipse cx="0" cy="0" rx="130" ry="82" fill="#fff" stroke="${OL}" stroke-width="4"/>`;
  const sp=T*260; for(let i=0;i<4;i++){ const xx=((-i*70+sp)%260)-130; s+=`<path d="M${xx},${-40+i*22} l-30,0" stroke="#B9C0C9" stroke-width="4" stroke-linecap="round" opacity=".7"/>`; }
  const bob=Math.sin(T*12)*2; s+=`<g transform="translate(0,${20+bob})"><circle cx="-38" cy="20" r="20" fill="none" stroke="${OL}" stroke-width="5"/><circle cx="40" cy="20" r="20" fill="none" stroke="${OL}" stroke-width="5"/><path d="M-38,20 L-8,20 L22,-12 L40,20 M-8,20 L-16,-14" stroke="#2BA39A" stroke-width="6" fill="none" stroke-linejoin="round"/><rect x="-6" y="-4" width="26" height="10" rx="4" fill="${smk>0?'#C9472F':'#3B4452'}" transform="rotate(-48,7,1)"/><circle cx="-10" cy="-50" r="16" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/><path d="M-24,-56 Q-10,-74 6,-56" fill="${HERO.hair}"/><path d="M-10,-34 L-6,-14 M-8,-30 L18,-16" stroke="${HEROPJ.top}" stroke-width="7" stroke-linecap="round"/><path d="M-16,-46 Q-10,${smk>0?-48:-42} -4,-46" stroke="${OL}" stroke-width="2.5" fill="none"/></g>`;
  if(smk>0) for(let i=0;i<4;i++){ const p=((T*0.9+i/4)%1); s+=`<circle cx="${10-p*90}" cy="${20-p*40}" r="${8+p*18}" fill="#77737E" opacity="${smk*0.8*(1-p)}"/>`; }
  return s+`</g>`; }
function slowmo(k,label){ if(k<=0.01) return ''; return `<rect x="0" y="0" width="1080" height="${30*k}" fill="#000"/><rect x="0" y="${608-26*k}" width="1080" height="${26*k}" fill="#000"/><g opacity="${k}"><text x="1050" y="${24+30*(1-k)}" text-anchor="end" font-size="22" font-weight="800" fill="#fff">${label}</text></g>`; }
// ----- world -----
function world(t,st){ let s=shell()+bedroom()+hallway(EVE)+partition();
  s+=bedBack()+nightstand();
  s+=st.heroBed||'';
  s+=st.blanket!=null?blanket(st.blanket):'';
  s+=bike({charge:st.charge,plugged:st.plugged!==false})+charger(st.ch||{});
  s+=st.heroHall||'';
  if(st.benchFront) s+=`<rect x="${850-112}" y="${FY-88}" width="224" height="20" rx="7" fill="#B07A4A" stroke="${OL}" stroke-width="4"/>`;
  // night overlay (lamp off) + moonlight beams; glows on top
  if(NIGHT>0.01) s+=`<rect x="-900" y="-600" width="3400" height="2000" fill="#0b1236" opacity="${0.52*NIGHT}"/><path d="M300,380 L470,380 L560,${FY} L210,${FY}Z" fill="#CFE3FF" opacity="${0.1*NIGHT}"/><path d="M780,330 L920,330 L980,${FY} L720,${FY}Z" fill="#CFE3FF" opacity="${0.08*NIGHT}"/>`;
  if(EVE>0.01) s+=`<rect x="-900" y="-600" width="3400" height="2000" fill="#FF9A4A" opacity="${0.08*EVE}"/>`+glow(960,CEIL+70,260,'warm',0.5*EVE);
  if(LAMP>0.01&&!EVE) s+=glow(960,CEIL+70,240,'warm',0.35*LAMP);
  if(NIGHT>0.3){ const led=charger; s+=glow(1236,FY-21,26,'red',0.8*NIGHT*(0.6+0.4*Math.sin(T*3))); }
  if(HEAT>0.3) s+=glow(BAT.x,BAT.y,90+HEAT*80,'red',clamp((HEAT-0.3)*1.2)*0.8*NIGHT);
  s+=smoke(SMK,UNDER)+flames(BAT.x+10,BAT.y-4,FLAME);
  s+=smokeAlarm(760,CEIL+12);
  return s; }
// ----- BAD PATH -----
function badState(t){ const k=kt(); const st={charge:mix(0.05,0.87,clamp((t-k.three)/8)),plugged:true,ch:{tag:0}};
  NIGHT=E(t,k.off,k.off+0.25); LAMP=1-NIGHT; EVE=0;
  HEAT=t<k.split0?0.12+0.06*Math.sin(T*3):mix(0.1,0.7,E(t,k.split0+0.3,P_('n2.2')+0.5)); if(t>=k.hiss) HEAT=mix(0.7,1,E(t,k.hiss,k.hiss+1));
  SMK=t<k.hiss?0:mix(0,0.18,E(t,k.hiss,k.fill))+mix(0,0.82,E(t,k.fill,k.path+0.8));
  UNDER=E(t,P_('h2.0')-0.4,k.fz);
  FLAME=E(t,k.path+0.6,k.path+1.6)*0.8;
  ALARM=t>=k.path+0.5?1:0;
  // hero
  const h10=P_('h1.0'), h11=P_('h1.1');
  if(t<k.walk0){ let o={x:990,armL:armL(-58,-74),armR:armR(62,-74),lookX:4};
    if(t<k.plug+0.5){ const r=E(t,0,k.plug); o.armR=lerpA(armR(70,-70,-1),armR(82,-80,-1),r); o.lean=8; o.lookX=5; o.lookY=6; o.face='neutral'; }
    else if(t<h10-0.1){ const r=E(t,k.plug+0.5,k.plug+0.9); o.lean=mix(8,0,r); o.armR=lerpA(armR(82,-80,-1),armR(62,-74),r); o.face='proud'; o.lookX=3; }
    else { o.face='proud'; o.lookX=6; o.lookY=5; o.armR=armR(48,-118,1); o.holdR=(hx,hy)=>`<g transform="translate(${hx},${hy})"><path d="M-6,-14 l0,-14 M6,-14 l0,-14" stroke="${OL}" stroke-width="4" stroke-linecap="round"/></g>`; if(t>PE('h1.0')+0.1){ o.armR=lerpA(armR(48,-118,1),armR(62,-74),E(t,PE('h1.0')+0.1,PE('h1.0')+0.4)); o.holdR=null; o.face='happy'; } }
    if(t>=h11-0.1){ const r=E(t,h11-0.1,h11+0.3); o.armL=lerpA(armL(-58,-74),armL(-74,-196),r); o.armR=lerpA(armR(62,-74),armR(74,-196),r); o.face='happy'; o.blink=1; }
    st.heroHall=heroStand(o); }
  else if(t<k.off){ const r=L(t,k.walk0,k.walk1); const x=mix(990,520,E(r,0,1)); let o={x,flip:true,walk:(t*1.8)%1,armL:armL(-60,-72),armR:armR(62,-74),face:'happy',blink:t<h11+1.0?1:blinkAt(T,1)};
    if(t<PE('h1.1')+0.1){ const kk=1-E(t,PE('h1.1')-0.2,PE('h1.1')+0.1); o.armL=lerpA(armL(-60,-72),armL(-74,-196),kk); o.armR=lerpA(armR(62,-74),armR(74,-196),kk); }
    if(x<PART+40){ o.armR=armR(62,-120); }
    st.heroHall=heroStand(o); }
  else { const sit=E(t,k.wake,k.wake+0.35); let o={face:'neutral',blink:1,armL:armL(-50,-80),armR:armR(52,-80),mouth:0};
    if(t>=k.wake){ o.blink=blinkAt(T,1); o.face=t<P_('h2.1')?'shock':'scared'; o.mouth=envOf('hero'); o.lookX=6; o.armL=armL(-60,-80); o.armR=t>=P_('h2.1')?armR(20,-206,1):armR(62,-80); o.sweat=t>P_('h2.1')+0.4; o.sniff=Math.abs(Math.sin(T*9)); }
    st.heroBed=heroBed(90-90*sit,o); st.blanket=1-sit; }
  if(t>=k.off&&!st.heroBed){ st.heroBed=heroBed(90,{blink:1}); st.blanket=1; }
  if(t>=k.look-0.1) st.ch.tag=popS(t,k.look);
  return st; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0, scr=null; const st=badState(t);
  const h10=P_('h1.0'), h11=P_('h1.1'), n21=P_('n2.1'), n22=P_('n2.2'), n30=P_('n3.0'), n31=P_('n3.1'), n32=P_('n3.2');
  const hook=[1.12,1045,470], hookW=[1.02,1000,452], walk=[0.92,820,430], wide=[0.72,755,422], bat=[1.5,1150,560], bed=[1.0,515,440];
  const K=[[0,hook],[k.plug+0.6,hook],[h10+0.2,hookW],[k.walk0+0.3,hookW],[k.walk1,walk],[k.off,[0.8,700,430]],[k.three+0.1,wide],[n30-0.2,wide],[n30+0.15,bat],[n31-0.1,bat],[n31+0.9,wide],[P_('h2.0')-0.45,wide],[P_('h2.0')-0.05,bed]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  if(t>=n30&&t<n30+0.4) shake=4*(1-L(t,n30,n30+0.4));
  if(t>=P_('h2.0')&&t<P_('h2.0')+0.3) shake=3;
  panel=world(t,st);
  // ---- split screen (sleeper vs battery) during n2.1..n2.2 ----
  if(t>=k.split0&&t<k.split1){ const a=E(t,k.split0,k.split0+0.35)*(1-E(t,k.split1-0.3,k.split1));
    const camL={s:1.05,x:300,y:470}, camR={s:1.35,x:1150,y:560}; const tr=c=>`translate(540,304) scale(${c.s}) translate(${-c.x},${-c.y})`;
    const wpx=540*a; // the right pane slides in from the right
    scr=`<clipPath id="splL"><rect x="0" y="0" width="${1080-wpx}" height="608"/></clipPath><clipPath id="splR"><rect x="${1080-wpx}" y="0" width="${wpx}" height="608"/></clipPath>`;
    scr+=`<g clip-path="url(#splL)"><g transform="translate(${-270*a},0)">${g(tr(camL),panel)}</g></g>`;
    scr+=`<g clip-path="url(#splR)"><g transform="translate(${270*(1-a)+270-270},0)">${g(`translate(${270},0) `+tr(camR),panel)}</g></g>`;
    scr+=`<rect x="${1080-wpx-4}" y="0" width="8" height="608" fill="#fff"/><rect x="${1080-wpx-4}" y="0" width="8" height="608" fill="none" stroke="#141218" stroke-width="2"/>`;
    // labels per pane
    scr+=badge(270-0*a,560,'HIM: ZZZ',{sc:popS(t,k.split0+0.2)*a,fs:24,bg:'#BFE4FF'})+badge(1080-wpx/2,560,`BATTERY: ${Math.round(mix(25,60,clamp((t-k.split0)/2.6)))}°C`,{sc:popS(t,k.split0+0.35)*a,fs:24,bg:t>n22?'#E5383B':'#F6C945',fg:t>n22?'#fff':'#2a2018'});
    scr+=dream(250,210,popS(t,k.split0+0.25)*a,t>=n22?E(t,n22,n22+0.3):0);
    scr+=insetFrame(1080-wpx+40,40,250,170,'X-RAY',popS(t,n21+0.15)*a,xrayCells(250,170,clamp((t-n21)/2.4),false),'#3E6FC0');
    if(t>=n21+0.6) scr+=`<g transform="translate(${1080-wpx/2-10},250) rotate(-6) scale(${popS(t,n21+0.6)*a})"><rect x="-120" y="-24" width="240" height="44" rx="10" fill="#FFF3C4" stroke="${OL}" stroke-width="3"/><text x="0" y="6" text-anchor="middle" font-size="20" font-weight="800" fill="${OL}">FITS ALL. FIXES NOTHING.</text></g>`;
    panel=''; }
  // ---- overlays ----
  if(!scr){
    if(t<h10+0.6){ const kk=1; over+=badge(SX(DOORX),SY(FY-250),'ONLY DOOR',{sc:kk*(1-A(t,h10+0.3,h10+0.6)),fs:24,bg:'#F6C945',rot:-3}); const pr=0.5+0.5*Math.sin(T*7); over+=`<circle cx="${SX(1218)}" cy="${SY(FY-16)}" r="${46+6*pr}" fill="none" stroke="#FF3B30" stroke-width="5" opacity="${0.5+0.5*pr}"/>`;
      over+=badge(SX(BAT.x),SY(BAT.y)+80,'CHARGING',{sc:popS(t,k.plug)*(1-A(t,h10-0.3,h10)),fs:20,bg:'#7CF0A0'}); }
    if(t>=h10-0.1&&t<k.walk0+0.6) over+=badge(SX(1218)-40,SY(FY-160),'UNIVERSAL CHARGER',{sc:popS(t,h10)*(1-A(t,k.walk0+0.3,k.walk0+0.6)),fs:22,bg:'#fff',rot:-4});
    if(t>=h10-0.1&&t<k.three) { const pk=popS(t,h10-0.05)*(1-A(t,k.three-0.35,k.three-0.05)); over+=poll(700,140,0.58*pk,{fill:A(t,h10,h10+1.3)}); }
    if(t>=k.off-0.05&&t<k.off+0.5) over+=badge(SX(565)+70,SY(400),'CLICK',{sc:popS(t,k.off-0.05)*(1-A(t,k.off+0.3,k.off+0.5)),fs:22,bg:'#fff',rot:-6});
    if(t>=k.off+0.1&&t<k.split0+0.1) over+=zzz(SX(150),SY(FY-280),k.off,1);
    if(t>=k.three-0.25&&t<k.split0+0.2){ const kk=popS(t,k.three-0.2)*(1-A(t,k.split0-0.1,k.split0+0.2)); over+=`<g transform="translate(700,300) scale(${kk})"><rect x="-150" y="-60" width="300" height="120" rx="22" fill="#141218" stroke="#fff" stroke-width="4"/><text x="0" y="28" text-anchor="middle" font-size="76" font-weight="800" fill="#FF6B5E" letter-spacing="4">03:00</text></g>`; }
    if(t>=n30-0.05&&t<n31+0.6){ const kk=popS(t,n30+0.05)*(1-A(t,n31+0.3,n31+0.6)); over+=badge(SX(BAT.x)+170,SY(BAT.y)-110,'HISSSS!',{sc:kk*1.2,fs:34,bg:'#E5383B',fg:'#fff',rot:-6});
      over+=insetFrame(30,120,250,170,'X-RAY',kk,xrayCells(250,170,1,true),'#3E6FC0'); }
    if(t>=n31+0.3&&t<k.path+1.7) over+=badge(SX(1060),SY(CEIL+300),'SMOKE',{sc:popS(t,n31+0.4)*(1-A(t,k.path,k.path+0.3)),fs:24,bg:'#55545C',fg:'#fff'});
    if(t>=k.path-0.05&&t<P_('h2.0')-0.3){ const kk=A(t,k.path,k.path+0.6)*(1-A(t,P_('h2.0')-0.6,P_('h2.0')-0.3));
      const y=SY(FY-150); const xa=SX(380), xb=SX(DOORX); let d=`M${xa},${y}`; for(let x=xa;x<=xb;x+=10) d+=` L${x},${y}`;
      over+=`<g opacity="${kk}"><path d="M${xa},${y} L${mix(xa,xb,kk)},${y}" stroke="#fff" stroke-width="7" stroke-dasharray="16 12"/><path d="M${xb-18},${y-14} L${xb},${y} L${xb-18},${y+14}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="${kk>0.95?1:0}"/></g>`;
      over+=badge(xa,y-50,'YOU',{sc:popS(t,k.path+0.05),fs:24,bg:'#BFE4FF'})+badge(xb,y-60,'WAY OUT',{sc:popS(t,k.path+0.6),fs:22,bg:'#3FB27F',fg:'#fff'});
      over+=stampX(SX(1050),y,46,popS(t,k.path+0.9))+badge(SX(1050),y+64,'BLOCKED',{sc:popS(t,k.path+1.0),fs:22,bg:'#E5383B',fg:'#fff'}); }
    if(ALARM&&t<P_('h2.0')-0.3){ over+=badge(SX(760)+40,SY(CEIL+70),'ONLY ONE AWAKE',{sc:popS(t,k.path+0.7),fs:18,bg:'#fff',rot:4}); }
    if(ALARM&&Math.sin(T*18)>0) over+=`<text x="${SX(760)+60}" y="${SY(CEIL+30)}" font-size="22" font-weight="800" fill="#FF6B5E" stroke="#141218" stroke-width="4" paint-order="stroke">BEEP!</text>`;
    if(t>=P_('h2.1')-0.1) over+=badge(SX(560),SY(FY-60),'SMOKE',{sc:popS(t,P_('h2.1')),fs:20,bg:'#55545C',fg:'#fff',rot:-3});
  }
  // HUD
  const line2=t<k.split0?'OK':t<k.hiss?'HOT':'TOO HOT!';
  over+=batWidget(1,st.charge,HEAT,line2);
  return {panel,over,shake,scr}; }
function zzz(x,y,t0,k=1){ if(k<=0.01) return ''; let s=''; for(let i=0;i<3;i++){ const p=((T-t0)*0.6+i/3)%1; s+=`<text x="${x+p*40+i*4}" y="${y-p*70}" font-size="${20+p*16}" font-weight="800" fill="#fff" stroke="${OL}" stroke-width="4" paint-order="stroke" opacity="${k*(p<0.15?p/0.15:1-p)}">Z</text>`; } return s; }
// ----- PAUSE DIAGRAM -----
function brick(x,y,own,sc=1){ return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-46" y="-26" width="92" height="52" rx="12" fill="${own?'#2BA39A':'#1E1C22'}" stroke="#fff" stroke-width="4"/>${own?`<path d="M-18,6 L-4,-10 L8,6" stroke="#fff" stroke-width="5" fill="none"/>`:`<text x="0" y="8" text-anchor="middle" font-size="18" font-weight="800" fill="#aaa">UNI</text>`}<path d="M46,0 L80,0" stroke="#fff" stroke-width="6"/></g>`; }
function miniBat(x,y,heat,sc=1){ const c=lc('#3FB27F','#FF3B30',heat); let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect x="-70" y="-34" width="140" height="68" rx="14" fill="#1d1b24" stroke="#fff" stroke-width="4"/>`; for(let i=0;i<5;i++){ s+=`<circle cx="${-48+i*24}" cy="0" r="10" fill="${lc('#3FB27F','#FF3B30',clamp(heat*5-(4-i)))}"/>`; } return s+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), rw=P_('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lfg='#2a2018', lk=0;
  if(t<b){ // own charger vs wrong charger
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/><path d="M710,120 L710,520" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity=".5"/>`;
    s+=brick(450,260,true)+miniBat(610,260,0)+badge(540,180,'ITS OWN',{sc:popS(t,a+0.1),fs:24,bg:'#3FB27F',fg:'#fff'})+check(540,370,popS(t,a+0.4));
    const hk=E(t,a+0.9,a+2.3); s+=brick(790,260,false)+miniBat(950,260,hk)+badge(880,180,'WRONG ONE',{sc:popS(t,a+0.6),fs:24,bg:'#E5383B',fg:'#fff'});
    if(hk>0.85){ const fk=E(t,a+2.1,a+2.5); s+=`<g transform="translate(0,0)">${flames(950,232,fk*1.1)}</g>`; }
    s+=badge(880,370,'TOO HOT',{sc:popS(t,a+1.6),fs:22,bg:'#141218',fg:'#FF6B5E'});
    s+=badge(710,470,'WRONG CHARGER = FIRE RISK',{sc:popS(t,a+1.9),fs:22,bg:'#fff'});
    label='THE CHARGER MATTERS'; lk=popS(t,a); }
  else if(t<c){ // never while you sleep
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#16203A" stroke="#fff" stroke-width="4"/>`;
    // left: moon + bed + charging plug = X
    s+=`<circle cx="470" cy="180" r="30" fill="#FFF6D8"/><circle cx="484" cy="172" r="26" fill="#16203A"/>`;
    s+=`<g transform="translate(540,380)"><rect x="-120" y="-20" width="240" height="40" rx="12" fill="#F4F1EC"/><rect x="-130" y="-70" width="20" height="110" rx="6" fill="#7A5230"/><ellipse cx="-80" cy="-34" rx="36" ry="16" fill="#FFF8EA"/><circle cx="-70" cy="-50" r="26" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/><path d="M-82,-52 q6,4 12,0" stroke="${OL}" stroke-width="3" fill="none"/><path d="M-50,-40 Q40,-60 118,-30 L118,0 L-50,0Z" fill="#3FA796"/></g>`+zzz(560,300,b,1);
    s+=`<g transform="translate(640,200)"><path d="M-10,0 L-10,-20 M10,0 L10,-20" stroke="#fff" stroke-width="5"/><rect x="-20" y="0" width="40" height="30" rx="6" fill="#fff"/><path d="M0,30 Q0,60 -40,70" stroke="#fff" stroke-width="5" fill="none"/></g>`;
    s+=stampX(540,300,110,popS(t,b+0.7));
    // right: lamp on + awake person = check
    s+=`<g transform="translate(880,380)"><circle cx="0" cy="-90" r="80" fill="#FFD98A" opacity=".18"/><rect x="-80" y="-10" width="160" height="16" rx="6" fill="#B07A4A"/><circle cx="0" cy="-70" r="30" fill="${HERO.skin}" stroke="${OL}" stroke-width="3"/><circle cx="-10" cy="-74" r="5" fill="${OL}"/><circle cx="10" cy="-74" r="5" fill="${OL}"/><path d="M-10,-58 Q0,-50 10,-58" stroke="${OL}" stroke-width="3" fill="none"/><path d="M-30,-40 L30,-40 L36,-10 L-36,-10Z" fill="${HERO.top}"/></g>`;
    s+=badge(540,500,'ASLEEP: NO',{sc:popS(t,b+0.5),fs:24,bg:'#E5383B',fg:'#fff'})+badge(880,500,'AWAKE: YES',{sc:popS(t,b+1.1),fs:24,bg:'#3FB27F',fg:'#fff'})+check(950,240,popS(t,b+1.2));
    label='NEVER CHARGE WHILE YOU SLEEP'; lk=popS(t,b); lcol='#fff'; }
  else { // smoke doesn't knock
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#2A2530" stroke="#fff" stroke-width="4"/>`;
    s+=`<rect x="760" y="150" width="170" height="370" fill="#8A5A36" stroke="#fff" stroke-width="4"/><circle cx="905" cy="340" r="9" fill="#F6C945"/><rect x="740" y="512" width="210" height="12" fill="#6E6158"/>`;
    // smoke cloud with a grumpy face sliding under the door
    const p=E(t,c+0.1,c+1.0); const cx=mix(980,640,p); s+=`<g transform="translate(${cx},${490-p*40})"><circle cx="-30" cy="0" r="34" fill="#8A8792"/><circle cx="10" cy="-18" r="40" fill="#8A8792"/><circle cx="46" cy="4" r="30" fill="#8A8792"/><circle cx="0" cy="-10" r="6" fill="#141218"/><circle cx="24" cy="-10" r="6" fill="#141218"/><path d="M-4,-24 L8,-20 M30,-24 L18,-20" stroke="#141218" stroke-width="4"/><path d="M2,10 Q12,4 22,10" stroke="#141218" stroke-width="4" fill="none"/></g>`;
    s+=`<g transform="translate(560,220) scale(${popS(t,c+0.2)})"><rect x="-130" y="-40" width="260" height="70" rx="30" fill="#fff"/><text x="0" y="8" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">KNOCK KNOCK?</text></g>`+stampX(560,215,70,popS(t,c+0.55));
    label='SMOKE DOESN’T KNOCK'; lk=popS(t,c); lcol='#E5383B'; lfg='#fff'; }
  s+=badge(710,52,label,{sc:lk,fs:label.length>24?24:28,bg:lcol,fg:lfg});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ----- RIGHT MOVE (evening, awake, own charger, unplug at 100%) -----
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="300" height="${30+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=36+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" transform="scale(1)" opacity="${on}"/>`; s+=`<text x="56" y="${yy+5}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function goodPath(t){ let panel='', over='', shake=0; const G0=CLIP('n4').start, n41=P_('n4.1'), n42=P_('n4.2'), n43=P_('n4.3'), n43e=PE('n4.3'), h30=P_('h3.0'), h31=P_('h3.1'), h32=P_('h3.2'), m20=P_('m2.0');
  NIGHT=0; LAMP=1; EVE=1; HEAT=0.05; SMK=0; UNDER=0; FLAME=0; ALARM=0;
  const up=n43+0.45, unplug=PE('n4.3')+0.05; const charge=Math.min(1,mix(0.35,1,clamp((t-n41)/(n43-n41+0.2))));
  const st={charge,plugged:t<unplug,ch:{own:true,plugged:t<unplug,full:charge>=1}}; 
  if(t>=unplug){ st.ch.loose=null; }
  // hero: sit on the bench -> stand -> walk to bike -> unplug -> hold plug -> wave + walk left
  const walkTo=t>=up?E(t,up,up+0.5):0; let heroSvg='';
  if(t<up){ let o={x:860,armL:armL(-24,-108,-1),armR:armR(26,-112,1),lookY:5,lookX:2,face:'neutral',holdR:(hx,hy)=>`<g transform="translate(${hx-8},${hy-10}) rotate(-10)"><rect x="-26" y="-36" width="52" height="40" rx="4" fill="#E5383B" stroke="${OL}" stroke-width="3"/><path d="M0,-36 L0,4" stroke="${OL}" stroke-width="2"/></g>`};
    if(t>=n41-0.1&&t<n41+1.3){ o.lookY=0; o.lookX=6; o.face='happy'; }
    if(t>=n43-0.1){ o.lookX=8; o.lookY=2; o.face='neutral'; }
    heroSvg=seated(o); }
  else if(t<unplug+0.05){ const x=mix(860,1010,walkTo); let o={x,walk:walkTo<1?(t*2)%1:null,armL:armL(-60,-72),armR:armR(62,-74),face:'neutral',lookX:5};
    if(walkTo>=1){ const r=E(t,up+0.5,unplug); o.lean=8*r; o.armR=lerpA(armR(62,-74),armR(76,-70,-1),r); }
    heroSvg=heroStand(o); }
  else { const r=E(t,unplug,unplug+0.3); const w=t>=h32-0.15?E(t,h32+0.3,h32+1.4):0; let o={x:mix(1010,700,w),flip:w>0,walk:w>0&&w<1?(t*1.8)%1:null,lean:8*(1-r),face:'happy',lookX:4,armL:armL(-60,-72),armR:lerpA(armR(76,-70,-1),armR(56,-150,1),r),mouth:envOf('hero')};
    o.holdR=null;
    st.ch.loose=null; st.ch.plugged=false;
    if(t>=h32-0.15&&t<h32+0.4){ o.armR=armR(92+Math.sin(t*16)*10,-196); o.holdR=null; }
    if(w>0.05){ o.armR=armR(62,-74); o.holdR=null; }
    heroSvg=heroStand(o);
    // plug end in his hand: cable from the brick to the hand
    const hx=SXw(o), hy=null; }
  st.heroHall=heroSvg;
  if(t>=unplug){ st.ch.plugged=false; const r=E(t,unplug,unplug+0.3); st.ch.loose=[1010+mix(76,56,r)*HS,FY+mix(-70,-164,r)*HS]; if(t>=h32-0.15) st.ch.loose=[1100,FY-10]; }
  const camA=[1.0,985,430], camB=[1.18,1060,500];
  const K=[[G0,camA],[n43-0.1,camA],[up+0.4,camB],[h32,camB],[h32+0.8,[1.0,920,430]]];
  const cv=camK(t,K); CAM={s:cv[0],x:cv[1],y:cv[2]};
  panel=world(t,st);
  over+=checklist(740,24,popS(t,G0+0.1)*(1-A(t,h30,h30+0.3)),[['AWAKE',popS(t,PE('n4.1')-0.4)],['ITS OWN CHARGER',popS(t,n42+0.4)],['UNPLUG AT 100%',popS(t,unplug)]]);
  if(t>=n41-0.1&&t<n42+0.2) over+=badge(SX(860),SY(FY-440),'7 PM · AWAKE',{sc:popS(t,n41)*(1-A(t,n42-0.1,n42+0.2)),fs:22,bg:'#FFB25A'});
  if(t>=n42-0.05&&t<n43) over+=badge(SX(1218),SY(FY-110),'ITS OWN CHARGER ✓',{sc:popS(t,n42+0.1)*(1-A(t,n43-0.3,n43)),fs:20,bg:'#3FB27F',fg:'#fff'});
  if(t>=n43-0.05&&t<h30) over+=badge(SX(BAT.x),SY(BAT.y)-90,'100%',{sc:popS(t,n43),fs:30,bg:'#3FE08A'});
  if(t>=unplug-0.05&&t<unplug+0.8) over+=badge(SX(1060)+90,SY(FY-170),'UNPLUG',{sc:popS(t,unplug)*(1-A(t,unplug+0.5,unplug+0.8)),fs:24,bg:'#fff',rot:-6});
  if(t>=h30) over+=check(SX(BAT.x),SY(BAT.y)-80,popS(t,h30))+badge(SX(1180),SY(FY-30),'COOL + SAFE',{sc:popS(t,h31),fs:22,bg:'#3FB27F',fg:'#fff'});
  over+=batWidget(popS(t,G0),charge,0.06,'COOL');
  return {panel,over,shake}; }
function SXw(o){ return 0; }
// ----- PUNCHLINE: lock screen notifications -----
function notif(x,y,k,icon,title,body,col){ if(k<=0.01) return ''; return `<g transform="translate(${x+(1-k)*60},${y}) scale(${0.9+0.1*k})" opacity="${k}"><rect x="-210" y="-46" width="420" height="92" rx="22" fill="#F4F1EC" opacity=".96" stroke="${col}" stroke-width="5"/><g transform="translate(-162,0)">${icon}</g><text x="-112" y="-10" font-size="20" font-weight="800" fill="#6a6570">${title}</text><text x="-112" y="22" font-size="27" font-weight="800" fill="${col}">${body}</text></g>`; }
function punch(t){ let s=''; const st=P_('m2.0')-0.1, m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
  const sm=E(t,m21,m21+0.6);
  s+=`<rect width="1080" height="608" fill="${lc('#1E2A4F','#3A3640',sm)}"/>`;
  for(let i=0;i<20;i++) s+=`<circle cx="${hsh(i)*1080}" cy="${hsh(i+30)*600}" r="2" fill="#fff" opacity="${0.4*(1-sm)}"/>`;
  const k=popS(t,st+0.05); s+=`<g transform="translate(705,304) scale(${k}) rotate(-2)">`;
  s+=`<rect x="-230" y="-290" width="460" height="580" rx="54" fill="#141218" stroke="#fff" stroke-width="5"/><rect x="-212" y="-272" width="424" height="544" rx="40" fill="${lc('#24305A','#4A4652',sm)}"/>`;
  s+=`<rect x="-50" y="-262" width="100" height="22" rx="11" fill="#141218"/>`;
  s+=`<text x="0" y="-150" text-anchor="middle" font-size="96" font-weight="700" fill="#fff">3:00</text><text x="0" y="-108" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" opacity=".8">LAST NIGHT</text>`;
  const ib='<rect x="-24" y="-16" width="40" height="32" rx="6" fill="#2BA39A"/><rect x="16" y="-7" width="6" height="14" fill="#2BA39A"/><path d="M-8,-10 L-14,2 L-4,2 L-10,12" stroke="#fff" stroke-width="4" fill="none"/>';
  const is='<circle cx="-8" cy="4" r="14" fill="#77737E"/><circle cx="8" cy="-6" r="16" fill="#8A8792"/><circle cx="14" cy="8" r="11" fill="#77737E"/>';
  s+=notif(0,-20,popS(t,m20+0.2),ib,'E-BIKE','Charged: 100% ✓','#2B8F5A');
  s+=notif(0,100,popS(t,m21+0.05),is,'YOUR HALLWAY','Smoke: 100%','#E5383B');
  const ia='<ellipse cx="0" cy="0" rx="24" ry="9" fill="#F4F1EC" stroke="#141218" stroke-width="3"/><circle cx="10" cy="3" r="4" fill="#FF3B30"/>';
  s+=notif(0,220,popS(t,m21+0.75),ia,'SMOKE ALARM','Beep. Told you.','#6a6570');
  if(sm>0) for(let i=0;i<10;i++){ const p=((T*0.25+i/10)%1); s+=`<circle cx="${-180+hsh(i)*360}" cy="${260-p*520}" r="${40+hsh(i+3)*40}" fill="#8A8792" opacity="${0.35*sm*Math.sin(p*Math.PI)}"/>`; }
  s+=`</g>`;
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ----- TIP -----
function tipIcon(kind){ let s='';
  if(kind==='awake') s=`<ellipse cx="0" cy="0" rx="34" ry="20" fill="#fff"/><circle r="12" fill="#141218"/><circle cx="4" cy="-4" r="4" fill="#fff"/>`;
  if(kind==='own') s=`<rect x="-34" y="-20" width="56" height="40" rx="10" fill="#2BA39A" stroke="#fff" stroke-width="3"/><path d="M22,0 L40,0" stroke="#fff" stroke-width="5"/><path d="M-18,0 L-8,10 L10,-10" stroke="#fff" stroke-width="5" fill="none"/>`;
  if(kind==='door') s=`<rect x="-22" y="-36" width="44" height="72" fill="#8A5A36" stroke="#fff" stroke-width="3"/><circle cx="12" cy="2" r="4" fill="#F6C945"/><path d="M-44,0 L-30,0 M-38,-8 L-30,0 L-38,8" stroke="#fff" stroke-width="4" fill="none"/>`;
  if(kind==='call') s=`<rect x="-18" y="-34" width="36" height="68" rx="8" fill="#141218" stroke="#fff" stroke-width="3"/><path d="M-4,-6 Q-12,6 0,16 Q12,6 4,-6 Q4,4 0,4 Q-4,4 -4,-6Z" fill="#FF6A2B"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p05=P_('m3.0')+1.55, p1=P_('m3.1'), p2=P_('m3.2'), p25=P_('m3.2')+0.85, e=PE('m3.2');
  over+=badge(710,52,'E-BIKE + E-SCOOTER',{sc:popS(t,q),fs:28,bg:'#2BA39A',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.05+0.02*Math.sin(T*6):1); const fs=22; const y0=lines.length==1?8:-6;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-160" y="-70" width="320" height="140" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-108,0) scale(1.15)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="44" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(545,190,q+0.05,'awake',['CHARGE ONLY','WHEN AWAKE'],'#3E6FC0',t<p05);
  over+=tile(885,190,p05,'own',['ITS OWN','CHARGER'],'#2BA39A',t>=p05&&t<p1);
  over+=tile(545,370,p1,'door',['GET OUT +','CLOSE THE DOOR'],'#E5383B',t>=p1&&t<p25);
  over+=tile(885,370,p25,'call',['CALL THE','FIREFIGHTERS'],'#C8453A',t>=p25&&t<e+0.2);
  return over; }
// ----- scene -----
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null;
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.1, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; scr=b.scr; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.2) over+=badge(700,548,'BAD IDEA',{sc:popS(t,fz+0.25),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.045*pk),x:cam.x-12*pk,y:cam.y-6*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'serious':t<ho?'serious':t<rw?'curious':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=ho&&t<rw){ o.shakeHead=true; }
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,0.3,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; scr=b.scr; cam=CAM; gray=kk<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=P_('h3.0')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.4&&t<m21e+0.3){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=P_('h3.1'); const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Charging can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2350"/><stop offset="1" stop-color="#3B4A86"/></linearGradient>
<linearGradient id="eveSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A5AA8"/><stop offset=".6" stop-color="#E88A6A"/><stop offset="1" stop-color="#FFC27A"/></linearGradient>
<linearGradient id="smokeBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3A42"/><stop offset=".7" stop-color="#5A5862"/><stop offset="1" stop-color="#6E6B76" stop-opacity=".6"/></linearGradient>
<radialGradient id="gl_red"><stop offset="0" stop-color="#FF5A3C" stop-opacity=".7"/><stop offset="1" stop-color="#FF5A3C" stop-opacity="0"/></radialGradient>
<radialGradient id="gl_warm"><stop offset="0" stop-color="#FFD98A" stop-opacity=".6"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
<clipPath id="pdc"><rect x="330" y="0" width="750" height="608"/></clipPath></defs>`;
function render(t){
  TREAL=t; T=t;
  const sc=scene(T);
  const c=sc.cam; const sh=sc.shake||0; const tr=`translate(${540+Math.sin(t*60)*sh},${304+Math.cos(t*53)*sh}) scale(${c.s}) rotate(${sc.rot||0}) translate(${-c.x},${-c.y})`;
  let base=(sc.panel?g(tr,sc.panel):'')+(sc.scr||'');
  if(sc.gray) base=`<g filter="url(#gray)">${base}</g><rect width="1080" height="608" fill="url(#scan)"/>`;
  let panelInner=base+sc.over;
  const tilt=sc.gray? -0.6:0;
  let s=DEFS+DEFS2;
  s+=`<rect width="1080" height="1920" fill="#08070a"/>`;
  s+=`<g transform="translate(0,652) rotate(${tilt},540,304)"><g clip-path="url(#pc)">${panelInner}</g></g>`;
  s+=`<rect x="160" y="474" width="760" height="172" rx="12" fill="#DC273B"/>
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU CHARGE YOUR</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">E-BIKE OVERNIGHT?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
