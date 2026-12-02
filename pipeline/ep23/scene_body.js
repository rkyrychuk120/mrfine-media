// ---------- ep23: walk on black ice with hands in pockets (sunny winter shop street, mirror-ice sidewalk, PHYSICS VIEW, penguin coach, bar-chart punchline) ----------
const HERO={skin:'#E2A77E',hair:'#3A2A22',top:'#F2A53A',pants:'#2D3550',shoe:'#5A3A2A',hairStyle:'short',hat:'#3E6FC0',hatBand:'#2E58A0',scarf:'#E5383B'};
const HERO_NH=Object.assign({},HERO,{hat:null});
const FY=540;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const V=105, X0=200, VG=52;
const SL=()=>P_('n3.1')+0.05;
const FZ=()=>PE('n3.3')+0.3;
const GOODX0=X0;
// ---------- world: sunny winter shop street ----------
const SHOPS=[
 {name:'BAKERY',wall:'#C9624E',aw:['#E5383B','#FFF4E6'],win:'#FFE3A6',dark:'#8E3E30'},
 {name:'COFFEE',wall:'#5FA8A0',aw:['#2F6F68','#F4F1EC'],win:'#FFD98A',dark:'#3E7A73'},
 {name:'BOOKS',wall:'#E8D5B0',aw:['#3E6FC0','#F4F1EC'],win:'#FFE9B8',dark:'#B49A6E'},
 {name:'FLOWERS',wall:'#B88FC4',aw:['#E86A90','#FFF4F8'],win:'#FFE3EC',dark:'#8A6496'},
 {name:'PIZZA',wall:'#7FA6D6',aw:['#F6C945','#2a2018'],win:'#FFD27A',dark:'#5A7EAE'}];
function shop(x,k){ const S=SHOPS[k%SHOPS.length], w=330, top=FY-430, base=FY-30; let s='';
  s+=`<rect x="${x}" y="${top}" width="${w}" height="${base-top}" fill="${S.wall}" stroke="${OL}" stroke-width="3"/>`;
  if(k%2===0) for(let r=0;r<9;r++) for(let c=0;c<6;c++) s+=`<rect x="${x+6+c*55+(r%2)*26}" y="${top+12+r*20}" width="44" height="14" fill="#000" opacity=".06"/>`;
  // roof + snow cap
  s+=`<rect x="${x-8}" y="${top-14}" width="${w+16}" height="18" fill="${S.dark}" stroke="${OL}" stroke-width="3"/><path d="M${x-12},${top-12} Q${x+40},${top-34} ${x+90},${top-16} Q${x+150},${top-38} ${x+210},${top-15} Q${x+270},${top-36} ${x+w+12},${top-12} L${x+w+12},${top-4} L${x-12},${top-4}Z" fill="#fff" stroke="#B4C6D9" stroke-width="2"/>`;
  // upper windows with snowy sills + curtains
  for(let c=0;c<3;c++){ const wx=x+34+c*96, wy=top+40; s+=`<rect x="${wx}" y="${wy}" width="66" height="84" rx="4" fill="#BFD9EE" stroke="${OL}" stroke-width="3"/><path d="M${wx},${wy} L${wx+66},${wy+84}" stroke="#fff" stroke-width="8" opacity=".35"/><path d="M${wx+33},${wy} L${wx+33},${wy+84} M${wx},${wy+42} L${wx+66},${wy+42}" stroke="${OL}" stroke-width="2.5"/>`;
    if((k+c)%3===0) s+=`<rect x="${wx+3}" y="${wy+3}" width="20" height="78" fill="#F4E3C3" opacity=".9"/>`;
    s+=`<rect x="${wx-6}" y="${wy+84}" width="78" height="8" fill="${S.dark}" stroke="${OL}" stroke-width="2"/><path d="M${wx-8},${wy+86} Q${wx+33},${wy+74} ${wx+74},${wy+86}Z" fill="#fff"/>`; }
  // sign
  s+=`<rect x="${x+50}" y="${top+150}" width="${w-100}" height="44" rx="8" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><text x="${x+w/2}" y="${top+182}" text-anchor="middle" font-size="28" font-weight="800" fill="${S.dark}" letter-spacing="2">${S.name}</text>`;
  // awning (striped) with snow + icicles
  const ay=top+206; let aw=''; for(let i=0;i<8;i++) aw+=`<path d="M${x+14+i*38},${ay} L${x+52+i*38},${ay} L${x+56+i*38},${ay+46} L${x+10+i*38},${ay+46}Z" fill="${S.aw[i%2]}"/>`;
  s+=aw+`<path d="M${x+14},${ay} L${x+318},${ay} L${x+322},${ay+46} L${x+10},${ay+46}Z" fill="none" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<8;i++) s+=`<path d="M${x+10+i*39},${ay+46} q19,16 39,0" fill="${S.aw[i%2]}" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<path d="M${x+10},${ay+2} Q${x+90},${ay-14} ${x+166},${ay+1} Q${x+250},${ay-14} ${x+322},${ay+2}Z" fill="#fff" stroke="#B4C6D9" stroke-width="2"/>`;
  for(let i=0;i<9;i++){ const ix=x+22+i*36, il=8+hsh(k*9+i)*16; s+=`<path d="M${ix-4},${ay+58} L${ix+4},${ay+58} L${ix},${ay+58+il}Z" fill="#E4F4FF" stroke="#9FC3DA" stroke-width="1.5"/>`; }
  // shop window + door
  const gy=ay+70; s+=`<rect x="${x+20}" y="${gy}" width="190" height="${base-gy-24}" fill="${S.win}" stroke="${OL}" stroke-width="4"/><rect x="${x+20}" y="${base-24}" width="190" height="24" fill="${S.dark}" stroke="${OL}" stroke-width="3"/>`;
  s+=`<path d="M${x+40},${gy+10} L${x+90},${gy+60}" stroke="#fff" stroke-width="10" opacity=".5"/><path d="M${x+60},${gy+10} L${x+80},${gy+30}" stroke="#fff" stroke-width="5" opacity=".5"/>`;
  s+=shopDisplay(x+20,gy,190,base-gy-24,k);
  s+=`<rect x="${x+230}" y="${gy-4}" width="80" height="${base-gy+4}" fill="${S.dark}" stroke="${OL}" stroke-width="4"/><rect x="${x+242}" y="${gy+8}" width="56" height="70" fill="${S.win}" opacity=".85" stroke="${OL}" stroke-width="2.5"/><circle cx="${x+296}" cy="${gy+110}" r="5" fill="#F6C945" stroke="${OL}" stroke-width="2"/>`;
  s+=`<g transform="translate(${x+270},${gy+44})"><circle r="18" fill="none" stroke="#2E7D4F" stroke-width="8"/><path d="M-6,16 l6,8 l6,-8Z" fill="#E5383B"/></g>`;
  // snow pile against the wall
  s+=`<path d="M${x+200},${base} Q${x+214},${base-22} ${x+232},${base}Z" fill="#fff" stroke="#B4C6D9" stroke-width="2"/>`;
  return s; }
function shopDisplay(x,y,w,h,k){ let s=''; const tw=T;
  if(k%5===0){ for(let i=0;i<4;i++) s+=`<ellipse cx="${x+30+i*44}" cy="${y+h-20}" rx="18" ry="12" fill="#D9963A" stroke="${OL}" stroke-width="2.5"/><path d="M${x+20+i*44},${y+h-22} q10,-6 20,0" stroke="#F6D79A" stroke-width="2" fill="none"/>`;
    // cat in the bakery window: tail swish
    const cx=x+w-40, cy=y+h-14; s+=`<path d="M${cx+18},${cy-6} Q${cx+40},${cy-20+Math.sin(tw*2.4)*10} ${cx+34},${cy-44+Math.sin(tw*2.4)*12}" stroke="#4A4A55" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="${cx}" cy="${cy-16}" rx="22" ry="18" fill="#4A4A55" stroke="${OL}" stroke-width="2.5"/><circle cx="${cx-4}" cy="${cy-42}" r="15" fill="#4A4A55" stroke="${OL}" stroke-width="2.5"/><path d="M${cx-16},${cy-50} l4,-14 l8,10Z M${cx+8},${cy-50} l-4,-14 l-8,10Z" fill="#4A4A55" stroke="${OL}" stroke-width="2"/>`;
    s+=blinkAt(tw,4)?`<path d="M${cx-11},${cy-44} l6,0 M${cx+1},${cy-44} l6,0" stroke="#F6E05E" stroke-width="2.5"/>`:`<circle cx="${cx-9}" cy="${cy-44}" r="3" fill="#F6E05E"/><circle cx="${cx+3}" cy="${cy-44}" r="3" fill="#F6E05E"/>`; }
  if(k%5===1){ s+=`<g transform="translate(${x+w/2},${y+h/2+10})"><path d="M-30,-20 L30,-20 L24,30 Q0,38 -24,30Z" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M30,-10 q18,0 14,18 q-4,10 -18,6" stroke="${OL}" stroke-width="3" fill="none"/>`;
    for(let i=0;i<3;i++){ const p=((tw*0.6+i/3)%1); s+=`<path d="M${-12+i*12},${-28-p*36} q6,-8 0,-16" stroke="#fff" stroke-width="4" fill="none" opacity="${0.8*(1-p)}" stroke-linecap="round"/>`; } s+=`</g>`; }
  if(k%5===2){ const C=['#E5383B','#3E6FC0','#3FB27F','#F6C945','#8E5BC2']; for(let i=0;i<7;i++) s+=`<rect x="${x+16+i*24}" y="${y+h-70+(i%3)*6}" width="20" height="${70-(i%3)*6}" fill="${C[i%5]}" stroke="${OL}" stroke-width="2"/>`; }
  if(k%5===3){ for(let i=0;i<4;i++){ const fx=x+30+i*44; s+=`<path d="M${fx},${y+h-8} L${fx},${y+h-50}" stroke="#3E8A55" stroke-width="4"/><circle cx="${fx}" cy="${y+h-56}" r="12" fill="${['#E86A90','#F6C945','#E5383B','#fff'][i]}" stroke="${OL}" stroke-width="2"/><rect x="${fx-14}" y="${y+h-26}" width="28" height="22" fill="#B86A3A" stroke="${OL}" stroke-width="2"/>`; } }
  if(k%5===4){ s+=`<g transform="translate(${x+w/2},${y+h/2+8})"><circle r="40" fill="#F2B544" stroke="${OL}" stroke-width="3"/><circle r="32" fill="#E86A3A"/>${[0,1,2,3,4].map(i=>`<circle cx="${Math.cos(i*1.3)*18}" cy="${Math.sin(i*1.3)*18}" r="5" fill="#9E2B1E"/>`).join('')}</g>`; }
  return s; }
