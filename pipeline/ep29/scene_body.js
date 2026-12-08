// ---------- ep29: sleeping in contact lenses (CEILING CAM top-down bedroom, EYE CAM hook, X-RAY eye with germ party, EYE-BNB review punchline) ----------
const HERO={skin:'#F2C6A0',hair:'#7A3E22',top:'#6FA8DC',pants:'#3B4A6A',shoe:'#F4F1EC',hairStyle:'wavy',pj:'#FFFFFF'};
const HS=1.1, HX=740, HEADY=150, HY=HEADY+236*HS; // hero lying on her back, seen from the ceiling
const BL=520, BR=830, NL=838, NR=978;
const ARM1=57, ARM2=53; const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);            // bed + nightstand x ranges (world)
const PX=700;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n1:P_('n1.0'), h1:P_('h1.0'), h1e:PE('h1.0'), n20:P_('n2.0'), n21:P_('n2.1'), n21e:PE('n2.1'),
  n30:P_('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1'), n32:P_('n3.2'), n32e:PE('n3.2'), h20:P_('h2.0'), h21:P_('h2.1'), h21e:PE('h2.1') });
  KT.red=KT.n32+1.0; KT.fz=KT.h21e+0.55; KT.s2=KT.h1-0.3; KT.dive=KT.n20-0.4; KT.xr=KT.n20-0.05; KT.morn=KT.n32-0.3; return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
// ================= GERMS =================
const GCOL=[['#8EDB5A','#5FA536'],['#B88AF0','#7F55C2'],['#FFB04A','#D9822A'],['#5FD3C8','#2E9C92'],['#FF7FA8','#D04F7C']];
function germ(x,y,r,o={}){ const c=GCOL[(o.c||0)%GCOL.length], w=T*(o.wob||3)+(o.seed||0); let d='';
  for(let i=0;i<=24;i++){ const a=i/24*Math.PI*2, rr=r*(1+0.09*Math.sin(a*6+w)+0.05*Math.sin(a*3-w*1.3)); d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr*0.92).toFixed(1); }
  let s=`<g transform="translate(${x},${y}) scale(${o.flip?-1:1},1) rotate(${o.rot||0})">`;
  for(let i=0;i<6;i++){ const a=Math.PI*(0.15+i*0.14)+Math.sin(w*2+i)*0.15; s+=`<path d="M${Math.cos(a)*r*0.9},${Math.sin(a)*r*0.85} q${Math.cos(a)*r*0.35},${Math.sin(a)*r*0.25+6} ${Math.cos(a)*r*0.55},${Math.sin(a)*r*0.5}" stroke="${c[1]}" stroke-width="${Math.max(2,r*0.12)}" fill="none" stroke-linecap="round"/>`; }
  s+=`<path d="${d}Z" fill="${c[0]}" stroke="${OL}" stroke-width="${Math.max(2.5,r*0.1)}"/>`;
  for(let i=0;i<3;i++) s+=`<circle cx="${(hsh(i+(o.seed||0))-0.5)*r}" cy="${(hsh(i+5+(o.seed||0))-0.2)*r*0.7}" r="${r*0.12}" fill="${c[1]}" opacity=".6"/>`;
  const ex=r*0.3, ey=-r*0.18, er=r*0.24;
  if(o.shades) s+=`<rect x="${-ex-er*1.2}" y="${ey-er}" width="${er*2.4}" height="${er*1.7}" rx="${er*0.6}" fill="#1E1A24"/><rect x="${ex-er*1.2}" y="${ey-er}" width="${er*2.4}" height="${er*1.7}" rx="${er*0.6}" fill="#1E1A24"/><path d="M${-ex+er*1.2},${ey-er*0.4} L${ex-er*1.2},${ey-er*0.4}" stroke="#1E1A24" stroke-width="${r*0.08}"/>`;
  else if(o.sad) s+=`<circle cx="${-ex}" cy="${ey}" r="${er}" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="${er}" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="${-ex}" cy="${ey+er*0.3}" r="${er*0.55}" fill="${OL}"/><circle cx="${ex}" cy="${ey+er*0.3}" r="${er*0.55}" fill="${OL}"/><path d="M${-ex-er},${ey-er*1.5} L${-ex+er},${ey-er*1.1} M${ex+er},${ey-er*1.5} L${ex-er},${ey-er*1.1}" stroke="${OL}" stroke-width="${r*0.07}" stroke-linecap="round"/>`;
  else { const bl=blinkAt(T,(o.seed||0)+2); s+=bl?`<path d="M${-ex-er},${ey} L${-ex+er},${ey} M${ex-er},${ey} L${ex+er},${ey}" stroke="${OL}" stroke-width="${r*0.08}" stroke-linecap="round"/>`:`<circle cx="${-ex}" cy="${ey}" r="${er}" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="${er}" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="${-ex+er*0.25}" cy="${ey}" r="${er*0.55}" fill="${OL}"/><circle cx="${ex+er*0.25}" cy="${ey}" r="${er*0.55}" fill="${OL}"/>`; }
  if(o.sad) s+=`<path d="M${-r*0.25},${r*0.36} Q0,${r*0.2} ${r*0.25},${r*0.36}" stroke="${OL}" stroke-width="${r*0.08}" fill="none" stroke-linecap="round"/>`;
  else if(o.yell) s+=`<ellipse cx="0" cy="${r*0.3}" rx="${r*0.16}" ry="${r*0.2}" fill="#6B2430" stroke="${OL}" stroke-width="2"/>`;
  else s+=`<path d="M${-r*0.3},${r*0.2} Q0,${r*0.55} ${r*0.3},${r*0.2}Z" fill="#6B2430" stroke="${OL}" stroke-width="${Math.max(1.5,r*0.06)}" stroke-linejoin="round"/>`;
  if(o.hat){ const hc=['#F6C945','#5EC8FF','#FF6B8A'][(o.seed||0)%3]; s+=`<g transform="rotate(${-14+((o.seed||0)%3)*12})"><path d="M${-r*0.35},${-r*0.78} L0,${-r*1.6} L${r*0.35},${-r*0.78}Z" fill="${hc}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="${-r*1.62}" r="${r*0.13}" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M${-r*0.18},${-r*1.0} L${r*0.18},${-r*1.15}" stroke="#fff" stroke-width="3"/></g>`; }
  return s+`</g>`; }
