// ---------- ep34: scarf caught in an escalator (SCARF CAM inset, distance-to-teeth timer, ESCALATOR FASHION WEEK punchline) ----------
const HERO={skin:'#D9A07A',hair:'#2B1D18',top:'#2E5E8E',pants:'#3B3F5C',shoe:'#F4F1EC',hairStyle:'full'};
const HS=0.8;
const RISE=300, RUN=520, RC=28, XB=-90, XC=610, SD=36, V=45, M_=155; // escalator geometry, step depth, speed, units per metre
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const sp=u=>{const z=u/RC; return z>30?u:RC*Math.log1p(Math.exp(z));};
const gy=x=>-(RISE/RUN)*(sp(x)-sp(x-RUN));      // escalator tread line / floor height
const fy=x=>x<XB?0:(x>XC?-RISE:gy(x));          // floor under any x
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), n11:P_('n1.1'), n12:P_('n1.2'), n12e:PE('n1.2'), h10:P_('h1.0'), h10e:PE('h1.0'),
  n20:P_('n2.0'), n20e:PE('n2.0'), n21:P_('n2.1'), n21e:PE('n2.1'), h20:P_('h2.0'), h21:P_('h2.1'), h22:P_('h2.2'), h22e:PE('h2.2'),
  n30:P_('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1') });
  KT.TC=KT.n21e-0.12;                 // the scarf end reaches the teeth
  KT.toff=KT.n20+1.55;                 // hero reaches the flat top and walks off
  KT.X0=565-V*KT.toff;                 // hero x at t=0 (rides with the steps)
  KT.XE0=XC-V*KT.TC;                   // scarf end x at t=0
  KT.XS=850;                           // where he stops on the landing
  KT.drop=KT.h21+0.05; KT.fz=KT.n31e+0.38; return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
const ARM1=50, ARM2=46;
const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);
function l2w(o,lx,ly){ const r=(o.lean||0)*Math.PI/180, s=o.s||1, bob=Math.sin(T*2.2+(o.seed||0))*2.2; const yy=ly+bob; return [o.x+s*(lx*Math.cos(r)-yy*Math.sin(r)), o.y+s*(lx*Math.sin(r)+yy*Math.cos(r))]; }
// ================= MALL =================
function shop(x,y,w,h,kind,name,lit){ // shopfront: wall y-h..y
  const cols=[['#C8453A','#F6C945'],['#3E6FC0','#FFFDF8'],['#3FB27F','#FFFDF8'],['#8E5BC2','#F6C945'],['#E07A5F','#FFFDF8'],['#2E2A4A','#FFD36B']][kind%6];
  let s=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="#E9DFCF" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="${x+8}" y="${y-h+10}" width="${w-16}" height="44" rx="6" fill="${cols[0]}" stroke="${OL}" stroke-width="3"/><text x="${x+w/2}" y="${y-h+42}" text-anchor="middle" font-size="26" font-weight="900" fill="${cols[1]}" letter-spacing="2">${name}</text>`;
  // awning stripes
  for(let i=0;i<Math.floor((w-16)/28);i++) s+=`<path d="M${x+8+i*28},${y-h+58} l28,0 l-4,18 l-20,0Z" fill="${i%2?'#FFFDF8':cols[0]}" stroke="${OL}" stroke-width="2"/>`;
  // window with warm light + display
  const wy=y-h+84, wh=h-96, ww=w-110;
  s+=`<rect x="${x+12}" y="${wy}" width="${ww}" height="${wh}" fill="${lit}" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<3;i++){ const px=x+30+i*(ww-40)/3, ph=30+hsh(kind*7+i)*40; const c=['#E5383B','#3FB27F','#F6C945','#7FD8FF','#E86A90'][(kind+i)%5];
    if(kind%3==0) s+=`<rect x="${px}" y="${wy+wh-ph}" width="${(ww-60)/3-8}" height="${ph}" fill="${c}" stroke="${OL}" stroke-width="2.5"/><path d="M${px+((ww-60)/3-8)/2},${wy+wh-ph} l0,${ph} M${px},${wy+wh-ph/2} l${(ww-60)/3-8},0" stroke="#fff" stroke-width="4" opacity=".85"/>`;
    else if(kind%3==1) s+=`<path d="M${px},${wy+wh} l10,-${ph} l${(ww-60)/3-28},0 l10,${ph}Z" fill="${c}" stroke="${OL}" stroke-width="2.5"/><circle cx="${px+((ww-60)/3-8)/2}" cy="${wy+wh-ph-14}" r="14" fill="#F0C29C" stroke="${OL}" stroke-width="2.5"/>`;
    else s+=`<rect x="${px}" y="${wy+wh-26}" width="${(ww-60)/3-8}" height="26" rx="6" fill="${c}" stroke="${OL}" stroke-width="2.5"/><rect x="${px+6}" y="${wy+wh-ph}" width="${(ww-60)/3-20}" height="${ph-26}" rx="4" fill="#FFFDF8" stroke="${OL}" stroke-width="2"/>`; }
  s+=`<path d="M${x+24},${wy+12} l40,40 M${x+50},${wy+10} l30,30" stroke="#fff" stroke-width="5" opacity=".35"/>`;
  s+=`<rect x="${x+w-90}" y="${wy+10}" width="74" height="${wh-10}" fill="#B9D7E6" stroke="${OL}" stroke-width="3"/><circle cx="${x+w-80}" cy="${wy+wh/2+6}" r="3.5" fill="${OL}"/>`;
  // wreath on the door
  s+=`<circle cx="${x+w-53}" cy="${wy+40}" r="14" fill="none" stroke="#2F7A4A" stroke-width="8"/><circle cx="${x+w-53}" cy="${wy+52}" r="4" fill="#E5383B"/>`;
  return s; }
function xmasTree(x,y,h){ let s=''; const lv=6;
  s+=`<rect x="${x-18}" y="${y-40}" width="36" height="40" fill="#7A4A3A" stroke="${OL}" stroke-width="3"/><rect x="${x-60}" y="${y-30}" width="120" height="30" rx="6" fill="#C8453A" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<lv;i++){ const y0=y-40-i*(h-60)/lv, w=(lv-i)*h*0.075+30; s+=`<path d="M${x-w},${y0} Q${x},${y0+20} ${x+w},${y0} L${x},${y0-(h-60)/lv*1.7}Z" fill="${i%2?'#2F7A4A':'#2A6B41'}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
    for(let j=0;j<5;j++){ const px=x-w*0.8+j*w*0.4, py=y0-6-hsh(i*5+j)*12; const c=['#E5383B','#F6C945','#7FD8FF','#E86A90','#fff'][(i+j)%5]; const on=0.6+0.4*Math.sin(T*3+i*1.7+j);
      s+=`<circle cx="${px}" cy="${py}" r="${7+hsh(i+j)*3}" fill="${c}" stroke="${OL}" stroke-width="2"/><circle cx="${px}" cy="${py}" r="16" fill="${c}" opacity="${0.18*on}"/>`; } }
  const ty=y-40-(lv-1)*(h-60)/lv-(h-60)/lv*1.7; let st=''; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?12:28; st+=(i?'L':'M')+(x+Math.cos(a)*r).toFixed(1)+','+(ty+Math.sin(a)*r).toFixed(1); }
  s+=`<circle cx="${x}" cy="${ty}" r="44" fill="#FFE7A3" opacity="${0.25+0.1*Math.sin(T*2)}"/><path d="${st}Z" fill="#F6C945" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function garland(x0,x1,y){ let s=`<path d="M${x0},${y}`; for(let x=x0+80;x<=x1;x+=80) s+=` Q${x-40},${y+30} ${x},${y}`; s+=`" stroke="#2F7A4A" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  let i=0; for(let x=x0+40;x<x1;x+=40){ const c=['#FFD36B','#FF8AB0','#7FD8FF','#9CF59C'][i%4]; const on=0.6+0.4*Math.sin(T*2.6+i*1.1); const yy=y+(i%2?12:22);
    s+=`<circle cx="${x}" cy="${yy}" r="11" fill="${c}" opacity="${0.25*on}"/><circle cx="${x}" cy="${yy}" r="5" fill="${c}" stroke="${OL}" stroke-width="1.5" opacity="${0.6+0.4*on}"/>`; i++; }
  for(let x=x0+80;x<x1;x+=160) s+=`<path d="M${x-14},${y+4} l14,10 l14,-10 l-6,18 l-8,-8 l-8,8Z" fill="#E5383B" stroke="${OL}" stroke-width="2"/>`;
  return s; }