function lamp(x){ const b=FY-26; return `<rect x="${x-14}" y="${b-30}" width="28" height="30" rx="5" fill="#3F4C5A" stroke="${OL}" stroke-width="3"/><rect x="${x-7}" y="${b-360}" width="14" height="332" fill="#56687A" stroke="${OL}" stroke-width="3"/><path d="M${x},${b-356} Q${x},${b-384} ${x+30},${b-384} L${x+44},${b-384}" stroke="#56687A" stroke-width="9" fill="none"/><path d="M${x+28},${b-388} L${x+60},${b-388} L${x+68},${b-370} L${x+20},${b-370}Z" fill="#3F4C5A" stroke="${OL}" stroke-width="3"/><path d="M${x+18},${b-392} Q${x+44},${b-404} ${x+70},${b-392}Z" fill="#fff"/><ellipse cx="${x+44}" cy="${b-368}" rx="18" ry="5" fill="#E8E2CC"/>`; }
function bench(x,pig){ const b=FY-30; let s=`<g transform="translate(${x},${b})"><rect x="-80" y="-48" width="160" height="12" rx="4" fill="#8A5A36" stroke="${OL}" stroke-width="3"/><rect x="-80" y="-86" width="160" height="12" rx="4" fill="#8A5A36" stroke="${OL}" stroke-width="3"/><rect x="-70" y="-36" width="10" height="36" fill="#2a2730"/><rect x="60" y="-36" width="10" height="36" fill="#2a2730"/><path d="M-82,-50 Q0,-64 82,-50 L82,-46 L-82,-46Z" fill="#fff" stroke="#B4C6D9" stroke-width="2"/><path d="M-82,-88 Q0,-98 82,-88" stroke="#fff" stroke-width="6" fill="none"/></g>`;
  if(pig){ const p=pig; s+=pigeon(x+p.dx,b-50-(p.fly||0),p); } return s; }
