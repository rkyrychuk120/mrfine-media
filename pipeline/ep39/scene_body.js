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
// ---------- ep39: a heater on an extension cord, cord under the rug (X-ray rug, cord with a face, melting lullaby, support-group punchline) ----------
const HERO={skin:'#E2AC86',hair:'#5A3324',top:'#E58FA8',pants:'#6C5A9C',shoe:'#F4F1EC',hairStyle:'wavy',pj:'#F7C6D4'};
const HS=0.85, FY=560, WB=500;                 // hero scale, hero feet line, wall base
const OX=400, OY=452;                          // wall outlet
const HTX=660, HBY=528;                        // heater (bad path) x, base y
const JX=560, JY=548;                          // cord junction on the floor
const BX0=760, BX1=1130, BTOP=404;             // bed
const f1=v=>(+v).toFixed(1);
function wordT(n,w,k=0){ // start/end of the k-th caption word that matches w inside clip n
  const c=CLIP(n); let i=0; for(const cap of TL.caps){ if(cap.start<c.start-0.01||cap.start>c.start+c.dur+0.01) continue; for(const x of cap.words){ if(x[0].toLowerCase().replace(/[^a-z']/g,'')===w){ if(i===k) return [x[1],x[2]]; i++; } } } return [c.start,c.start]; }
function kt(){ if(KT.ok) return KT; const k={ok:1};
  Object.assign(k,{h10:P_('h1.0'),h10e:PE('h1.0'),h11:P_('h1.1'),h11e:PE('h1.1'),n10:P_('n1.0'),n10e:PE('n1.0'),h20:P_('h2.0'),h20e:PE('h2.0'),h21:P_('h2.1'),h21e:PE('h2.1'),
    n20:P_('n2.0'),n20e:PE('n2.0'),n30:P_('n3.0'),n30e:PE('n3.0'),h30:P_('h3.0'),h30e:PE('h3.0'),h3c:CLIP('h3').start});
  k.click=wordT('h1','cord')[1]-0.06; k.easy=wordT('h1','easy')[0]; k.drop=k.easy+0.05;
  k.rug0=k.h20-0.15; k.rug1=k.h20e+0.05; k.xr=wordT('h2','so')[0]-0.1; k.knob0=k.h21+0.15; k.knob1=k.h21e-0.1;
  k.c1a=k.h21e+0.12; k.c1b=k.n20-0.08; k.sleep=(k.c1a+k.c1b)/2;
  k.c2a=k.n20e+0.1; k.c2b=k.n30-0.08; k.late=(k.c2a+k.c2b)/2;
  k.soft=wordT('n3','soft')[0]; k.smell=wordT('n3','something')[0]; k.cat=wordT('n3','smells')[0]+0.1;
  k.sit0=k.h3c+0.05; k.sit1=k.h3c+0.95; k.toast=wordT('h3','burnt')[0]; k.fz=k.h30e+0.36;
  Object.assign(KT,k); return KT; }
// ================= ROOM =================
let NIGHT=0, FROST=0.6, CLK=22.0, WARMR=0;
function windowW(x,y,w,h){ let s=`<rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="6" fill="#EDE6DA" stroke="${OL}" stroke-width="4"/>`;
  s+=`<clipPath id="winc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#winc)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1B2A4A"/>`;
  for(let i=0;i<18;i++) s+=`<circle cx="${f1(x+hsh(i)*w)}" cy="${f1(y+hsh(i+40)*h*0.6)}" r="${f1(1+hsh(i+9)*1.6)}" fill="#fff" opacity="${f1(0.4+0.6*Math.abs(Math.sin(TREAL*1.3+i)))}"/>`;
  s+=`<circle cx="${x+w*0.74}" cy="${y+h*0.24}" r="24" fill="#FFF3C9"/><circle cx="${x+w*0.74-9}" cy="${y+h*0.24-5}" r="22" fill="#1B2A4A" opacity=".0"/>`;
  // snowy roofs
  s+=`<path d="M${x-10},${y+h} L${x-10},${y+h*0.66} L${x+50},${y+h*0.52} L${x+110},${y+h*0.66} L${x+110},${y+h} Z" fill="#2E3A5C"/><path d="M${x-10},${y+h*0.66} L${x+50},${y+h*0.52} L${x+110},${y+h*0.66}" stroke="#E8F0F8" stroke-width="7" fill="none"/><rect x="${x+20}" y="${y+h*0.72}" width="16" height="18" fill="#FFD98A"/><rect x="${x+66}" y="${y+h*0.72}" width="16" height="18" fill="#FFD98A" opacity=".6"/>`;
  s+=`<path d="M${x+100},${y+h} L${x+100},${y+h*0.74} L${x+w+10},${y+h*0.6} L${x+w+10},${y+h} Z" fill="#253152"/><path d="M${x+100},${y+h*0.74} L${x+w+10},${y+h*0.6}" stroke="#E8F0F8" stroke-width="7"/>`;
  for(let i=0;i<14;i++){ const p=((TREAL*0.08+hsh(i+3))%1); s+=`<circle cx="${f1(x+hsh(i+7)*w+Math.sin(TREAL+i)*6)}" cy="${f1(y+p*h)}" r="2.6" fill="#fff" opacity=".8"/>`; }
  // frost in the corners (melts with WARMR)
  const fr=FROST*(1-WARMR); if(fr>0.02){ s+=`<path d="M${x},${y} L${x+70*fr},${y} Q${x+30*fr},${y+20*fr} ${x},${y+70*fr}Z" fill="#E8F4FF" opacity=".75"/><path d="M${x+w},${y+h} L${x+w-90*fr},${y+h} Q${x+w-30*fr},${y+h-30*fr} ${x+w},${y+h-90*fr}Z" fill="#E8F4FF" opacity=".75"/><path d="M${x},${y+h} L${x+60*fr},${y+h} Q${x+20*fr},${y+h-20*fr} ${x},${y+h-60*fr}Z" fill="#E8F4FF" opacity=".6"/>`; }
  s+=`</g><path d="M${x+w/2},${y} L${x+w/2},${y+h} M${x},${y+h/2} L${x+w},${y+h/2}" stroke="#EDE6DA" stroke-width="8"/>`;
  // curtains tied back
  s+=`<path d="M${x-40},${y-30} Q${x-6},${y+h*0.5} ${x-30},${y+h+40} L${x-70},${y+h+40} Q${x-50},${y+h*0.5} ${x-70},${y-30}Z" fill="#C9705A" stroke="${OL}" stroke-width="4"/><path d="M${x+w+40},${y-30} Q${x+w+6},${y+h*0.5} ${x+w+30},${y+h+40} L${x+w+70},${y+h+40} Q${x+w+50},${y+h*0.5} ${x+w+70},${y-30}Z" fill="#C9705A" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${x-90}" y="${y-40}" width="${w+180}" height="12" rx="6" fill="#7A5230" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function clockW(x,y){ const hA=(CLK%12)*30, mA=(CLK%1)*360; return `<g transform="translate(${x},${y})"><circle r="32" fill="#F4F1EC" stroke="${OL}" stroke-width="5"/>${[0,1,2,3].map(k=>`<path d="M0,-26 L0,-20" stroke="${OL}" stroke-width="4" transform="rotate(${k*90})"/>`).join('')}<path d="M0,0 L0,-15" stroke="${OL}" stroke-width="5" stroke-linecap="round" transform="rotate(${f1(hA)})"/><path d="M0,0 L0,-23" stroke="${OL}" stroke-width="3.5" stroke-linecap="round" transform="rotate(${f1(mA)})"/><circle r="4" fill="${OL}"/></g>`; }
function fairy(x0,x1,y){ let s=`<path d="M${x0},${y}`; for(let x=x0;x<=x1;x+=60) s+=` Q${x+30},${y+26} ${x+60},${y}`; s+=`" stroke="#2a2730" stroke-width="2.5" fill="none"/>`;
  const cols=['#FFD166','#EF476F','#7FD8FF','#9BE564']; for(let x=x0+30,i=0;x<x1;x+=30,i++){ const yy=y+(i%2?13:20); const on=0.5+0.5*Math.sin(TREAL*2.2+i*1.7); s+=`<circle cx="${x}" cy="${yy}" r="${f1(9+on*6)}" fill="${cols[i%4]}" opacity="${f1(0.18*on)}"/><circle cx="${x}" cy="${yy}" r="5" fill="${cols[i%4]}" stroke="${OL}" stroke-width="1.5" opacity="${f1(0.6+0.4*on)}"/>`; }
  return s; }
function room(){ let s='';
  // wall
  s+=`<rect x="-600" y="-500" width="2400" height="${WB+500}" fill="#3F5D7A"/>`;
  for(let x=-580;x<1800;x+=56) s+=`<path d="M${x},-500 L${x},${WB-90}" stroke="#46668A" stroke-width="18" opacity=".55"/>`;
  for(let x=-560,i=0;x<1800;x+=56,i++) for(let y=-460+(i%2)*40;y<WB-110;y+=80) s+=`<circle cx="${x+28}" cy="${y}" r="4" fill="#5C7EA3" opacity=".6"/>`;
  s+=`<rect x="-600" y="${WB-90}" width="2400" height="90" fill="#2E4760"/><rect x="-600" y="${WB-96}" width="2400" height="10" fill="#EDE6DA" stroke="${OL}" stroke-width="2"/><rect x="-600" y="${WB-10}" width="2400" height="12" fill="#EDE6DA" stroke="${OL}" stroke-width="2"/>`;
  s+=fairy(-200,1300,-20);
  s+=windowW(500,90,200,230);
  s+=clockW(330,150);
  // poster + shelf with books (left part of the room)
  s+=`<g transform="translate(130,130) rotate(-3)"><rect width="120" height="160" fill="#F6C945" stroke="${OL}" stroke-width="4"/><circle cx="60" cy="62" r="34" fill="#E5484D" stroke="${OL}" stroke-width="3"/><path d="M38,62 L82,62 M60,40 L60,84" stroke="#fff" stroke-width="6"/><text x="60" y="130" text-anchor="middle" font-size="17" font-weight="900" fill="#2a2018">STAY COSY</text></g>`;
  s+=`<rect x="-40" y="330" width="220" height="12" fill="#7A5230" stroke="${OL}" stroke-width="3"/>`;
  ['#E5484D','#3E6FC0','#F6C945','#3FB27F','#8E5BC2'].forEach((c,i)=>s+=`<rect x="${-30+i*20}" y="${288+(i%2)*6}" width="18" height="${42-(i%2)*6}" fill="${c}" stroke="${OL}" stroke-width="2.5"/>`);
  s+=`<g transform="translate(140,330)"><rect x="-16" y="-30" width="32" height="30" rx="5" fill="#C9734A" stroke="${OL}" stroke-width="3"/>${[-16,0,16].map((dx,i)=>`<path d="M0,-30 Q${dx},-58 ${dx*1.5},-${62+i%2*10}" stroke="#4E9A5A" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  // floor (wood planks in perspective)
  s+=`<rect x="-600" y="${WB}" width="2400" height="400" fill="#A87B57"/>`;
  for(const y of [512,528,548,574,606,646]) s+=`<path d="M-600,${y} L1800,${y}" stroke="#946A48" stroke-width="2.5"/>`;
  for(let x=-560;x<1800;x+=110) s+=`<path d="M${x},${WB} L${f1(540+(x-540)*1.9)},700" stroke="#946A48" stroke-width="2"/>`;
  // wall outlet
  s+=`<g transform="translate(${OX},${OY})"><rect x="-20" y="-28" width="40" height="56" rx="7" fill="#F4F1EC" stroke="${OL}" stroke-width="3.5"/><rect x="-7" y="-16" width="4" height="10" rx="1" fill="${OL}"/><rect x="3" y="-16" width="4" height="10" rx="1" fill="${OL}"/><rect x="-7" y="8" width="4" height="10" rx="1" fill="${OL}"/><rect x="3" y="8" width="4" height="10" rx="1" fill="${OL}"/></g>`;
  return s; }
// dresser with lamp at the far left
function dresser(){ return `<g transform="translate(40,${WB+8})"><rect x="-90" y="-120" width="180" height="120" rx="6" fill="#B07A4A" stroke="${OL}" stroke-width="4"/><path d="M-80,-80 L80,-80 M-80,-40 L80,-40" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-100" r="5" fill="${OL}"/><circle cx="0" cy="-60" r="5" fill="${OL}"/><circle cx="0" cy="-20" r="5" fill="${OL}"/>
  <path d="M40,-120 L36,-160 L52,-160 L48,-120Z" fill="#5EA9A0" stroke="${OL}" stroke-width="3"/><path d="M22,-160 L66,-160 L58,-194 L30,-194Z" fill="#FFF3D1" stroke="${OL}" stroke-width="3"/><rect x="-60" y="-140" width="50" height="20" rx="4" fill="#3E6FC0" stroke="${OL}" stroke-width="3"/></g>`; }
// bed seen from the side: head on the right
function bedBack(){ return `<rect x="${BX1-50}" y="${BTOP-170}" width="40" height="${FY-BTOP+170-14}" rx="10" fill="#7A5230" stroke="${OL}" stroke-width="4"/><rect x="${BX0-20}" y="${BTOP-60}" width="30" height="${FY-BTOP+60-14}" rx="8" fill="#7A5230" stroke="${OL}" stroke-width="4"/>
  <rect x="${BX0}" y="${BTOP}" width="${BX1-BX0-40}" height="56" rx="16" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/><rect x="${BX0}" y="${BTOP+50}" width="${BX1-BX0-40}" height="40" fill="#8A6248" stroke="${OL}" stroke-width="3.5"/><path d="M${BX0+10},${BTOP+90} L${BX0+10},${FY-12} M${BX1-60},${BTOP+90} L${BX1-60},${FY-12}" stroke="#5E3E22" stroke-width="12"/>
  <ellipse cx="${BX1-110}" cy="${BTOP-16}" rx="64" ry="26" fill="#FFF8EA" stroke="${OL}" stroke-width="4"/>`; }
function blanket(k){ // k 1 = lying (to the chest), 0 = sitting (lap)
  const x1=mix(910,880,1-k), top=BTOP-mix(30,40,k);
  return `<path d="M${BX0-6},${BTOP+48} Q${BX0-12},${top+10} ${BX0+30},${top} L${x1-20},${top-4} Q${x1+16},${top} ${x1+10},${BTOP+30} L${x1+20},${BTOP+60} L${BX0-6},${BTOP+60}Z" fill="#4AA39A" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M${BX0+20},${top+16} Q${(BX0+x1)/2},${top+6} ${x1-10},${top+16}" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/>${[0,1,2,3].map(i=>`<circle cx="${BX0+30+i*36}" cy="${top+34+(i%2)*8}" r="5" fill="#F6C945" opacity=".8"/>`).join('')}`; }
// ================= HEATER =================
function heaterSvg(x,y,o={}){ const on=o.on||0, lvl=o.lvl==null?0.5:o.lvl, ka=o.knob==null?-110:o.knob; let s=`<g transform="translate(${f1(x)},${f1(y)})">`;
  const hot=on*lvl;
  if(hot>0.01) s+=`<ellipse cx="0" cy="-60" rx="${f1(120+70*hot)}" ry="${f1(100+50*hot)}" fill="url(#heatG)" opacity="${f1(0.55*hot+0.1*hot*Math.sin(TREAL*4))}"/>`;
  s+=`<rect x="-50" y="-132" width="100" height="126" rx="18" fill="#ECE6DC" stroke="${OL}" stroke-width="4"/><rect x="-38" y="-112" width="76" height="86" rx="10" fill="#3A2E2A" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<4;i++){ const yy=-100+i*20; s+=`<path d="M-30,${yy} q7.5,-7 15,0 q7.5,7 15,0 q7.5,-7 15,0 q7.5,7 15,0" stroke="${hot>0.01?lc('#7A3A28','#FFB347',hot):'#7A3A28'}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  if(hot>0.01) s+=`<rect x="-38" y="-112" width="76" height="86" rx="10" fill="#FF7A2E" opacity="${f1(0.25*hot)}"/>`;
  for(let i=0;i<5;i++) s+=`<path d="M${-36+i*18},-112 L${-36+i*18},-26" stroke="#B8B0A4" stroke-width="3" opacity=".8"/>`;
  s+=`<g transform="translate(30,-122)"><circle r="12" fill="#5A6070" stroke="${OL}" stroke-width="3"/><path d="M0,0 L0,-9" stroke="#fff" stroke-width="3.5" stroke-linecap="round" transform="rotate(${f1(ka)})"/></g><circle cx="-30" cy="-122" r="4.5" fill="${on>0.5?'#FF5A3C':'#6A2E2E'}"/>`;
  s+=`<rect x="-44" y="-8" width="20" height="10" rx="3" fill="#5A6070" stroke="${OL}" stroke-width="2.5"/><rect x="24" y="-8" width="20" height="10" rx="3" fill="#5A6070" stroke="${OL}" stroke-width="2.5"/>`;
  if(hot>0.05) for(let i=0;i<4;i++){ const p=((TREAL*0.8+i/4)%1), xx=-30+i*20; s+=`<path d="M${xx},${f1(-140-p*80)} q7,-10 0,-20 q-7,-10 0,-20" stroke="#FF9A4D" stroke-width="4" fill="none" stroke-linecap="round" opacity="${f1(0.7*hot*Math.sin(p*Math.PI))}"/>`; }
  if(o.face) s+=`<g transform="translate(0,-70)">${eyeOn(-16,0,0.55,o.face.open==null?1:o.face.open,o.face.look||0)}${eyeOn(16,0,0.55,o.face.open==null?1:o.face.open,o.face.look||0)}<path d="M-10,22 Q0,${o.face.sad?14:30} 10,22" stroke="#FFD9A8" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  return s+`</g>`; }
function knobInset(x,y,k,ang,lbl){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${f1(k)})"><circle r="70" fill="#1d1b24" stroke="#fff" stroke-width="5"/>`;
  const L=[['OFF',-130],['1',-60],['2',10],['MAX',110]]; L.forEach(([t_,a])=>{ const r=a*Math.PI/180; s+=`<text x="${f1(Math.sin(r)*50)}" y="${f1(-Math.cos(r)*50+7)}" text-anchor="middle" font-size="${t_==='MAX'?20:17}" font-weight="900" fill="${t_==='MAX'?'#FF6B4A':'#fff'}">${t_}</text>`; });
  s+=`<circle r="26" fill="#5A6070" stroke="#fff" stroke-width="3"/><path d="M0,0 L0,-22" stroke="#FFD166" stroke-width="6" stroke-linecap="round" transform="rotate(${f1(ang)})"/>`;
  if(lbl) s+=`<text y="102" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">${lbl}</text>`;
  return s+`</g>`; }
// ================= CORD + RUG =================
// heat 0..1 colours the cord (white -> orange -> red)
const cordCol=h=>h<0.5?lc('#F4F1EC','#FFB347',h*2):lc('#FFB347','#FF3B30',(h-0.5)*2);
function cordPath(d,heat,glow=0){ let s='';
  if(glow>0.01) s+=`<path d="${d}" stroke="${heat>0.6?'#FF3B30':'#FF9A3D'}" stroke-width="${f1(16+10*heat)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(glow*(0.25+0.25*heat)*(0.85+0.15*Math.sin(TREAL*7)))}" filter="url(#soft)"/>`;
  return s+`<path d="${d}" stroke="${OL}" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${cordCol(heat)}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
// extension cord: wall plug -> down the wall -> along the floor in loops -> socket at (sx,sy)
function extCordD(sx,sy){ return `M${OX},${OY+4} C${OX+2},${OY+40} ${OX-6},${WB+10} ${OX+16},${JY-8} C${OX+40},${JY+10} ${OX+60},${JY+12} ${OX+80},${JY+2} C${OX+100},${JY-14} ${OX+130},${JY-12} ${OX+122},${JY+6} C${OX+112},${JY+22} ${OX+140},${JY+18} ${f1((OX+140+sx)/2)},${f1((JY+12+sy)/2)} S${f1(sx-26)},${f1(sy+2)} ${f1(sx-12)},${f1(sy)}`; }
function heaterCordD(sx,sy,hx,hy){ return `M${f1(sx+12)},${f1(sy)} C${f1(sx+40)},${f1(sy-4)} ${f1(hx-60)},${f1(hy+24)} ${f1(hx-30)},${f1(hy-6)}`; }
function wallPlug(){ return `<g transform="translate(${OX},${OY})"><rect x="-13" y="-10" width="26" height="22" rx="5" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/></g>`; }
// junction = extension socket + heater plug pushed in. melt 0..1 (soft plug), face option
function junction(x,y,o={}){ const heat=o.heat||0, melt=o.melt||0, ang=o.ang||0; let s=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(ang)})">`;
  if(o.glow>0.01) s+=`<circle r="${f1(34+16*heat)}" fill="${heat>0.6?'#FF3B30':'#FFB347'}" opacity="${f1(o.glow*0.35*(0.8+0.2*Math.sin(TREAL*8)))}" filter="url(#soft)"/>`;
  const sq=1-0.28*melt, sk=melt*10;
  s+=`<g transform="scale(${f1(1+0.18*melt)},${f1(sq)}) skewX(${f1(-sk)})"><rect x="-24" y="-13" width="30" height="26" rx="6" fill="${lc('#F4F1EC','#E9B08A',heat)}" stroke="${OL}" stroke-width="3"/>`;
  s+=`<path d="M6,-9 L22,-9 Q28,-9 28,-3 L28,3 Q28,9 22,9 L6,9Z" fill="${lc('#F4F1EC',melt>0.3?'#D9603E':'#F0C090',heat)}" stroke="${OL}" stroke-width="3"/>`;
  if(melt>0.05) s+=`<path d="M10,9 q2,${f1(8*melt)} 4,0 M18,9 q2,${f1(12*melt)} 4,0" stroke="${OL}" stroke-width="2.5" fill="${lc('#F0C090','#D9603E',heat)}"/>`;
  s+=`</g>`;
  if(o.face){ const fo=o.face; s+=`<g transform="translate(-9,-1) scale(.42)">${eyeOn(-14,-4,0.7,fo.open==null?1:fo.open,fo.look||0)}${eyeOn(14,-4,0.7,fo.open==null?1:fo.open,fo.look||0)}</g>`;
    if(fo.sweat) s+=`<path d="M-30,-22 q-6,10 0,14 q6,-4 0,-14Z" fill="#7FD8FF" stroke="${OL}" stroke-width="1.5" opacity="${f1(fo.sweat)}"/>`; }
  return s+`</g>`; }
// rug lying on the floor (parallelogram); x0 = back-left corner. XR 0..1 makes it see-through
function rugD(x0,w){ return `M${f1(x0)},522 L${f1(x0+w)},522 L${f1(x0+w-22)},592 L${f1(x0-22)},592Z`; }
function rug(x0,w,xr,o={}){ let s='';
  const op=1-0.62*xr;
  s+=`<path d="${rugD(x0,w)}" fill="#B9473D" stroke="${OL}" stroke-width="4" stroke-linejoin="round" opacity="${f1(op)}"/>`;
  s+=`<path d="M${f1(x0+14)},530 L${f1(x0+w-14)},530 L${f1(x0+w-30)},584 L${f1(x0-6)},584Z" fill="none" stroke="#F2C66D" stroke-width="5" opacity="${f1(op)}"/>`;
  for(let i=0;i<5;i++){ const xx=x0+40+i*(w-80)/4; s+=`<path d="M${f1(xx)},540 l10,8 l-10,8 l-10,-8Z" fill="#F2C66D" opacity="${f1(op*0.9)}"/>`; }
  // fringe
  for(let i=0;i<12;i++){ const yy=526+i*5.6; s+=`<path d="M${f1(x0-2-i*1.8)},${f1(yy)} l-12,2" stroke="#F4E3C2" stroke-width="3" opacity="${f1(op)}"/><path d="M${f1(x0+w-2-i*1.8)},${f1(yy)} l12,-2" stroke="#F4E3C2" stroke-width="3" opacity="${f1(op)}"/>`; }
  if(o.bump) s+=`<path d="M${f1(o.bump-40)},${JY-6} Q${f1(o.bump)},${JY-22} ${f1(o.bump+40)},${JY-6}" stroke="#8E3329" stroke-width="5" fill="none" opacity="${f1(op)}"/>`;
  if(xr>0.01) s+=`<path d="${rugD(x0,w)}" fill="none" stroke="#7FE3FF" stroke-width="3" stroke-dasharray="10 8" opacity="${f1(xr)}"/>`;
  return s; }
// heat trapped under the rug: little wavy arrows bouncing between floor and rug
function trapped(x0,x1,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<7;i++){ const x=x0+(x1-x0)*(i+0.5)/7, p=((TREAL*1.1+hsh(i))%1); const up=p<0.5, y=up?mix(JY,526,p*2):mix(526,JY,(p-0.5)*2);
    s+=`<path d="M${f1(x)},${f1(y)} l-6,${up?8:-8} M${f1(x)},${f1(y)} l6,${up?8:-8}" stroke="#FF9A3D" stroke-width="3.5" stroke-linecap="round" opacity="${f1(k*0.85)}"/>`; } return s; }
// soft smoke puffs (radial gradient) rising from a point
function smoke(x,y,lvl,spread=1){ if(lvl<=0.01) return ''; let s=''; const n=12;
  for(let i=0;i<n;i++){ const p=((TREAL*0.32+i/n)%1); const xx=x+Math.sin(p*5+i*1.7)*24*p*spread+p*30, yy=y-p*260*spread, r=12+p*58*Math.min(1,0.4+lvl);
    s+=`<circle cx="${f1(xx)}" cy="${f1(yy)}" r="${f1(r)}" fill="url(#smk)" opacity="${f1(Math.min(0.9,lvl*1.3)*(p<0.12?p/0.12:1)*(1-p*0.6))}"/>`; }
  return s; }
function stink(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<3;i++){ const p=((TREAL*0.7+i/3)%1); s+=`<path d="M${x-26+i*26},${f1(y-p*60)} q8,-10 0,-20 q-8,-10 0,-20" stroke="#9BBF5A" stroke-width="4" fill="none" stroke-linecap="round" opacity="${f1(k*Math.sin(p*Math.PI))}"/>`; } return s; }
function zzz(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<3;i++){ const p=((TREAL*0.45+i/3)%1); s+=`<text x="${f1(x+p*40)}" y="${f1(y-p*70)}" font-size="${f1(18+p*16)}" font-weight="900" fill="#DDE8F2" stroke="#141218" stroke-width="3" paint-order="stroke" opacity="${f1(k*Math.sin(p*Math.PI))}">Z</text>`; } return s; }
// heat gauge widget (screen space)
function heatW(k,h,lbl){ if(k<=0.01) return ''; const c=h>0.66?'#FF4B3E':h>0.33?'#FFB347':'#7FD8FF'; let s=`<g transform="translate(24,22) scale(${f1(k)})"><rect width="330" height="84" rx="16" fill="#1d1b24" stroke="${c}" stroke-width="3"/>`;
  s+=`<text x="18" y="34" font-size="21" font-weight="900" fill="#fff">CORD HEAT</text><text x="312" y="34" text-anchor="end" font-size="21" font-weight="900" fill="${c}">${lbl||(h>0.85?'TOO HOT':h>0.6?'HOT':h>0.3?'WARM':'COOL')}</text>`;
  s+=`<rect x="18" y="50" width="294" height="18" rx="8" fill="#2f2c38"/><rect x="18" y="50" width="${f1(294*clamp(h))}" height="18" rx="8" fill="${c}"/>`;
  if(h>0.85) s+=`<circle cx="312" cy="14" r="7" fill="#FF4B3E" opacity="${f1(0.5+0.5*Math.sin(TREAL*10))}"/>`;
  return s+`</g>`; }
function timeCard(t,a,b,txt,clk0,clk1){ if(t<a||t>b) return ''; const k=A(t,a,a+0.16)*(1-A(t,b-0.16,b)); const c=mix(clk0,clk1,E(t,a+0.1,b-0.15));
  const hA=(c%12)*30, mA=(c%1)*360;
  return `<g opacity="${f1(k)}"><rect width="1080" height="608" fill="#141A2C"/><g transform="translate(540,250)"><circle r="78" fill="#F4F1EC" stroke="#fff" stroke-width="6"/><path d="M0,0 L0,-38" stroke="${OL}" stroke-width="9" stroke-linecap="round" transform="rotate(${f1(hA)})"/><path d="M0,0 L0,-60" stroke="${OL}" stroke-width="6" stroke-linecap="round" transform="rotate(${f1(mA)})"/><circle r="8" fill="${OL}"/></g><text x="540" y="420" text-anchor="middle" font-size="56" font-weight="900" fill="#fff">${txt}</text></g>`; }
// ================= HERO (standing / in bed) =================
function heroAt(x,o={}){ const p=heroO(Object.assign({x,y:FY,s:HS,face:'neutral',mouth:envOf('hero'),blink:blinkAt(T,1)},o)); return p; }
function heroBed(th,o){ // th 90 = lying (head right), 0 = sitting up. hip pivot
  const hx=868, hy=mix(BTOP-8,BTOP-34,1-th/90);
  const oo=Object.assign({x:0,y:0,s:1,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),noLegs:true,armL:aL(-30,-96,-1),armR:aR(32,-92,1)},o);
  return `<g transform="translate(${hx},${f1(hy)}) rotate(${f1(th)}) scale(${HS}) translate(0,66)">${person(oo,HERO)}</g>`; }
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
// ================= BAD PATH =================
const RUGW=300;
function rugX(t){ const k=kt(); return kval(t,[[k.rug0,782],[k.rug1,430]]); }
function heroXb(t){ const k=kt(); if(t<k.sleep) return kval(t,[[0,520],[k.n10+0.1,520],[k.n10e+0.05,762],[k.rug0,762],[k.rug1,410],[k.rug1+0.1,410],[k.knob0-0.05,600]]); return 600; }
function walkingB(t){ const k=kt(); return (t>k.n10+0.1&&t<k.n10e+0.05)||(t>k.rug0+0.05&&t<k.rug1)||(t>k.rug1+0.1&&t<k.knob0-0.05); }
const bobOf=(t,seed=1)=>Math.sin(t*2.2+seed)*2.2;
const toW=(x,hp,t)=>[x+hp[0]*HS, FY+(hp[1]+bobOf(t))*HS];
function heatAt(t){ const k=kt(); if(t<k.click) return 0; if(t<k.sleep) return 0.12+0.2*A(t,k.click,k.knob1)+0.1*A(t,k.knob0,k.knob1); if(t<k.late) return mix(0.5,0.78,A(t,k.n20,k.n20e)); return mix(0.86,1,A(t,k.n30,k.fz)); }
function badState(t){ const k=kt(); const st={};
  st.on=t>=k.click?1:0; st.lvl=t<k.knob0?0.55:mix(0.55,1,E(t,k.knob0+0.2,k.knob1)); st.knob=t<k.knob0?-10:mix(-10,110,E(t,k.knob0+0.2,k.knob1));
  st.heat=heatAt(t); st.xr=t<k.sleep?A(t,k.xr,k.xr+0.4):1; st.rx=t<k.sleep?rugX(t):430;
  st.melt=t<k.late?0:E(t,k.soft-0.1,k.soft+0.9); st.smk=t<k.late?0:A(t,k.smell-0.1,k.smell+0.8)*mix(0.5,0.85,A(t,k.h30,k.fz));
  return st; }
function badWorld(t){ const k=kt(); const st=badState(t); const night=t>=k.sleep; NIGHT=night?1:0; CLK=night?(t<k.late?mix(23.0,23.08,L(t,k.sleep,k.c2a)):mix(1.0,1.1,L(t,k.late,k.fz+0.5))):mix(22.0,22.05,t/12);
  FROST=0.6; WARMR=0;
  let s=room()+dresser()+bedBack();
  // ---- cords + junction
  let sx,sy,px,py; // socket, plug world positions
  const o=heroAt(heroXb(t),{seed:1}); let held=false;
  if(!night){
    if(walkingB(t)) o.walk=(t*2.0)%1;
    const sw=o.walk!=null?Math.sin(o.walk*Math.PI*2)*10:0;
    o.armL=aL(-60+sw,-72,1); o.armR=aR(62-sw,-74,1);
    if(t<k.drop){ held=true; const meet=E(t,k.click-0.35,k.click); const lx=mix(-40,-14,meet), rx=mix(40,14,meet); const yy=mix(-112,-116,meet)+(t<k.h10e?Math.sin(t*3)*2:0);
      o.armL=aL(lx,yy,-1); o.armR=aR(rx,yy,1);
      const hl=toW(o.x,handPos(o.armL,true),t), hr=toW(o.x,handPos(o.armR,false),t); sx=hl[0]+8; sy=hl[1]; px=hr[0]-8; py=hr[1];
      if(t>=k.click){ const m=(sx+px)/2; sx=m-6; px=m+6; }
      o.face=t<k.h10e+0.1?'neutral':'happy'; o.lookX=t<k.h10e?-7:(t<k.click+0.1?1:3); o.lookY=t<k.h10e?-2:5; o.tilt=t<k.h10e?-4:0; }
    else { const u=E(t,k.drop,k.drop+0.32); const sx0=o.x-6, sy0=FY-116*HS; sx=mix(sx0,JX-6,u); sy=mix(sy0,JY,Math.pow(u,1.6))-Math.sin(Math.PI*Math.min(1,u*1.15))*6; px=sx+12; py=sy;
      if(t>=k.drop+0.32){ const q=t-k.drop-0.32; sy=JY-Math.abs(Math.sin(q*14))*8*Math.exp(-q*7); py=sy; sx=JX-6; px=JX+6; }
      o.face=t<k.n10?'grin':'happy'; o.lookX=t<k.rug0?2:-5; o.lookY=t<k.rug0?5:4;
      if(t>=k.rug0&&t<k.rug1){ o.face='happy'; o.armL=aL(-50,-64,1); }
      if(t>=k.knob0-0.1){ const r=E(t,k.knob0-0.1,k.knob0+0.2); o.armR=aR(mix(62,106,r),mix(-74,-181,r),-1); o.face='grin'; o.lookX=5; o.lookY=-2; } }
  } else { sx=JX-6; sy=JY; px=JX+6; py=JY; }
  const hx=HTX, hy=HBY;
  // cords on the floor (under the rug)
  s+=cordPath(extCordD(sx,sy),st.heat)+cordPath(heaterCordD(px,py,hx,hy),st.heat*0.8);
  if(!held) s+=junction(JX,sy,{heat:st.heat,melt:st.melt});
  // rug
  const pullFlap=(!night&&t>=k.rug0&&t<k.rug1);
  s+=rug(st.rx,RUGW,st.xr,{bump:st.rx<560?JX:null});
  // X-ray: cord seen through the rug
  if(st.xr>0.01&&!held){ s+=`<g opacity="${f1(st.xr)}">`+cordPath(extCordD(sx,sy),st.heat,1)+cordPath(heaterCordD(px,py,hx,hy),st.heat*0.8,1)+junction(JX,sy,{heat:st.heat,melt:st.melt,glow:st.heat,face:faceJ(t,st)})+trapped(st.rx+20,st.rx+RUGW-60,night?A(t,k.n20,k.n20+0.6):0)+`</g>`; }
  else if(!held&&!night) s+=junction(JX,sy,{heat:st.heat,face:faceJ(t,st)});
  // heater stands on the back of the rug
  s+=heaterSvg(hx,hy,{on:st.on,lvl:st.lvl,knob:st.knob,face:night&&t>k.late?{open:1,look:-3,sad:1}:null});
  s+=wallPlug();
  // cat sleeping on the warm rug (night), wakes on 'smells' and leaves
  if(night){ const ck=k.cat; const leave=E(t,ck+0.55,ck+1.1); const cx=mix(706,1000,leave), cy=574-Math.sin(Math.PI*leave)*70;
    if(cx<990) s+=cat({x:cx,y:cy,s:0.5,eyes:t<ck?'closed':'wide',lookX:-3,puff:A(t,ck,ck+0.2),ears:t>ck?0.6:0,tailAmp:t<ck?0.25:1,flip:leave>0.01}); }
  // hero
  if(!night){ if(held) o.holdL=null; s+=person(o,HERO);
  if(pullFlap){ const hl=toW(o.x,handPos(o.armL,true),t); const cx=st.rx-22, cy=592; s+=`<path d="M${f1(cx)},${cy} L${f1(cx+60)},${cy} L${f1(hl[0])},${f1(hl[1]+6)}Z" fill="#9E3B33" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${f1(hl[0])}" cy="${f1(hl[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/>`; }
    if(held){ const hl=toW(o.x,handPos(o.armL,true),t), hr=toW(o.x,handPos(o.armR,false),t);
      if(t<k.click){ s+=`<g transform="translate(${f1(sx)},${f1(sy)})"><rect x="-6" y="-12" width="30" height="24" rx="6" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/></g><g transform="translate(${f1(px)},${f1(py)})"><path d="M-22,-8 L-6,-8 L-6,8 L-22,8Z" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><path d="M-30,-4 L-22,-4 M-30,4 L-22,4" stroke="#C9B26A" stroke-width="3"/></g>`; }
      else s+=junction((sx+px)/2,sy,{heat:st.heat});
      s+=`<circle cx="${f1(hl[0])}" cy="${f1(hl[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/><circle cx="${f1(hr[0])}" cy="${f1(hr[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/>`;
      if(t>=k.click&&t<k.click+0.25){ const q=(t-k.click)/0.25; s+=`<g transform="translate(${f1((sx+px)/2)},${f1(sy)})">${[0,1,2,3,4,5].map(i=>`<path d="M${f1(Math.cos(i)*12)},${f1(Math.sin(i)*12)} l${f1(Math.cos(i)*16*q)},${f1(Math.sin(i)*16*q)}" stroke="#FFE14D" stroke-width="4" stroke-linecap="round" opacity="${f1(1-q)}"/>`).join('')}</g>`; } } }
  else { // in bed
    const th=t<k.sit0?90:mix(90,4,E(t,k.sit0,k.sit1));
    const ob={face:'neutral',blink:0}; let sitting=th<60;
    if(t<k.sit0){ ob.face='happy'; ob.blink=1; }
    else if(t<k.toast){ ob.face=t<k.sit1?'bored':'suspicious'; ob.blink=t<k.sit1?1:blinkAt(T,1); ob.lookX=-3; ob.lookY=0; const r=E(t,k.sit1-0.2,k.sit1+0.2)*(1-E(t,k.toast-0.5,k.toast-0.2)); ob.armR=aR(mix(32,20,r),mix(-92,-196,r),-1); }
    else { ob.face=t<k.toast+0.4?'suspicious':'scared'; ob.lookX=-7; ob.lookY=4; ob.armL=aL(-40,-150,1); ob.armR=aR(34,-110,1); }
    s+=heroBed(th,ob)+blanket(sitting?0:1);
  }
  // night tint + heater glow in front of the tint
  if(night) s+=`<rect x="-600" y="-500" width="2400" height="1300" fill="#0B1530" opacity=".42"/>`+`<ellipse cx="${hx}" cy="${hy-70}" rx="${f1(240)}" ry="${f1(190)}" fill="url(#heatG)" opacity="${f1(0.45+0.08*Math.sin(TREAL*4))}"/>`;
  if(night&&st.xr>0.01) s+=`<g opacity="${f1(st.xr)}">`+cordPath(extCordD(sx,sy),st.heat,1.2)+cordPath(heaterCordD(px,py,hx,hy),st.heat*0.8,1.2)+junction(JX,sy,{heat:st.heat,melt:st.melt,glow:st.heat,face:faceJ(t,st)})+`</g>`;
  // smoke from under the rug near the junction
  s+=smoke(JX+30,522,st.smk)+stink(JX+60,500,night?A(t,k.smell,k.smell+0.4)*(1-A(t,k.h30,k.h30+0.6)):0);
  return {s,st,o}; }
const SXinv=v=>v;
function faceJ(t,st){ const k=kt(); if(t<k.click) return null; const h=st.heat; return {open:t>=k.sleep&&t<k.late&&false?0.3:1,look:t<k.sleep?-3:2,sweat:clamp((h-0.3)*2)}; }
function badPath(t){ const k=kt(); let over='';
  const cv=camK(t,[[0,[1.2,560,404]],[k.n10-0.1,[1.24,560,408]],[k.n10+0.35,[1.42,600,440]],[k.n10e+0.1,[1.42,620,440]],[k.rug0+0.1,[1.08,620,350]],[k.rug1,[1.08,600,350]],[k.knob0+0.1,[1.22,610,392]],[k.c1a,[1.24,610,392]],
    [k.c1b,[1.06,660,340]],[k.n20+0.3,[1.06,660,340]],[k.n20e,[1.2,700,412]],[k.c2b,[2.0,575,505]],[k.soft+0.6,[2.1,575,510]],[k.smell+0.1,[1.55,640,440]],[k.cat+0.5,[1.08,720,362]],[k.fz,[1.1,720,366]]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  const W=badWorld(t); const panel=W.s, st=W.st;
  // ---- overlays (screen space)
  const jx=SX(JX), jy=SY(JY);
  if(t<k.click+0.2) over+=`<circle cx="${f1(SX(heroXb(t)))}" cy="${f1(SY(FY-118*HS))}" r="${f1(46+5*Math.sin(TREAL*9))}" fill="none" stroke="#E5383B" stroke-width="5" opacity="${f1(0.9*(1-A(t,k.click,k.click+0.2)))}"/>`;
  if(t<k.n10-0.1) over+=tag2(SX(OX+130),SY(JY-40),'THIN CORD.','MADE FOR A LAMP.',popS(t,0.15)*(1-A(t,k.n10-0.35,k.n10-0.1)),'#fff','#2a2018',-3,true);
  if(t<k.n10-0.1) over+=tagUp(SX(HTX),SY(HBY-150),'HEATER: HUNGRY','',popS(t,0.5)*(1-A(t,k.n10-0.35,k.n10-0.1)),'#FFD166','#2a2018',3);
  if(t>=k.click&&t<k.c1a) over+=heatW(popS(t,k.click+0.05),st.heat);
  if(t>=k.n10+0.3&&t<k.n10e+0.4) over+=tag2(jx-36,jy-60,"I'M A LITTLE CORD.",'THIS IS A LOT.',popS(t,k.n10+0.4)*(1-A(t,k.n10e+0.15,k.n10e+0.4)),'#fff','#2a2018',-2,true);
  if(t>=k.xr&&t<k.c1a) over+=badge(150,560,'X-RAY RUG',{sc:popS(t,k.xr+0.1),fs:26,bg:'#7FE3FF',fg:'#0B2A3A'});
  if(t>=k.h20e-0.2&&t<k.h21) over+=tagUp(SX(500),SY(512),'NOBODY TRIPS.','NOBODY SEES.',popS(t,k.h20e-0.1)*(1-A(t,k.h21-0.25,k.h21)),'#fff','#2a2018',-2);
  if(t>=k.knob0&&t<k.c1a) over+=knobInset(880,250,popS(t,k.knob0),st.knob,st.knob>100?'MAX!':'');
  // night overlays
  over+=timeCard(t,k.c1a,k.c1b,'1 HOUR LATER',22.0,23.0)+timeCard(t,k.c2a,k.c2b,'2 HOURS LATER',23.0,25.0);
  if(t>=k.c1b&&t<k.fz) over+=heatW(1,st.heat);
  if(t>=k.n20+0.2&&t<k.n20e+0.1){ const rx=SX(430+RUGW-60), ry=SY(600); over+=tag2(Math.min(rx,900),Math.min(ry+10,540)-60,'RUG: I HIDE THINGS.','EVEN THIS.',popS(t,k.n20+0.9)*(1-A(t,k.n20e-0.2,k.n20e+0.1)),'#fff','#2a2018',2); }
  if(t>=k.n20+0.2&&t<k.n20e+0.1) over+=badge(SX(560),SY(470),'HEAT: TRAPPED',{sc:popS(t,k.n20+0.4)*(1-A(t,k.n20e-0.2,k.n20e+0.1)),fs:24,bg:'#FF9A3D',fg:'#2a2018'});
  if(t>=k.c1b&&t<k.c2a) over+=zzz(SX(1000),SY(330),1);
  if(t>=k.soft-0.1&&t<k.smell+0.3) over+=badge(Math.min(900,jx+150),jy-120,'PLUG: SOFT',{sc:popS(t,k.soft)*(1-A(t,k.smell,k.smell+0.3)),fs:28,bg:'#FF4B3E',fg:'#fff',rot:-4});
  if(t>=k.cat&&t<k.cat+1.6) over+=badge(Math.min(940,SX(820)),SY(470),'CAT: NOPE.',{sc:popS(t,k.cat+0.05)*(1-A(t,k.cat+1.3,k.cat+1.6)),fs:26,bg:'#fff'});
  if(t>=k.late+0.3&&t<k.fz) over+=tagUp(SX(HTX)+10,SY(HBY-150),'HEATER: I ONLY','WANTED TO HELP.',popS(t,k.n30e-0.2)*(1-A(t,k.cat+0.6,k.cat+0.9)),'#FFD166','#2a2018',3);
  const sh=t>=k.click&&t<k.click+0.12?2:0;
  return {panel,over,shake:sh}; }
// ================= PAUSE =================
function pauseTag(t){ const k=kt(), v=P_('m1.1'), c=P_('m5.0'); if(t<v) return ''; return tag2(SX(430+RUGW-40),SY(600)-70,'RUG: I SAW','NOTHING.',popS(t,v+0.1)*(1-A(t,c-0.5,c-0.3)),'#fff','#2a2018',-3); }
function pauseDiagram(t){ const a0=P_('m5.0'), a1=P_('m5.1'), a2=P_('m5.2'), ae=PE('m5.2'), b0=P_('m6.0'), b1=P_('m6.1'), be=PE('m6.1'); let s='';
  const k1=A(t,a0-0.35,a0)*(1-A(t,be+0.5,be+0.75)); if(k1<=0.01) return '';
  s+=`<g opacity="${f1(k1)}" clip-path="url(#pdc)">`;
  const nar=E(t,a1-0.1,a1+0.6), hot=E(t,a2-0.1,a2+0.6), Y=330, X0=440, X1=900;
  // outlet (left) and heater (right)
  s+=`<g transform="translate(${X0-34},${Y})"><rect x="-26" y="-36" width="52" height="72" rx="9" fill="#F4F1EC" stroke="#fff" stroke-width="3"/><rect x="-9" y="-20" width="5" height="13" fill="${OL}"/><rect x="4" y="-20" width="5" height="13" fill="${OL}"/><rect x="-9" y="8" width="5" height="13" fill="${OL}"/><rect x="4" y="8" width="5" height="13" fill="${OL}"/></g>`;
  s+=heaterSvg(X1+70,Y+90,{on:1,lvl:1,knob:110});
  // pipe profile: fat, then narrows in the middle (thin cord)
  const wAt=x=>{ const m=clamp(1-Math.abs(x-675)/140); const bump=sm(m); return mix(64,mix(64,12,nar),bump); };
  let top='',bot=''; for(let x=X0;x<=X1;x+=10){ top+=(x===X0?'M':'L')+x+','+f1(Y-wAt(x)/2); bot='L'+x+','+f1(Y+wAt(x)/2)+bot; }
  const pc=hot>0.01?lc('#3A3F4A','#7A1E16',hot):'#3A3F4A';
  if(hot>0.01) s+=`<path d="M560,${Y} L790,${Y}" stroke="#FF3B30" stroke-width="${f1(40*hot)}" opacity="${f1(0.35*hot*(0.8+0.2*Math.sin(TREAL*9)))}" filter="url(#soft)" stroke-linecap="round"/>`;
  s+=`<path d="${top}${bot.replace(/^L/,'L')}Z" fill="${pc}" stroke="#fff" stroke-width="3"/>`;
  // flowing power dots (pile up before the narrow part)
  for(let i=0;i<46;i++){ let u=((TREAL*0.35+i/46)%1); let x=X0+u*(X1-X0); if(nar>0.2){ const jam=clamp((x-520)/80)*(1-clamp((x-600)/10)); x-= jam*0; }
    const w=wAt(x); const yy=Y+(hsh(i)-0.5)*Math.max(4,w-14); const r=w<20?3:6; s+=`<circle cx="${f1(x)}" cy="${f1(yy)}" r="${r}" fill="${lc('#FFD166','#FF4B3E',hot*clamp(1-Math.abs(x-675)/160))}"/>`; }
  if(nar>0.3) for(let i=0;i<14;i++){ const x=592-((i*7+TREAL*20)%40)-hsh(i)*30, yy=Y+(hsh(i+5)-0.5)*44; s+=`<circle cx="${f1(x)}" cy="${f1(yy)}" r="6" fill="#FFD166" opacity="${f1(nar)}"/>`; }
  s+=`<text x="${X0-60}" y="${Y-80}" font-size="30" font-weight="900" fill="#FFD166" opacity="${f1(1-A(t,b0-0.3,b0))}">POWER: A LOT</text>`;
  if(nar>0.05) s+=`<g opacity="${f1(nar)}"><text x="675" y="${Y+76}" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">THIN CORD</text><text x="675" y="${Y+110}" text-anchor="middle" font-size="22" font-weight="800" fill="#9FB3C4">can't handle it</text></g>`;
  if(hot>0.05){ for(let i=0;i<4;i++){ const p=((TREAL*0.9+i/4)%1); s+=`<path d="M${620+i*36},${f1(Y-20-p*70)} q8,-10 0,-20 q-8,-10 0,-20" stroke="#FF6B4A" stroke-width="5" fill="none" stroke-linecap="round" opacity="${f1(hot*Math.sin(p*Math.PI))}"/>`; }
    if(t<b0-0.05) s+=badge(675,Y-130,'HOT!',{sc:popS(t,a2+0.1),fs:40,bg:'#FF3B30',fg:'#fff',rot:-4}); }
  // m6: the rug drops on top like a lid
  if(t>=b0-0.2){ const d=E(t,b0-0.1,b0+0.35), yy=mix(Y-260,Y-40,d)+(d>=1?Math.exp(-(t-b0-0.35)*8)*Math.sin((t-b0-0.35)*40)*4:0);
    s+=`<rect x="540" y="${f1(yy-26)}" width="270" height="34" rx="8" fill="#B9473D" stroke="#fff" stroke-width="3"/><path d="M552,${f1(yy-16)} L798,${f1(yy-16)}" stroke="#F2C66D" stroke-width="4"/>`;
    s+=`<text x="675" y="${f1(yy-44)}" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" opacity="${f1(A(t,b0+0.2,b0+0.5)*(1-A(t,b1-0.2,b1)))}">RUG</text>`;
    const lid=popS(t,b1+0.05); if(lid>0.01){ s+=`<g transform="translate(675,${f1(yy-26)}) scale(${f1(lid)})"><rect x="-26" y="-22" width="52" height="16" rx="8" fill="#C9D1D8" stroke="#fff" stroke-width="3"/><rect x="-8" y="-8" width="16" height="9" fill="#C9D1D8" stroke="#fff" stroke-width="2"/></g>`;
      s+=`<text x="675" y="${f1(yy-70)}" text-anchor="middle" font-size="34" font-weight="900" fill="#FFD166" opacity="${f1(lid)}">= A LID</text>`; }
    const bk=A(t,b0+0.4,b0+0.8); for(let i=0;i<6;i++){ const x=575+i*42, p=((TREAL*1.3+hsh(i))%1), up=p<0.5, y2=up?mix(Y-8,yy+12,p*2):mix(yy+12,Y-8,(p-0.5)*2);
      s+=`<path d="M${x},${f1(y2)} l-7,${up?9:-9} M${x},${f1(y2)} l7,${up?9:-9}" stroke="#FF9A3D" stroke-width="4.5" stroke-linecap="round" opacity="${f1(bk)}"/>`; }
    if(t>be-0.35) s+=badge(675,Y+170,'HEAT: NOWHERE TO GO',{sc:popS(t,be-0.3),fs:28,bg:'#E5383B',fg:'#fff',rot:-2}); }
  return s+`</g>`; }
// ================= RIGHT MOVE =================
function goodT(){ const q={h40:P_('h4.0'),h40e:PE('h4.0'),h41:P_('h4.1'),h41e:PE('h4.1'),n40:P_('n4.0'),n40e:PE('n4.0'),n41:P_('n4.1'),n41e:PE('n4.1'),st:CLIP('h4').start};
  q.drop=q.h41+0.15; q.w1=q.drop+0.35; q.grab=q.w1+0.45; q.carry=q.grab+0.3; q.set=Math.max(q.carry+0.9,q.n40-0.45); q.plug=wordT('n4','outlet')[0]-0.05; q.warm=q.n41; q.off0=wordT('n4','turn')[0]-0.25; q.off1=q.off0+0.5; q.toBed=q.off1+0.15;
  return q; }
function goodPath(t){ let over=''; const q=goodT();
  const cv=camK(t,[[q.st,[1.2,560,404]],[q.w1,[1.12,560,380]],[q.set,[1.08,580,360]],[q.n40e,[1.02,600,334]],[q.n41e+0.3,[1.06,610,350]]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  NIGHT=0; CLK=t<q.warm?22.0:mix(22.0,22.67,E(t,q.warm,q.off0)); FROST=0.6; WARMR=E(t,q.warm,q.off0);
  const hx=kval(t,[[q.st,520],[q.drop+0.1,520],[q.w1+0.35,628],[q.carry,628],[q.set,510],[q.off1+0.05,510],[q.toBed+0.9,730]]);
  const wk=(t>q.drop+0.1&&t<q.w1+0.35)||(t>q.carry&&t<q.set)||(t>q.toBed);
  const o=heroAt(hx,{seed:1}); if(wk) o.walk=(t*2.0)%1; const sw=o.walk!=null?Math.sin(o.walk*Math.PI*2)*10:0;
  o.armL=aL(-60+sw,-72,1); o.armR=aR(62-sw,-74,1);
  // heater position
  let htx=HTX, hty=HBY, carried=false;
  if(t>=q.grab){ if(t<q.set+0.2){ carried=true; htx=hx+(t<q.carry?40:-55)*(t<q.carry?E(t,q.grab,q.carry):1); if(t>=q.carry) htx=hx-55; hty=FY-14-14*E(t,q.grab,q.carry)*(1-E(t,q.set-0.05,q.set+0.2)); if(t<q.carry) htx=mix(HTX,hx+0,E(t,q.grab,q.carry)); }
    else { htx=455; hty=FY-12; } }
  if(t>=q.carry&&t<q.set+0.2) htx=hx-55;
  if(t>=q.set+0.2){ htx=455; hty=FY-12; }
  const on=t<q.plug+0.05?0:(t<q.off0+0.25?1:0), lvl=0.75, knob=t<q.off0?(on?60:-130):mix(60,-130,E(t,q.off0+0.05,q.off1-0.1));
  const onK=t<q.plug?0:(t<q.off0?1:1-E(t,q.off0+0.1,q.off1));
  // face / arms per beat
  o.face='neutral'; o.lookX=0; o.lookY=4;
  let sockHeld=t<q.drop, plugHeld=t<q.drop;
  if(t<q.h41){ o.face='sheepish'; o.tilt=Math.sin((t-q.h40)*16)*7*A(t,q.h40-0.1,q.h40+0.1)*(1-A(t,q.h40e+0.1,q.h40e+0.3)); o.lookY=5; }
  if(t<q.drop+0.05){ o.armL=aL(-40,-112,-1); o.armR=aR(40,-112,1); }
  if(t>=q.drop&&t<q.grab){ o.face='happy'; o.lookX=4; }
  if(t>=q.grab-0.15&&t<q.set+0.2){ const g_=E(t,q.grab-0.15,q.grab+0.1); const hxl=(htx-hx)/HS; o.armL=aL(mix(-60,hxl-42,g_),mix(-72,-80,g_),1); o.armR=aR(mix(62,hxl+42,g_),mix(-74,-80,g_),-1); o.face='happy'; o.lookX=t>q.carry?-5:4; }
  if(t>=q.set+0.2&&t<q.plug+0.35){ const r=E(t,q.set+0.2,q.plug-0.05)*(1-E(t,q.plug+0.15,q.plug+0.35)); o.armL=aL(mix(-60,-126,r),mix(-72,-124,r),1); o.lookX=-7; o.lookY=0; o.face='happy'; }
  if(t>=q.plug+0.35&&t<q.off0-0.2){ const up=E(t,q.warm+0.1,q.warm+0.5)*(1-E(t,q.off0-0.6,q.off0-0.25)); o.armL=aL(mix(-60,-78,up),mix(-72,-236,up),1); o.armR=aR(mix(62,78,up),mix(-74,-236,up),-1); o.face=up>0.3?'grin':'happy'; o.lookX=2; o.lookY=-2; }
  if(t>=q.off0-0.2&&t<q.off1+0.1){ const r=E(t,q.off0-0.2,q.off0+0.05)*(1-E(t,q.off1-0.1,q.off1+0.1)); o.armL=aL(mix(-60,-36,r),mix(-72,-152,r),-1); o.lookX=-4; o.lookY=5; o.face='happy'; }
  if(t>=q.toBed){ o.face='happy'; o.lookX=5; }
  // world
  let s=room()+dresser()+bedBack()+blanket(1);
  // extension cord: still in the wall at first, dropped on the floor, then unplugged (coiled) when she plugs the heater in
  const dropU=E(t,q.drop,q.drop+0.3);
  let sx,sy; const hl=toW(o.x,handPos(o.armL,true),t), hr=toW(o.x,handPos(o.armR,false),t);
  if(sockHeld){ sx=hl[0]+8; sy=hl[1]; } else { sx=mix(hl[0],505,dropU); sy=mix(hl[1],JY+4,Math.pow(dropU,1.6)); }
  const extGone=t>=q.set+0.1;
  if(!extGone) s+=cordPath(extCordD(sx,sy),0)+wallPlug();
  else { const cx=650, cy=604; s+=`<g opacity="${f1(A(t,q.set+0.1,q.set+0.3))}">`; for(let i=0;i<3;i++) s+=`<ellipse cx="${cx}" cy="${cy}" rx="${30-i*7}" ry="${11-i*2.5}" fill="none" stroke="${OL}" stroke-width="7"/><ellipse cx="${cx}" cy="${cy}" rx="${30-i*7}" ry="${11-i*2.5}" fill="none" stroke="#F4F1EC" stroke-width="3.5"/>`; s+=`<rect x="${cx+26}" y="${cy-10}" width="26" height="20" rx="5" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/></g>`; }
  if(!extGone&&!sockHeld) s+=`<g transform="translate(${f1(sx)},${f1(sy)})"><rect x="-6" y="-12" width="30" height="24" rx="6" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/></g>`;
  s+=rug(430,RUGW,0,{});
  // heater cord: plug in right hand at first, then on the floor, then in the wall
  let pxp,pyp; if(plugHeld){ pxp=hr[0]-8; pyp=hr[1]; } else if(t<q.set+0.2){ pxp=mix(hr[0],htx-60,dropU); pyp=mix(hr[1],FY-4,Math.pow(dropU,1.5)); if(carried&&t>q.grab){ pxp=htx-40; pyp=hty+4; } } else if(t<q.plug){ const r=E(t,q.set+0.25,q.plug-0.05); const hw=toW(o.x,handPos(o.armL,true),t); pxp=mix(htx-50,hw[0],r); pyp=mix(FY-4,hw[1],r); } else { pxp=OX+2; pyp=OY+2; }
  const hcd=`M${f1(pxp)},${f1(pyp)} C${f1(pxp+20)},${f1(pyp+40)} ${f1(htx-70)},${f1(hty+10)} ${f1(htx-30)},${f1(hty-8)}`;
  if(!carried) s+=heaterSvg(htx,hty,{on:onK>0.01?1:0,lvl:lvl*onK+0.001,knob});
  s+=cordPath(hcd,0);
  s+=`<g transform="translate(${f1(pxp)},${f1(pyp)})"><path d="M-10,-8 L6,-8 L6,8 L-10,8Z" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/></g>`;
  s+=person(o,HERO);
  if(carried) s+=heaterSvg(htx,hty,{on:0,lvl:0,knob})+`<circle cx="${f1(hl[0])}" cy="${f1(hl[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/><circle cx="${f1(hr[0])}" cy="${f1(hr[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/>`;
  if(sockHeld) s+=`<circle cx="${f1(hl[0])}" cy="${f1(hl[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/><circle cx="${f1(hr[0])}" cy="${f1(hr[1])}" r="11" fill="${HERO.skin}" stroke="${OL}" stroke-width="3.5"/>`;
  if(t>=q.plug&&t<q.plug+0.25){ const qq=(t-q.plug)/0.25; s+=`<g transform="translate(${OX},${OY})">${[0,1,2,3,4,5].map(i=>`<path d="M${f1(Math.cos(i)*16)},${f1(Math.sin(i)*16)} l${f1(Math.cos(i)*16*qq)},${f1(Math.sin(i)*16*qq)}" stroke="#FFE14D" stroke-width="4" stroke-linecap="round" opacity="${f1(1-qq)}"/>`).join('')}</g>`; }
  // warm room tint
  if(WARMR>0.01) s+=`<rect x="-600" y="-500" width="2400" height="1300" fill="#FF9A3D" opacity="${f1(0.10*WARMR*(1-E(t,q.off1,q.off1+0.8)*0.5))}"/>`;
  // ---- overlays
  if(t>=q.set+0.3&&t<q.n40e-0.5) over+=tagUp(SX(676),SY(592),'EXTENSION CORD:','DAY OFF.',popS(t,q.set+0.4)*(1-A(t,q.n40e-0.8,q.n40e-0.55)),'#fff','#2a2018',-3);
  if(t>=q.plug+0.1&&t<q.n41) over+=badge(SX(OX)+150,SY(OY)-60,'WALL OUTLET ✓',{sc:popS(t,q.plug+0.15)*(1-A(t,q.n41-0.25,q.n41)),fs:26,bg:'#3FB27F',fg:'#fff'});
  if(t>=q.n40e-0.6&&t<q.off0){ const k_=E(t,q.n40e-0.6,q.n40e-0.1)*(1-A(t,q.off0-0.3,q.off0)); const x0=SX(505), x1=SX(BX0-10), yy=SY(FY+30); const xm=mix(x0,x1,k_);
    over+=`<g opacity="${f1(Math.min(1,k_*3))}"><path d="M${f1(x0)},${f1(yy)} L${f1(xm)},${f1(yy)}" stroke="#FFD166" stroke-width="6" stroke-dasharray="14 10"/><path d="M${f1(x0)},${f1(yy-16)} L${f1(x0)},${f1(yy+16)} M${f1(xm)},${f1(yy-16)} L${f1(xm)},${f1(yy+16)}" stroke="#FFD166" stroke-width="6"/></g>`;
    if(k_>0.9) over+=badge((x0+x1)/2,yy-38,'1 METRE+',{sc:popS(t,q.n40e-0.05),fs:26,bg:'#FFD166'}); }
  if(t>=q.warm&&t<q.off0) over+=badge(840,56,'ROOM: WARM',{sc:popS(t,q.warm+0.3)*(1-A(t,q.off0-0.25,q.off0)),fs:28,bg:'#FF9A3D'});
  if(t>=q.off1-0.1) over+=badge(840,56,'HEATER: OFF ✓',{sc:popS(t,q.off1-0.05),fs:28,bg:'#3FB27F',fg:'#fff'});
  if(t>=q.off1+0.2) over+=tagUp(SX(BX0+60),SY(BTOP-60),'BLANKET:','MY TURN.',popS(t,q.off1+0.3),'#fff','#2a2018',2);
  return {panel:s,over,shake:0}; }
// ================= PUNCHLINE: EXTENSION CORDS ANONYMOUS =================
function chair(x,y){ return `<g transform="translate(${x},${y})"><rect x="-50" y="-150" width="100" height="110" rx="12" fill="#8A5A3A" stroke="${OL}" stroke-width="4"/><rect x="-58" y="-44" width="116" height="20" rx="6" fill="#A8704A" stroke="${OL}" stroke-width="4"/><path d="M-48,-24 L-52,40 M48,-24 L52,40" stroke="${OL}" stroke-width="8"/></g>`; }
function coil(x,y,col,dark){ let s=''; for(let i=0;i<3;i++) s+=`<ellipse cx="${x}" cy="${y-i*16}" rx="${44-i*6}" ry="15" fill="none" stroke="${OL}" stroke-width="12"/><ellipse cx="${x}" cy="${y-i*16}" rx="${44-i*6}" ry="15" fill="none" stroke="${col}" stroke-width="7"/>`; if(dark) s+=`<path d="M${x-30},${y-6} l10,-4 M${x+16},${y-24} l12,2" stroke="#3a2a24" stroke-width="5" opacity=".7"/>`; return s; }
function cordGuy(x,y,o){ const col=o.col||'#F4F1EC'; let s=coil(x,y,col,o.burnt);
  s+=`<path d="M${x},${y-40} Q${x+6},${y-60} ${x},${y-76}" stroke="${OL}" stroke-width="11" fill="none"/><path d="M${x},${y-40} Q${x+6},${y-60} ${x},${y-76}" stroke="${col}" stroke-width="6" fill="none"/>`;
  const hy=y-110+(o.bob?Math.sin(TREAL*o.bob)*2:0);
  if(o.kind==='charger') s+=`<rect x="${x-30}" y="${hy-34}" width="60" height="60" rx="10" fill="#fff" stroke="${OL}" stroke-width="4"/>`;
  else if(o.kind==='strip') s+=`<rect x="${x-34}" y="${hy-60}" width="68" height="110" rx="12" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/>${[0,1].map(i=>`<g transform="translate(${x},${hy+12+i*22})"><rect x="-10" y="-7" width="5" height="10" fill="${OL}"/><rect x="5" y="-7" width="5" height="10" fill="${OL}"/></g>`).join('')}`;
  else s+=`<rect x="${x-32}" y="${hy-30}" width="64" height="56" rx="10" fill="${o.burnt?'#EBD3BC':col}" stroke="${OL}" stroke-width="4"/><path d="M${x-12},${hy-30} L${x-12},${hy-46} M${x+12},${hy-30} L${x+12},${hy-46}" stroke="#C9B26A" stroke-width="7" stroke-linecap="round"/>`;
  const ey=o.kind==='strip'?hy-34:hy-6; s+=eyeOn(x-13,ey,0.5,o.open==null?1:o.open,o.look||0)+eyeOn(x+13,ey,0.5,o.open==null?1:o.open,o.look||0);
  if(o.sad) s+=`<path d="M${x-20},${ey-14} L${x-6},${ey-18} M${x+20},${ey-14} L${x+6},${ey-18}" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`;
  s+=`<path d="M${x-9},${ey+17} Q${x},${ey+(o.sad?11:23)} ${x+9},${ey+17}" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if(o.burnt) s+=`<path d="M${x-30},${hy-24} l10,4 M${x+18},${hy+12} l10,-6" stroke="#3a2a24" stroke-width="4" opacity=".7"/><g transform="translate(${x+18},${hy-26}) rotate(25)"><rect x="-16" y="-6" width="32" height="12" rx="4" fill="#F3D9B1" stroke="${OL}" stroke-width="2.5"/><path d="M-4,-6 l0,12 M4,-6 l0,12" stroke="#C9A77C" stroke-width="2"/></g>`;
  if(o.glasses) s+=`<circle cx="${x-13}" cy="${ey}" r="13" fill="none" stroke="${OL}" stroke-width="3"/><circle cx="${x+13}" cy="${ey}" r="13" fill="none" stroke="${OL}" stroke-width="3"/><path d="M${x-1},${ey} L${x+1},${ey}" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function punch(t){ const a=P_('m2.0'), ae=PE('m2.0'), b=P_('m2.1'), be=PE('m2.1'), st=a-0.25; let s='';
  s+=`<rect width="1080" height="608" fill="#E9D8BE"/>`; for(let x=0;x<1080;x+=60) s+=`<path d="M${x},0 L${x},440" stroke="#E0CCAE" stroke-width="20"/>`;
  s+=`<rect x="0" y="440" width="1080" height="168" fill="#A87B57"/>`; for(const y of [470,510,560]) s+=`<path d="M0,${y} L1080,${y}" stroke="#946A48" stroke-width="2.5"/>`;
  // banner + coffee corner
  s+=`<g transform="translate(700,64)"><rect x="-330" y="-38" width="660" height="80" rx="10" fill="#3E6FC0" stroke="${OL}" stroke-width="4"/><text y="10" text-anchor="middle" font-size="36" font-weight="900" fill="#fff">EXTENSION CORDS ANONYMOUS</text><text y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#DDE8F2">MEETING 7 PM · FREE COFFEE</text></g>`;
  s+=`<g transform="translate(1030,300)"><rect x="-40" y="0" width="80" height="140" fill="#8A5A3A" stroke="${OL}" stroke-width="4"/><rect x="-24" y="-46" width="48" height="46" rx="6" fill="#5A6070" stroke="${OL}" stroke-width="3"/><path d="M-6,-58 q6,-10 0,-20 M8,-58 q6,-10 0,-20" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></g>`;
  const X=[440,610,780,950];
  s+=`<g transform="translate(700,452) scale(1.25) translate(-700,-452)">`;
  X.forEach(x=>s+=chair(x,452));
  const sp=t>=b-0.05; // our cord speaks
  s+=cordGuy(X[0],410,{kind:'charger',look:3,bob:3,open:1});
  s+=cordGuy(X[1],410,{burnt:1,sad:1,look:t<b?-2:0,bob:sp?9:2});
  s+=cordGuy(X[2],410,{col:'#8A5A3A',look:-3,open:t>be-0.3?1:0.45,bob:2});
  s+=cordGuy(X[3],410,{kind:'strip',glasses:1,look:-4,bob:1.5});
  // clipboard for the therapist
  s+=`<g transform="translate(${X[3]-46},350) rotate(-12)"><rect x="-22" y="-30" width="44" height="58" rx="4" fill="#C9A77C" stroke="${OL}" stroke-width="3"/><rect x="-16" y="-22" width="32" height="44" fill="#fff"/>${[0,1,2].map(i=>`<path d="M-11,${-12+i*10} L${f1(-11+20*clamp((t-st)*0.6-i*0.3))},${-12+i*10}" stroke="#3E6FC0" stroke-width="2.5"/>`).join('')}</g>`;
  s+=`</g>`;
  // coffee table
  s+=`<rect x="520" y="520" width="360" height="22" rx="8" fill="#8A5A3A" stroke="${OL}" stroke-width="4"/><g transform="translate(600,520)"><rect x="-14" y="-28" width="28" height="28" rx="5" fill="#E86A90" stroke="${OL}" stroke-width="3"/></g><g transform="translate(760,520)"><ellipse cx="0" cy="-8" rx="26" ry="9" fill="#C98D4E" stroke="${OL}" stroke-width="3"/><ellipse cx="0" cy="-10" rx="10" ry="4" fill="#E9D8BE"/></g>`;
  // m2.0: BEFORE photo
  if(t<b+0.1){ const z=popS(t,a+0.3)*(1-A(t,b-0.1,b+0.1)); if(z>0.01) s+=`<g transform="translate(588,176) rotate(-4) scale(${f1(z)})"><rect x="-110" y="-80" width="220" height="168" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="-96" y="-66" width="192" height="118" fill="#FFF3D1"/><path d="M-30,30 L-24,-10 L-12,-10 L-6,30Z" fill="#5EA9A0" stroke="${OL}" stroke-width="2.5"/><path d="M-44,-10 L6,-10 L-4,-42 L-34,-42Z" fill="#FFE08A" stroke="${OL}" stroke-width="2.5"/><circle cx="-18" cy="-6" r="40" fill="#FFE08A" opacity=".35"/><path d="M-6,30 Q30,40 60,26" stroke="${OL}" stroke-width="6" fill="none"/><path d="M-6,30 Q30,40 60,26" stroke="#F4F1EC" stroke-width="3" fill="none"/>${eyeOn(50,6,0.32,1,0)}${eyeOn(66,6,0.32,1,0)}<text y="78" text-anchor="middle" font-size="19" font-weight="900" fill="#2a2018">BEFORE: DESK LAMP</text></g>`; }
  if(sp){ s+=bubbleTxt(600,176,popS(t,b),'THEY GAVE ME','A HEATER.');
    if(t>be-0.15) s+=`<g transform="translate(930,150) scale(${f1(popS(t,be-0.1))})"><rect x="-80" y="-28" width="160" height="52" rx="18" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="8" text-anchor="middle" font-size="24" font-weight="900" fill="#2a2018">HI, CORD.</text></g>`;
    if(t>b+0.3) s+=badge(960,560,'SESSION 1 OF 52',{sc:popS(t,b+0.35),fs:22,bg:'#FFD166'}); }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${f1(1-L(t,st,st+0.15))}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ if(kind==='wall') return `<rect x="-24" y="-32" width="48" height="64" rx="9" fill="none" stroke="#fff" stroke-width="6"/><rect x="-10" y="-16" width="6" height="12" fill="#fff"/><rect x="4" y="-16" width="6" height="12" fill="#fff"/><rect x="-10" y="6" width="6" height="12" fill="#fff"/><rect x="4" y="6" width="6" height="12" fill="#fff"/>`;
  if(kind==='nocord') return `<path d="M-30,10 C-10,30 0,-30 30,-6" stroke="#fff" stroke-width="7" fill="none"/><rect x="20" y="-18" width="20" height="18" rx="4" fill="#fff"/><path d="M-32,-32 L32,32" stroke="#FFE14D" stroke-width="8" stroke-linecap="round"/>`;
  if(kind==='bed') return `<rect x="-34" y="-6" width="40" height="22" rx="5" fill="none" stroke="#fff" stroke-width="5"/><rect x="18" y="-26" width="18" height="42" rx="5" fill="none" stroke="#FFE14D" stroke-width="5"/><path d="M-30,28 L34,28" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/>`;
  return `<path d="M-14,-24 A28,28 0 1,0 14,-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0,-32 L0,-4" stroke="#FFE14D" stroke-width="7" stroke-linecap="round"/>`; }
function tip(t){ let over=''; const q=CLIP('m3').start, p0=P_('m3.0'), p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), e=PE('m3.3');
  over+=badge(710,42,'HEATER RULES',{sc:popS(t,q-0.1),fs:30,bg:'#F6C945'});
  const tile=(x,y,ts,te,ic,l1,small,bgc)=>{ if(t<ts) return ''; const hl=t<te; const k=popS(t,ts)*(hl?1.015+0.01*Math.sin(T*6):1);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-56" width="660" height="112" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.05)">${tipIcon(ic)}</g><text x="46" y="${small?-4:11}" text-anchor="middle" font-size="29" font-weight="800" fill="#fff">${l1}</text>${small?`<text x="46" y="29" text-anchor="middle" font-size="21" font-weight="700" fill="#fff">${small}</text>`:''}</g>`; };
  over+=tile(705,146,p0,p1,'wall','STRAIGHT INTO THE WALL','the wall outlet, nothing in between','#3E6FC0')+tile(705,268,p1,p2,'nocord','NEVER AN EXTENSION CORD','and never a power strip','#C8453A')+tile(705,390,p2,p3,'bed','1 METRE FROM BEDS + CURTAINS','(3 feet) and anything that can burn','#2F9A6B')+tile(705,512,p3,e+0.3,'off','OFF WHEN YOU SLEEP','and when you leave the room','#8E5BC2');
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), M6=CLIP('m6'), H3=CLIP('h4'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=H3.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.05) over+=badge(186,430,'BAD IDEA',{sc:popS(t,fz+0.08),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), c=P_('m5.0'), e=PE('m5.2'), d=P_('m6.0'), de=PE('m6.1');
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
    if(t>=goodT().off1) fine.smile=true; }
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
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Warm toes can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><radialGradient id="heatG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF8A3D" stop-opacity=".55"/><stop offset=".6" stop-color="#FF7A2E" stop-opacity=".18"/><stop offset="1" stop-color="#FF7A2E" stop-opacity="0"/></radialGradient>
<radialGradient id="smk" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6E6A74" stop-opacity=".9"/><stop offset=".6" stop-color="#7C7882" stop-opacity=".5"/><stop offset="1" stop-color="#8A8590" stop-opacity="0"/></radialGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU PLUG A HEATER</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">INTO AN EXTENSION CORD?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