function hangStar(x,y,len,r,c){ let st=''; const sw=Math.sin(T*1.1+x)*3; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5+sw*0.01, rr=i%2?r*0.45:r; st+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<path d="M${x},${y-len} L${x+sw},${y-r}" stroke="#9AA6B4" stroke-width="2"/><g transform="translate(${x+sw},${y}) rotate(${sw*2})"><path d="${st}Z" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="${st}Z" fill="#fff" opacity=".15" transform="scale(.5)"/></g>`; }
function shopper(x,y,s,i,walk,flip,react){ const st=[{skin:'#F0C29C',hair:'#A0452E',top:'#5DA26E',pants:'#4A3B5C',shoe:'#7A4A3A',hairStyle:'wavy'},{skin:'#C98D63',hair:'#2B1D18',top:'#E07A5F',pants:'#2D3550',shoe:'#F4F1EC',hairStyle:'full'},{skin:'#8A5A3A',hair:'#141218',top:'#F6C945',pants:'#3B4A3A',shoe:'#F4F1EC',hairStyle:'full'},{skin:'#E9B892',hair:'#6B3E26',top:'#8E5BC2',pants:'#2D3550',shoe:'#3a2a24',hairStyle:'wavy'},{skin:'#F0C29C',hair:'#D9B36A',top:'#3E6FC0',pants:'#3B3F5C',shoe:'#F4F1EC',hairStyle:'wavy'}][i%5];
  const bag=(hx,hy)=>`<g transform="translate(${hx},${hy})"><path d="M-8,0 Q0,-14 8,0" stroke="${OL}" stroke-width="3" fill="none"/><rect x="-18" y="0" width="36" height="40" rx="4" fill="${['#E5383B','#F6C945','#3FB27F','#E86A90','#7FD8FF'][(i+2)%5]}" stroke="${OL}" stroke-width="3"/></g>`;
  return person({x,y,s,seed:i*1.7,flip,walk,face:react?'shock':'neutral',lookX:react?-4:(flip?-3:3),blink:react?0:blinkAt(T,i+3),armL:react?armL(-30,-196,-1):armL(-56,-66),armR:armR(58,-70),holdR:bag,mouth:0},st); }
function mall(o){ let s='';
  // ceiling + skylight
  s+=`<rect x="-1400" y="-1300" width="4200" height="500" fill="#D8D2C8"/>`;
  s+=`<rect x="-900" y="-1080" width="2800" height="200" fill="url(#skyG)" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<15;i++) s+=`<path d="M${-900+i*200},-1080 l0,200" stroke="#9AA6B4" stroke-width="10"/>`;
  for(let i=0;i<40;i++){ const fx=-900+((hsh(i)*2800+T*14*(0.5+hsh(i+5)))%2800), fyy=-1070+((hsh(i+9)*190+T*30*(0.6+hsh(i+2)))%190); s+=`<circle cx="${fx}" cy="${fyy}" r="${2+hsh(i+3)*2}" fill="#fff" opacity=".9"/>`; }
  s+=`<path d="M-1400,-880 L2800,-880" stroke="#9AA6B4" stroke-width="16"/>`;
  // upper level back wall with shops (y -300 .. -860)
  s+=`<rect x="-1400" y="-880" width="4200" height="580" fill="#F1E8DA"/>`;
  [['TOYS',0],['GIFTS',1],['BOOKS',2],['SHOES',3],['CAFE',4],['SCARVES',5],['GAMES',0]].forEach(([n,k],i)=>{ s+=shop(-1100+i*420,-330,380,330,k,n,['#FFF1C9','#FFE7A3','#FFF6D0'][i%3]); });
  s+=`<rect x="-1400" y="-334" width="4200" height="10" fill="#C9BFAE"/>`;
  // lower level back wall + shops
  s+=`<rect x="-1400" y="-300" width="4200" height="300" fill="#EADFCC"/>`;
  [['SPORT',3],['PHONES',1],['SWEETS',0],['MUSIC',2],['FASHION',4],['TOYS',5]].forEach(([n,k],i)=>{ s+=shop(-1180+i*440,-14,400,272,k+1,n,['#FFE7A3','#FFF1C9'][i%2]); });
  // lower floor (polished tiles with reflections)
  s+=`<rect x="-1400" y="0" width="4200" height="500" fill="url(#tileG)"/>`;
  for(let i=0;i<50;i++){ const x=-1400+i*90; s+=`<path d="M${x},0 L${x-80},500" stroke="#fff" stroke-width="2" opacity=".25"/>`; }
  s+=`<path d="M-1400,60 L2800,60 M-1400,150 L2800,150" stroke="#fff" stroke-width="2" opacity=".25"/>`;
  // big tree in the atrium (left)
  s+=xmasTree(-1000,0,620);
  // lower-level shoppers (behind the escalator)
  if(!o.noPeople&&!o.noLower){ s+=shopper(-620+T*28,0,0.62,0,(T*1.1)%1,false)+shopper(560-T*22,0,0.6,1,(T*1.0+0.3)%1,true)+shopper(-760,0,0.62,3,null,false); }
  if(o.noLower) s+=shopper(260,0,0.6,3,null,true);
  // upper slab (right of the atrium) + fascia with garland
  s+=`<rect x="${XC}" y="-300" width="2400" height="46" fill="#CFC5B4" stroke="${OL}" stroke-width="3"/><rect x="${XC}" y="-300" width="2400" height="8" fill="#E3D8C5"/>`;
  for(let x=XC+60;x<2400;x+=140) s+=`<rect x="${x}" y="-256" width="34" height="6" rx="3" fill="#FFF6D0"/><path d="M${x+17},-250 L${x-30},-150 L${x+64},-150Z" fill="#FFF6D0" opacity=".12"/>`;
  s+=garland(XC+40,2400,-268);
  // hanging stars from the ceiling
  s+=hangStar(-220,-660,220,40,'#F6C945')+hangStar(240,-720,160,30,'#E86A90')+hangStar(980,-700,180,36,'#7FD8FF')+hangStar(1420,-690,190,32,'#F6C945')+hangStar(-900,-700,180,34,'#E86A90');
  // upper-level shoppers
  s+=xmasTree(1300,-300,380);
  if(!o.noPeople) s+=shopper(960+T*26,-300,0.62,2,(T*1.1)%1,false)+shopper(1080,-300,0.62,4,null,false,o.react);
  return s; }
// ================= ESCALATOR =================
function stepsSvg(phase){ let s=''; const first=Math.floor((XB-30-phase)/SD), last=Math.ceil((XC+20-phase)/SD);
  for(let i=last;i>=first;i--){ const c=phase+i*SD; if(c<XB-SD/2-4||c>XC+SD/2) continue; const y=gy(c), y2=gy(c+SD);
    const xa=Math.max(c-SD/2,XB-2), xb=Math.min(c+SD/2,XC+2); if(xb<=xa) continue;
    s+=`<rect x="${xa}" y="${y}" width="${xb-xa}" height="22" fill="#5A606C" stroke="${OL}" stroke-width="2"/>`;
    s+=`<rect x="${xa}" y="${y}" width="${xb-xa}" height="5" fill="#9AA6B4"/>`;
    s+=`<path d="M${xb-4},${y} L${xb-4},${y+20}" stroke="#F6C945" stroke-width="4"/>`;
    if(y2<y-1&&c+SD/2<XC){ s+=`<rect x="${c+SD/2-1}" y="${y2}" width="5" height="${y-y2+4}" fill="#3A404A"/>`; } }
  return s; }