function pigeon(x,y,o){ const peck=o.fly?0:Math.max(0,Math.sin(T*5))*8, fl=o.fly?Math.sin(T*40)*20:0; return `<g transform="translate(${x},${y}) scale(${o.dir||1},1)"><ellipse cx="0" cy="-12" rx="18" ry="12" fill="#8C93A8" stroke="${OL}" stroke-width="2.5"/><path d="M-4,-14 q-14,${-10-fl} -24,${2-fl}" fill="#6E7590" stroke="${OL}" stroke-width="2"/><circle cx="14" cy="${-24+peck}" r="8" fill="#6E7590" stroke="${OL}" stroke-width="2.5"/><path d="M21,${-24+peck} l7,2 l-7,2Z" fill="#E8A13A"/><circle cx="16" cy="${-26+peck}" r="1.8" fill="#111"/><path d="M-3,0 l0,6 M5,0 l0,6" stroke="#E86A3A" stroke-width="2.5"/></g>`; }
function snowPile(x,w,h){ return `<path d="M${x-w/2},${FY-24} Q${x-w/4},${FY-24-h} ${x},${FY-24-h*0.9} Q${x+w/4},${FY-24-h*1.05} ${x+w/2},${FY-24}Z" fill="#fff" stroke="#B4C6D9" stroke-width="3"/><path d="M${x-w/3},${FY-30-h*0.5} q${w/6},-10 ${w/3},-4" stroke="#DDEBF7" stroke-width="5" fill="none"/>`; }
function world(o={}){ let s=''; const cx=CAM.x;
  s+=`<rect x="-3000" y="-1500" width="8000" height="${1500+FY}" fill="url(#skyDay)"/>`;
  // sun (almost fixed) + far skyline (parallax 0.35)
  s+=g(`translate(${cx*0.92},0)`,`<circle cx="320" cy="60" r="110" fill="url(#sunGlow)"/><circle cx="320" cy="60" r="34" fill="#FFF6D6"/>`);
  let sk=''; for(let i=0;i<34;i++){ const x=-1400+i*120, h=200+hsh(i+40)*190; sk+=`<rect x="${x}" y="${FY-30-h}" width="112" height="${h}" fill="${i%2?'#A9BFD6':'#B7CBDF'}"/><path d="M${x-4},${FY-30-h} q60,-14 120,0 l0,8 l-120,0Z" fill="#F4F8FC"/>`; for(let r=0;r<Math.floor(h/40);r++) for(let c=0;c<3;c++) if(hsh(i*13+r*3+c)>0.5) sk+=`<rect x="${x+14+c*32}" y="${FY-30-h+18+r*40}" width="16" height="20" fill="#93AAC2"/>`; }
  s+=g(`translate(${cx*0.65},${(CAM.y-304)*0.3})`,sk);
  // shops row
  for(let k=0;k<9;k++) s+=shop(-760+k*340,k);
  for(let k=0;k<9;k++) s+=`<rect x="${-430+k*340}" y="${FY-430}" width="10" height="400" fill="#6B5A50" stroke="${OL}" stroke-width="2"/>`;
  // sidewalk (black ice) + reflection
  s+=`<rect x="-3000" y="${FY-30}" width="8000" height="100" fill="url(#iceWalk)"/><path d="M-3000,${FY-30} L5000,${FY-30}" stroke="#7E92A8" stroke-width="3"/>`;
  for(let i=0;i<60;i++){ const x=-1200+i*80+hsh(i)*40; s+=`<path d="M${x},${FY-28} L${x-30},${FY+70}" stroke="#4B5D73" stroke-width="2" opacity=".5"/>`; }
  if(o.refl) s+=`<g clip-path="url(#iceClip)" opacity=".26">${g(`translate(0,${2*FY}) scale(1,-1)`,o.refl)}</g>`;
  // glints that sparkle
  for(let i=0;i<40;i++){ const x=-1200+i*97+hsh(i+5)*60, y=FY-18+hsh(i+9)*80, a=Math.max(0,Math.sin(T*3+i*1.7)); s+=`<path d="M${x-26},${y} L${x+26},${y-4}" stroke="#fff" stroke-width="3" opacity="${0.15+0.35*a}" stroke-linecap="round"/>`; if(a>0.85) s+=`<path d="M${x},${y-9} L${x},${y+7} M${x-8},${y-1} L${x+8},${y-1}" stroke="#fff" stroke-width="2.5" opacity="${(a-0.85)*6}"/>`; }
  if(o.shine!=null){ const sx=o.shine; s+=`<path d="M${sx-60},${FY-30} L${sx+40},${FY-30} L${sx-10},${FY+70} L${sx-110},${FY+70}Z" fill="#fff" opacity=".45"/>`; }
  // curb + road + snowbank
  s+=`<rect x="-3000" y="${FY+70}" width="8000" height="14" fill="#B8C4D0" stroke="${OL}" stroke-width="2"/><rect x="-3000" y="${FY+84}" width="8000" height="300" fill="#5A6170"/>`;
  for(let i=0;i<40;i++){ const x=-1200+i*130; s+=`<path d="M${x},${FY+72} q30,-14 60,-2 q30,-12 60,2" fill="#fff" stroke="#B4C6D9" stroke-width="2"/>`; }
  return s; }
function props(o={}){ let s='';
  for(const lx of [-160,560,1640,2300]) s+=lamp(lx);
  s+=bench(980,o.pig||{dx:30});
  s+=snowPile(330,110,30)+snowPile(1480,130,34);
  s+=`<g transform="translate(1800,${FY-30})"><rect x="-6" y="-170" width="12" height="170" fill="#56687A" stroke="${OL}" stroke-width="3"/><rect x="-60" y="-210" width="120" height="50" rx="10" fill="#2E58A0" stroke="${OL}" stroke-width="3"/><text x="0" y="-177" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">BUS</text></g>`;
  return s; }
// ---------- hero rig with custom legs, hip rotation and lean ----------
function legsSvg(L,st){ let s=''; const hip=[[-18,-66],[18,-66]];
  [[L.aL,L.lL],[L.aR,L.lR]].forEach(([a,lift],i)=>{ const r=a*Math.PI/180, len=62-(lift||0)*0.6; const fx=hip[i][0]+Math.sin(r)*len, fy=hip[i][1]+Math.cos(r)*len;
    s+=`<path d="M${hip[i][0]},${hip[i][1]} L${fx},${fy}" stroke="${OL}" stroke-width="32" stroke-linecap="round"/><path d="M${hip[i][0]},${hip[i][1]} L${fx},${fy}" stroke="${st.pants}" stroke-width="24" stroke-linecap="round"/>`;
    const sp=(L.splay||0)*(i?1:-1); s+=`<g transform="translate(${fx},${fy+2}) rotate(${-a*0.5+sp})"><ellipse cx="${4+(L.splay?(i?6:-6):0)}" cy="0" rx="19" ry="10" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/>${L.flat?`<path d="M-12,10 L20,10" stroke="#3FB27F" stroke-width="4" stroke-linecap="round"/>`:''}</g>`; });
  return s; }
const pocket=(hx,hy)=>`<rect x="${hx-18}" y="${hy-7}" width="36" height="26" rx="7" fill="#D98B2A" stroke="${OL}" stroke-width="3.5"/><path d="M${hx-14},${hy-3} L${hx+14},${hy-3}" stroke="#B26E1E" stroke-width="3"/>`;
const QUILT=`<path d="M-46,-146 Q0,-138 46,-146 M-47,-118 Q0,-110 47,-118 M-46,-90 Q0,-82 46,-90" stroke="#C67F22" stroke-width="3.5" fill="none" opacity=".9"/>`;
function heroTr(P){ return `translate(${P.x},${FY-(P.lift||0)}) rotate(${P.lean||0}) translate(0,-66) rotate(${-(P.theta||0)}) translate(0,66)`; }
function l2w(P,lx,ly){ const th=-(P.theta||0)*Math.PI/180, le=(P.lean||0)*Math.PI/180; let x=lx, y=ly+66; let x1=x*Math.cos(th)-y*Math.sin(th), y1=x*Math.sin(th)+y*Math.cos(th); y1-=66;
  const x2=x1*Math.cos(le)-y1*Math.sin(le), y2=x1*Math.sin(le)+y1*Math.cos(le); return [P.x+x2, FY-(P.lift||0)+y2]; }
function heroSvg(P){ const st=P.noHat?HERO_NH:HERO; const o=Object.assign({x:0,y:0,s:1,seed:1,blink:blinkAt(T,1),mouth:envOf('hero'),face:'neutral',noLegs:false},P.o);
  o.legsSvg=legsSvg(P.legs,st); o.mid=QUILT+(o.mid||'');
  return g(heroTr(P),person(o,st)); }