// ================= HOOK: EYE CAM (screen space) =================
function eyeCam(t,lid,o={}){ const cx=630, cy=300; let s=`<rect width="1080" height="608" fill="url(#skinG)"/>`;
  // pillow corner + hair on the pillow (she is lying down)
  s+=`<path d="M-20,470 Q200,430 360,520 Q420,560 380,640 L-20,640Z" fill="#FFF8EE" stroke="${OL}" stroke-width="5"/><path d="M40,500 Q160,480 260,530" stroke="#E6DCCB" stroke-width="5" fill="none"/>`;
  for(let i=0;i<9;i++) s+=`<path d="M${-30+i*40},${-20} Q${40+i*30+Math.sin(T*0.8+i)*6},${110+i*8} ${-10+i*22},${250+i*20}" stroke="${i%2?'#7A3E22':'#8E4C2A'}" stroke-width="${26-i}" fill="none" stroke-linecap="round" opacity=".95"/>`;
  // brow + crease
  s+=`<path d="M420,118 Q600,58 840,112" stroke="#6A3620" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  // eye white (almond) with veins
  const alm=`M370,300 Q630,110 890,300 Q630,470 370,300Z`;
  s+=`<clipPath id="almC"><path d="${alm}"/></clipPath><g clip-path="url(#almC)"><rect x="300" y="100" width="700" height="400" fill="${lc('#FFFFFF','#F6C2BE',o.red||0)}"/>`;
  for(let i=0;i<7;i++){ const L=i<4, x0=L?380:880, y0=280+i%4*14; s+=`<path d="M${x0},${y0} q${L?50:-50},${-10+i*5} ${L?95:-95},${4-i*3} q${L?20:-20},6 ${L?40:-40},-2" stroke="#E46B6B" stroke-width="${2+(o.red||0)*2}" fill="none" opacity="${0.35+0.5*(o.red||0)}"/>`; }
  // iris + pupil
  const lx=o.lookX||0;
  s+=`<circle cx="${cx+lx}" cy="${cy}" r="120" fill="url(#irisG)" stroke="#3A2416" stroke-width="5"/>`;
  for(let i=0;i<20;i++){ const a=i/20*Math.PI*2; s+=`<path d="M${cx+lx+Math.cos(a)*56},${cy+Math.sin(a)*56} L${cx+lx+Math.cos(a)*112},${cy+Math.sin(a)*112}" stroke="#5A3A20" stroke-width="3" opacity=".45"/>`; }
  s+=`<circle cx="${cx+lx}" cy="${cy}" r="${o.pupil||50}" fill="#140F0E"/><circle cx="${cx+lx-38}" cy="${cy-42}" r="20" fill="#fff" opacity=".9"/><circle cx="${cx+lx+30}" cy="${cy+34}" r="8" fill="#fff" opacity=".6"/>`;
  // the contact lens: a clear shell a bit bigger than the iris, crisp rim + moving glint
  const gl=(T*0.6)%1;
  s+=`<circle cx="${cx+lx}" cy="${cy}" r="134" fill="#BFEAFF" opacity=".28"/><circle cx="${cx+lx}" cy="${cy}" r="134" fill="none" stroke="#5EC8FF" stroke-width="9" opacity=".9"/><circle cx="${cx+lx}" cy="${cy}" r="134" fill="none" stroke="#FFFFFF" stroke-width="3.5"/>`;
  s+=`<path d="M${cx+lx-104},${cy-80} A132,132 0 0 1 ${cx+lx-26},${cy-128}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>`;
  s+=`<g transform="translate(${cx+lx+Math.cos(-2.4+gl*1.2)*134},${cy+Math.sin(-2.4+gl*1.2)*134}) scale(${0.6+0.6*Math.sin(gl*Math.PI)})"><path d="M0,-18 L4,-4 L18,0 L4,4 L0,18 L-4,4 L-18,0 L-4,-4Z" fill="#fff"/></g>`;
  s+=`</g>`;
  s+=`<path d="M370,300 Q630,470 890,300" stroke="${OL}" stroke-width="6" fill="none"/><path d="M372,300 Q630,452 888,300" stroke="#E79C8E" stroke-width="7" fill="none" opacity=".7"/>`;
  // upper lid: skin flap from above, edge follows a curve that drops with lid (0 open .. 1 closed)
  const cyL=mix(118,470,lid), q=(u,a,b,c)=>(1-u)*(1-u)*a+2*u*(1-u)*b+u*u*c;
  s+=`<path d="M352,300 Q630,${cyL} 908,300 L960,-20 L300,-20Z" fill="url(#lidG)"/>`;
  s+=`<path d="M352,300 Q630,${cyL} 908,300" stroke="${OL}" stroke-width="7" fill="none"/>`;
  s+=`<path d="M380,${mix(240,300,lid)} Q630,${mix(70,330,lid)} 880,${mix(240,300,lid)}" stroke="#C98A6A" stroke-width="5" fill="none" opacity="${0.6*(1-lid*0.6)}"/>`;
  for(let i=1;i<14;i++){ const u=i/14, x=q(u,352,630,908), y=q(u,300,cyL,300), nx=(u-0.5)*0.9, len=34*(1-Math.abs(u-0.5)*0.9);
    s+=`<path d="M${x},${y} q${nx*len*0.6},${len*0.5*(lid>0.75?1:0.4)} ${nx*len},${lid>0.75?len*0.8:len*0.9}" stroke="#2A1A14" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  // x-ray: the lens is still there behind the closed lid
  if(lid>0.8){ const k=A(lid,0.8,1); s+=`<circle cx="${cx+lx}" cy="${cy}" r="134" fill="none" stroke="#7FD8FF" stroke-width="7" stroke-dasharray="18 12" opacity="${k}"/>`; }
  return s; }
// ================= CEILING CAM BEDROOM (world, top-down) =================
function bedroom(o={}){ let s=''; const night=o.night||0, sun=o.sun||0;
  // floor planks
  s+=`<rect x="-600" y="-200" width="2400" height="1500" fill="#B98556"/>`;
  for(let i=0;i<30;i++){ const x=-600+i*80; s+=`<path d="M${x},-200 L${x},1300" stroke="#A0703F" stroke-width="3"/>`; for(let j=0;j<7;j++){ const y=-200+((j*230+i*97)%1500); s+=`<path d="M${x},${y} L${x+80},${y}" stroke="#A0703F" stroke-width="2.5"/>`; } if(i%3==0) s+=`<ellipse cx="${x+40}" cy="${(i*173)%1200}" rx="10" ry="4" fill="#9A6A3C" opacity=".6"/>`; }
  // top wall + window + radiator
  s+=`<rect x="-600" y="-200" width="2400" height="200" fill="#5E5A80"/><rect x="-600" y="-12" width="2400" height="14" fill="#E9E2D3" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="150" y="-34" width="260" height="34" fill="${lc('#2A3060','#CFEAFF',sun)}" stroke="${OL}" stroke-width="4"/><path d="M280,-34 L280,0" stroke="${OL}" stroke-width="4"/><rect x="140" y="-4" width="280" height="12" rx="4" fill="#E9E2D3" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="430" y="4" width="16" height="44" fill="#ECECEC" stroke="${OL}" stroke-width="2.5"/>`;
  // left: desk with laptop, mug, lamp; chair
  s+=`<g transform="translate(40,40)"><rect x="0" y="0" width="300" height="150" rx="8" fill="#C79A6C" stroke="${OL}" stroke-width="4"/><rect x="60" y="30" width="130" height="86" rx="8" fill="#3A3A46" stroke="${OL}" stroke-width="3"/><rect x="70" y="40" width="110" height="64" rx="4" fill="${lc('#1E2440','#2E3A5A',sun)}"/><circle cx="235" cy="50" r="22" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><circle cx="235" cy="50" r="14" fill="#6B3E26"/><rect x="200" y="96" width="70" height="40" rx="4" fill="#E5484D" stroke="${OL}" stroke-width="2.5" transform="rotate(8,235,116)"/></g>`;
  s+=`<g transform="translate(180,250)"><circle r="56" fill="#3E6FC0" stroke="${OL}" stroke-width="4"/><circle r="40" fill="#5A86D4"/></g>`;
  // rug + slippers
  s+=`<ellipse cx="300" cy="560" rx="170" ry="120" fill="#C8648A" stroke="${OL}" stroke-width="4"/><ellipse cx="300" cy="560" rx="140" ry="94" fill="none" stroke="#F2A3C0" stroke-width="6" stroke-dasharray="16 12"/>`;
  s+=`<g transform="translate(400,470) rotate(20)"><ellipse rx="22" ry="40" fill="#FFF3B0" stroke="${OL}" stroke-width="3"/><ellipse cy="-12" rx="18" ry="16" fill="#FFE070"/></g><g transform="translate(450,480) rotate(12)"><ellipse rx="22" ry="40" fill="#FFF3B0" stroke="${OL}" stroke-width="3"/><ellipse cy="-12" rx="18" ry="16" fill="#FFE070"/></g>`;
  // plant (top view) in the corner
  s+=`<g transform="translate(1110,70)"><circle r="46" fill="#C2693A" stroke="${OL}" stroke-width="4"/>${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${Math.cos(i*0.9)*44}" cy="${Math.sin(i*0.9)*44}" rx="40" ry="16" transform="rotate(${i*0.9*57.3},${Math.cos(i*0.9)*44},${Math.sin(i*0.9)*44})" fill="${i%2?'#3E8A55':'#4FA266'}" stroke="${OL}" stroke-width="3"/>`).join('')}</g>`;
  // bed: frame, headboard, mattress, pillow
  s+=`<rect x="${BL-14}" y="20" width="${BR-BL+28}" height="1100" rx="14" fill="#8A5A34" stroke="${OL}" stroke-width="4"/><rect x="${BL-14}" y="20" width="${BR-BL+28}" height="40" rx="10" fill="#6E4428" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${BL}" y="58" width="${BR-BL}" height="1050" rx="16" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/>`;
  s+=`<path d="M${PX-120},74 Q${PX},62 ${PX+120},74 Q${PX+136},150 ${PX+120},226 Q${PX},238 ${PX-120},226 Q${PX-136},150 ${PX-120},74Z" fill="#FFFDF7" stroke="${OL}" stroke-width="4"/><path d="M${PX-92},96 Q${PX-50},120 ${PX-84},200 M${PX+92},96 Q${PX+60},130 ${PX+88},206" stroke="#E6DCCB" stroke-width="4" fill="none"/>`;
  // second pillow (plushie) left of hers
  s+=`<g transform="translate(${BL+42},116) rotate(-14) scale(.8)"><circle r="40" fill="#E9D3B0" stroke="${OL}" stroke-width="4"/><circle cx="-26" cy="-30" r="14" fill="#E9D3B0" stroke="${OL}" stroke-width="3.5"/><circle cx="26" cy="-30" r="14" fill="#E9D3B0" stroke="${OL}" stroke-width="3.5"/><circle cx="-12" cy="-6" r="4" fill="${OL}"/><circle cx="12" cy="-6" r="4" fill="${OL}"/><ellipse cx="0" cy="8" rx="9" ry="6" fill="#8A5A34"/></g>`;
  s+=nightstand(o);
  return s; }
function caseSvg(x,y,sc,st){ // lens case (top view): two wells; fill 0..1 solution; caps 0..1 on; lensIn count
  st=st||{}; const fill=st.fill||0, cap=st.caps||0, ln=st.lensIn||0; let s=`<g transform="translate(${x},${y}) scale(${sc})">`;
  s+=`<rect x="-30" y="-12" width="60" height="24" rx="10" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/>`;
  [[-22,'#5EA8E8','L'],[22,'#7CD17C','R']].forEach(([cx,col,lab],i)=>{
    s+=`<circle cx="${cx}" cy="0" r="17" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="${cx}" cy="0" r="13" fill="#9FD9F5" opacity="${fill*0.85}"/>`;
    if(ln>i) s+=`<circle cx="${cx}" cy="0" r="8" fill="#DDF5FF" stroke="#5FB6E0" stroke-width="2" opacity=".95"/>`;
    if(st.dry) s+=`<path d="M${cx-9},-6 L${cx+8},5 M${cx-4},-10 L${cx+2},9" stroke="#C9B89A" stroke-width="1.5"/>`;
    if(cap>0.02){ const k=clamp(cap*2-i); if(k>0) s+=`<g transform="translate(${cx},0) rotate(${(1-k)*-160}) scale(${0.6+0.4*k})" opacity="${k}"><circle r="19" fill="${col}" stroke="${OL}" stroke-width="3"/><text y="7" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${lab}</text></g>`; }
  });
  if(st.web) s+=`<g opacity=".85"><path d="M-36,-18 L36,18 M-36,18 L36,-18 M0,-24 L0,24" stroke="#fff" stroke-width="1.6"/><circle r="10" fill="none" stroke="#fff" stroke-width="1.4"/><circle r="20" fill="none" stroke="#fff" stroke-width="1.4"/></g>`;
  return s+`</g>`; }
function bottleSvg(x,y,sc,rot=0){ return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="-14" y="-34" width="28" height="62" rx="9" fill="#EAF6FF" stroke="${OL}" stroke-width="3"/><rect x="-14" y="-10" width="28" height="22" fill="#3E8FD8"/><text x="0" y="6" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">LENS</text><rect x="-7" y="-46" width="14" height="14" rx="3" fill="#3E8FD8" stroke="${OL}" stroke-width="2.5"/></g>`; }
function glassesSvg(x,y,sc,rot=0){ return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><circle cx="-16" cy="0" r="13" fill="#DDF3FF" fill-opacity=".5" stroke="#2A2A36" stroke-width="4"/><circle cx="16" cy="0" r="13" fill="#DDF3FF" fill-opacity=".5" stroke="#2A2A36" stroke-width="4"/><path d="M-3,0 L3,0 M-29,0 L-34,22 M29,0 L34,22" stroke="#2A2A36" stroke-width="4" stroke-linecap="round"/></g>`; }
const NS={}; // nightstand item state, set per path
function nightstand(o){ let s=''; const lamp=o.lamp==null?1:o.lamp;
  s+=`<rect x="${NL}" y="40" width="${NR-NL}" height="260" rx="10" fill="#A8774A" stroke="${OL}" stroke-width="4"/><rect x="${NL+8}" y="48" width="${NR-NL-16}" height="244" rx="8" fill="#B88758"/>`;
  // lamp (top view: round shade)
  s+=`<circle cx="930" cy="94" r="44" fill="${lc('#C9B48A','#FFE7A8',lamp)}" stroke="${OL}" stroke-width="4"/><circle cx="930" cy="94" r="30" fill="none" stroke="${OL}" stroke-width="2" opacity=".35"/><circle cx="930" cy="94" r="9" fill="${lamp>0.5?'#FFF8DC':'#8E8270'}" stroke="${OL}" stroke-width="2.5"/>`;
  // alarm clock
  const tm=o.clock||'2:07', ring=o.ring||0, jx=ring?Math.sin(T*70)*2.5:0;
  s+=`<g transform="translate(${935+jx},190)"><rect x="-34" y="-20" width="68" height="40" rx="8" fill="#2A2730" stroke="${OL}" stroke-width="3"/><text x="0" y="9" text-anchor="middle" font-size="22" font-weight="900" fill="${ring?'#FF6B5E':'#7CF0A0'}">${tm}</text></g>`;
  if(NS.phone!==false) s+=`<g transform="translate(940,256) rotate(-8)"><rect x="-14" y="-24" width="28" height="48" rx="6" fill="#24222A" stroke="${OL}" stroke-width="2.5"/></g>`;
  if(NS.glasses) s+=glassesSvg(864,124,0.8,-20);
  if(NS.bottle) s+=bottleSvg(864,178,0.85,-6);
  if(NS.caseX!=null) s+=caseSvg(NS.caseX,NS.caseY,0.95,NS.caseSt);
  s+=`<g transform="translate(864,276)"><rect x="-18" y="-12" width="36" height="24" rx="8" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><circle r="7" fill="${(o.lamp==null?1:o.lamp)>0.5?'#FFD45C':'#8E8270'}" stroke="${OL}" stroke-width="2"/></g><path d="M882,276 Q910,270 930,138" stroke="#3a3030" stroke-width="3" fill="none"/>`;
  return s; }
function heroO(o){ return Object.assign({x:HX,y:HY,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),noLegs:true,armL:aL(-60,-56),armR:aR(60,-56),al1:ARM1,al2:ARM2},o); }
function blanket(){ return `<path d="M-200,-128 Q-40,-140 82,-128 L82,700 L-200,700Z" fill="#5C8FD6" stroke="${OL}" stroke-width="4"/><path d="M-200,-128 Q-40,-140 82,-128 L82,-102 Q-40,-112 -200,-102Z" fill="#FFFDF7" stroke="${OL}" stroke-width="3.5"/>`+[0,1,2,3].map(i=>`<circle cx="${-160+i*55}" cy="${-40+(i%2)*40}" r="12" fill="#FFFFFF" opacity=".35"/><circle cx="${-140+i*55}" cy="${40+(i%2)*30}" r="9" fill="#FFFFFF" opacity=".3"/>`).join(''); }
function redEyeSvg(k,swell){ if(k<=0.01) return ''; return `<g opacity="${k}"><ellipse cx="-23" cy="-232" rx="${20+swell*5}" ry="${15+swell*4}" fill="#F08A8A" opacity=".55"/><circle cx="-23" cy="-238" r="11.5" fill="#F7B0AA" stroke="${OL}" stroke-width="3.5"/><path d="M-33,-240 l6,1 l3,-3 M-14,-236 l-5,-1 l-2,3" stroke="#D93A3A" stroke-width="1.8" fill="none"/><circle cx="-23" cy="-238" r="6" fill="${OL}"/><circle cx="-21" cy="-240" r="1.6" fill="#fff"/></g>`; }
function eyeShut(){ return `<g><circle cx="-23" cy="-238" r="14" fill="#F2C6A0"/><ellipse cx="-23" cy="-234" rx="22" ry="16" fill="#F08A8A" opacity=".6"/><path d="M-36,-240 Q-23,-230 -10,-240" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M-34,-252 L-12,-246" stroke="${OL}" stroke-width="3" opacity=".6"/></g>`; }
function glassesOn(k){ if(k<=0.01) return ''; return `<g opacity="${k}" transform="translate(0,${(1-k)*-30})"><circle cx="-23" cy="-238" r="19" fill="#DDF3FF" fill-opacity=".25" stroke="#2A2A36" stroke-width="5"/><circle cx="23" cy="-238" r="19" fill="#DDF3FF" fill-opacity=".25" stroke="#2A2A36" stroke-width="5"/><path d="M-4,-240 Q0,-245 4,-240 M-42,-240 L-62,-246 M42,-240 L62,-246" stroke="#2A2A36" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; }
function lightLayer(night,sun,lamp){ let s='';
  if(lamp>0.01) s+=`<circle cx="930" cy="94" r="420" fill="url(#lampG)" opacity="${lamp}"/>`;
  if(night>0.01) s+=`<rect x="-600" y="-200" width="2400" height="1500" fill="#0B1236" opacity="${0.5*night*(1-0.75*lamp)}"/><path d="M150,0 L410,0 L760,620 L500,620Z" fill="#9FC2FF" opacity="${0.16*night*(1-lamp)}"/>`;
  if(sun>0.01) s+=`<path d="M150,0 L410,0 L${mix(560,860,sun)},${mix(420,330,sun)} L${mix(300,600,sun)},${mix(420,330,sun)}Z" fill="#FFE9A0" opacity="${0.42*sun}"/><rect x="-600" y="-200" width="2400" height="1500" fill="#FFF4D6" opacity="${0.08*sun}"/>`;
  return s; }
// ================= X-RAY EYE (screen space) =================
function xrayEye(t,st){ // st: lens 0..1, lid 0..1, air (dots), germs 0..1 phase, zoom
  const k=kt(); let s=`<rect width="1080" height="608" fill="#0D1730"/>`;
  for(let x=0;x<1080;x+=54) s+=`<path d="M${x},0 L${x},608" stroke="#1C2B52" stroke-width="2"/>`; for(let y=0;y<608;y+=54) s+=`<path d="M0,${y} L1080,${y}" stroke="#1C2B52" stroke-width="2"/>`;
  const z=st.zoom||1, zx=st.zx||760, zy=st.zy||320; s+=`<g transform="translate(${zx},${zy}) scale(${z}) translate(${-zx},${-zy})">`;
  const ex=440, ey=320, R=215;
  // eyeball + optic nerve
  s+=`<path d="M${ex-R+20},${ey-30} L${ex-R-90},${ey-40} L${ex-R-90},${ey+40} L${ex-R+20},${ey+30}Z" fill="#E9A3A0" stroke="#fff" stroke-width="4"/>`;
  s+=`<circle cx="${ex}" cy="${ey}" r="${R}" fill="#2A3D6E" stroke="#DDEBFF" stroke-width="6"/><circle cx="${ex}" cy="${ey}" r="${R-16}" fill="#22325C" stroke="#7FA6E0" stroke-width="2" opacity=".9"/>`;
  for(let i=0;i<5;i++){ const a=2.2+i*0.35; s+=`<path d="M${ex+Math.cos(a)*(R-10)},${ey+Math.sin(a)*(R-10)} q40,${-20+i*10} 90,${-8+i*6}" stroke="#E46B6B" stroke-width="3" fill="none" opacity=".5"/>`; }
  // iris + inner lens
  s+=`<rect x="${ex+150}" y="${ey-112}" width="18" height="80" rx="8" fill="#B07A4A" stroke="#fff" stroke-width="2.5"/><rect x="${ex+150}" y="${ey+32}" width="18" height="80" rx="8" fill="#B07A4A" stroke="#fff" stroke-width="2.5"/><ellipse cx="${ex+122}" cy="${ey}" rx="34" ry="78" fill="#BFE6F5" opacity=".55" stroke="#fff" stroke-width="2.5"/>`;
  // cornea dome (front of the eye)
  const cF=ex+R+70;
  s+=`<path d="M${ex+175},${ey-128} Q${cF},${ey} ${ex+175},${ey+128}" fill="#9FD9F5" fill-opacity=".25" stroke="#DDF5FF" stroke-width="7"/>`;
  // tear layer (the gap)
  s+=`<path d="M${ex+180},${ey-134} Q${cF+18},${ey} ${ex+180},${ey+134}" fill="none" stroke="#5EC8FF" stroke-width="3" opacity=".5" stroke-dasharray="6 6"/>`;
  // contact lens slides in from the right
  const lo=(1-st.lens)*300; if(st.lens>0.01) s+=`<g transform="translate(${lo},0)" opacity="${clamp(st.lens*1.5)}"><path d="M${ex+182},${ey-150} Q${cF+44},${ey} ${ex+182},${ey+150}" fill="none" stroke="#7FD8FF" stroke-width="16" stroke-linecap="round" opacity=".85"/><path d="M${ex+182},${ey-150} Q${cF+44},${ey} ${ex+182},${ey+150}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
  // air dots from the right
  const front=x=>x; const nAir=26;
  for(let i=0;i<nAir;i++){ const p=((T*0.55+hsh(i))%1), y0=ey-120+hsh(i+7)*240; const stopX=cF+(st.lens>0.5?40:10)+(st.lid>0.5?60:0)-Math.pow(Math.abs(y0-ey)/130,2)*80;
    let x=mix(1110,stopX,Math.min(1,p*1.6)); const blockedLens=st.lens>0.5&&hsh(i+3)<0.55, blockedLid=st.lid>0.5&&hsh(i+3)<0.88; let op=1;
    if(p*1.6>1){ const q=(p*1.6-1)/0.6; if(blockedLens||blockedLid){ x=stopX+q*120; op=1-q; } else { x=stopX-q*60; op=1-q; } }
    s+=`<g transform="translate(${x},${y0})" opacity="${op*0.95}"><circle r="11" fill="#7FD8FF" stroke="#fff" stroke-width="2.5"/><text y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#0D1730">O₂</text></g>`; }
  // germs crawling into the gap under the lens edge, then partying
  if(st.germs>0.001){ const g=st.germs; const path=u=>{ // u 0 = outside below, 1 = inside the gap (along the dome)
      const a=mix(0.95,-0.5,u); return [ex+182+Math.cos(a)*mix(170,40,clamp(u*1.4))+ (u>0.6?(cF+20-(ex+182))*0.5:0), ey+Math.sin(a)*150]; };
    const N=Math.round(mix(5,13,clamp((g-0.45)/0.55)));
    for(let i=0;i<N;i++){ const delay=i*0.07, u=clamp((g-delay)/0.45); const tx=cF+14-Math.pow(((i*37)%9-4)/4,2)*36, ty=ey-110+((i*37)%9)*27;
      const sx=1010+hsh(i)*60, sy=560+hsh(i+2)*40; const x=mix(sx,tx,ease(u))+Math.sin(T*3+i)*3, y=mix(sy,ty,ease(u))+(u<1?-Math.sin(u*Math.PI)*60:Math.sin(T*6+i)*4);
      if(i>=5&&g<0.45+i*0.04) continue;
      s+=germ(x,y,i<5?20:15,{c:i,seed:i,hat:st.party>0.5,wob:st.party>0.5?7:3,rot:st.party>0.5?Math.sin(T*8+i)*14:0}); }
  }
  if(st.lid>0.01){ // eyelid slides down over the front
    const ly=mix(-80,ey,st.lid);
    s+=`<path d="M${ex+120},${ey-260} L${cF+150},${ey-260} L${cF+150},${ly-10} Q${cF+70},${ly+60} ${ex+150},${ly+30}Z" fill="#F2C6A0" stroke="#fff" stroke-width="4" opacity="${st.germs>0?0.42:0.93}"/>`;
    s+=`<path d="M${ex+120},${ey+260} L${cF+150},${ey+260} L${cF+150},${ey+150} Q${cF+70},${ey+110} ${ex+150},${ey+130}Z" fill="#F2C6A0" stroke="#fff" stroke-width="4" opacity="${st.germs>0?0.42:0.93}"/>`;
    for(let i=0;i<6;i++) s+=`<path d="M${cF+130-i*24},${ly+30-i*2} l${10},${16}" stroke="#2A1A14" stroke-width="4" stroke-linecap="round"/>`; }
  s+=`</g>`;
  return s; }
// ================= HUD =================
function eyeAir(k,air,line2,col2){ if(k<=0.01) return ''; const c=air>0.6?'#7CF0A0':air>0.35?'#F6C945':'#FF6B5E'; let s=`<g transform="translate(24,18) scale(${k})"><rect width="320" height="92" rx="16" fill="#1d1b24" stroke="${c}" stroke-width="3"/>`;
  s+=`<g transform="translate(40,46)"><path d="M-24,0 Q0,-22 24,0 Q0,22 -24,0Z" fill="#fff" stroke="${c}" stroke-width="3"/><circle r="9" fill="#6B3E26"/><circle r="4" fill="#111"/></g>`;
  s+=`<text x="80" y="36" font-size="20" font-weight="800" fill="#fff">EYE AIR</text><rect x="172" y="20" width="132" height="20" rx="8" fill="#2f2c38"/><rect x="172" y="20" width="${132*clamp(air)}" height="20" rx="8" fill="${c}"/>`;
  s+=`<text x="80" y="72" font-size="18" font-weight="800" fill="${col2||'#9FD9F5'}">${line2}</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">ONE NIGHT IN YOUR LENSES?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+300*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"IT'S FINE",0.78,st.cross||0,0)+row(56,"TAKE THEM OUT",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',up=false){ if(sc<=0.01) return ''; const w=txt.length*15+36; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="${up?18:-62}" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="${up?49:-31}" text-anchor="middle" font-size="23" font-weight="800" fill="${fg}">${txt}</text>${up?`<path d="M-14,18 L14,18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`}</g>`; }
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function timeTag(x,y,txt,k,sub){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-96" y="-30" width="192" height="60" rx="14" fill="#141218" stroke="#fff" stroke-width="3"/><text y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#fff" font-family="monospace">${txt}</text>${sub?`<text y="52" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">${sub}</text>`:''}</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
// ================= BAD PATH =================
function heroBadState(t){ const k=kt(); let o=heroO({});
  if(t<k.h1e+0.1){ o.face='bored'; o.blink=(blinkAt(T,1)||(t>k.h1+0.3&&t<k.h1+0.55)); o.mouth=envOf('hero'); o.tilt=Math.sin(T*0.9)*2;
    o.armR=aR(60,-56); if(t>k.h1+0.2&&t<k.h1e){ o.armL=lerpA(aL(-60,-56),aL(-30,-212,-1),A(t,k.h1+0.2,k.h1+0.6)*(1-A(t,k.h1+1.2,k.h1+1.6))); } } // yawn hand to mouth
  else if(t<k.n20){ // reaches the lamp, click, settles, falls asleep
    const r1=A(t,k.h1e+0.1,k.h1e+0.45), r2=A(t,k.h1e+0.7,k.h1e+1.0); o.armR=lerpA(lerpA(aR(60,-56),aR(113,-122),r1),aR(60,-56),r2); o.face=t<k.h1e+0.9?'bored':'neutral'; o.blink=t>k.h1e+0.75?1:o.blink; o.tilt=-6*r2; }
  else { o.blink=1; o.tilt=-6; o.face='neutral'; }
  return o; }
function heroMorning(t){ const k=kt(); let o=heroO({}); o.tilt=-6; o.blink=1; let mid=blanket();
  if(t>=k.red-0.35){ o.blink=blinkAt(T,1); o.face='sheepish'; o.tilt=mix(-6,0,A(t,k.red-0.35,k.red)); mid+=redEyeSvg(A(t,k.red-0.2,k.red+0.15),A(t,k.red,k.red+1)); }
  if(t>=k.h20-0.05){ const r=A(t,k.h20-0.05,k.h20+0.2); o.face='panic'; o.winkL=true; o.armL=lerpA(aL(-60,-56),aL(-26,-228,1),r); o.shake=t<k.h20+0.6?1:0.25; mid=blanket()+eyeShut(); }
  if(t>=k.h21-0.1){ o.face='scared'; o.lookY=-2; o.lookX=-3; o.shake=0.2; }
  o.mid=mid; return o; }
function badPath(t){ const k=kt(); let panel='', over='', shake=0, scr=null;
  if(t<k.s2){ // ---- EYE CAM hook ----
    const tt=t; let lid=mix(0.1,0.5,A(tt,0.3,2.6)); [0.95,1.95].forEach(b=>{ if(tt>=b&&tt<b+0.45) lid=Math.max(lid,Math.sin((tt-b)/0.45*Math.PI)*0.96); });
    if(tt>2.75) lid=mix(lid,1,A(tt,2.75,3.25));
    const zz=1+0.06*A(t,0,k.s2); scr=`<g transform="translate(630,300) scale(${zz}) translate(-630,-300)">${eyeCam(t,lid,{lookX:Math.sin(T*0.7)*6})}</g>`;
    over+=sideLbl(482,300,'CONTACT LENS',1,'#7FD8FF','#0D1730',false);
    if(t>2.95) over+=badge(640,150,'STILL IN',{sc:popS(t,3.0),fs:30,bg:'#E5383B',fg:'#fff',rot:-4});
    over+=timeTag(940,70,'2:07 AM',1);
    over+=`<rect width="1080" height="608" fill="#000" opacity="${0.12+0.35*lid*A(t,2.8,3.3)}"/>`;
    if(t>k.s2-0.15) over+=`<rect width="1080" height="608" fill="#000" opacity="${A(t,k.s2-0.15,k.s2)}"/>`;
    over+=eyeAir(1,1,'LENSES: STILL IN','#F6C945');
    return {panel,over,shake,scr}; }
  if(t<k.xr){ // ---- CEILING CAM: night, lamp click, dive into the eye ----
    NS.glasses=true; NS.bottle=true; NS.caseX=866; NS.caseY=234; NS.caseSt={dry:1,web:1}; NS.phone=true;
    const lampOff=k.h1e+0.42; const lamp=t<lampOff?1:1-A(t,lampOff,lampOff+0.12);
    const wide=[0.95,700,250], push=[1.08,705,215], dive=[7.5,HX-23*HS,HEADY-4];
    const cv=camK(t,[[k.s2,wide],[k.dive,push],[k.xr,dive]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
    const ho=heroBadState(t); ho.mid=blanket();
    let s=bedroom({night:1,lamp,clock:'2:09'})+person(ho,HERO)+lightLayer(1,0,lamp);
    panel=s;
    over+=`<rect width="1080" height="608" fill="#000" opacity="${1-A(t,k.s2,k.s2+0.25)}"/>`;
    if(t<k.dive){ over+=badge(130,580,'CEILING CAM',{sc:popS(t,k.s2+0.1),fs:20,bg:'#141218',fg:'#fff'});
      over+=`<circle cx="44" cy="580" r="7" fill="#E5383B" opacity="${0.5+0.5*Math.sin(T*8)}"/>`;
      const ck=popS(t,k.s2+0.5)*(1-A(t,k.dive-0.3,k.dive)); over+=sideLbl(SX(NL+64),SY(234)+50,'LAST USED: TUESDAY',ck*0.85,'#fff','#2a2018',true);
      if(t>=lampOff-0.05) over+=badge(SX(864),SY(276)+60,'CLICK',{sc:popS(t,lampOff)*(1-A(t,lampOff+0.6,lampOff+0.9)),fs:22,bg:'#fff'});
      over+=poll(735,118,0.5*popS(t,k.h1+0.2)*(1-A(t,k.h1e+0.3,k.h1e+0.6)),{fill:A(t,k.h1+0.3,k.h1+1.6)});
      if(t>k.h1e+0.9) over+=badge(SX(HX)+150,SY(HEADY)-40,'z z z',{sc:popS(t,k.h1e+0.95),fs:24,bg:'#fff',rot:-6}); }
    if(t>k.xr-0.3) over+=`<rect width="1080" height="608" fill="#0D1730" opacity="${A(t,k.xr-0.3,k.xr)}"/>`;
    over+=eyeAir(1,1,t<lampOff?'LENSES: STILL IN':'LIGHTS: OFF','#F6C945');
    return {panel,over,shake,scr}; }
  if(t<k.morn){ // ---- X-RAY EYE ----
    const lens=t<k.n21-0.1?0:E(t,k.n21-0.1,k.n21+0.5), lid=t<k.n21e?0:E(t,k.n21e-0.05,k.n21e+0.5);
    const germs=t<k.n30-0.1?0:L(t,k.n30-0.1,k.n32-0.6), party=t>k.n31?1:0;
    const zoom=1+0.42*E(t,k.n30-0.2,k.n31+0.4);
    scr=xrayEye(t,{lens,lid,germs,party,zoom,zx:745,zy:320});
    // disco lights during the party
    if(party){ let d=''; for(let i=0;i<7;i++){ const a=T*2+i*0.9; d+=`<circle cx="${640+Math.cos(a)*360}" cy="${300+Math.sin(a*1.3)*200}" r="${80+20*Math.sin(T*5+i)}" fill="${['#FF7AD9','#7CE0FF','#FFD45C','#9BFF8A'][i%4]}" opacity=".12"/>`; } scr+=d;
      scr+=`<g transform="translate(860,${34+Math.sin(T*3)*3})"><path d="M0,-40 L0,0" stroke="#ccc" stroke-width="3"/><circle cy="22" r="24" fill="#C9D1E0" stroke="#fff" stroke-width="3"/>${[0,1,2,3].map(i=>`<path d="M${-22+i*12},6 L${-22+i*12},38" stroke="#7E8AA0" stroke-width="2"/>`).join('')}<path d="M-24,22 L24,22" stroke="#7E8AA0" stroke-width="2"/></g>`;
      for(let i=0;i<16;i++){ const p=((T*0.5+hsh(i))%1); scr+=`<rect x="${560+hsh(i+1)*480}" y="${-10+p*640}" width="10" height="6" fill="${['#FF7AD9','#7CE0FF','#FFD45C','#9BFF8A'][i%4]}" transform="rotate(${T*200+i*40},${560+hsh(i+1)*480},${-10+p*640})"/>`; } }
    scr+=`<rect width="1080" height="608" fill="#0D1730" opacity="${1-A(t,k.xr,k.xr+0.3)}"/>`;
    over+=badge(640,48,'X-RAY: YOUR EYE',{sc:popS(t,k.xr+0.1),fs:26,bg:'#5EC8FF',fg:'#0D1730'});
    if(t<k.n30-0.2){ over+=sideLbl(820,140,'AIR',popS(t,k.n20+0.2)*(1-A(t,k.n30-0.5,k.n30-0.2)),'#7FD8FF','#0D1730',true);
      if(lens>0.5) over+=sideLbl(760,520,'LENS',popS(t,k.n21+0.35)*(1-A(t,k.n30-0.5,k.n30-0.2)),'#fff','#0D1730',true);
      if(lid>0.5) over+=sideLbl(790,90,'EYELID',popS(t,k.n21e+0.3)*(1-A(t,k.n30-0.5,k.n30-0.2)),'#F2C6A0','#2a2018',true); }
    // hotel-style checklist: WARM / WET / NO AIR
    if(t>=k.n31-0.1){ const items=[['WARM',k.n31+0.05],['WET',k.n31+0.55],['NO AIR',k.n31+1.15]];
      items.forEach(([tx,ts],i)=>{ const kk=popS(t,ts)*(1-A(t,k.morn-0.35,k.morn-0.1)); if(kk>0.01) over+=`<g transform="translate(395,${200+i*62}) scale(${kk})"><rect x="0" y="-24" width="190" height="48" rx="14" fill="#fff" stroke="#2a2018" stroke-width="4"/><text x="16" y="9" font-size="24" font-weight="900" fill="#2a2018">${tx}</text></g>`+check(560,200+i*62,kk); }); }
    if(t>=k.n31e+0.2){ const kk=popS(t,k.n31e+0.25)*(1-A(t,k.morn-0.35,k.morn-0.1)); over+=`<g transform="translate(880,500) scale(${kk}) rotate(${4+Math.sin(T*6)*3})"><path d="M-40,40 L-40,70 M40,40 L40,70" stroke="#8A5A34" stroke-width="6"/><rect x="-130" y="-42" width="260" height="84" rx="10" fill="#FFF3C4" stroke="${OL}" stroke-width="4"/><text y="-6" text-anchor="middle" font-size="24" font-weight="900" fill="#2a2018">NEW HOME.</text><text y="26" text-anchor="middle" font-size="24" font-weight="900" fill="#E5383B">NO RENT.</text></g>`; }
    const air=mix(1,mix(0.6,0.22,lid),lens>0.5?1:lens*2);
    over+=eyeAir(1,air,t<k.n30?(air>0.5?'AIR: OK':'AIR: LOW'):'GUESTS: '+(t<k.n31?'1, 2, 3...':'MANY'),t<k.n30?'#F6C945':'#FF6B5E');
    if(t>k.morn-0.1) over+=`<rect width="1080" height="608" fill="#fff" opacity="${A(t,k.morn-0.1,k.morn)}"/>`;
    return {panel,over,shake,scr}; }
  // ---- MORNING (ceiling cam) ----
  NS.glasses=true; NS.bottle=true; NS.caseX=866; NS.caseY=234; NS.caseSt={dry:1,web:1};
  const sun=E(t,k.morn,k.morn+1.4), ring=t>k.n32+0.35&&t<k.red-0.2;
  const wide=[0.95,700,250], face=[2.05,HX-6,HEADY-10], faceB=[2.2,HX-8,HEADY-14];
  const cv=camK(t,[[k.morn,wide],[k.red-0.45,wide],[k.red+0.15,face],[k.fz,faceB]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
  const ho=heroMorning(t);
  const clk=t<k.n32+0.3?['2:09','3:40','5:12','6:45','7:30'][Math.min(4,Math.floor(A(t,k.morn,k.n32+0.3)*4.99))]:'7:30';
  panel=bedroom({night:1-sun,sun,lamp:0,clock:clk,ring})+person(ho,HERO)+lightLayer(1-sun,sun,0);
  if(t>=k.h21-0.1){ let r=''; for(let i=0;i<8;i++){ const a=-0.6+i*0.17; r+=`<path d="M${HX},${HEADY-20} L${HX+Math.cos(a)*-600},${HEADY-20+Math.sin(a)*-600}" stroke="#FFF2B0" stroke-width="${10+6*Math.sin(T*9+i)}" opacity=".25"/>`; } panel=panel+r; }
  over+=`<rect width="1080" height="608" fill="#fff" opacity="${1-A(t,k.morn,k.morn+0.22)}"/>`;
  if(t<k.red+0.1){ over+=timeTag(900,70,clk+' AM',popS(t,k.morn+0.1)*(1-A(t,k.red-0.2,k.red+0.1)),'NEXT MORNING'); }
  if(ring) over+=badge(SX(935),SY(190)-60,'BZZZ!',{sc:popS(t,k.n32+0.4),fs:24,bg:'#fff',rot:Math.sin(T*30)*5});
  if(t>=k.red) over+=sideLbl(SX(HX)+150,SY(HEADY-40),'RED EYE',popS(t,k.red+0.05)*(1-A(t,k.h20-0.2,k.h20)),'#E5383B','#fff',true);
  if(t>=k.h20) over+=starburst(SX(HX)+200,SY(HEADY-60),popS(t,k.h20,0.2)*(1-A(t,k.h21-0.3,k.h21-0.05)),'OW!');
  if(t>=k.h21) over+=sideLbl(SX(HX)+150,SY(HEADY-90),'LIGHT: TOO BRIGHT',popS(t,k.h21+0.1),'#F6C945','#2a2018',true);
  over+=eyeAir(1,0.4,t<k.red?'GUESTS: STILL HERE':'EYE: RED, SORE','#FF6B5E');
  if(t>=k.h20&&t<k.h20+0.5) shake=1.2;
  return {panel,over,shake,scr}; }
// ================= PAUSE DIAGRAM =================
function eyeIcon(x,y,sc,red,k=1){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${sc*k})"><path d="M-26,0 Q0,-24 26,0 Q0,24 -26,0Z" fill="${red?'#F7B0AA':'#fff'}" stroke="#fff" stroke-width="3"/><circle r="10" fill="#6B3E26"/><circle r="4.5" fill="#111"/>${red?`<path d="M-20,-2 l7,2 l4,-4 M20,2 l-7,-1 l-3,4" stroke="#D93A3A" stroke-width="2" fill="none"/>`:''}</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), c=P_('m1.2'), rw=P_('m1.3'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lk=0;
  if(t<c){ // infection risk: 1 vs 6-8
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#1F2A44" stroke="#fff" stroke-width="4"/>`;
    s+=badge(710,140,'EYE INFECTION RISK',{sc:popS(t,a+0.2),fs:24,bg:'#fff'});
    s+=`<path d="M420,470 L1010,470" stroke="#fff" stroke-width="4"/>`;
    // left column: lenses out at night
    s+=eyeIcon(560,432,1.25,true,popS(t,a+0.5))+badge(560,370,'1x',{sc:popS(t,a+0.7),fs:34,bg:'#3FB27F',fg:'#fff'});
    s+=`<text x="560" y="508" text-anchor="middle" font-size="21" font-weight="800" fill="#7CF0A0" opacity="${A(t,a+0.4,a+0.7)}">LENSES OUT</text><text x="560" y="530" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" opacity="${A(t,a+0.4,a+0.7)}">AT NIGHT</text>`;
    // right column: slept in lenses: eyes stack up one by one (6..8)
    const n=Math.min(8,Math.floor(L(t,a+1.4,a+3.6)*8.99));
    for(let i=0;i<n;i++) s+=eyeIcon(860,436-i*33,1.2,true,popS(t,a+1.4+i*0.27,0.2));
    s+=`<text x="860" y="508" text-anchor="middle" font-size="21" font-weight="800" fill="#FF6B5E" opacity="${A(t,a+1.2,a+1.5)}">SLEPT IN</text><text x="860" y="530" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" opacity="${A(t,a+1.2,a+1.5)}">LENSES</text>`;
    if(n>=6) s+=badge(985,230,'6-8x',{sc:popS(t,a+1.4+5*0.27),fs:40,bg:'#E5383B',fg:'#fff',rot:-6});
    label='EYE DOCTORS SAY'; lk=popS(t,a); }
  else { // the germs don't pay rent
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#16203A" stroke="#fff" stroke-width="4"/>`;
    // a big eye as a 'beach' with germs on deck chairs
    s+=`<path d="M420,420 Q620,250 820,420 Q620,520 420,420Z" fill="#fff" stroke="#fff" stroke-width="4"/><circle cx="620" cy="410" r="62" fill="#8A5A34"/><circle cx="620" cy="410" r="26" fill="#111"/><circle cx="620" cy="410" r="84" fill="none" stroke="#7FD8FF" stroke-width="6" opacity=".8"/>`;
    [[520,360,0],[620,320,1],[720,360,2]].forEach(([x,y,i])=>{ const kk=popS(t,c+0.15+i*0.15); if(kk<0.01) return; s+=`<g transform="translate(${x},${y}) scale(${kk})"><path d="M-30,20 L30,20 L22,-6 L-22,-6Z" fill="${['#FF6B8A','#5EC8FF','#F6C945'][i]}" stroke="${OL}" stroke-width="3"/>${germ(0,-8,22,{c:i,seed:i+3,shades:1})}</g>`; });
    // the invoice
    const ik=popS(t,c+0.5); s+=`<g transform="translate(925,290) scale(${ik}) rotate(5)"><rect x="-100" y="-120" width="200" height="240" rx="10" fill="#FFFDF8" stroke="${OL}" stroke-width="4"/><text y="-82" text-anchor="middle" font-size="24" font-weight="900" fill="#2a2018">RENT</text><text x="-80" y="-40" font-size="18" font-weight="800" fill="#2a2018">TENANTS: 400</text><text x="-80" y="-8" font-size="18" font-weight="800" fill="#2a2018">PAID: $0</text><text x="-80" y="24" font-size="18" font-weight="800" fill="#2a2018">LEAVING: NO</text></g>`;
    s+=`<g transform="translate(925,370) scale(${popS(t,P_('m1.2')+1.2,0.25)}) rotate(-12)"><rect x="-96" y="-28" width="192" height="56" rx="8" fill="none" stroke="#E5383B" stroke-width="6"/><text y="11" text-anchor="middle" font-size="30" font-weight="900" fill="#E5383B">UNPAID</text></g>`;
    label='MEANWHILE, ON YOUR EYE'; lk=popS(t,c); lcol='#fff'; }
  s+=badge(710,52,label,{sc:lk,fs:28,bg:lcol,fg:'#2a2018'});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ================= RIGHT MOVE =================
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="330" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function goodT(){ const G0=CLIP('n4').start; return {G0, out:P_('n4.0'), outE:PE('n4.0'), sol:P_('n4.1'), solE:PE('n4.1'), gl:P_('h3.0'), gn:P_('h3.1'), gnE:PE('h3.1')}; }
const L2W=(lx,ly)=>[HX+lx*HS,HY+ly*HS], W2L=(wx,wy)=>[(wx-HX)/HS,(wy-HY)/HS];
function goodState(t){ const q=goodT(); let o=heroO({face:'happy',tilt:0}); let mid=blanket();
  const CASE=[866,234], BOT=[864,178], GL=[864,124], LAMP=[864,276];
  const caseL=W2L(...CASE), botL=W2L(...BOT), glL=W2L(...GL), lampL=W2L(...LAMP);
  // timeline
  const t1=q.out-0.25, t2=q.out+0.15, t3=q.out+0.45, t4=q.out+0.85, t5=q.out+1.2, t6=q.out+1.55;
  const s1=q.sol+0.15, s2=q.sol+0.5, s3=q.sol+1.2, s4=q.sol+1.5, s5=q.solE+0.1, g1=q.gl-0.45, g2=q.gl+0.1, g3=q.gl+0.5, l1=q.gnE+0.35, l2=q.gnE+0.75;
  o.armL=aL(-60,-56);
  const eyeR=[28,-232], eyeL=[-14,-234], overCase=[caseL[0]-4,caseL[1]-34];
  const RK=[[q.G0,[60,-56]],[t1,[60,-56]],[t2,[44,-190]],[t3,eyeR],[t3+0.12,eyeR],[t4,caseL],[t4+0.1,caseL],[t5,eyeL],[t5+0.12,eyeL],[t6,caseL],
            [s1-0.15,caseL],[s1+0.2,botL],[s2,overCase],[s3,overCase],[s3+0.3,botL],[s4,caseL],[s5,caseL],
            [g1,glL],[g2,[8,-246]],[g3,[62,-50]],[l1-0.3,[62,-50]],[l1,lampL],[l2,[60,-56]]];
  const rp=kpath(t,RK);
  const nearFace=(t>t2-0.05&&t<t4-0.15)||(t>t4+0.25&&t<t6-0.15)||(t>g1+0.2&&t<g3-0.1);
  o.armR=aR(rp[0],rp[1],nearFace?1:-1);
  NS.caseX=CASE[0]; NS.caseY=CASE[1];
  const st={fill:t<s2+0.1?0:A(t,s2+0.1,s3), caps:t<s4?0:A(t,s4,s5), lensIn:(t>t4-0.05?1:0)+(t>t6-0.05?1:0)};
  NS.caseSt=st;
  NS.bottle=!(t>s1+0.2&&t<s3+0.3); NS.glasses=!(t>g1);
  const holdR=(hx,hy)=>{ let s='';
    if(t>s1+0.2&&t<s3+0.3){ const tip=A(t,s2-0.1,s2+0.15)*(1-A(t,s3-0.1,s3+0.1)); s+=`<g transform="translate(${hx},${hy}) rotate(${-120*tip})">`+bottleSvg(0,-6,0.9/HS)+`</g>`;
      if(tip>0.8){ for(let i=0;i<5;i++){ const p=((T*3+i/5)%1); s+=`<circle cx="${hx+8-p*6}" cy="${hy+10+p*26}" r="${3.5-p}" fill="#9FD9F5" stroke="#5FB6E0" stroke-width="1"/>`; } } }
    if(t>g1&&t<g2) s+=glassesSvg(hx,hy-6,0.75/HS,-20);
    if((t>t3-0.05&&t<t4-0.05)||(t>t5-0.05&&t<t6-0.05)) s+=`<circle cx="${hx-2}" cy="${hy-12}" r="6" fill="#DDF5FF" stroke="#5FB6E0" stroke-width="2.5"/>`;
    return s; };
  o.holdR=holdR;
  // face
  if(t<q.out) o.face='neutral'; else if(t<q.gl) o.face=(t>t3-0.1&&t<t3+0.25)||(t>t5-0.1&&t<t5+0.25)?'bored':'neutral';
  else if(t<q.gn) o.face='happy'; else o.face='grin';
  if(t>t3-0.1&&t<t3+0.25) o.winkL=false;
  mid+=glassesOn(A(t,g2-0.1,g2+0.15)*(1-A(t,l2+0.2,l2+0.6)));
  if(t>l2+0.4){ o.blink=1; o.face='happy'; o.tilt=-4*A(t,l2+0.4,l2+0.8); }
  o.mid=mid; o.lookX=(t>s1&&t<s4+0.2)?5:0; o.lookY=(t>s1&&t<s5)?6:0;
  return {o,lamp:t<l1?1:1-A(t,l1,l1+0.12),t:{t1,t2,t3,t4,t5,t6,s1,s2,s3,s4,s5,g1,g2,l1,l2}}; }
function goodPath(t){ let panel='', over='', shake=0; const q=goodT();
  const st=goodState(t); const T_=st.t;
  const wide=[1.0,720,240], mid=[1.55,760,190], mid2=[1.6,765,185], endw=[1.2,730,220];
  const cv=camK(t,[[q.G0,wide],[q.out-0.3,mid],[T_.s5,mid2],[T_.l1,mid2],[T_.l2+0.6,endw]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
  panel=bedroom({night:1,lamp:st.lamp,clock:'10:52'})+person(st.o,HERO)+lightLayer(1,0,st.lamp);
  // a germ shows up on the nightstand, too late: the case is closed
  if(t>T_.s5+0.1){ const gk=popS(t,T_.s5+0.15); panel+=`<g transform="translate(${915},${222}) scale(${gk})">${germ(0,0,13,{c:1,seed:9,sad:t>T_.s5+0.7})}</g>`; }
  // overlays
  over+=checklist(24,124,0.72*popS(t,q.out-0.1),[['LENSES OUT',popS(t,T_.t6)],['FRESH SOLUTION',popS(t,T_.s3)],['CASE CLOSED',popS(t,T_.s5)],['GLASSES ON',popS(t,T_.g2)]]);
  over+=eyeAir(1,1,t<T_.s5+0.3?'AIR: OK':'GUESTS: 0','#7CF0A0');
  if(t>=T_.t4-0.2&&t<T_.t4+0.6) over+=badge(SX(866)+70,SY(234)+50,'PLOP',{sc:popS(t,T_.t4-0.15),fs:20,bg:'#fff',rot:-5});
  if(t>=T_.s4&&t<T_.s5+0.8) over+=badge(SX(866)+40,SY(234)+60,'CLICK. CLICK.',{sc:popS(t,T_.s4+0.1),fs:20,bg:'#fff',rot:4});
  if(t>=T_.s5+0.6&&t<T_.l1) over+=badge(SX(915),SY(222)-50,'CLOSED?!',{sc:popS(t,T_.s5+0.65),fs:20,bg:'#B88AF0',fg:'#fff',rot:-4});
  if(t>=T_.l1-0.05) over+=badge(SX(864),SY(276)+60,'CLICK',{sc:popS(t,T_.l1)*(1-A(t,T_.l1+0.5,T_.l1+0.8)),fs:22,bg:'#fff'});
  if(t>T_.l2+0.5) over+=badge(SX(HX)+150,SY(HEADY)-40,'z z z',{sc:popS(t,T_.l2+0.55),fs:24,bg:'#fff',rot:-6});
  return {panel,over,shake}; }
// ================= PUNCHLINE: EYE-BNB reviews =================
function stars(x,y,n,sz,k){ let s=''; for(let i=0;i<5;i++){ const kk=popS(k,i*0.12,0.25); if(kk<0.01) continue; s+=`<g transform="translate(${x+i*sz*1.15},${y}) scale(${kk})"><path d="${[0,1,2,3,4,5,6,7,8,9].map(j=>{const a=-Math.PI/2+j*Math.PI/5, r=j%2?sz*0.22:sz*0.5; return (j?'L':'M')+(Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1);}).join('')}Z" fill="#F6C945" stroke="#2a2018" stroke-width="2.5"/></g>`; } return s; }
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m22=P_('m2.2'), m22e=PE('m2.2'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="url(#appBg)"/>`;
  for(let i=0;i<10;i++) s+=`<circle cx="${380+hsh(i)*700}" cy="${(hsh(i+4)*700+T*20)%660-30}" r="${10+hsh(i+2)*30}" fill="#fff" opacity=".18"/>`;
  // app card
  const ck=popS(t,st+0.05); s+=`<g transform="translate(710,304) scale(${ck}) translate(-710,-304)">`;
  s+=`<rect x="380" y="18" width="660" height="572" rx="26" fill="#fff" stroke="#2a2018" stroke-width="5"/>`;
  s+=`<rect x="380" y="18" width="660" height="64" rx="26" fill="#FF5A79"/><rect x="380" y="56" width="660" height="26" fill="#FF5A79"/><text x="410" y="62" font-size="32" font-weight="900" fill="#fff">eye·bnb</text><text x="1012" y="62" text-anchor="end" font-size="20" font-weight="800" fill="#fff">♡ SAVED</text>`;
  // listing photo: a cozy eye
  s+=`<clipPath id="phC"><rect x="404" y="100" width="250" height="180" rx="16"/></clipPath><g clip-path="url(#phC)"><rect x="404" y="100" width="250" height="180" fill="#F2C6A0"/><path d="M420,190 Q529,110 638,190 Q529,262 420,190Z" fill="#F7C9C4" stroke="${OL}" stroke-width="4"/><circle cx="529" cy="190" r="44" fill="#8A5A34"/><circle cx="529" cy="190" r="18" fill="#111"/><circle cx="529" cy="190" r="56" fill="none" stroke="#7FD8FF" stroke-width="5"/>${germ(470,160,12,{c:0,seed:1,hat:1})}${germ(590,214,11,{c:1,seed:2,hat:1})}${germ(560,150,10,{c:2,seed:3,hat:1})}</g>`;
  s+=`<text x="676" y="128" font-size="28" font-weight="900" fill="#2a2018">COZY EYE</text><text x="676" y="158" font-size="20" font-weight="700" fill="#6b6370">1 night · owner asleep</text>`;
  s+=stars(692,196,5,30,t-m20-0.9); s+=`<text x="868" y="206" font-size="28" font-weight="900" fill="#2a2018" opacity="${A(t,m20+1.4,m20+1.6)}">5.0</text>`;
  const am=[['WARM',0],['WET',1],['NO AIR',2],['DARK',3]]; am.forEach(([a_,i])=>{ const kk=popS(t,st+0.5+i*0.15); if(kk<0.01) return; const ax=[676,800,676,836][i], ay=[232,232,272,272][i]; s+=`<g transform="translate(${ax},${ay}) scale(${kk})"><rect x="0" y="0" width="${a_.length*15+54}" height="36" rx="12" fill="#F1ECE6"/><text x="12" y="25" font-size="19" font-weight="800" fill="#2a2018">✓ ${a_}</text></g>`; });
  // reviews slide in
  const reviews=[["GARY G.","“Stayed all night. Brought 400 friends.”",0],["THE GERMSONS","“Owner never woke up. 10/10!”",1]];
  reviews.forEach(([nm,tx,i])=>{ const rs=m22-0.2+i*0.45; if(t<rs) return; const kx=(1-E(t,rs,rs+0.35))*600; const y=318+i*126;
    s+=`<g transform="translate(${kx},0)"><rect x="404" y="${y}" width="612" height="110" rx="18" fill="#FFF7EC" stroke="#2a2018" stroke-width="3"/>${germ(456,y+55,30,{c:i+3,seed:i+5,hat:i==1})}<text x="504" y="${y+38}" font-size="22" font-weight="900" fill="#2a2018">${nm}</text>${stars(880,y+30,5,22,t-rs-0.2)}<text x="504" y="${y+82}" font-size="22" font-weight="700" fill="#3a3046">${tx}</text></g>`; });
  s+=`</g>`;
  if(t>=m22e-0.45){ const k=popS(t,m22e-0.4,0.25); s+=`<g transform="translate(720,410) scale(${k}) rotate(-8)"><rect x="-245" y="-46" width="490" height="92" rx="16" fill="none" stroke="#E5383B" stroke-width="8"/><text y="18" text-anchor="middle" font-size="44" font-weight="900" fill="#E5383B">VERIFIED: GERMS</text></g>`; }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='out') s=`<path d="M-30,-6 Q-6,-30 18,-6 Q-6,18 -30,-6Z" fill="#fff"/><circle cx="-6" cy="-6" r="7" fill="#6B3E26"/><path d="M8,6 L22,26" stroke="#fff" stroke-width="4" stroke-dasharray="4 4"/><circle cx="26" cy="30" r="8" fill="#DDF5FF" stroke="#5FB6E0" stroke-width="3"/><path d="M-34,24 L-14,24" stroke="#fff" stroke-width="5"/><text x="-24" y="18" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">z</text>`;
  if(kind==='doc') s=`<path d="M-30,-4 Q-4,-28 22,-4 Q-4,20 -30,-4Z" fill="#F7B0AA" stroke="#fff" stroke-width="3"/><circle cx="-4" cy="-4" r="7" fill="#6B3E26"/><rect x="14" y="8" width="26" height="26" rx="5" fill="#fff"/><path d="M27,13 L27,29 M19,21 L35,21" stroke="#E5383B" stroke-width="5"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), e=PE('m3.1');
  over+=badge(710,52,'LENS SAFETY',{sc:popS(t,q),fs:28,bg:'#2F6B8E',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.04+0.02*Math.sin(T*6):1); const fs=26; const y0=small?-18:(lines.length==1?8:-8);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-78" width="660" height="156" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.5)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}${small?`<text x="50" y="${y0+lines.length*(fs+8)+6}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".85">${small}</text>`:''}</g>`; };
  over+=tile(705,200,q+0.05,'out',['TAKE YOUR LENSES OUT','BEFORE YOU SLEEP'],'(unless your eye doctor says yours are OK)','#3E6FC0',t<p1);
  over+=tile(705,400,p1,'doc',['RED EYE OR PAIN?','LENSES OUT, SEE AN EYE DOCTOR'],null,'#C8453A',t>=p1&&t<e+0.2);
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), N4=CLIP('n4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  for(const kk in NS) delete NS[kk];
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; scr=b.scr; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.2) over+=badge(640,548-60,'BAD IDEA',{sc:popS(t,fz+0.25),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; scr=b.scr; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), rw=P_('m1.3');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'serious':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=sq&&t<rw){ o.emo='curious'; o.smile=t>PE('m1.2')-0.5; o.wink=t>PE('m1.2')-0.35&&t<PE('m1.2')+0.2; }
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,0.3,Math.pow(kk,0.8));
    const keep=T; T=back; for(const z in NS) delete NS[z]; const b=badPath(back); T=keep;
    panel=b.panel; scr=b.scr; cam=CAM; gray=kk<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=P_('h3.1')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m22e=PE('m2.2');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.3&&t<m21) { f.armR=[120,-10]; f.handR='point'; f.smile=true; }
    if(t>=m21&&t<m22e) { f.emo='curious'; }
    if(t>=m22e+0.4) f.smile=true;
    f.wink=t>m22e-0.1&&t<m22e+0.55; if(f.wink) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; for(const z in NS) delete NS[z]; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Your pillow can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="skinG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D2B0"/><stop offset="1" stop-color="#E9B48E"/></linearGradient>
<linearGradient id="lidG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDBE98"/><stop offset="1" stop-color="#F4CBA6"/></linearGradient>
<radialGradient id="irisG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3A2214"/><stop offset=".45" stop-color="#7A4A26"/><stop offset=".85" stop-color="#9A6234"/><stop offset="1" stop-color="#5A341A"/></radialGradient>
<radialGradient id="lampG"><stop offset="0" stop-color="#FFD98A" stop-opacity=".55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
<linearGradient id="appBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD1DE"/><stop offset="1" stop-color="#FF9FB9"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU SLEEP IN</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">YOUR CONTACT LENSES?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