function farBalustrade(o={}){ let s=''; const top=x=>fy(x)-95;
  let d=`M${XB-60},-6`, d2=''; for(let x=XB-40;x<=XC+40;x+=10) d2+=`L${x},${top(x)} `;
  // glass panel (far side)
  let gp=`M${XB-40},${top(XB-40)} `+d2.slice(d2.indexOf('L'))+`L${XC+40},${fy(XC+40)} `; for(let x=XC+40;x>=XB-40;x-=10) gp+=`L${x},${fy(x)-8} `;
  s+=`<path d="${gp}Z" fill="#CFEAF7" opacity=".35" stroke="#9AA6B4" stroke-width="2"/>`;
  for(let x=XB+20;x<XC;x+=110) s+=`<path d="M${x},${top(x)+12} L${x+40},${fy(x+40)-14}" stroke="#fff" stroke-width="5" opacity=".45"/>`;
  // handrail with newel ends
  const hr=`M${XB-70},-12 Q${XB-92},${top(XB-40)} ${XB-40},${top(XB-40)} `+d2+`Q${XC+92},${top(XC+40)} ${XC+70},${-RISE-12}`;
  s+=`<path d="${hr}" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="${hr}" stroke="#2A2730" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${hr}" stroke="#4A4652" stroke-width="5" fill="none" stroke-dasharray="14 26" stroke-dashoffset="${-(o.hrT||0)*V*1.15}"/><path d="${hr}" stroke="#fff" stroke-width="2" fill="none" opacity=".25" transform="translate(0,-3)"/>`;
  return s; }
function newel(x,y,flip,o={}){ // stainless base box at the end, with the red STOP button
  const p=o.press||0, glow=o.glow||0; let s=`<g transform="translate(${x},${y}) scale(${flip?-1:1},1)"><path d="M-30,0 L-30,-46 Q-30,-58 -18,-58 L34,-58 L34,0Z" fill="url(#steelG)" stroke="${OL}" stroke-width="3"/><path d="M-22,-50 L26,-50" stroke="#fff" stroke-width="3" opacity=".5"/>`;
  s+=`<g transform="translate(${flip?-2:2},-28) scale(${flip?-1:1},1)"><rect x="-17" y="-17" width="34" height="34" rx="6" fill="#F6C945" stroke="${OL}" stroke-width="2.5"/>${glow?`<circle r="${22+6*Math.sin(T*8)}" fill="#E5383B" opacity="${0.25*glow}"/>`:''}<circle r="${11-p*2}" fill="#E5383B" stroke="${OL}" stroke-width="2.5"/><circle cx="-3" cy="-3" r="3" fill="#fff" opacity=".6"/><text y="27" text-anchor="middle" font-size="8" font-weight="900" fill="${OL}">STOP</text></g>`;
  return s+`</g>`; }