function walkLegs(ph,A,Lf){ const sn=Math.sin(ph*Math.PI*2), cs=Math.cos(ph*Math.PI*2); return {aL:A*sn,aR:-A*sn,lL:Math.max(0,cs)*Lf,lR:Math.max(0,-cs)*Lf}; }
function flyingHat(x,y,rot){ return `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M-64,34 C-64,-36 64,-36 64,34Z" fill="${HERO.hat}" stroke="${OL}" stroke-width="4"/><rect x="-68" y="16" width="136" height="24" rx="11" fill="${HERO.hatBand}" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-34" r="15" fill="#fff" stroke="${OL}" stroke-width="4"/></g>`; }
// ---------- penguin ----------
function penguin(x,y,s,o={}){ const ph=o.ph||0, w=o.walk?Math.sin(ph*Math.PI*2):0, dir=o.dir||1; let p='';
  const fl=(i)=>{ const lift=o.walk?Math.max(0,(i?-1:1)*Math.cos(ph*Math.PI*2))*7:0; return `<ellipse cx="${i?16:-14}" cy="${-3-lift}" rx="17" ry="7" fill="#F29B38" stroke="${OL}" stroke-width="3" transform="rotate(${i?14:-14},${i?16:-14},${-3-lift})"/>`; };
  p+=fl(0)+fl(1);
  const fa=o.flip==null?14:o.flip;
  p+=`<path d="M-34,-108 Q-62,${-70+fa*0.6} -50,${-40+fa*0.4} Q-40,-60 -30,-80Z" fill="#1E2230" stroke="${OL}" stroke-width="3" transform="rotate(${fa},-34,-108)"/>`;
  p+=`<ellipse cx="0" cy="-70" rx="42" ry="64" fill="#1E2230" stroke="${OL}" stroke-width="4"/><ellipse cx="7" cy="-62" rx="29" ry="50" fill="#FBF7EF"/>`;
  p+=`<path d="M34,-108 Q62,${-70+fa*0.6} 50,${-40+fa*0.4} Q40,-60 30,-80Z" fill="#1E2230" stroke="${OL}" stroke-width="3" transform="rotate(${-fa*(o.wave?3:1)},34,-108)"/>`;
  const hy=-146; p+=`<circle cx="3" cy="${hy}" r="31" fill="#1E2230" stroke="${OL}" stroke-width="4"/><ellipse cx="12" cy="${hy+6}" rx="20" ry="16" fill="#FBF7EF"/>`;
  if(o.scarf!==false) p+=`<path d="M-26,${hy+26} Q4,${hy+40} 32,${hy+24}" stroke="${OL}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-26,${hy+26} Q4,${hy+40} 32,${hy+24}" stroke="#E5383B" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-24" y="${hy+28}" width="10" height="26" rx="3" fill="#E5383B" stroke="${OL}" stroke-width="2.5"/>`;
  const bl=blinkAt(T,o.seed||6), lx=o.lookX||0;
  if(o.happy||bl) p+=`<path d="M-4,${hy-6} q6,-6 12,0 M14,${hy-6} q6,-6 12,0" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  else p+=`<circle cx="2" cy="${hy-5}" r="7" fill="#fff"/><circle cx="20" cy="${hy-5}" r="7" fill="#fff"/><circle cx="${4+lx}" cy="${hy-4}" r="3.6" fill="#111"/><circle cx="${22+lx}" cy="${hy-4}" r="3.6" fill="#111"/>`;
  if(o.annoyed) p+=`<path d="M-6,${hy-18} L10,${hy-12} M30,${hy-18} L14,${hy-12}" stroke="#FBF7EF" stroke-width="4" stroke-linecap="round"/>`;
  if(o.glasses) p+=`<circle cx="2" cy="${hy-5}" r="10" fill="none" stroke="#F6C945" stroke-width="3"/><circle cx="21" cy="${hy-5}" r="10" fill="none" stroke="#F6C945" stroke-width="3"/><path d="M12,${hy-5} L11,${hy-5}" stroke="#F6C945" stroke-width="3"/>`;
  p+=`<path d="M24,${hy+2} L50,${hy+7} L24,${hy+13}Z" fill="#F29B38" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if(o.beakOpen) p+=`<path d="M24,${hy+9} L46,${hy+18} L24,${hy+15}Z" fill="#E07A20" stroke="${OL}" stroke-width="2"/>`;
  const rot=(o.walk?w*7:0)+(o.tilt||0);
  return `<g transform="translate(${x},${y}) scale(${dir*s},${s}) rotate(${rot})">${p}</g>`; }
function snowScreen(k=1){ if(k<=0) return ''; let s=''; for(let i=0;i<34;i++){ const x0=hsh(i+101)*1080, sp=70+hsh(i+33)*70, y=((hsh(i+57)*700+T*sp)%700)-40, r=3+hsh(i+2)*4.5; s+=`<circle cx="${x0+Math.sin(T*1.5+i*0.7)*20}" cy="${y}" r="${r}" fill="#fff" opacity="${0.85*k}"/>`; } return s; }
// ---------- overlays ----------
function balWidget(k,st){ if(k<=0.01) return ''; const p=clamp(st.v); const red=p<0.4; let s=`<g transform="translate(30,22) scale(${k})"><rect width="300" height="82" rx="16" fill="#1d1b24" stroke="${red?'#FF6B5E':'#7CF0A8'}" stroke-width="3"/>`;
  s+=`<g transform="translate(38,42) rotate(${(1-p)*-50})"><circle cx="0" cy="-20" r="9" fill="#fff"/><path d="M0,-11 L0,10 M-14,-2 L14,-2 M0,10 L-9,24 M0,10 L9,24" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  s+=`<text x="76" y="34" font-size="19" font-weight="800" fill="${st.col||'#9FD6FF'}">${st.label}</text><text x="76" y="62" font-size="15" font-weight="800" fill="#8a8590">BALANCE</text><rect x="160" y="50" width="122" height="14" rx="7" fill="#3a3744"/><rect x="160" y="50" width="${122*p}" height="14" rx="7" fill="${red?'#FF6B5E':p<0.75?'#F6C945':'#7CF0A8'}"/>`;
  if(p<0.05) s+=`<text x="282" y="34" text-anchor="end" font-size="17" font-weight="800" fill="#FF6B5E" opacity="${0.6+0.4*Math.sin(T*12)}">0%</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">HOW DO YOU WALK ON ICE?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+10}" font-size="25" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+10}" text-anchor="end" font-size="25" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+520*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,'POCKETS + BIG STEPS',0.78,st.cross||0,0)+row(56,'HANDS OUT + SMALL STEPS',0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018'){ if(sc<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-txt.length*9.5-18}" y="-62" width="${txt.length*19+36}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="-31" text-anchor="middle" font-size="27" font-weight="800" fill="${fg}">${txt}</text><path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/></g>`; }
function lockIcon(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-10,-6 L-10,-16 Q0,-28 10,-16 L10,-6" stroke="#fff" stroke-width="5" fill="none"/><rect x="-15" y="-7" width="30" height="24" rx="5" fill="#E5383B" stroke="#fff" stroke-width="3"/><circle cy="4" r="3.5" fill="#fff"/></g>`; }
// PHYSICS VIEW: weight dot + support bracket (screen space)
function physics(P,k,good){ if(k<=0.01) return ''; const com=l2w(P,0,-118), fL=l2w(P,-18+Math.sin(P.legs.aL*Math.PI/180)*62,-66+Math.cos(P.legs.aL*Math.PI/180)*62), fR=l2w(P,18+Math.sin(P.legs.aR*Math.PI/180)*62,-66+Math.cos(P.legs.aR*Math.PI/180)*62);
  const lo=Math.min(fL[0],fR[0])-14, hi=Math.max(fL[0],fR[0])+14; const inside=com[0]>=lo&&com[0]<=hi; const col=inside?'#3FE08A':'#FF4B3E';
  const cx=SX(com[0]), cy=SY(com[1]), gy=SY(FY+4); let s=`<g opacity="${k}">`;
  s+=`<path d="M${cx},${cy} L${cx},${gy}" stroke="${col}" stroke-width="4" stroke-dasharray="10 8"/>`;
  s+=`<path d="M${SX(lo)},${gy-10} L${SX(lo)},${gy} L${SX(hi)},${gy} L${SX(hi)},${gy-10}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${16+2*Math.sin(T*10)}" fill="${col}" stroke="#fff" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="5" fill="#fff"/>`;
  s+=`<path d="M${cx},${gy} l-9,-14 l18,0Z" fill="${col}"/>`;
  s+=`</g>`; return {s,inside,cx,cy,gy,lo:SX(lo),hi:SX(hi)}; }
function insetLabel(txt,k){ if(k<=0.01) return ''; return `<g transform="translate(30,120) scale(${k})"><rect width="${txt.length*14+44}" height="36" rx="10" fill="#141218"/><circle cx="18" cy="18" r="6" fill="#3FE08A" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="32" y="26" font-size="20" font-weight="800" fill="#fff">${txt}</text></g>`; }
// ---------- BAD PATH ----------
function badPose(t){ const sl=SL(), fz=FZ(); const tw=Math.min(t,sl);
  const x=X0+V*tw; const ph=(x-X0)/112+0.15; let P={x,lift:0,theta:0,lean:2,legs:walkLegs(ph,27,10),o:{}};
  if(t>sl){ const L_=clamp((t-sl)/(fz-sl)); const f=1-Math.pow(1-L_,2.2); const w0=walkLegs((X0+V*sl-X0)/112+0.15,27,10);
    const fwdL=w0.aL>=w0.aR; const kL=E(t,sl,sl+0.45);
    const aF=mix(Math.max(w0.aL,w0.aR),40,kL), aB=mix(Math.min(w0.aL,w0.aR),-4,kL);
    P.legs={aL:fwdL?aF:aB,aR:fwdL?aB:aF,lL:0,lR:0}; P.theta=58*f; P.lift=mix(0,40,clamp(f*1.3)); P.x=X0+V*sl+60*f; P.lean=0; P.f=f; }
  return P; }
function badPath(t){ let panel='', over='', shake=0;
  const n10=P_('n1.0'), n11=P_('n1.1'), n20=P_('n2.0'), n21=P_('n2.1'), h10=P_('h1.0'), h11=P_('h1.1'), n30=P_('n3.0'), n31=P_('n3.1'), n32=P_('n3.2'), n33=P_('n3.3'), sl=SL(), fz=FZ();
  const P=badPose(t);
  // camera
  const hook=[1.2,P.x+110,352], wide=[1.1,P.x+150,338];
  let cv=hook.slice(); if(t>=n20-0.4){ const e=E(t,n20-0.4,n20+0.5); cv=[mix(hook[0],wide[0],e),mix(hook[1],wide[1],e),mix(hook[2],wide[2],e)]; }
  if(t>=sl-0.2){ const xs=X0+V*sl; const sw=[1.1,xs+150,338], sv=[1.36,xs+40,364]; const e=E(t,sl-0.2,sl+0.45); cv=[mix(sw[0],sv[0],e),mix(sw[1],sv[1],e)+30*(P.f||0)*e,mix(sw[2],sv[2],e)]; }
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  // faces / arms
  let o={face:'neutral',lookX:4,armL:armL(-42,-82,-1),armR:armR(42,-82,1),holdL:pocket,holdR:pocket};
  if(t<n11) o.face='neutral'; else if(t<h10) {o.face='proud'; o.lookX=5;} else if(t<sl) {o.face=t<h11+0.1?'grin':'happy'; o.lookX=5;}
  else { o.face=t<n32?'shock':'panic'; o.lookY=-4; o.sweat=t>n32; }
  if(t>=h10&&t<sl) o.mouth=envOf('hero');
  const hatOff=t>sl+0.15; P.noHat=hatOff; P.o=o;
  const hs=heroSvg(P);
  let pig={dx:30}; if(t>sl+0.2){ const k=clamp((t-sl-0.2)/2.2); pig={dx:30+k*120,fly:k*160,dir:1}; }
  panel+=world({refl:hs,shine:t>=n11-0.05&&t<n11+0.9?mix(P.x-100,P.x+900,L(t,n11-0.05,n11+0.9)):null})+props({pig})+hs;
  if(hatOff){ const hp=l2w(P,0,-300); const k=E(t,sl+0.15,fz); panel+=flyingHat(hp[0]-40*k,hp[1]-110*k,-50*k); }
  // overlays
  const iceK=t<0.05?1:popS(t,0.02);
  if(t<n20+0.2){ const k=iceK*(1-A(t,n20,n20+0.2)); const ix=SX(P.x+250), iy=SY(FY+10);
    over+=t<n11?arrowLbl(ix,iy,'WET?',k*1.25,'#fff'):arrowLbl(ix,iy,'BLACK ICE!',1.2*popS(t,n11)*(1-A(t,n20,n20+0.2)),'#E5383B','#fff'); }
  if(t>=n20-0.05&&t<n21+0.3){ const k=popS(t,n20)*(1-A(t,n21,n21+0.3)); const pp=l2w(P,38,-84); over+=badge(SX(pp[0])+170,SY(pp[1]),'◀ HANDS IN POCKETS',{sc:k,fs:26,bg:'#F6C945'}); }
  if(t>=n21-0.05&&t<h10+0.5){ const k=popS(t,n21)*(1-A(t,h10+0.2,h10+0.5)); const a=l2w(P,-18+Math.sin(P.legs.aL*Math.PI/180)*62,-4), b=l2w(P,18+Math.sin(P.legs.aR*Math.PI/180)*62,-4); const x1=SX(Math.min(a[0],b[0])), x2=SX(Math.max(a[0],b[0])), yy=SY(FY+40);
    over+=`<g opacity="${k}"><path d="M${x1},${yy-12} L${x1},${yy} L${x2},${yy} L${x2},${yy-12}" stroke="#F6C945" stroke-width="6" fill="none"/></g>`+badge((x1+x2)/2+150,yy+4,'BIG STEPS',{sc:k,fs:26,bg:'#F6C945'}); }
  if(t>=h10-0.1&&t<n30+0.3){ const pk=popS(t,h10-0.05)*(1-A(t,n30,n30+0.3)); over+=poll(735,136,0.6*pk,{fill:A(t,h10,h10+1.3)}); }
  if(t>=h10&&t<h11+0.6) over+=badge(SX(P.x)+10,SY(FY-400),'LATE!',{sc:popS(t,h10+0.05)*(1-A(t,h11+0.3,h11+0.6)),fs:26,bg:'#fff',rot:-5});
  // slow-mo
  if(t>=sl-0.05){ const k=A(t,sl-0.05,sl+0.2); over+=`<rect x="0" y="0" width="1080" height="${30*k}" fill="#000"/><rect x="0" y="${608-26*k}" width="1080" height="${26*k}" fill="#000"/>`;
    over+=`<g opacity="${k}"><text x="1050" y="34" text-anchor="end" font-size="26" font-weight="800" fill="#fff">SLOW-MO 0.1x</text></g>`;
    const ph=physics(P,A(t,sl+0.1,sl+0.4)); over+=ph.s;
    if(t<n33+0.3) over+=badge(ph.cx+150,ph.cy-40,'WEIGHT',{sc:popS(t,sl+0.25)*(1-A(t,n33,n33+0.3)),fs:22,bg:'#FF4B3E',fg:'#fff'});
    const fw=P.legs.aL>P.legs.aR?l2w(P,-18+Math.sin(P.legs.aL*Math.PI/180)*62,-4):l2w(P,18+Math.sin(P.legs.aR*Math.PI/180)*62,-4);
    if(t<n32+0.6) over+=badge(SX(fw[0])+140,SY(fw[1])+30,'HEEL SLIDES ▶',{sc:popS(t,sl+0.1)*(1-A(t,n32+0.3,n32+0.6)),fs:24,bg:'#fff'});
    if(t>=n32){ const hd=l2w(P,0,-236); const k2=popS(t,n32); over+=`<g opacity="${k2}"><path d="M${SX(hd[0])+60},${SY(hd[1])-70} Q${SX(hd[0])-30},${SY(hd[1])-110} ${SX(hd[0])-90},${SY(hd[1])-30}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${SX(hd[0])-108},${SY(hd[1])-46} L${SX(hd[0])-88},${SY(hd[1])-14} L${SX(hd[0])-70},${SY(hd[1])-48}Z" fill="#fff"/></g>`+badge(SX(hd[0])+230,SY(hd[1])-60,'BODY GOES BACK',{sc:k2*(1-A(t,n33+0.4,n33+0.7)),fs:24,bg:'#fff'}); }
    if(t>=n33){ const pL=l2w(P,-42,-78), pR=l2w(P,42,-78); over+=lockIcon(SX(pL[0]),SY(pL[1])+4,popS(t,n33+0.9))+lockIcon(SX(pR[0]),SY(pR[1])+4,popS(t,n33+1.0)); over+=badge(SX(pR[0])+130,SY(pR[1])+70,'HANDS: STUCK',{sc:popS(t,n33+1.1),fs:26,bg:'#E5383B',fg:'#fff'}); }
  }
  // balance widget
  let bv=0.92+0.06*Math.sin(t*5), label='ON BLACK ICE', col='#9FD6FF';
  if(t>sl){ bv=mix(0.9,0,E(t,sl,sl+1.4)); label='SLIPPING!'; col='#FF9A90'; }
  over+=balWidget(t<0.05?1:popS(t,0),{v:bv,label,col});
  return {panel,over,shake,P}; }
// ---------- PAUSE DIAGRAM ----------
function figure(x,P,sc){ return g(`translate(${x},500) scale(${sc}) translate(${-P.x},${-FY})`,heroSvg(P)); }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), rw=P_('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  s+=`<rect x="380" y="500" width="660" height="40" fill="#5E7189"/><path d="M380,500 L1040,500" stroke="#BFE4FF" stroke-width="4"/>`; for(let i=0;i<8;i++) s+=`<path d="M${420+i*80},508 L${470+i*80},506" stroke="#fff" stroke-width="3" opacity=".5"/>`;
  s+=`<text x="1030" y="532" text-anchor="end" font-size="20" font-weight="800" fill="#BFE4FF">ICE</text>`;
  const X=0; let P={x:X,lift:0,theta:0,lean:0,legs:{aL:-6,aR:6,lL:0,lR:0},o:{face:'neutral',lookX:3,armL:armL(-60,-72),armR:armR(62,-74)}};
  let label='', lcol='#F6C945', lfg='#2a2018', lk=0;
  if(t<b){ // slip loop: feet forward, body back
    const cyc=((t-a+0.6)%1.8)/1.8; const f=cyc<0.7?E(cyc,0,0.7):1-E(cyc,0.85,1);
    P.theta=55*f; P.lift=30*f; P.legs={aL:mix(-6,38,f),aR:mix(6,-2,f),lL:0,lR:0}; P.o.face=f>0.3?'shock':'neutral'; P.o.armL=armL(-80,-150); P.o.armR=armR(80,-150);
    s+=figure(640,P,0.95);
    const k=popS(t,a+0.2); s+=`<g opacity="${k}"><path d="M650,560 L820,560" stroke="#FF4B3E" stroke-width="8" stroke-linecap="round"/><path d="M820,546 L846,560 L820,574Z" fill="#FF4B3E"/><text x="740" y="596" text-anchor="middle" font-size="22" font-weight="800" fill="#FF9A90">FEET: FORWARD</text>`;
    s+=`<path d="M720,150 Q600,120 540,250" stroke="#FF4B3E" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M522,236 L540,270 L560,238Z" fill="#FF4B3E"/><text x="840" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="#FF9A90">BODY: BACK</text></g>`;
    label='SLIP = FALL BACKWARD'; lk=popS(t,a); lcol='#F6C945';
  } else if(t<c){ // balance with hands out
    const w=Math.sin((t-b)*4.2)*7*(1-0.5*A(t,b,c));
    P.lean=w; P.o.armL=armL(-100,-160); P.o.armR=armR(100,-160); P.o.face='proud';
    s+=figure(705,P,0.95);
    const k=popS(t,b+0.1); for(const sd of [-1,1]){ const hx=705+sd*96, hy=330; s+=`<g opacity="${k}"><path d="M${hx-sd*10},${hy-50} A60,60 0 0 ${sd>0?1:0} ${hx-sd*10},${hy+50}" stroke="#3FE08A" stroke-width="6" fill="none" stroke-dasharray="10 8" stroke-dashoffset="${-T*40}"/></g>`; }
    label='HANDS = BALANCE'; lk=popS(t,b); lcol='#3FB27F'; lfg='#fff';
  } else { // hands go into pockets: wobble grows, tips back
    const k=E(t,c,c+0.35); const tip=E(t,c+0.9,c+2.0);
    P.o.armL=k<1?lerpA(armL(-100,-160),armL(-42,-82,-1),k):armL(-42,-82,-1); P.o.armR=k<1?lerpA(armR(100,-160),armR(42,-82,1),k):armR(42,-82,1);
    if(k>0.6){ P.o.holdL=pocket; P.o.holdR=pocket; }
    P.lean=-Math.sin((t-c)*9)*6*(1-tip); P.theta=40*tip; P.lift=20*tip; P.legs={aL:mix(-6,30,tip),aR:mix(6,0,tip),lL:0,lR:0}; P.o.face=tip>0.2?'panic':'scared';
    s+=figure(705,P,0.95);
    const pL=l2w(P,-42,-78), pR=l2w(P,42,-78); const map=p=>[705+(p[0]-X)*0.95, 500+(p[1]-FY)*0.95];
    const a1=map(pL), a2=map(pR); s+=lockIcon(a1[0],a1[1]+4,popS(t,c+0.4))+lockIcon(a2[0],a2[1]+4,popS(t,c+0.5));
    for(const sd of [-1,1]){ const hx=705+sd*185, hy=250; s+=stampX(hx,hy,26,popS(t,c+0.6)); }
    label='HANDS IN POCKETS = NO HELP'; lk=popS(t,c); lcol='#E5383B'; lfg='#fff';
  }
  s+=badge(705,52,label,{sc:lk,fs:28,bg:lcol,fg:lfg});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ---------- RIGHT MOVE ----------
function goodPose(t){ const G0=CLIP('n4').start-0.05, h1=P_('n4.1'); const x=GOODX0+VG*Math.max(0,t-G0); const ph=(x-GOODX0)/44;
  const kOut=E(t,h1,h1+0.4), kFlat=E(t,P_('n4.2'),P_('n4.2')+0.3), kLean=E(t,P_('n4.3'),P_('n4.3')+0.5);
  const A_=mix(22,10,kOut);
  let P={x,lift:0,theta:0,lean:mix(1,6,kLean),legs:Object.assign(walkLegs(ph,A_,mix(9,5,kOut)),{splay:mix(0,16,kFlat),flat:kFlat>0.5}),o:{}};
  P.o.armL=lerpA(armL(-42,-82,-1),armL(-88,-104),kOut); P.o.armR=lerpA(armR(42,-82,1),armR(88,-104),kOut);
  if(kOut<0.5){ P.o.holdL=pocket; P.o.holdR=pocket; }
  P.waddle=Math.sin(ph*Math.PI*2)*3*kFlat; P.lean+=P.waddle;
  return P; }
function checklist(t,items){ let s=''; const k=popS(t,items[0][1]-0.05); if(k<=0.01) return '';
  s+=`<g transform="translate(726,22) scale(${k})"><rect width="330" height="${24+items.length*42}" rx="16" fill="#fff" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,ts],i)=>{ const on=t>=ts; const kk=popS(t,ts); s+=`<g transform="translate(20,${34+i*42})"><rect x="0" y="-16" width="28" height="28" rx="7" fill="${on?'#3FB27F':'#EEE'}" stroke="#2a2018" stroke-width="3"/>${on?`<path transform="translate(14,-2) scale(${kk})" d="M-8,0 L-2,6 L9,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''}<text x="44" y="8" font-size="24" font-weight="800" fill="${on?'#2a2018':'#9a958f'}">${txt}</text></g>`; });
  return s+`</g>`; }