function nearCladding(){ let s=''; let d=`M${XB-34},${fy(XB-34)+16} `; for(let x=XB-30;x<=XC+34;x+=10) d+=`L${x},${fy(x)+16} `;
  for(let x=XC+34;x>=XB-34;x-=10) d+=`L${x},${Math.min(0,fy(x)+92)} `;
  s+=`<path d="${d}Z" fill="url(#cladG)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
  let tr=`M${XB-34},${fy(XB-34)+16} `; for(let x=XB-30;x<=XC+34;x+=10) tr+=`L${x},${fy(x)+16} `;
  s+=`<path d="${tr}" stroke="#F6C945" stroke-width="5" fill="none"/>`;
  for(let x=XB+40;x<XC;x+=90) s+=`<path d="M${x},${fy(x)+28} L${x},${Math.min(-4,fy(x)+84)}" stroke="#fff" stroke-width="2" opacity=".25"/>`;
  s+=`<path d="M${XB+60},${fy(XB+60)+46} L${XC-100},${fy(XC-100)+46}" stroke="#fff" stroke-width="7" opacity=".18" stroke-linecap="round"/>`;
  // landing plates + comb teeth
  s+=`<rect x="${XC}" y="${-RISE-6}" width="150" height="12" fill="#9AA6B4" stroke="${OL}" stroke-width="2.5"/>`;
  for(let i=0;i<7;i++) s+=`<path d="M${XC+12+i*20},${-RISE-4} l12,0" stroke="${OL}" stroke-width="2" opacity=".5"/>`;
  let tth=''; for(let i=0;i<6;i++) tth+=`L${XC-4-i*0+(i%2?0:-14)},${-RISE-6+i*2.4} `;
  s+=`<path d="M${XC+2},${-RISE-6} L${XC-16},${-RISE-4} L${XC+2},${-RISE-1} L${XC-16},${-RISE+1} L${XC+2},${-RISE+4}" fill="#C9CED6" stroke="${OL}" stroke-width="2"/>`;
  s+=`<rect x="${XB-150}" y="-6" width="${150}" height="12" fill="#9AA6B4" stroke="${OL}" stroke-width="2.5"/><path d="M${XB-2},-6 L${XB+16},-4 L${XB-2},-1 L${XB+16},1 L${XB-2},4" fill="#C9CED6" stroke="${OL}" stroke-width="2"/>`;
  return s; }
// ================= HERO PROPS =================
function bags(hx,hy,sw){ const r=sw||0; return `<g transform="translate(${hx},${hy}) rotate(${r})"><path d="M-10,0 Q-2,-16 6,0 M4,0 Q14,-14 22,0" stroke="${OL}" stroke-width="3" fill="none"/><rect x="-30" y="0" width="42" height="56" rx="5" fill="#E5383B" stroke="${OL}" stroke-width="3"/><path d="M-30,14 l42,0" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="-4" y="6" width="40" height="50" rx="5" fill="#F6C945" stroke="${OL}" stroke-width="3"/><text x="16" y="38" text-anchor="middle" font-size="12" font-weight="900" fill="#C8453A">SALE</text></g>`; }
function phoneP(x,y,rot,lit){ return `<g transform="translate(${x},${y}) rotate(${rot||0})"><rect x="-12" y="-22" width="24" height="44" rx="6" fill="#1E1A24" stroke="${OL}" stroke-width="2.5"/><rect x="-8" y="-17" width="16" height="32" rx="3" fill="${lit?'#7FD8FF':'#2A2F3A'}"/></g>`; }
function heroO(o){ return Object.assign({x:0,y:0,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero')},o); }
const handOver=(hx,hy)=>`<circle cx="${hx}" cy="${hy}" r="13" fill="${HERO.skin}" stroke="${OL}" stroke-width="4"/>`;
function gift(x,y,r,c,c2){ return `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-16" y="-28" width="32" height="28" rx="3" fill="${c}" stroke="${OL}" stroke-width="2.5"/><path d="M0,-28 L0,0 M-16,-14 L16,-14" stroke="${c2}" stroke-width="5"/><path d="M0,-28 q-10,-12 -12,-2 q6,4 12,2 q10,-12 12,-2 q-6,4 -12,2" fill="${c2}" stroke="${OL}" stroke-width="2"/></g>`; }
// puffer jacket details + scarf loop around the neck (mid layer, follows the body)
function jacketMid(o={}){ let s=`<path d="M-44,-136 Q0,-128 44,-136 M-46,-106 Q0,-98 46,-106 M-46,-80 Q0,-72 46,-80" stroke="#24497A" stroke-width="4" fill="none" opacity=".8"/><path d="M0,-170 L0,-62" stroke="#C9CED6" stroke-width="3"/>`;
  const tuck=o.tuck||0;
  // scarf: thick wrap around the neck, red with white stripes, knot on the left
  s+=`<path d="M-44,-172 Q0,-150 44,-172" stroke="${OL}" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M-44,-172 Q0,-150 44,-172" stroke="#D8343F" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-30,-163 Q0,-148 30,-163" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="10 12"/>`;
  s+=`<circle cx="-26" cy="-160" r="13" fill="#D8343F" stroke="${OL}" stroke-width="3.5"/>`;
  if(o.short!==false){ const len=mix(52,8,tuck); s+=`<path d="M-34,-152 L-38,${-152+len}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M-34,-152 L-38,${-152+len}" stroke="#D8343F" stroke-width="15" stroke-linecap="round"/>${len>20?`<path d="M-44,${-152+len-8} l12,0" stroke="#fff" stroke-width="4"/>`:''}`; }
  if(o.zip) s+=`<rect x="-6" y="${-150}" width="12" height="16" rx="3" fill="#C9CED6" stroke="${OL}" stroke-width="2"/>`;
  return s; }
// world-space scarf tail: from the knot to an end point (slack or tight)
function tailPath(p0,e,len,tight,vib){ const d=Math.hypot(e[0]-p0[0],e[1]-p0[1]); let path;
  if(tight){ const mx=(p0[0]+e[0])/2, my=(p0[1]+e[1])/2+Math.sin(T*55)*(vib||0); path=`M${p0[0]},${p0[1]} Q${mx},${my} ${e[0]},${e[1]}`; }
  else { const sag=Math.sqrt(Math.max(0,len*len-d*d)); const c1=[p0[0]-4,Math.min(fy(p0[0])-8,p0[1]+sag*0.9+20)], c2=[e[0]+Math.min(40,sag*0.5),Math.min(fy(e[0]+20)-4,e[1]-4)]; path=`M${p0[0]},${p0[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${e[0]},${e[1]}`; }
  return `<path d="${path}" stroke="${OL}" stroke-width="${17}" fill="none" stroke-linecap="round"/><path d="${path}" stroke="#D8343F" stroke-width="11" fill="none" stroke-linecap="round"/><path d="${path}" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="7 14"/>`; }
function fringe(x,y,a){ let s=''; for(let i=-2;i<=2;i++) s+=`<path d="M${x+i*3},${y} l${Math.cos(a)*10+i*1.5},${Math.sin(a)*10}" stroke="#D8343F" stroke-width="2.5" stroke-linecap="round"/>`; return s; }
// ================= HERO (bad path) =================
function heroX(t){ const k=kt(); if(t<k.toff) return k.X0+V*t; if(t<k.TC) return mix(565,k.XS,E(t,k.toff,k.toff+2.0));
  const dt=t-k.TC; const jerk=-14*A(t,k.TC,k.TC+0.15); const drag=dt<0.8?0:-(dt-0.8)*13-4*Math.max(0,Math.sin((dt-0.8)*5)); return mix(565,k.XS,E(Math.min(t,k.TC),k.toff,k.toff+2.0))+jerk+drag; }
function heroBad(t){ const k=kt(); const x=heroX(t), walking=t>=k.toff&&t<k.toff+2.0;
  const o=heroO({x,y:fy(x),face:'neutral',lookX:2,lookY:4}); const st=Object.assign({},HERO);
  if(walking){ const p=(t-k.toff)/2.0; o.walk=(p*3.2)%1; }
  let phone=true, bagsOn=true, pull=0;
  // riding: bags in the left hand, phone in the right
  o.armL=aL(-62,-74); o.holdL=(hx,hy)=>bags(hx,hy+2,Math.sin(T*1.6)*3)+handOver(hx,hy);
  let ph=[26,-118]; o.face='bored'; o.lookY=6; o.lookX=1;
  if(t>=k.h10-0.1&&t<k.h10e+0.2){ const p=E(t,k.h10-0.1,k.h10+0.3); o.face='grin'; o.lookX=0; o.lookY=0; o.armL=aL(mix(-62,-74,p),mix(-74,-110,p)); ph=[mix(34,62,p),mix(-150,-196,p)];
    if(t>=k.h10e-1.0){ o.face='spark'; ph=[62+Math.sin(T*12)*4,-196]; } }
  if(t>=k.h10e+0.2){ o.face=t<k.toff+2.2?'neutral':'happy'; o.lookX=2; o.lookY=4; }
  // snap: the scarf goes tight
  if(t>=k.TC){ const p=A(t,k.TC,k.TC+0.12); o.face='shock'; o.lookX=-4; o.lookY=0; o.lean=mix(0,-9,p); }
  if(t>=k.drop){ bagsOn=false; phone=false; }
  if(t>=k.TC&&t<k.drop){ ph=[44,-140]; }
  if(t>=k.drop){ pull=A(t,k.drop,k.drop+0.3); o.armL=lerpA(o.armL,aL(-74,-126,-1),pull); o.armR=aR(-30,-128,1); o.face=t<k.h22?'panic':'yell'; o.lookX=-4;
    o.lean=mix(-9,10,A(t,k.h22-0.1,k.h22+0.3))+Math.sin(T*9)*1.5*A(t,k.h22,k.h22+0.3); if(t>=k.n30){ o.face='panic'; o.sweat=1; o.lean=8+Math.sin(T*7)*3; } o.shake=0.6; }
  if(phone){ o.armR=aR(ph[0],ph[1],-1); o.holdR=(hx,hy)=>phoneP(hx-2,hy-14,-8,true)+handOver(hx,hy); }
  if(!bagsOn) delete o.holdL;
  o.mid=jacketMid({});
  return {o,st,pull,bagsOn,phone}; }
// ================= WIDGETS =================
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0,left=false){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; const ox=left?-w:0;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${ox}" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/>${left?`<path d="M0,-8 L16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-9" width="6" height="18" fill="${col}"/>`:`<path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/>`}<text x="${ox+w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${ox+w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="330" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function insetFrame(x,y,w,h,label,k,inner){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="#E5383B"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
function scarfCam(t,w,h,dist){ // POV of the scarf end lying on the step: grooves rush toward the metal teeth
  let s=`<rect width="${w}" height="${h}" fill="#C9CED6"/><rect width="${w}" height="${h*0.42}" fill="#EADFCC"/>`;
  // far: landing plate + teeth growing as the distance shrinks
  const k=clamp(1-dist/2.2), ty=h*0.42+k*h*0.25, tw=mix(60,w*1.6,k*k), th=mix(8,70,k*k);
  s+=`<rect x="0" y="${h*0.30}" width="${w}" height="${ty-h*0.30}" fill="#9AA6B4"/>`;
  for(let i=0;i<5;i++) s+=`<rect x="${30+i*70}" y="${h*0.04}" width="50" height="${h*0.22}" fill="${['#FFE7A3','#E5383B','#7FD8FF','#3FB27F','#E86A90'][i]}" opacity=".5"/>`;
  // grooves on the step converge to the vanishing point
  const vx=w/2, vy=ty; for(let i=-8;i<=8;i++) s+=`<path d="M${vx+i*6},${vy} L${vx+i*44},${h}" stroke="#7A808C" stroke-width="3"/>`;
  const off=(T*3)%1; for(let i=0;i<5;i++){ const p=Math.pow((i+off)/5,2); s+=`<path d="M0,${vy+p*(h-vy)} L${w},${vy+p*(h-vy)}" stroke="#F6C945" stroke-width="${2+p*6}" opacity=".7"/>`; }
  // teeth
  let d=`M${vx-tw/2},${ty}`; const n=12; for(let i=0;i<n;i++){ const x0=vx-tw/2+i*tw/n; d+=` L${x0+tw/n*0.5},${ty+th} L${x0+tw/n},${ty}`; }
  s+=`<path d="${d} L${vx+tw/2},${ty-6} L${vx-tw/2},${ty-6}Z" fill="#DDE2E8" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  // scarf fringe in the foreground
  s+=`<path d="M${w*0.3},${h} Q${w*0.42},${h*0.82} ${w*0.5},${h*0.86} Q${w*0.6},${h*0.9} ${w*0.72},${h}" fill="#D8343F" stroke="${OL}" stroke-width="3"/>`; for(let i=0;i<7;i++) s+=`<path d="M${w*0.4+i*10},${h*0.86} l${Math.sin(T*9+i)*3},-14" stroke="#D8343F" stroke-width="3" stroke-linecap="round"/>`;
  const col=dist<0.6?'#E5383B':'#141218';
  s+=`<rect x="${w-150}" y="${h-46}" width="140" height="36" rx="10" fill="${col}"/><text x="${w-80}" y="${h-21}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" font-family="monospace">${Math.max(0,dist).toFixed(1)} M</text>`;
  return s; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">SCARF CAUGHT. YOU...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+250*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"PULL IT FREE",0.78,st.cross||0,0)+row(56,"HIT THE STOP BUTTON",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function distW(x1,x2,y,label,col){ // ruler between the hero and the teeth (world coords converted)
  const a=SX(x1), b=SX(x2), yy=SY(y); return `<path d="M${a},${yy} L${b},${yy}" stroke="${col}" stroke-width="4" stroke-dasharray="10 6"/><path d="M${a},${yy-12} l0,24 M${b},${yy-12} l0,24" stroke="${col}" stroke-width="4"/><g transform="translate(${(a+b)/2},${yy+34})"><rect x="-92" y="-22" width="184" height="44" rx="12" fill="${col}" stroke="#2a2018" stroke-width="3"/><text y="9" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" font-family="monospace">${label}</text></g>`; }
// ================= BAD PATH =================
function escWorld(phase,heroSvg,extra,o={}){ let s=mall(o);
  s+=farBalustrade({hrT:o.hrT==null?T:o.hrT});
  s+=newel(XB-72,0,false,{glow:o.glowB||0})+newel(XC+72,-RISE,true,{glow:o.glowT||0,press:o.pressT||0});
  s+=stepsSvg(phase);
  s+=(o.behind||'')+heroSvg+(extra||'');
  s+=nearCladding();
  s+=(o.front||'');
  return s; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0;
  const h=heroBad(t); const o=h.o;
  const phase=k.X0+V*t;
  // scarf tail: knot -> end
  const knot=l2w(o,-34,-150);
  let tail='', front='', behind='';
  const xe=k.XE0+V*Math.min(t,k.TC), ye=gy(xe)-2;
  if(t<k.TC){ tail=tailPath(knot,[xe,ye],t<k.toff?190:230,false)+fringe(xe,ye,Math.PI);
  } else { // tight: through the hands to the teeth
    const hL=l2w(o,...(()=>{const a=o.armL;const r=Math.PI/180;const ex=-44+Math.sin(a[0]*r)*ARM1, ey=-158+Math.cos(a[0]*r)*ARM1; return [ex+Math.sin((a[0]+a[1])*r)*ARM2, ey+Math.cos((a[0]+a[1])*r)*ARM2];})());
    const teeth=[XC-2,-RISE-2]; const vib=t<k.fz?2:0;
    if(t>=k.drop+0.15){ tail=tailPath(knot,hL,60,false)+tailPath(hL,teeth,0,true,vib); }
    else tail=tailPath(knot,teeth,0,true,vib*2);
  }
  // dropped bags + gifts + phone
  if(!h.bagsOn){ const f=E(t,k.drop,k.drop+0.35), bx=k.XS-40-20, by=-RISE; const g1=E(t,k.drop+0.2,k.drop+0.7);
    behind+=`<g transform="translate(${bx},${mix(by-90,by-56,f)}) rotate(${mix(0,-80,f)})">${bags(0,0,0)}</g>`;
    behind+=gift(bx+mix(10,70,g1),by-2-Math.sin(g1*Math.PI)*30,mix(0,24,g1),'#3E6FC0','#F6C945')+gift(bx+mix(-6,-50,g1),by-2-Math.sin(g1*Math.PI)*18,mix(0,-30,g1),'#3FB27F','#E5383B');
    const pf=E(t,k.drop,k.drop+0.3); front+=phoneP(mix(k.XS+30,k.XS+60,pf),mix(-RISE-130,-RISE-6,pf),mix(-8,90,pf),true); }
  const heroSvg=person(o,h.st)+tail;
  // skid marks while dragged
  if(t>=k.TC+0.8){ const x0=heroX(t); behind+=`<path d="M${x0+20},${-RISE-2} L${k.XS-14},${-RISE-2}" stroke="#2a2018" stroke-width="3" opacity=".35" stroke-dasharray="8 6"/>`; }
  // cameras
  const hx=heroX(Math.min(t,k.toff)), hy=fy(hx);
  const F=[1.02,Math.max(160,hx+50),Math.min(-150,hy-120)], C3=[1.06,720,-420], C4=[1.16,730,-412];
  const cv=t<k.n20e?F:camK(t,[[k.n20e,F],[k.TC,C3],[k.h22,C3],[k.n31e,C4]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const glowT=t>=k.h21?A(t,k.h21,k.h21+0.4):0;
  panel=escWorld(phase,heroSvg,'',{behind,front,glowT,react:t>=k.h20+0.3});
  // ---- overlays ----
  over+=poll(196,222,0.56*popS(t,k.n11-0.3)*(1-A(t,k.h10-0.45,k.h10-0.15)),{fill:A(t,k.n11-0.2,k.n12e)});
  // the danger: the scarf end on the step (frame 1)
  if(t<k.h10-0.1){ const sk=1-A(t,k.h10-0.4,k.h10-0.1); const ex=SX(xe), ey=SY(ye);
    over+=`<circle cx="${ex}" cy="${ey}" r="${44+4*Math.sin(T*6)}" fill="none" stroke="#E5383B" stroke-width="5" stroke-dasharray="10 7" opacity="${sk}"/>`;
    over+=sideLbl(ex-50,ey-30,'SCARF END',sk*popS(t,0.0,0.2),'#E5383B','#fff',false); }
  // dark humour: hands-free counter on "two hands, one phone"
  if(t>=k.h10&&t<k.n20){ over+=tag2(SX(o.x)+80,SY(o.y-190),'HANDS FREE: 0','EYES UP: 0',popS(t,k.h10+0.5)*(1-A(t,k.n20-0.3,k.n20)),'#F6C945','#2a2018',-3); }
  // the teeth: X-ray ring + label on "metal teeth"
  if(t>=k.n20+0.9&&t<k.TC+0.6){ const kk=popS(t,k.n20+1.0)*(1-A(t,k.TC+0.3,k.TC+0.6)); const tx=SX(XC), ty=SY(-RISE);
    over+=`<circle cx="${tx}" cy="${ty}" r="${50*kk}" fill="#fff" opacity="${0.12*kk}"/><circle cx="${tx}" cy="${ty}" r="${50*kk}" fill="none" stroke="#E5383B" stroke-width="5" stroke-dasharray="10 7"/>`;
    over+=tag2(tx-62,ty+70,'METAL TEETH','ALWAYS HUNGRY',kk,'#141218','#fff',2,true); }
  // SCARF CAM inset
  if(t>=k.n20-0.3&&t<k.TC+0.5){ const dist=(XC-xe)/M_; over+=insetFrame(720,150,330,210,'SCARF CAM',popS(t,k.n20-0.2)*(1-A(t,k.TC+0.25,k.TC+0.5)),scarfCam(t,330,210,dist)); }
  // STOP button: nobody looks at it
  if(t>=k.h21&&t<k.fz+1){ const bx=SX(XC+72), by=SY(-RISE-28), kk=popS(t,k.h21+0.3); if(kk>0.01) over+=`<g transform="translate(${bx},${by-60}) scale(${kk})"><rect x="-210" y="-92" width="230" height="68" rx="12" fill="#E5383B" stroke="#2a2018" stroke-width="4"/><path d="M-12,-26 L0,-4 L12,-26Z" fill="#E5383B" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-11" y="-30" width="22" height="7" fill="#E5383B"/><text x="-95" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">I'M RIGHT HERE!</text><text x="-95" y="-36" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">NOBODY LOOKS.</text></g>`; }
  // snap
  if(t>=k.TC-0.02&&t<k.TC+0.45) over+=starburst(SX(XC+40),SY(-RISE-120),0.55*popS(t,k.TC,0.15)*(1-A(t,k.TC+0.28,k.TC+0.45)),'YANK!',undefined,'#E5383B',34);
  if(t>=k.drop&&t<k.drop+0.5) over+=starburst(SX(k.XS),SY(-RISE-40),0.45*popS(t,k.drop+0.1,0.15)*(1-A(t,k.drop+0.3,k.drop+0.5)),'THUD',undefined,'#2a2018',30);
  // distance timer while dragged
  if(t>=k.TC+0.3){ const xh=heroX(t)-14; const dm=(xh-XC)/M_; const col=dm<0.6?'#E5383B':'#141218'; over+=`<g opacity="${A(t,k.TC+0.3,k.TC+0.6)}">${distW(XC,xh,-RISE+40,'TEETH: '+dm.toFixed(1)+' M',col)}</g>`; }
  if(t>=k.TC&&t<k.TC+0.2) shake=6*(1-A(t,k.TC,k.TC+0.2));
  if(t>=k.n30) shake=Math.max(shake,1.2);
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function bigButton(x,y,s,o={}){ // cute red STOP button on a post, with a face
  const sad=o.sad||0, pr=o.press||0; let g_=`<g transform="translate(${x},${y}) scale(${s})">`;
  g_+=`<rect x="-46" y="0" width="92" height="120" rx="10" fill="url(#steelG)" stroke="${OL}" stroke-width="5"/><rect x="-64" y="-18" width="128" height="30" rx="10" fill="#F6C945" stroke="${OL}" stroke-width="5"/>`;
  g_+=`<path d="M-56,-14 Q-60,-70 0,-74 Q60,-70 56,-14Z" fill="#E5383B" stroke="${OL}" stroke-width="5" transform="translate(0,${pr*16}) scale(1,${1-pr*0.25})"/><path d="M-30,-54 Q-20,-64 0,-64" stroke="#fff" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/>`;
  const ey=-40; if(o.blink) g_+=`<path d="M-26,${ey} l14,0 M12,${ey} l14,0" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  else g_+=`<circle cx="-18" cy="${ey}" r="8" fill="${OL}"/><circle cx="18" cy="${ey}" r="8" fill="${OL}"/><circle cx="-15" cy="${ey-3}" r="2.5" fill="#fff"/><circle cx="21" cy="${ey-3}" r="2.5" fill="#fff"/>`;
  if(sad) g_+=`<path d="M-30,${ey-16} L-10,${ey-10} M30,${ey-16} L10,${ey-10}" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M-12,-14 Q0,-24 12,-14" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22,${ey+8} q3,10 0,16" stroke="#7FD8FF" stroke-width="5" fill="none" opacity="${sad}" stroke-linecap="round"/>`;
  else g_+=`<path d="M-12,-20 Q0,-8 12,-20" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  g_+=`<text y="70" text-anchor="middle" font-size="26" font-weight="900" fill="#E5383B">STOP</text>`;
  if(o.web) g_+=`<g opacity="${o.web}"><path d="M46,0 L80,-30 M46,0 L86,6 M46,0 L66,30 M58,-10 Q66,0 58,10 M68,-18 Q80,0 70,18" stroke="#fff" stroke-width="2" fill="none"/></g><circle cx="80" cy="-30" r="4" fill="#141218"/>`;
  if(o.hat) g_+=`<g transform="translate(16,-80) rotate(14)"><path d="M-22,8 L0,-44 L22,8Z" fill="#7FD8FF" stroke="${OL}" stroke-width="4"/><circle cy="-46" r="7" fill="#F6C945" stroke="${OL}" stroke-width="3"/><path d="M-14,-6 l28,0 M-8,-22 l16,0" stroke="#fff" stroke-width="4"/></g>`;
  return g_+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), d=P_('m1.4'), e=PE('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,e,e+0.2)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  s+=`<rect x="360" y="88" width="700" height="462" rx="24" fill="#10213A" stroke="#fff" stroke-width="4"/>`;
  if(t<c-0.12){ // the escalator outline + two STOP buttons
    s+=badge(710,60,'STOP BUTTONS: TOP + BOTTOM',{sc:popS(t,a-0.25),fs:26,bg:'#E5383B',fg:'#fff'});
    const dk=E(t,a-0.3,a+0.6); const X=x=>520+x*0.58, Y=y=>440+y*0.58;
    let p=`M${X(-160)},${Y(0)} L${X(XB)},${Y(0)} `; for(let x=XB;x<=XC;x+=20) p+=`L${X(x)},${Y(gy(x))} `; p+=`L${X(800)},${Y(-RISE)}`;
    s+=`<path d="${p}" stroke="#7FD8FF" stroke-width="6" fill="none" stroke-dasharray="2000" stroke-dashoffset="${2000*(1-dk)}" stroke-linecap="round"/>`;
    let hr=`M${X(XB-60)},${Y(-30)} `; for(let x=XB-40;x<=XC+40;x+=20) hr+=`L${X(x)},${Y(fy(x)-95)} `; hr+=`L${X(XC+70)},${Y(-RISE-30)}`;
    s+=`<path d="${hr}" stroke="#fff" stroke-width="5" fill="none" opacity="${0.6*dk}" stroke-linecap="round"/>`;
    for(let i=0;i<10;i++){ const x=XB+40+i*55; s+=`<path d="M${X(x)},${Y(gy(x))} l${SD*0.58},0" stroke="#7FD8FF" stroke-width="3" opacity="${0.5*dk}"/>`; }
    const pulse=1+0.12*Math.sin(T*8);
    const btn=(x,y,ts,lbl)=>{ const k=popS(t,ts); return `<g transform="translate(${x},${y}) scale(${k*pulse})"><circle r="34" fill="#E5383B" opacity=".25"/><circle r="22" fill="#E5383B" stroke="#fff" stroke-width="4"/></g><g transform="translate(${x},${y+58}) scale(${k})"><rect x="-64" y="-20" width="128" height="40" rx="12" fill="#fff"/><text y="9" text-anchor="middle" font-size="24" font-weight="900" fill="#10213A">${lbl}</text></g>`; };
    s+=btn(X(XC+72),Y(-RISE-28),b-0.05,'TOP')+btn(X(XB-72),Y(-28),b+0.6,'BOTTOM');
    s+=`<text x="1040" y="540" text-anchor="end" font-size="16" font-weight="700" fill="#fff" opacity=".75">Maryland Division of Labor: escalator safety</text>`; }
  else { // the lonely button: twenty years of waiting
    const sad=A(t,d-0.1,d+0.4);
    s+=badge(710,60,t<d-0.1?'WAITING SINCE 2006':'TIMES PRESSED: 0',{sc:popS(t,t<d-0.1?c-0.12:d-0.1),fs:28,bg:'#F6C945'});
    // calendar flipping years
    const yr=Math.min(2026,2006+Math.floor(clamp((t-c)/1.6)*20)); const ck=popS(t,c+0.05);
    s+=`<g transform="translate(470,250) scale(${ck})"><rect x="-70" y="-74" width="140" height="150" rx="10" fill="#fff" stroke="#2a2018" stroke-width="4"/><rect x="-70" y="-74" width="140" height="40" rx="10" fill="#E5383B"/><circle cx="-36" cy="-74" r="7" fill="#2a2018"/><circle cx="36" cy="-74" r="7" fill="#2a2018"/><text y="-44" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">YEAR</text><text y="26" text-anchor="middle" font-size="44" font-weight="900" fill="#2a2018">${yr}</text></g>`;
    // dust bunnies + cobweb, a party hat for the big moment
    s+=bigButton(720,330,1.35*popS(t,c-0.1),{web:A(t,c+0.4,c+1.2),hat:t<d-0.1?popS(t,c+1.3):1,sad,blink:blinkAt(T,4)});
    if(t<d-0.1) s+=`<g transform="translate(930,250) scale(${popS(t,c+1.5)}) rotate(6)"><rect x="-78" y="-46" width="156" height="92" rx="10" fill="#fff" stroke="#2a2018" stroke-width="4"/><text y="-12" text-anchor="middle" font-size="20" font-weight="900" fill="#2a2018">BIG MOMENT</text><text y="16" text-anchor="middle" font-size="20" font-weight="900" fill="#E5383B">KIT: READY</text><text y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#2a2018">since 2006</text></g>`;
    else { const tw=E(t,d,d+1.4); const tx=mix(1080,360,tw); s+=`<g transform="translate(${tx},470) rotate(${-tw*720})"><circle r="26" fill="none" stroke="#C89B6A" stroke-width="4"/><path d="M-20,-10 Q0,-30 18,-6 M-18,12 Q4,-6 20,14 M-6,-24 Q10,0 -4,24" stroke="#C89B6A" stroke-width="3" fill="none"/></g>`;
      s+=`<g transform="translate(930,250) scale(${popS(t,d+0.1)})"><rect x="-80" y="-40" width="160" height="80" rx="12" fill="#141218" stroke="#fff" stroke-width="3"/><text y="-8" text-anchor="middle" font-size="18" font-weight="800" fill="#9FD9F5">PRESSED</text><text y="28" text-anchor="middle" font-size="36" font-weight="900" fill="#E5383B" font-family="monospace">0</text></g>`; } }
  s+=`</g>`;
  if(t>=e+0.1) s+=poll(705,320,0.62*popS(t,e+0.1),{cross:A(t,e+0.4,e+0.75),ok:popS(t,e+0.7)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const G0=CLIP('n4').start; return {G0, n0:P_('n4.0'), n0e:PE('n4.0'), s0:P_('h3.0'), s0e:PE('h3.0'), p0:P_('h3.1'), p0e:PE('h3.1'), r0:P_('h3.2'), r0e:PE('h3.2'), end:P_('m2.0')-0.25}; }
function goodPath(t){ let over='', shake=0; const q=goodT(); const st=Object.assign({},HERO);
  const stepOn=q.r0e+0.05; const XST=-215; // he waits in front of the escalator, then steps on
  let x=XST; if(t>=stepOn){ x=XST+mix(0,150,E(t,stepOn,stepOn+0.9))+Math.max(0,t-stepOn-0.9)*V; }
  const o=heroO({x,y:fy(x),face:'neutral',lookX:2,lookY:3});
  if(t<q.n0+0.6){ o.walk=((t-q.G0)*1.6)%1; o.x=x-mix(70,0,E(t,q.G0,q.n0+0.6)); o.y=fy(o.x); }
  if(t>=stepOn&&t<stepOn+0.9) o.walk=((t-stepOn)*2.2)%1;
  let tuck=E(t,q.s0-0.1,q.s0e+0.1), phone=t<q.p0+0.25, rail=t>=q.r0-0.05;
  o.armL=aL(-62,-74); o.holdL=(hx,hy)=>bags(hx,hy+2,Math.sin(T*1.6)*3)+handOver(hx,hy);
  let ph=[34,-150];
  // look down at the long scarf
  if(t>=q.n0+0.4&&t<q.s0-0.1){ o.face='suspicious'; o.lookX=-2; o.lookY=6; }
  // tuck it in: right hand pushes the tail into the jacket (phone in the left with the bags for a moment)
  if(t>=q.s0-0.25&&t<q.p0-0.1){ const p=E(t,q.s0-0.25,q.s0+0.05); ph=[mix(34,-20,p),mix(-150,-118,p)]; o.face='neutral'; o.lookY=5; o.lookX=-1; }
  if(t>=q.p0-0.1&&t<q.r0-0.1){ const p=E(t,q.p0-0.1,q.p0+0.35); ph=[mix(-20,52,p),mix(-118,-74,p)]; o.face='happy'; o.lookY=0; }
  if(rail){ const p=E(t,q.r0-0.05,q.r0+0.35); const wx=Math.max(o.x+60,-150), wy=wx<XB-40?-70-(wx-(-150))*0.6:fy(wx)-95; const tg=[(wx-o.x)/HS,(wy-o.y)/HS]; ph=[mix(52,tg[0],p),mix(-74,tg[1],p)]; o.face='happy'; o.lookX=2; }
  o.armR=aR(ph[0],ph[1],-1);
  o.holdR=phone?(hx,hy)=>phoneP(hx-2,hy-14,-8,false)+handOver(hx,hy):null; if(!o.holdR) delete o.holdR;
  o.mid=jacketMid({tuck,zip:tuck>0.9});
  // the long tail (shortens as he tucks it in)
  const knot=l2w(o,-34,-150); const len=mix(110,0,tuck); let tail='';
  if(len>8){ const end=[o.x-mix(70,0,tuck)-10,fy(o.x-60)-2]; const e2=lerp2(end,knot,tuck); tail=tailPath(knot,e2,len,false)+fringe(e2[0],e2[1],Math.PI); }
  const phase=XST+60+V*Math.max(0,t-stepOn)+((t-q.G0)*V)%SD;
  const cv=camK(t,[[q.G0,[1.1,-80,-190]],[q.s0,[1.16,-90,-200]],[stepOn,[1.12,-70,-210]],[q.end,[1.08,-10,-250]]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const panel=escWorld(phase,person(o,st)+tail,'',{glowB:A(t,q.n0+0.6,q.n0+1.0),noLower:true});
  // stop button: still here, just in case
  if(t>=q.n0+0.6&&t<q.r0) { const bx=SX(XB-72), by=SY(-28); over+=tag2(bx+40,by-120,'STILL HERE.','JUST IN CASE.',popS(t,q.n0+0.7)*(1-A(t,q.r0-0.3,q.r0)),'#E5383B','#fff',3,false); }
  over+=checklist(735,20,0.8*popS(t,q.G0+0.1),[['SCARF: TUCKED IN',popS(t,q.s0e)],['PHONE: POCKET',popS(t,q.p0e)],['HAND: ON THE RAIL',popS(t,q.r0e)]]);
  return {panel,over,shake}; }
// ================= PUNCHLINE: ESCALATOR FASHION WEEK =================
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="#1B1430"/>`;
  // spotlights
  for(let i=0;i<4;i++){ const sx=420+i*190, sw=Math.sin(T*0.9+i)*60; s+=`<path d="M${sx},0 L${sx+sw-90},520 L${sx+sw+90},520Z" fill="#FFF6D0" opacity=".07"/>`; }
  // back wall: sponsor wall
  for(let r=0;r<3;r++) for(let i=0;i<6;i++) s+=`<text x="${400+i*120+(r%2)*60}" y="${70+r*56}" font-size="20" font-weight="900" fill="#fff" opacity=".12" text-anchor="middle">ESC·FW</text>`;
  // runway
  s+=`<path d="M380,520 L1080,520 L1080,608 L330,608Z" fill="#F1ECE6"/><path d="M380,520 L1080,520" stroke="#E86A90" stroke-width="6"/>`;
  for(let i=0;i<8;i++) s+=`<circle cx="${400+i*90}" cy="556" r="6" fill="#FFD36B" opacity="${0.6+0.4*Math.sin(T*6+i)}"/>`;
  // the escalator model: a short escalator with a face, the stolen scarf on its handrail
  const ek=popS(t,st-0.05,0.25), grin=A(t,m21+0.3,m21+0.7), wink=t>m21e-0.3&&t<m21e+0.5;
  s+=`<g transform="translate(720,500) scale(${ek})">`;
  s+=`<path d="M-230,0 L-170,0 L80,-200 L150,-200 L150,20 L-230,20Z" fill="url(#cladG)" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  for(let i=0;i<8;i++){ const x=-170+i*30, y=-i*25; s+=`<rect x="${x}" y="${y-22}" width="32" height="22" fill="#5A606C" stroke="${OL}" stroke-width="2"/><path d="M${x+28},${y-22} l0,20" stroke="#F6C945" stroke-width="4"/>`; }
  s+=`<path d="M-250,-10 Q-262,-90 -200,-90 L60,-290 Q150,-300 170,-230" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-250,-10 Q-262,-90 -200,-90 L60,-290 Q150,-300 170,-230" stroke="#2A2730" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  // face on the top end
  const fx=110, fy_=-150; s+=`<ellipse cx="${fx}" cy="${fy_}" rx="70" ry="56" fill="#C9CED6" stroke="${OL}" stroke-width="5"/>`;
  s+=`<circle cx="${fx-24}" cy="${fy_-14}" r="11" fill="${OL}"/>`+(wink?`<path d="M${fx+12},${fy_-14} q12,-8 24,0" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<circle cx="${fx+24}" cy="${fy_-14}" r="11" fill="${OL}"/><circle cx="${fx+27}" cy="${fy_-17}" r="3.5" fill="#fff"/>`)+`<circle cx="${fx-21}" cy="${fy_-17}" r="3.5" fill="#fff"/>`;
  // mouth = metal comb teeth, opening into a grin
  const mo=8+grin*16; let tt=`M${fx-36},${fy_+14}`; for(let i=0;i<8;i++) tt+=` L${fx-36+i*9+4.5},${fy_+14+mo*0.55} L${fx-36+(i+1)*9},${fy_+14}`;
  s+=`<path d="M${fx-38},${fy_+12} Q${fx},${fy_+14+mo*1.6} ${fx+38},${fy_+12}Z" fill="#141218" stroke="${OL}" stroke-width="4"/><path d="${tt}" fill="#F3F5F8" stroke="${OL}" stroke-width="2"/>`;
  if(grin>0.5) s+=`<path d="M${fx+30},${fy_+18} l10,-8 M${fx+36},${fy_+26} l12,-2" stroke="#fff" stroke-width="3" opacity="${0.6+0.4*Math.sin(T*10)}"/>`;
  // the scarf, draped like a feather boa
  s+=`<path d="M-40,-160 Q20,-120 40,-200 Q70,-260 120,-210" stroke="${OL}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-40,-160 Q20,-120 40,-200 Q70,-260 120,-210" stroke="#D8343F" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-40,-160 Q20,-120 40,-200 Q70,-260 120,-210" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="10 14"/>`;
  s+=`<path d="M-40,-160 Q-70,-110 -60,-60" stroke="${OL}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M-40,-160 Q-70,-110 -60,-60" stroke="#D8343F" stroke-width="16" fill="none" stroke-linecap="round"/>`+fringe(-60,-56,Math.PI/2);
  s+=`</g>`;
  // camera flashes
  for(let i=0;i<5;i++){ const ph=(T*1.3+i*0.37)%1; if(ph<0.1){ const k=1-ph/0.1, fx=400+hsh(i+Math.floor(T*1.3+i*0.37)*3)*640, fyy=520+hsh(i*3+1)*40; s+=`<g transform="translate(${fx},${fyy}) scale(${0.6+0.6*k})" opacity="${k}"><path d="M0,-34 L7,-7 L34,0 L7,7 L0,34 L-7,7 L-34,0 L-7,-7Z" fill="#fff"/><circle r="10" fill="#FFF6D0"/></g>`; } }
  // photographers' heads at the bottom
  for(let i=0;i<7;i++) s+=`<circle cx="${380+i*110}" cy="${620-Math.abs(Math.sin(T*2+i))*6}" r="38" fill="#0E0A1E"/><rect x="${360+i*110}" y="${570-Math.abs(Math.sin(T*2+i))*6}" width="30" height="20" rx="4" fill="#0E0A1E"/>`;
  // scorecards on "thinks so too"
  if(t>=m21+0.2){ [0,1,2].forEach(i=>{ const k=popS(t,m21+0.25+i*0.18); s+=`<g transform="translate(${430+i*92},${300}) scale(${k}) rotate(${-6+i*6})"><rect x="-38" y="-40" width="76" height="66" rx="8" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="6" text-anchor="middle" font-size="40" font-weight="900" fill="#E5383B">10</text><rect x="-4" y="26" width="8" height="40" fill="#8A6248"/></g>`; }); }
  // lower third
  const lk=E(t,st+0.3,st+0.65); s+=`<g transform="translate(${mix(1100,360,lk)},24)"><rect width="460" height="62" rx="8" fill="#141218" stroke="#E86A90" stroke-width="3"/><rect width="96" height="62" rx="8" fill="#E86A90"/><text x="48" y="40" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">LIVE</text><text x="112" y="28" font-size="20" font-weight="900" fill="#fff">ESCALATOR FASHION WEEK</text><text x="112" y="51" font-size="16" font-weight="800" fill="#FFB347">LOOK #412: "YOUR SCARF"</text></g>`;
  if(t>=m21e-0.1) s+=tag2(1040,130,'MY COLLECTION:','412 SCARVES',popS(t,m21e-0.05),'#F6C945','#2a2018',3,true);
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='scarf') s=`<path d="M-26,-16 Q0,0 26,-16" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-12,-10 L-16,26" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-30,30 L30,-30" stroke="#E5383B" stroke-width="0"/><circle cx="20" cy="18" r="13" fill="#3FB27F" stroke="#fff" stroke-width="3"/><path d="M14,18 l5,5 l8,-9" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if(kind==='rail') s=`<path d="M-40,14 L40,-20" stroke="#141218" stroke-width="12" stroke-linecap="round"/><path d="M-40,14 L40,-20" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><circle cx="2" cy="-4" r="14" fill="#F0C29C" stroke="#fff" stroke-width="3"/>`;
  if(kind==='stop') s=`<circle r="30" fill="#F6C945" stroke="#fff" stroke-width="3"/><circle r="20" fill="#E5383B" stroke="#fff" stroke-width="3"/><text y="44" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">STOP</text>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.2');
  const railT=q+(PE('m3.0')-q)*0.72;
  over+=badge(710,44,'ON AN ESCALATOR',{sc:popS(t,q),fs:28,bg:'#F6C945'});
  const tile=(x,y,ts,ic,lines,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1); const fs=26; const y0=small?-14:(lines.length==1?9:-6);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-74" width="660" height="148" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.3)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+6)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}${small?`<text x="50" y="${y0+lines.length*(fs+6)+4}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".88">${small}</text>`:''}</g>`; };
  over+=tile(705,168,q+0.05,'scarf',['TUCK IN: SCARF, LACES,','LONG COAT'],'before you step on','#3E6FC0',t<railT);
  over+=tile(705,330,railT,'rail',['HOLD THE HANDRAIL'],null,'#3FB27F',t>=railT&&t<p1);
  over+=tile(705,492,p1,'stop',['SOMETHING CAUGHT?','SHOUT STOP + PRESS RED'],null,'#C8453A',t>=p1&&t<e+0.2);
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
    const v=P_('m1.1'), sq=P_('m1.2'), jb=P_('m1.3'), lst=P_('m1.4'), e=PE('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v+0.2&&t<jb-0.1){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    if(t>=jb-0.1&&t<lst){ o.emo='curious'; o.armR=[70,50]; o.handR='remote'; }
    if(t>=lst&&t<e+0.5){ o.emo='worried'; o.armR=[70,50]; o.handR='remote'; o.shakeHead=t<e; }
    if(t>=e+0.5){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote';o.emo='neutral'}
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
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20-0.1&&t<m21) { f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21&&t<m21e) { f.emo='neutral'; f.smile=true; }
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    if(t>=m21e+0.3) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Your phone can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC9E6"/><stop offset="1" stop-color="#DDEBF5"/></linearGradient>
<linearGradient id="tileG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9CDB8"/><stop offset="1" stop-color="#C2B49C"/></linearGradient>
<linearGradient id="tileG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3D8C5"/><stop offset="1" stop-color="#CFC2AA"/></linearGradient>
<linearGradient id="cladG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B9C0CA"/><stop offset=".5" stop-color="#8E97A4"/><stop offset="1" stop-color="#6E7784"/></linearGradient>
<linearGradient id="steelG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E97A4"/><stop offset=".5" stop-color="#DDE2E8"/><stop offset="1" stop-color="#8E97A4"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOUR SCARF GETS</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">CAUGHT IN AN ESCALATOR?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