function goodMove(t){ let panel='', over='';
  const n40=P_('n4.0'), n41=P_('n4.1'), n42=P_('n4.2'), n43=P_('n4.3'), n44=P_('n4.4'), h20=P_('h2.0'), m20=P_('m2.0');
  const P=goodPose(t);
  CAM={s:1.1,x:P.x+40,y:340};
  let o=P.o; o.face=t<n41?'neutral':t<h20?'proud':t<m20?'sheepish':'happy'; o.lookX=t>=h20&&t<m20+1?6:4; if(t>=h20&&t<m20) o.mouth=envOf('hero');
  const hs=heroSvg(P);
  // penguin pops from the snow pile, then walks next to the hero
  const PX0=GOODX0+VG*(n44-(CLIP('n4').start-0.05))+225; let pg='', pref='';
  if(t>=n44-0.1){ const up=E(t,n44-0.1,n44+0.35); const walkT=Math.max(0,t-(n44+0.6)); const px=PX0+VG*walkT; const pph=walkT*VG/30;
    const po={walk:walkT>0,ph:pph,lookX:t>=h20?-6:3,annoyed:t>=h20+0.3&&t<m20+0.6,flip:t>=m20+0.9?-30:14,wave:t>=m20+0.9,beakOpen:t>=n44+0.2&&t<n44+0.6};
    if(t>=h20+0.2&&t<m20+0.6) po.dir=-1;
    pg=penguin(px,FY+mix(120,0,up),1.0,po);
    pref=pg; }
  panel+=world({refl:hs+pref})+props({pig:{dx:30}});
  // snow burst where the penguin pops out
  panel+=snowPile(PX0,140,mix(36,22,E(t,n44-0.1,n44+0.3)));
  panel+=hs;
  if(pg) panel+=E(t,P_('n4.4')-0.1,P_('n4.4')+0.35)<1?`<g clip-path="url(#popClip)">${pg}</g>`:pg;
  if(t>=n44-0.1&&t<n44+0.8) for(let i=0;i<10;i++){ const q=L(t,n44-0.1,n44+0.8); const a=-Math.PI*(0.15+0.7*hsh(i)); panel+=`<circle cx="${PX0+Math.cos(a)*q*120}" cy="${FY-30+Math.sin(a)*q*140+q*q*120}" r="${6+hsh(i+3)*6}" fill="#fff" opacity="${1-q}"/>`; }
  // overlays
  over+=checklist(t,[['HANDS OUT',n41+0.05],['SMALL STEPS',n41+0.8],['FLAT FEET',n42+0.05],['LEAN FORWARD',n43+0.05]]);
  if(t>=n43&&t<n44+0.2){ const ph=physics(P,A(t,n43+0.05,n43+0.35)*(1-A(t,n44-0.1,n44+0.2)),true); over+=ph.s; over+=badge(ph.cx-210,ph.cy-10,'WEIGHT OVER FEET',{sc:popS(t,n43+0.3)*(1-A(t,n44-0.1,n44+0.2)),fs:22,bg:'#3FB27F',fg:'#fff'}); }
  if(t>=n44&&t<h20+0.2) over+=badge(SX(PX0)+20,SY(FY-250),'POP!',{sc:popS(t,n44)*(1-A(t,h20-0.1,h20+0.2)),fs:34,bg:'#fff',rot:8});
  if(t>=h20+0.3&&t<m20+0.6) over+=badge(SX(PX0+VG*Math.max(0,t-(n44+0.6)))+105,SY(FY-225),'EXCUSE ME?',{sc:popS(t,h20+0.4)*(1-A(t,m20+0.3,m20+0.6)),fs:24,bg:'#fff',rot:-6});
  if(t>=m20) over+=badge(SX(P.x)+10,SY(FY-420),'STILL STANDING ✓',{sc:popS(t,m20+0.1),fs:28,bg:'#3FB27F',fg:'#fff',rot:-3});
  over+=balWidget(popS(t,CLIP('n4').start),{v:0.97,label:'SAME ICE',col:'#7CF0A8'});
  return {panel,over,P}; }
// ---------- PUNCHLINE: bar chart ----------
function punch(t){ let s=''; const st=P_('m2.1')-0.1, m1=P_('m2.1'), m2=P_('m2.2'), m2e=PE('m2.2');
  s+=`<rect width="1080" height="608" fill="url(#chartBg)"/>`;
  for(let i=0;i<9;i++) s+=`<path d="M380,${500-i*60} L1050,${500-i*60}" stroke="#C9DCEB" stroke-width="2"/>`;
  s+=snowScreen(0.5);
  // bar 1: penguins (goes off the chart)
  const h1=mix(0,380,E(t,m1+0.15,m1+1.6)); s+=`<rect x="470" y="${500-h1}" width="150" height="${h1}" fill="#1E2230" stroke="${OL}" stroke-width="4"/><rect x="484" y="${500-h1}" width="20" height="${h1}" fill="#fff" opacity=".12"/>`;
  if(h1>250){ s+=`<path d="M462,${500-h1*0.55} L628,${486-h1*0.55} M462,${520-h1*0.55} L628,${506-h1*0.55}" stroke="#DDEEFA" stroke-width="10"/>`; }
  s+=penguin(545,500-h1,0.55,{walk:false,happy:true,flip:-40,wave:true});
  if(t>=m1+1.2) s+=badge(545,330,'MILLIONS OF YEARS',{sc:popS(t,m1+1.2),fs:24,bg:'#F6C945'});
  s+=`<text x="545" y="540" text-anchor="middle" font-size="26" font-weight="800" fill="#2a2018">PENGUINS</text>`;
  // bar 2: you (5 steps)
  const steps=Math.min(5,Math.floor(L(t,m2+0.1,m2+1.3)*5+(t>=m2+0.1?1:0))); const h2=steps*3;
  s+=`<rect x="790" y="${500-h2}" width="150" height="${h2}" fill="#F2A53A" stroke="${OL}" stroke-width="4"/>`;
  if(t>=m2){ const tip=E(t,m2e-0.2,m2e+0.5); const P={x:0,lift:12*tip,theta:55*tip,lean:0,legs:{aL:mix(-8,38,tip),aR:mix(8,-2,tip),lL:0,lR:0},o:{face:tip>0.2?'panic':'proud',armL:armL(-42,-82,-1),armR:armR(42,-82,1),holdL:pocket,holdR:pocket},noHat:false};
    s+=g(`translate(865,${500-h2}) scale(0.56) translate(0,${-FY})`,heroSvg(P)); if(t>=m2e) s+=badge(960,330,'OOPS',{sc:popS(t,m2e),fs:26,bg:'#fff',rot:8});
    s+=badge(865,250,steps>=5?'5 STEPS':`STEP ${Math.max(1,steps)}`,{sc:popS(t,m2+0.1),fs:28,bg:'#E5383B',fg:'#fff'}); }
  s+=`<text x="865" y="540" text-anchor="middle" font-size="26" font-weight="800" fill="#2a2018">YOU</text>`;
  s+=`<path d="M380,500 L1050,500" stroke="${OL}" stroke-width="5"/>`;
  s+=badge(850,52,'WALKING ON ICE: RECORD',{sc:popS(t,st+0.05),fs:26,bg:'#141218',fg:'#fff'});
  // professor penguin
  s+=penguin(420,500,0.5,{glasses:true,flip:t>=m1&&t<m2?-50:10,wave:t>=m1&&t<m2,lookX:3});
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ---------- TIP ----------
function tipIcon(kind){ let s='';
  if(kind==='steps') s=`<ellipse cx="-14" cy="12" rx="9" ry="14" fill="#fff"/><ellipse cx="14" cy="-8" rx="9" ry="14" fill="#fff"/><path d="M-30,30 L30,30" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>`;
  if(kind==='lean') s=`<circle cx="6" cy="-24" r="9" fill="#fff"/><path d="M4,-14 L-2,14 M-2,14 L-14,32 M-2,14 L12,32 M2,-6 L20,4 M2,-6 L-16,2" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-20,34 L24,34" stroke="#fff" stroke-width="4"/><path d="M14,-40 q14,4 18,16" stroke="#F6C945" stroke-width="4" fill="none"/>`;
  if(kind==='hands') s=`<path d="M-30,-4 L30,-4" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-32" cy="-4" r="9" fill="#fff"/><circle cx="32" cy="-4" r="9" fill="#fff"/><circle cx="0" cy="-22" r="9" fill="#fff"/><path d="M0,-12 L0,18 M0,18 L-10,34 M0,18 L10,34" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  if(kind==='phone') s=`<rect x="-16" y="-28" width="32" height="54" rx="7" fill="#fff"/><rect x="-11" y="-21" width="22" height="38" fill="#3E6FC0"/><path d="M-30,-34 L30,34" stroke="#E5383B" stroke-width="8" stroke-linecap="round"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3');
  over+=badge(650,64,'ON ICE',{sc:popS(t,q),fs:32,bg:'#3E6FC0',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.06+0.025*Math.sin(T*6):1); const fs=25; const y0=lines.length==1?10:-8;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-176" y="-80" width="352" height="160" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?8:5}"/><g transform="translate(-116,0) scale(1.25)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(470,200,q+0.05,'steps',['SMALL STEPS,','FLAT FEET'],'#3FB27F',t<p1);
  over+=tile(830,200,p1,'lean',['LEAN A LITTLE','FORWARD'],'#3E6FC0',t>=p1&&t<p2);
  over+=tile(470,380,p2,'hands',['HANDS OUT OF','YOUR POCKETS'],'#E08A2A',t>=p2&&t<p3);
  over+=tile(830,380,p3,'phone',['EYES OFF','YOUR PHONE'],'#6A4FB0',t>=p3);
  return over; }
// ---------- scene ----------
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null;
  const M1=CLIP('m1'), N4=CLIP('n4'), M2=CLIP('m2'), M3=CLIP('m3'), M4=CLIP('m4');
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.1')-0.1;
  const fz=FZ();
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.25) over+=badge(560,548,'BAD IDEA',{sc:popS(t,fz+0.3),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'curious':t<ho?'serious':t<rw?'worried':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o;
  }
  else if(t<rwEnd){
    const k=L(t,rwStart,rwEnd); const back=mix(fz,1.2,Math.pow(k,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; cam=CAM; gray=k<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'};
  }
  else if(t<PU){ const r=goodMove(t); panel=r.panel; over=r.over; cam=CAM;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=P_('h2.0')&&t<M2.start) { fine.emo='curious'; }
    if(t>=M2.start){ fine.armR=[30,150]; fine.handR='thumb'; }
  }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m21=P_('m2.1'), m22=P_('m2.2'), m22e=PE('m2.2');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m21&&t<m22){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m22) f.smile=true;
    f.wink=t>m22e-0.15&&t<m22e+0.5; if(f.wink) f.smile=true;
    fine=f;
  }
  else if(t<M4.start){
    const keep=T; T=P_('m2.0')+0.5; const r=goodMove(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o;
  }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Being late can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0};
  }
  over=(fine?mrFine(fine):'')+over;
  return {panel,cam,gray,over,shake,rot,scr};
}
const DEFS2=`<defs><linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC1E8"/><stop offset=".7" stop-color="#CFE5F5"/><stop offset="1" stop-color="#F6E9D8"/></linearGradient>
<radialGradient id="sunGlow"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient>
<linearGradient id="iceWalk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7F93AA"/><stop offset=".35" stop-color="#5B6E86"/><stop offset="1" stop-color="#4A5B71"/></linearGradient>
<linearGradient id="chartBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDEEFA"/><stop offset="1" stop-color="#F7FBFF"/></linearGradient>
<clipPath id="iceClip"><rect x="-3000" y="${FY}" width="8000" height="70"/></clipPath>
<clipPath id="popClip"><rect x="-3000" y="-2000" width="8000" height="${2000+FY-20}"/></clipPath>
<clipPath id="pdc"><rect x="330" y="0" width="750" height="608"/></clipPath></defs>`;
function render(t){
  TREAL=t; T=t;
  const sc=scene(T);
  const c=sc.cam; const sh=sc.shake||0; const tr=`translate(${540+Math.sin(t*60)*sh},${304+Math.cos(t*53)*sh}) scale(${c.s}) rotate(${sc.rot||0}) translate(${-c.x},${-c.y})`;
  let base=(sc.panel?g(tr,sc.panel):'')+(sc.scr||'');
  if(sc.panel && !sc.gray) base+=snowScreen(0.45);
  if(sc.gray) base=`<g filter="url(#gray)">${base}</g><rect width="1080" height="608" fill="url(#scan)"/>`;
  let panelInner=base+sc.over;
  const tilt=sc.gray? -0.6:0;
  let s=DEFS+DEFS2;
  s+=`<rect width="1080" height="1920" fill="#08070a"/>`;
  s+=`<g transform="translate(0,652) rotate(${tilt},540,304)"><g clip-path="url(#pc)">${panelInner}</g></g>`;
  s+=`<rect x="160" y="474" width="760" height="172" rx="12" fill="#DC273B"/>
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU WALK ON ICE</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WITH HANDS IN POCKETS?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
