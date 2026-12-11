// ---------- ep31: a shot to warm up in the snow (THERMAL CAM inset, fake-summer music, body DASHBOARD punchline) ----------
const HERO={skin:'#E2B08A',hair:'#3B2A20',top:'#2F8F7E',pants:'#2D3550',shoe:'#3A2A24',hairStyle:'full'};
const JK='#2F8F7E', JKD='#21685B', SHIRT='#F6C945';
const HS=0.8, HX=700, WX0=2330;          // hero scale, bus-stop spot, start of the walk scene
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const KT={};
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'), n11:P_('n1.1'), n11e:PE('n1.1'), h10:P_('h1.0'), h10e:PE('h1.0'), h11:P_('h1.1'), h11e:PE('h1.1'),
  n20:P_('n2.0'), n20e:PE('n2.0'), n21:P_('n2.1'), n21e:PE('n2.1'), h20:P_('h2.0'), h20e:PE('h2.0'),
  n30:P_('n3.0'), n30e:PE('n3.0'), n31:P_('n3.1'), n31e:PE('n3.1'), h30:P_('h3.0'), h31:P_('h3.1'), h31e:PE('h3.1') });
  KT.gulp=KT.h10e+0.08;                 // the shot goes down (between "One little shot..." and "and I'm warm!")
  KT.shades=KT.n20+1.05;                // "So hot..." -> sunglasses
  KT.walk0=KT.h20+1.25; KT.cut=KT.n30-0.2; KT.fz=KT.h31e+0.6; KT.hxF=WX0+(KT.h30-KT.cut)*mix(95,35,0.85); return KT; }
function camK(t,K){ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); return K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); } } return K[K.length-1][1]; }
const ARM1=50, ARM2=46;
const aR=(x,y,b=-1)=>ik(44,-158,x,y,ARM1,ARM2,b), aL=(x,y,b=1)=>ik(-44,-158,x,y,ARM1,ARM2,b);
// ================= THERMAL PALETTE =================
const TP=['#140B30','#2A1C8C','#2F5BFF','#9A2AD0','#FF3D6E','#FF8A1F','#FFD23F','#FFF6C8'];
function heat(v){ v=clamp(v)*(TP.length-1); const i=Math.min(TP.length-2,Math.floor(v)); return lc(TP[i],TP[i+1],v-i); }
// ================= PROPS =================
function glass(hx,hy,full,rot){ // tiny shot glass in a hand (local coords)
  const lv=clamp(full); return `<g transform="translate(${hx},${hy-14}) rotate(${rot||0}) scale(1.35)"><path d="M-10,-14 L10,-14 L7,12 L-7,12Z" fill="#DDEFF7" fill-opacity=".55" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${lv>0.02?`<path d="M${-9+3*(1-lv)},${12-24*lv} L${9-3*(1-lv)},${12-24*lv} L7,11 L-7,11Z" fill="#D9892B"/>`:''}<path d="M-6,-10 L-4,8" stroke="#fff" stroke-width="2.5" opacity=".8"/></g>`; }
function teaCup(hx,hy,rot,steam){ let s=`<g transform="translate(${hx},${hy-10}) rotate(${rot||0})"><path d="M-14,-16 L14,-16 L11,14 L-11,14Z" fill="#C8453A" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="-15" y="-19" width="30" height="7" rx="3" fill="#9C9690" stroke="${OL}" stroke-width="2.5"/></g>`;
  if(steam>0) for(let i=0;i<3;i++){ const p=(T*0.7+i/3)%1; s+=`<path d="M${hx-8+i*8},${hy-32-p*40} q6,-8 0,-16 q-6,-8 0,-16" stroke="#fff" stroke-width="3" fill="none" opacity="${steam*(1-p)*0.8}" stroke-linecap="round"/>`; } return s; }
function thermos(hx,hy){ return `<g transform="translate(${hx},${hy+6})"><rect x="-11" y="-46" width="22" height="56" rx="7" fill="#5A6470" stroke="${OL}" stroke-width="3"/><rect x="-11" y="-30" width="22" height="8" fill="#C8453A"/><rect x="-7" y="-52" width="14" height="8" rx="2" fill="#3A404A" stroke="${OL}" stroke-width="2"/></g>`; }
function coldHand(hx,hy,k){ if(k<=0.01) return ''; return `<circle cx="${hx}" cy="${hy}" r="13" fill="${lc(HERO.skin,'#9FB7E6',k)}" stroke="${OL}" stroke-width="4"/>`+(k>0.5?`<path d="M${hx-6},${hy-4} l4,0 M${hx+2},${hy+4} l4,0" stroke="#fff" stroke-width="2.5" opacity="${k}"/>`:''); }
// jacket drawn in the person's mid layer: V opening down to the zipper (z 0 open .. 1 closed)
function jacketMid(z,col,dark,shirt,palm){ const yz=mix(-64,-170,clamp(z)), W=30; let s='';
  s+=`<path d="M-47,-150 L47,-150 M-47,-124 L47,-124 M-47,-98 L47,-98 M-46,-76 L46,-76" stroke="${dark}" stroke-width="3" opacity=".55"/>`;
  if(yz>-168){ s+=`<path d="M${-W},-174 L${W},-174 L0,${yz}Z" fill="${shirt}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
    if(palm&&yz>-120) s+=`<g opacity="${clamp((yz+120)/40)}"><path d="M-4,-128 q-14,-10 -22,0 M-4,-128 q-6,-16 6,-20 M-4,-128 q12,-10 20,-2" stroke="#3E8A55" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-4,-128 L-2,-104" stroke="#8A5A34" stroke-width="4"/><circle cx="10" cy="-150" r="5" fill="#FF8A1F"/></g>`; }
  s+=`<path d="M0,${yz} L0,-62" stroke="${OL}" stroke-width="3"/><rect x="-4" y="${yz-2}" width="8" height="12" rx="2" fill="#C9CED6" stroke="${OL}" stroke-width="2"/>`;
  s+=`<path d="M-38,-176 Q-30,-160 ${-W+4},-170 M38,-176 Q30,-160 ${W-4},-170" stroke="${dark}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  return s; }
function beanie(dy,col='#E5383B',band='#B8302A'){ return `<g transform="translate(0,${-dy})"><path d="M-64,-266 C-64,-336 64,-336 64,-266Z" fill="${col}" stroke="${OL}" stroke-width="4"/><rect x="-68" y="-284" width="136" height="24" rx="11" fill="${band}" stroke="${OL}" stroke-width="4"/><path d="M-50,-282 L-50,-262 M-30,-282 L-30,-262 M-10,-282 L-10,-262 M10,-282 L10,-262 M30,-282 L30,-262 M50,-282 L50,-262" stroke="${OL}" stroke-width="2" opacity=".35"/><circle cx="0" cy="-334" r="15" fill="#fff" stroke="${OL}" stroke-width="4"/></g>`; }
function frost(k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<14;i++){ const a=Math.PI*(1.08+i*0.06), r=64+hsh(i)*6; s+=`<circle cx="${Math.cos(a)*r}" cy="${-262+Math.sin(a)*r*0.9}" r="${2.5+hsh(i+5)*2.5}" fill="#fff" opacity="${k*0.9}"/>`; }
  return s+`<path d="M-34,-260 L-13,-262 M34,-260 L13,-262" stroke="#fff" stroke-width="3" opacity="${k*0.8}" stroke-linecap="round"/>`; }
// ================= WORLD: night street with a bus stop, then the road out of town =================
function sky(){ let s=`<rect x="-3000" y="-2000" width="9000" height="2100" fill="url(#nightSky)"/>`;
  for(let i=0;i<70;i++){ const x=-1200+hsh(i)*5200, y=-900+hsh(i+40)*560, tw=0.5+0.5*Math.sin(T*3+i); s+=`<circle cx="${x}" cy="${y}" r="${1.2+hsh(i+9)*1.6}" fill="#fff" opacity="${0.35+0.4*tw}"/>`; }
  return s; }
function moon(cx){ return `<circle cx="${cx}" cy="-640" r="120" fill="url(#moonGlow)"/><circle cx="${cx}" cy="-640" r="44" fill="#F4F1DE" stroke="#D9D2B0" stroke-width="3"/><circle cx="${cx-12}" cy="-650" r="8" fill="#E2DCC0"/><circle cx="${cx+14}" cy="-628" r="6" fill="#E2DCC0"/>`; }
function skyline(px){ let s=''; // far city, parallax by px
  for(let i=0;i<26;i++){ const bx=-900+i*120+px, bw=90+hsh(i)*50, bh=160+hsh(i+3)*260; s+=`<rect x="${bx}" y="${-120-bh}" width="${bw}" height="${bh+40}" fill="#232B4A"/>`;
    for(let j=0;j<Math.floor(bh/40);j++) for(let k=0;k<3;k++){ if(hsh(i*31+j*7+k)>0.55) s+=`<rect x="${bx+12+k*26}" y="${-100-bh+j*40}" width="12" height="16" fill="#FFD98A" opacity="${0.55+0.3*hsh(i+j+k)}"/>`; } }
  return s; }
function houses(x0,n){ let s=''; for(let i=0;i<n;i++){ const x=x0+i*330+hsh(i)*60, w=200+hsh(i+2)*60, h=150+hsh(i+5)*40, c=['#5A4A6A','#4A5A72','#6A4F4A','#4F6A5E'][i%4];
    s+=`<rect x="${x}" y="${-70-h}" width="${w}" height="${h}" fill="${c}" stroke="${OLF}" stroke-width="3"/><path d="M${x-14},${-70-h} L${x+w/2},${-70-h-90} L${x+w+14},${-70-h}Z" fill="#3A2F44" stroke="${OLF}" stroke-width="3"/><path d="M${x-14},${-70-h} L${x+w/2},${-70-h-90} L${x+w+14},${-70-h} L${x+w},${-70-h-6} L${x+w/2},${-70-h-80} L${x},${-70-h-6}Z" fill="#F4F6FA"/>`;
    s+=`<rect x="${x+28}" y="${-50-h}" width="46" height="46" fill="#FFD98A" stroke="${OLF}" stroke-width="3"/><path d="M${x+51},${-50-h} L${x+51},${-4-h} M${x+28},${-27-h} L${x+74},${-27-h}" stroke="${OLF}" stroke-width="3"/>`;
    s+=`<rect x="${x+w-80}" y="${-50-h}" width="46" height="46" fill="${hsh(i+8)>0.4?'#FFD98A':'#2E3550'}" stroke="${OLF}" stroke-width="3"/><path d="M${x+w*0.55},${-70-h-60} l0,-34 l22,0 l0,22" fill="#4A3B44" stroke="${OLF}" stroke-width="3"/>`;
    if(hsh(i+11)>0.3){ const p=(T*0.25+i*0.3)%1; s+=`<circle cx="${x+w*0.55+11+p*30}" cy="${-70-h-100-p*80}" r="${10+p*16}" fill="#C9CED6" opacity="${0.4*(1-p)}"/>`; } }
  return s; }
function fir(x,y,sc,snowy=1){ let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect x="-9" y="-30" width="18" height="34" fill="#5A3B2A" stroke="${OL}" stroke-width="3"/>`;
  [[-30,90,-130],[-100,74,-190],[-160,56,-240]].forEach(([y0,w,yt])=>{ s+=`<path d="M${-w},${y0} L0,${yt} L${w},${y0}Z" fill="#2E5E4A" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`; if(snowy) s+=`<path d="M${-w+8},${y0-2} Q${-w/2},${y0-16} 0,${y0-6} Q${w/2},${y0-16} ${w-8},${y0-2} L${w*0.45},${(y0+yt)/2+6} L0,${yt+8} L${-w*0.45},${(y0+yt)/2+6}Z" fill="#F4F6FA" opacity=".9"/>`; });
  return s+`</g>`; }
function lamp(x,on=1){ return `<path d="M${x-120},20 L${x-26},-330 L${x+26},-330 L${x+120},20Z" fill="url(#lampCone)" opacity="${0.8*on}"/><rect x="${x-6}" y="-360" width="12" height="380" fill="#3A404A" stroke="${OL}" stroke-width="3"/><path d="M${x},-360 Q${x+10},-392 ${x+44},-384" stroke="#3A404A" stroke-width="10" fill="none"/><path d="M${x+22},-384 L${x+66},-384 L${x+58},-368 L${x+30},-368Z" fill="#5C6470" stroke="${OL}" stroke-width="3"/><ellipse cx="${x+44}" cy="-366" rx="16" ry="6" fill="#FFF1B8"/><circle cx="${x+44}" cy="-360" r="60" fill="url(#lampGlow2)" opacity="${on}"/><rect x="${x-10}" y="-366" width="20" height="8" fill="#F4F6FA"/>`; }
function road(x0,x1){ let s=`<rect x="${x0}" y="-80" width="${x1-x0}" height="70" fill="#4A4E5A"/><rect x="${x0}" y="-86" width="${x1-x0}" height="10" fill="#F4F6FA"/>`;
  for(let x=Math.ceil(x0/160)*160;x<x1;x+=160) s+=`<rect x="${x}" y="-48" width="80" height="6" fill="#E8E2C8" opacity=".55"/>`;
  s+=`<path d="M${x0},-62 L${x1},-62 M${x0},-30 L${x1},-30" stroke="#6B7080" stroke-width="5" opacity=".6"/>`;
  return s; }
function sidewalk(x0,x1){ let s=`<rect x="${x0}" y="-12" width="${x1-x0}" height="220" fill="#DDE6F0"/><rect x="${x0}" y="-14" width="${x1-x0}" height="8" fill="#9AA6B4"/>`;
  for(let i=0;i<Math.floor((x1-x0)/55);i++){ const x=x0+i*55+hsh(i)*30; s+=`<ellipse cx="${x}" cy="${14+hsh(i+3)*20}" rx="${10+hsh(i+5)*8}" ry="3" fill="#B9C6D6" opacity=".7"/>`; }
  return s; }
function snowbank(x0,x1,y){ let d=`M${x0},${y+120} L${x0},${y}`; for(let x=x0;x<=x1;x+=60) d+=` Q${x+30},${y-22-hsh(x)*16} ${x+60},${y}`; return `<path d="${d} L${x1},${y+120}Z" fill="#F4F6FA" stroke="#C9D3E0" stroke-width="3"/>`; }
function shelter(x0,o){ const x1=x0+380; let s='';
  // back glass + ad poster (ironic summer ad) + bench + LED board
  s+=`<rect x="${x0}" y="-300" width="380" height="290" fill="#9FC3E6" fill-opacity=".16" stroke="#7D8794" stroke-width="4"/>`;
  s+=`<g transform="translate(${x0+40},-250) scale(1,0.94)"><rect width="140" height="190" rx="6" fill="#FFB347" stroke="${OL}" stroke-width="4"/><rect x="0" y="120" width="140" height="70" fill="#4FB0E0"/><circle cx="96" cy="44" r="22" fill="#FFE07A"/><path d="M30,120 L34,70 M34,70 q-24,-8 -30,6 M34,70 q-6,-22 14,-24 M34,70 q20,-6 26,8" stroke="#2E5E4A" stroke-width="6" fill="none" stroke-linecap="round"/><text x="70" y="160" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">SUMMER</text><text x="70" y="182" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">IS COMING</text></g>`;
  s+=`<rect x="${x1+4}" y="-246" width="24" height="8" fill="#5C6470"/><g transform="translate(${x1+24},-270)"><rect width="150" height="58" rx="6" fill="#141218" stroke="${OL}" stroke-width="3"/><text x="16" y="24" font-size="17" font-weight="900" fill="#FFB347" font-family="monospace">N7</text><text x="75" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#FFB347" font-family="monospace">HOME</text>`;
  const msg=o.led||'LATE'; const bl=msg==='LATE'?(Math.sin(T*6)>0?1:0.3):1; s+=`<text x="75" y="48" text-anchor="middle" font-size="17" font-weight="900" fill="${msg==='LATE'?'#FF6B5E':'#7CF0A0'}" opacity="${bl}" font-family="monospace">${msg}</text></g>`;
  s+=`<rect x="${x0+190}" y="-118" width="170" height="14" rx="4" fill="#8A5A34" stroke="${OL}" stroke-width="3"/><path d="M${x0+205},-104 L${x0+205},-60 M${x0+345},-104 L${x0+345},-60" stroke="#3A404A" stroke-width="6"/>`;
  // posts + roof with snow + temperature display
  s+=`<rect x="${x0-8}" y="-312" width="12" height="304" fill="#5C6470" stroke="${OL}" stroke-width="3"/><rect x="${x1-4}" y="-312" width="12" height="304" fill="#5C6470" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="${x0-30}" y="-336" width="440" height="28" rx="6" fill="#3A404A" stroke="${OL}" stroke-width="4"/><path d="M${x0-34},-336 Q${x0+60},-364 ${x0+180},-344 Q${x0+300},-366 ${x1+34},-336Z" fill="#F4F6FA" stroke="#C9D3E0" stroke-width="3"/>`;
  for(let i=0;i<9;i++){ const ix=x0-20+i*50; s+=`<path d="M${ix},-308 L${ix+5},${-308+10+hsh(i)*16} L${ix+10},-308Z" fill="#E6F4FB" stroke="#A9CFE2" stroke-width="2"/>`; }
  s+=`<g transform="translate(${x1-110},-404)"><rect x="-4" y="40" width="8" height="30" fill="#3A404A"/><rect x="-84" y="-30" width="168" height="72" rx="10" fill="#141218" stroke="${OL}" stroke-width="4"/><text x="0" y="24" text-anchor="middle" font-size="46" font-weight="900" fill="#FF6B5E" font-family="monospace">-10°C</text></g>`;
  s+=`<g transform="translate(${x1+70},0)"><rect x="-26" y="-70" width="52" height="70" rx="6" fill="#3A6B4E" stroke="${OL}" stroke-width="3.5"/><rect x="-30" y="-78" width="60" height="12" rx="4" fill="#2E5540" stroke="${OL}" stroke-width="3"/><text x="0" y="-36" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">BIN</text></g>`;
  return s; }
function snowman(x,o={}){ const sc=o.sc||1; let s=`<g transform="translate(${x},0) scale(${sc})">`;
  s+=`<circle cx="0" cy="-58" r="60" fill="#F4F6FA" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-156" r="44" fill="#F4F6FA" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-232" r="34" fill="#F4F6FA" stroke="${OL}" stroke-width="4"/>`;
  s+=`<path d="M-40,-160 L-96,-196 M-96,-196 l-14,-6 M-96,-196 l-4,-14 M40,-160 L96,-190 M96,-190 l14,-8 M96,-190 l2,-14" stroke="#6B4A2E" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M-34,-200 Q0,-184 34,-200" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-34,-200 Q0,-184 34,-200" stroke="#E5383B" stroke-width="15" fill="none" stroke-linecap="round"/><rect x="14" y="-198" width="16" height="50" rx="5" fill="#E5383B" stroke="${OL}" stroke-width="3.5"/><path d="M16,-180 L28,-180 M16,-166 L28,-166" stroke="#fff" stroke-width="3"/>`;
  s+=`<rect x="-30" y="-280" width="60" height="12" rx="3" fill="#1E1A24"/><rect x="-20" y="-316" width="40" height="40" rx="4" fill="#1E1A24"/><circle cx="-12" cy="-238" r="5" fill="#1E1A24"/><circle cx="12" cy="-238" r="5" fill="#1E1A24"/><path d="M0,-228 L26,-222 L0,-218Z" fill="#FF8A1F" stroke="${OL}" stroke-width="2"/>`;
  s+= o.smug? `<path d="M-14,-212 Q0,-204 14,-214" stroke="#1E1A24" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-20,-250 L-4,-246 M20,-250 L4,-246" stroke="#1E1A24" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M-12,-212 Q0,-206 12,-212" stroke="#1E1A24" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s+=[-150,-128,-104,-76].map(y=>`<circle cx="0" cy="${y}" r="5" fill="#1E1A24"/>`).join('');
  return s+`</g>`; }
function roadSign(x){ return `<g transform="translate(${x},0)"><rect x="-5" y="-260" width="10" height="260" fill="#9AA6B4" stroke="${OL}" stroke-width="3"/><path d="M-70,-250 L60,-250 L84,-222 L60,-194 L-70,-194Z" fill="#2E7A4E" stroke="#fff" stroke-width="4"/><text x="0" y="-213" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">HOME 6 KM</text><path d="M-70,-196 Q0,-214 84,-198" stroke="#F4F6FA" stroke-width="6" fill="none"/></g>`; }
function fence(x0,x1){ let s=''; for(let x=x0;x<x1;x+=46) s+=`<rect x="${x}" y="-120" width="14" height="90" rx="3" fill="#8A6A4A" stroke="${OL}" stroke-width="2.5"/><rect x="${x}" y="-126" width="14" height="10" rx="5" fill="#F4F6FA"/>`; return s+`<rect x="${x0}" y="-100" width="${x1-x0}" height="10" fill="#7A5A3A" stroke="${OL}" stroke-width="2.5"/><rect x="${x0}" y="-64" width="${x1-x0}" height="10" fill="#7A5A3A" stroke="${OL}" stroke-width="2.5"/>`; }
function bus(x,o={}){ // side view, front facing LEFT; x = front bumper
  let s=`<g transform="translate(${x},-30)">`; const L=760;
  s+=`<path d="M0,-40 L0,-250 Q0,-290 40,-290 L${L},-290 L${L},-40 Q${L},-14 ${L-26},-14 L26,-14 Q0,-14 0,-40Z" fill="#E5A93A" stroke="${OL}" stroke-width="5"/>`;
  s+=`<rect x="0" y="-120" width="${L}" height="22" fill="#C8453A"/>`;
  s+=`<path d="M6,-270 L60,-270 L60,-140 L6,-140Z" fill="#BFE3F6" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<6;i++) s+=`<rect x="${96+i*108}" y="-262" width="92" height="96" rx="8" fill="#FFE7A3" stroke="${OL}" stroke-width="4"/>`;
  const dor=o.door||0; s+=`<rect x="70" y="-250" width="${26*(1-dor)+2}" height="226" fill="#BFE3F6" stroke="${OL}" stroke-width="3"/><rect x="${126-26*(1-dor)}" y="-250" width="${26*(1-dor)+2}" height="226" fill="#BFE3F6" stroke="${OL}" stroke-width="3"/>${dor>0.1?`<rect x="98" y="-250" width="${28*dor}" height="226" fill="#FFE7A3" opacity=".8"/>`:''}`;
  s+=`<rect x="14" y="-286" width="150" height="22" rx="4" fill="#141218"/><text x="89" y="-269" text-anchor="middle" font-size="17" font-weight="900" fill="#FFB347" font-family="monospace">N7 HOME</text>`;
  s+=`<circle cx="-10" cy="-60" r="70" fill="url(#lampGlow2)" opacity=".9"/><rect x="-6" y="-72" width="16" height="22" rx="5" fill="#FFF6C8" stroke="${OL}" stroke-width="3"/>`;
  const wr=-(o.roll||0)*57; [150,620].forEach(wx=>{ s+=`<g transform="translate(${wx},-14) rotate(${wr})"><circle r="42" fill="#2A2730" stroke="${OL}" stroke-width="4"/><circle r="18" fill="#9AA6B4" stroke="${OL}" stroke-width="3"/><path d="M-18,0 L18,0 M0,-18 L0,18" stroke="${OL}" stroke-width="3"/></g>`; });
  s+=`<path d="M0,-292 Q300,-312 ${L},-292" stroke="#F4F6FA" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  return s+`</g>`; }
function snowfall(dens,wind){ let s=''; const n=Math.round(90*dens); for(let i=0;i<n;i++){ const sp=40+hsh(i)*60, ph=hsh(i+7);
  const y=((ph*700+T*sp)%700)-46, x=((hsh(i+3)*1240+T*wind*(0.6+hsh(i+2))+Math.sin(T*1.3+i)*14-CAM.x*0.12*(0.5+hsh(i+5)))%1240+1240)%1240-80;
  const r=1.6+hsh(i+11)*3.4; s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.55+0.4*hsh(i+13)}"/>`; }
  if(wind>80) for(let i=0;i<8;i++){ const p=(T*1.6+i/8)%1; s+=`<path d="M${p*1300-200},${60+i*66} l120,8" stroke="#fff" stroke-width="2.5" opacity="${0.25*Math.sin(p*Math.PI)}" stroke-linecap="round"/>`; }
  return s; }
function world(o){ let s=sky(); const cx=CAM.x;
  s+=moon(cx*0.85+300);
  s+=`<g transform="translate(${cx*0.6},0)">`+skyline(-500)+`</g>`;
  s+=`<g transform="translate(${cx*0.25},0)">`+houses(-1200,14)+`</g>`;
  s+=`<rect x="-3000" y="-80" width="9000" height="12" fill="#C9D3E0"/>`;
  s+=snowbank(-1600,4200,-96);
  // far side trees on the outskirts
  for(let i=0;i<10;i++){ const fx=1900+i*240+hsh(i)*60; if(KT.hxF&&fx>KT.hxF-640&&fx<KT.hxF-90) continue; s+=fir(fx,-96,0.8+hsh(i+4)*0.3); }
  s+=road(-1600,4200);
  if(o.bus!=null) s+=bus(o.bus,o.busO||{});
  s+=sidewalk(-1600,4200);
  s+=lamp(1060)+lamp(-200)+lamp(2020)+lamp(3050);
  s+=shelter(430,{led:o.led});
  if(o.benchGlass) s+=glass(626,-121,1,0);
  s+=fence(1800,2150)+snowman(2850,{smug:o.smug});
  if(o.hero) s+=o.hero;
  s+=snowbank(-1600,4200,150);
  return s; }
// ================= HERO STATES =================
function heroO(o){ return Object.assign({x:HX,y:0,s:HS,seed:1,face:'neutral',blink:blinkAt(T,1),mouth:envOf('hero'),armL:aL(-42,-82,-1),armR:aR(42,-82,1)},o); }
function midOf(z,hat,extra=''){ return jacketMid(z,JK,JKD,SHIRT,true)+(hat!=null?beanie(hat):'')+extra; }
function stamp(t,a){ return t>=a?Math.sin(T*55)*0:0; }
function heroBad(t){ const k=kt(); let o=heroO({}); let st=Object.assign({},HERO);
  let z=0.55, gl=1, cold=0, hold=null, holdL=null, hand=0;
  if(t<k.walk0){
    // hook: cold, stamping feet, tiny shiver; glass in the right hand
    const raise=E(t,k.h10+0.25,k.gulp-0.1)*(1-E(t,k.gulp+0.15,k.h11+0.25));
    const tilt=E(t,k.gulp-0.2,k.gulp+0.05)*(1-E(t,k.gulp+0.2,k.gulp+0.45));
    gl=1-E(t,k.gulp-0.15,k.gulp+0.1);
    const rp=lerpA([40,-96],[14,-206],raise); o.armR=aR(rp[0],rp[1],raise>0.4?1:-1);
    o.armL=aL(-40,-82,-1);
    hold=(hx,hy)=>glass(hx,hy,gl,-70*tilt);
    o.shake=t<k.gulp?0.35:0; o.face=t<k.h10?'scared':(t<k.gulp?'grin':'happy');
    if(t<k.h10) { o.lookX=-3; o.lookY=2; }
    if(t>=k.h10&&t<k.gulp-0.3){ o.face='grin'; o.lookX=3; }
    if(t>=k.gulp-0.25&&t<k.gulp+0.3){ o.face='neutral'; o.blink=1; }
    if(t>=k.gulp+0.3){ o.face='happy'; }
    // feeling hot: fan himself, shades, unzip
    if(t>=k.n20){ const fan=Math.sin(T*14)*10; o.armL=aL(-44+fan*0.3,-196+fan,1); o.face='grin'; o.sweat=1; }
    if(t>=k.shades-0.35&&t<k.shades+0.1){ o.armL=aL(-30,-236,1); }
    if(t>=k.n21-0.05){ const u=E(t,k.n21,k.n21e); z=mix(0.55,0,u); o.armL=aL(mix(-10,-34,u),mix(-170,-110,u),-1); o.armR=aR(mix(14,34,u),mix(-178,-120,u),1); o.sweat=1; o.face='grin'; }
    if(t>=k.h20-0.1){ // points down the road, then turns to walk
      const p=E(t,k.h20,k.h20+0.5); o.armR=aR(mix(40,104,p),mix(-100,-210,p),-1); o.armL=aL(-42,-82,-1); o.face=t<k.h20+1.0?'proud':'grin'; o.lookX=4; o.sweat=0; z=0; }
    if(t>=k.h20+0.1){ hold=null; }
  } else { // walking off to the right
    const w=t-k.walk0; o.x=HX+w*150; o.walk=(o.x/90)%1; o.armL=aL(-48,-80,-1); o.armR=aR(48,-80,1); o.face='grin'; o.lookX=4; z=0; gl=0; hold=null; }
  const shades=t>=k.shades?1:0;
  o.shades=shades; o.mid=midOf(z,null);
  if(hold) o.holdR=hold;
  // cheeks glow after the shot
  if(t>=k.gulp) st.skin=lc(HERO.skin,'#F2957A',0.35*A(t,k.gulp,k.gulp+1.0));
  o.legsSvg=null; return {o,st}; }
function heroWalk(t){ const k=kt(); // 20 minutes later, out of town
  const u=t-k.cut; const sp=mix(95,35,A(t,k.n30,k.h30)); let x=WX0+u*sp; if(t>=k.h30) x=WX0+(k.h30-k.cut)*mix(95,35,0.85)+ (t-k.h30)*8;
  let o=heroO({x}); let st=Object.assign({},HERO);
  const cold=A(t,k.n30,k.h31); st.skin=lc(HERO.skin,'#C9C2D6',0.6*cold);
  const walking=t<k.h30-0.2; if(walking) o.walk=(x/70)%1;
  o.armL=aL(26,-126,-1); o.armR=aR(-24,-122,1);   // hugging himself
  o.shake=0.35+0.9*cold; o.shades=1; o.lean=6*cold; o.face='grin';
  if(t>=k.n31-0.2){ o.face='happy'; }
  if(t>=k.h30-0.2){ o.face='bored'; o.lookY=3; o.tilt=-6; o.shades=0; o.mouth=Math.max(o.mouth,0)*0.8; }
  if(t>=k.n30+1.1&&t<k.n31+0.6){ o.armR=aR(54,-150,-1); o.face='grin'; } // shows his hand: thumbs up he can't feel
  const hk=0.4+0.6*A(t,k.n30+0.6,k.n30+1.6);
  o.holdR=(hx,hy)=>coldHand(hx,hy,hk)+(t>=k.n30+1.1&&t<k.n31+0.6?`<rect x="${hx-5}" y="${hy-30}" width="11" height="22" rx="5" fill="${lc(HERO.skin,'#9FB7E6',hk)}" stroke="${OL}" stroke-width="3"/>`:'');
  o.holdL=(hx,hy)=>coldHand(hx,hy,hk);
  o.mid=midOf(0,null,frost(cold));
  return {o,st}; }
// ================= WIDGETS =================
function thermalInset(x,y,sc,skinV,coreV,handV,label,lcol){ if(sc<=0.01) return ''; const W=250, H=172;
  const st={skin:heat(skinV),hair:heat(0.18),top:heat(coreV),pants:heat(0.12),shoe:heat(0.08),hairStyle:'full'};
  const k=kt(); const tt=T; let p={x:W/2-8,y:H+58,s:0.62,seed:1,face:'neutral',blink:blinkAt(T,1),armL:aL(-42,-82,-1),armR:aR(42,-82,1),mouth:0};
  p.mid=`<path d="M-30,-174 L30,-174 L0,-70Z" fill="${heat(coreV*0.9+0.08)}" opacity=".9"/>`;
  p.holdR=(hx,hy)=>`<circle cx="${hx}" cy="${hy}" r="13" fill="${heat(handV)}" stroke="${OL}" stroke-width="4"/>`; p.holdL=p.holdR;
  let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect x="-4" y="-4" width="${W+8}" height="${H+8}" rx="16" fill="#0B0820" stroke="#fff" stroke-width="4"/><clipPath id="tic"><rect width="${W}" height="${H}" rx="12"/></clipPath><g clip-path="url(#tic)"><rect width="${W}" height="${H}" fill="${heat(0.06)}"/>`;
  for(let i=0;i<14;i++){ const p2=(T*0.5+hsh(i))%1; s+=`<circle cx="${hsh(i+2)*W}" cy="${p2*H}" r="2.5" fill="${heat(0.2)}"/>`; }
  s+=person(p,st);
  s+=`<rect width="${W}" height="${H}" fill="url(#scan)"/></g>`;
  s+=`<circle cx="18" cy="18" r="7" fill="#FF3D3D" opacity="${Math.sin(T*6)>0?1:0.25}"/><text x="32" y="25" font-size="17" font-weight="900" fill="#fff">THERMAL CAM</text>`;
  s+=`<rect x="${W-26}" y="30" width="14" height="${H-60}" rx="5" fill="url(#heatBar)" stroke="#fff" stroke-width="2"/><text x="${W-19}" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">HOT</text><text x="${W-19}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">COLD</text>`;
  if(label) s+=`<g transform="translate(${W/2-14},${H-20})"><rect x="-86" y="-16" width="172" height="32" rx="10" fill="${lcol||'#FF8A1F'}" stroke="#fff" stroke-width="3"/><text y="7" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${label}</text></g>`;
  return s+`</g>`; }
function feelsW(x,y,sc,feel,real,body,bodyCol){ if(sc<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${sc})"><rect width="258" height="${body?126:88}" rx="16" fill="#1d1b24" stroke="#F6C945" stroke-width="3"/>`;
  s+=`<text x="16" y="34" font-size="20" font-weight="900" fill="#fff">FEELS LIKE</text><text x="242" y="34" text-anchor="end" font-size="24" font-weight="900" fill="#FFD23F">${feel}</text>`;
  s+=`<text x="16" y="70" font-size="20" font-weight="900" fill="#fff">REAL</text><text x="242" y="70" text-anchor="end" font-size="24" font-weight="900" fill="#7FD8FF">${real}</text>`;
  if(body) s+=`<path d="M12,84 L246,84" stroke="#fff" stroke-width="1.5" opacity=".3"/><text x="16" y="112" font-size="20" font-weight="900" fill="#fff">BODY</text><text x="242" y="112" text-anchor="end" font-size="24" font-weight="900" fill="${bodyCol||'#fff'}">${body}</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">DOES A SHOT WARM YOU UP?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+300*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"YES, IT WARMS YOU",0.78,st.cross||0,0)+row(56,"NO, IT ONLY FEELS WARM",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function sideLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',left=true){ if(sc<=0.01) return ''; const w=txt.length*14.5+50; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${left?0:-w}" y="-22" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text x="${left?w/2+8:-w/2-8}" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="${fg}">${left?'◀ ':''}${txt}${left?'':' ▶'}</text></g>`; }
function tag2(x,y,l1,l2,sc,col='#fff',fg='#2a2018',rot=0,left=false){ if(sc<=0.01) return ''; const w=Math.max(l1.length,l2.length)*13+30; const ox=left?-w:0;
  return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${rot})"><rect x="${ox}" y="-34" width="${w}" height="68" rx="12" fill="${col}" stroke="#2a2018" stroke-width="4"/>${left?`<path d="M0,-8 L16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="-7" y="-9" width="6" height="18" fill="${col}"/>`:`<path d="M0,-8 L-16,0 L0,8Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/><rect x="1" y="-9" width="6" height="18" fill="${col}"/>`}<text x="${ox+w/2}" y="-6" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l1}</text><text x="${ox+w/2}" y="22" text-anchor="middle" font-size="20" font-weight="900" fill="${fg}">${l2}</text></g>`; }
function checklist(x,y,k,items){ if(k<=0.01) return ''; let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="0" y="0" width="300" height="${24+items.length*44}" rx="16" fill="#FFFDF8" stroke="#2a2018" stroke-width="4"/>`;
  items.forEach(([txt,on],i)=>{ const yy=34+i*44; s+=`<rect x="16" y="${yy-18}" width="28" height="28" rx="6" fill="${on>0?'#3FB27F':'#fff'}" stroke="#2a2018" stroke-width="3"/>`; if(on>0) s+=`<path d="M22,${yy-4} L29,${yy+3} L40,${yy-10}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${on}"/>`; s+=`<text x="56" y="${yy+6}" font-size="21" font-weight="800" fill="#2a2018">${txt}</text>`; });
  return s+`</g>`; }
function starburst(x,y,k,txt,col='#fff',tc='#E5383B',fs=34){ if(k<=0.01) return ''; let d=''; for(let i=0;i<20;i++){ const a=Math.PI*2*i/20, rr=i%2?70:52; d+=(i?'L':'M')+(Math.cos(a)*rr*1.6).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${tc}">${txt}</text></g>`; }
function card(x,y,k,l1,l2,bg='#141218'){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-190" y="-58" width="380" height="116" rx="18" fill="${bg}" stroke="#fff" stroke-width="5"/><text y="-6" text-anchor="middle" font-size="42" font-weight="900" fill="#fff">${l1}</text><text y="36" text-anchor="middle" font-size="24" font-weight="800" fill="#9FD9F5">${l2}</text></g>`; }
// ================= BAD PATH =================
function badPath(t){ const k=kt(); let panel='', over='', shake=0;
  let ho, cv, smug=0, wind=30, dens=0.7;
  if(t<k.cut){ const h=heroBad(t); ho=person(h.o,h.st);
    const C0=[1.05,770,-150], C1=[1.32,752,-168], C2=[1.22,757,-162], C3=[1.0,860,-150], C4=[0.95,1010,-150];
    cv=camK(t,[[0,C0],[k.n11e-0.1,C0],[k.h10+0.2,C1],[k.h11e,C1],[k.n20+0.3,C2],[k.h20-0.1,C2],[k.h20+0.8,C3],[k.walk0,C3],[k.cut,C4]]);
  } else { const h=heroWalk(t); ho=person(h.o,h.st); const hx=h.o.x; wind=mix(60,130,A(t,k.n30,k.h31)); dens=mix(1.0,1.5,A(t,k.n30,k.h31)); smug=t>=k.n31?1:0;
    const W0=[1.0,hx+90,-150], W1=[1.08,hx+150,-160], W2=[1.45,hx+50,-225];
    cv=camK(t,[[k.cut,W0],[k.n30+0.4,W0],[k.n31-0.1,W1],[k.n31e,W1],[k.h30-0.05,W2]]); }
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  panel=world({hero:ho,led:t>=k.h20-0.2&&t<k.cut?'6 MIN':'LATE',smug});
  over+=snowfall(dens,wind);
  // ----- overlays -----
  // thermal cam values
  const sv=t<k.gulp?0.5:t<k.cut?mix(0.5,0.97,A(t,k.gulp,k.gulp+1.2)):mix(0.62,0.3,A(t,k.n30,k.h31));
  const cvv=t<k.gulp?0.72:t<k.cut?mix(0.72,0.6,A(t,k.gulp,k.n21e)):mix(0.52,0.33,A(t,k.n30,k.h31));
  const hv=t<k.cut?sv:mix(0.4,0.12,A(t,k.n30,k.n30+1.6));
  let lab=null, lcol='#FF8A1F'; if(t>=k.gulp+0.5&&t<k.cut){ lab='SKIN: HOT'; } if(t>=k.n30+0.6){ lab='EVERYTHING: COLD'; lcol='#2F5BFF'; }
  over+=thermalInset(22,20,popS(t,-0.4),sv,cvv,hv,lab,lcol);
  // feels/real widget (after the shot)
  if(t>=k.gulp+0.6){ const kk=popS(t,k.gulp+0.6); const fl=t<k.n30?'+'+Math.round(mix(-10,25,A(t,k.gulp+0.6,k.n20e)))+'°':'+25° ☀';
    const body=t>=k.n30?(mix(37.0,35.4,A(t,k.n30,k.h31)).toFixed(1)+'° ↓'):null; over+=feelsW(22,212,0.92*kk,fl,'-10° ❄',body,'#FF6B5E'); }
  // GUESS poll (top right) during the hook
  over+=poll(812,96,0.5*popS(t,k.n11-0.1)*(1-A(t,k.h11+0.1,k.h11+0.4)),{fill:A(t,k.n11,k.h10+0.6)});
  // "-10" and LATE callouts in frame 1
  if(t<k.h10+0.3) over+=sideLbl(SX(770)+10,SY(-404)+60,'MINUS TEN',popS(t,0.12)*(1-A(t,k.h10,k.h10+0.3))*0,'#E5383B','#fff',true);
  // glass tag (dark humour)
  if(t>=k.h10-0.1&&t<k.gulp+0.6){ const kk=popS(t,k.h10)*(1-A(t,k.gulp+0.2,k.gulp+0.5)); over+=tag2(SX(HX+70),SY(-120),'100% WARM FEELING','0% ACTUAL WARM',kk*0.9,'#FFF3B0'); }
  if(t>=k.gulp-0.05&&t<k.gulp+0.9) over+=starburst(SX(HX)+170,SY(-250),1.15*popS(t,k.gulp,0.2)*(1-A(t,k.gulp+0.6,k.gulp+0.9)),'GULP',undefined,'#D9892B',32);
  // so hot: shades + palm shirt
  if(t>=k.shades&&t<k.n21+0.4) over+=tag2(SX(HX+60),SY(-245),'SUNGLASSES.','IT IS NIGHT.',popS(t,k.shades+0.05)*(1-A(t,k.n21+0.1,k.n21+0.4)),'#fff');
  if(t>=k.n21e-0.2&&t<k.h20+0.2) over+=tag2(SX(HX+70),SY(-130),'JACKET:','OPEN',popS(t,k.n21e-0.15)*(1-A(t,k.h20-0.1,k.h20+0.2)),'#E5383B','#fff');
  // plan tag: bus 6 min vs walk 90 min
  if(t>=k.h20+0.3&&t<k.walk0+0.4){ const kk=popS(t,k.h20+0.4)*(1-A(t,k.walk0,k.walk0+0.35)); over+=tag2(SX(HX+70),SY(-140),'NEXT BUS: 6 MIN','YOUR PLAN: 90 MIN WALK',kk*0.85,'#141218','#FFB347',0,false); }
  // cut to "20 MIN LATER"
  if(t>=k.cut-0.3&&t<k.cut+0.35){ const w=t<k.cut?A(t,k.cut-0.3,k.cut):1-A(t,k.cut,k.cut+0.35); over+=`<rect width="1080" height="608" fill="#F4F6FA" opacity="${w}"/>`; }
  if(t>=k.cut&&t<k.n30+1.6) over+=card(720,110,popS(t,k.cut+0.05)*(1-A(t,k.n30+1.2,k.n30+1.6)),'20 MIN LATER','still 5 km to go');
  if(t>=k.n30+0.9&&t<k.n31+0.3){ const h=heroWalk(t).o; over+=sideLbl(SX(h.x)+70,SY(-262),'FINGERS: OFFLINE',popS(t,k.n30+1.0)*(1-A(t,k.n31,k.n31+0.3)),'#2F5BFF','#fff',true); }
  if(t>=k.n31-0.1) over+=tag2(SX(2850)-80,SY(-250),'EVEN I','WEAR A SCARF.',popS(t,k.n31)*(1-A(t,k.h30-0.05,k.h30+0.2)),'#fff','#2a2018',0,true);
  if(t>=k.h30) over+=sideLbl(SX(heroWalk(t).o.x)+80,SY(-190),'SHIVERING',popS(t,k.h30+0.1)*1,'#2F5BFF','#fff',true);
  return {panel,over,shake}; }
// ================= PAUSE DIAGRAM =================
function bodyDiag(x,y,hot,leak,core){ // front silhouette with blood + heat arrows
  let s=`<g transform="translate(${x},${y})">`;
  const skinC=heat(mix(0.55,0.97,hot)), coreC=heat(core);
  s+=`<path d="M-70,-150 Q-70,-190 -40,-196 L40,-196 Q70,-190 70,-150 L74,40 L40,40 L36,170 L6,170 L0,60 L-6,170 L-36,170 L-40,40 L-74,40Z" fill="${skinC}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
  s+=`<circle cx="0" cy="-246" r="48" fill="${skinC}" stroke="#fff" stroke-width="4"/>`;
  s+=`<path d="M-46,-150 Q-48,-182 -24,-184 L24,-184 Q48,-182 46,-150 L48,30 L-48,30Z" fill="${coreC}" opacity=".95"/><circle cx="0" cy="-246" r="26" fill="${coreC}" opacity=".95"/>`;
  s+=`<text x="0" y="-60" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">CORE</text>`;
  // blood arrows core -> skin (white outline so they read on orange)
  if(hot>0.02) [[-26,-130,-62,-150],[26,-130,62,-150],[-26,-30,-64,-14],[26,-30,64,-14],[0,-206,-30,-262],[0,-206,30,-262]].forEach(([a,b,c,d],i)=>{ const k=clamp(hot*1.4-i*0.08); if(k<=0) return; const ex=mix(a,c,k), ey=mix(b,d,k);
    s+=`<path d="M${a},${b} L${ex},${ey}" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${k}"/><path d="M${a},${b} L${ex},${ey}" stroke="#E5283B" stroke-width="7" stroke-linecap="round" opacity="${k}"/>`;
    if(k>0.9){ const an=Math.atan2(d-b,c-a)*57.3; s+=`<path d="M-9,-8 L5,0 L-9,8Z" transform="translate(${c},${d}) rotate(${an})" fill="#E5283B" stroke="#fff" stroke-width="2.5"/>`; } });
  // heat leaving the skin
  if(leak>0.02){ for(let i=0;i<10;i++){ const a=-Math.PI*1.05+i*Math.PI*0.235, p=(T*0.8+i/10)%1, r=105+p*110; const cx=Math.cos(a)*r*0.9, cy=-80+Math.sin(a)*r*1.3;
    s+=`<g transform="translate(${cx},${cy}) rotate(${a*57.3+90})" opacity="${leak*Math.sin(p*Math.PI)}"><path d="M0,14 q10,-7 0,-14 q-10,-7 0,-14 q10,-7 0,-14" stroke="#FF8A1F" stroke-width="7" fill="none" stroke-linecap="round"/></g>`; }
    s+=`<g transform="translate(-150,-170)" opacity="${leak}"><rect x="-62" y="-20" width="124" height="40" rx="12" fill="#FF8A1F" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" font-size="21" font-weight="900" fill="#fff">HEAT OUT</text></g>`; }
  return s+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), d=P_('m1.4'), e=PE('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,e+0.3,e+0.6)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  s+=`<rect x="360" y="88" width="700" height="462" rx="24" fill="#120A2E" stroke="#fff" stroke-width="4"/>`;
  if(t<c-0.22){ const hot=A(t,a+0.4,a+1.6), leak=A(t,b+0.6,b+1.6), core=mix(0.7,0.3,A(t,b+1.1,b+2.4));
    s+=bodyDiag(560,370,hot,leak,core);
    s+=tag2(660,190,'BLOOD','TO THE SKIN',popS(t,a+0.5),'#FF3D6E','#fff');
    s+=tag2(660,290,'FEELS','WARM ✓',popS(t,b+0.3),'#FFD23F','#2a2018');
    s+=tag2(660,390,'LOSES HEAT','FASTER ✓✓',popS(t,b+1.3),'#2F5BFF','#fff');
    s+=badge(710,60,'WHAT THE SHOT DOES',{sc:popS(t,a),fs:28,bg:'#F6C945'});
    s+=`<text x="1040" y="536" text-anchor="end" font-size="15" font-weight="700" fill="#fff" opacity=".7">Mayo Clinic · Cleveland Clinic</text>`; }
  else { // not a blanket -> an open window with a nice label
    const k1=popS(t,c-0.22), x1=A(t,c+0.45,c+0.75);
    s+=`<g transform="translate(560,320) scale(${k1})"><rect x="-110" y="-80" width="220" height="160" rx="18" fill="#E5383B" stroke="#fff" stroke-width="4"/>${[-60,-20,20,60].map(xx=>`<path d="M${xx},-80 L${xx},80" stroke="#B8302A" stroke-width="8"/>`).join('')}<text y="122" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">BLANKET</text>${x1>0?`<path d="M-120,-90 L${-120+240*x1},${-90+180*x1} M120,-90 L${120-240*x1},${-90+180*x1}" stroke="#FF3D3D" stroke-width="14" stroke-linecap="round"/>`:''}</g>`;
    const k2=popS(t,d-0.05), op=A(t,d+0.2,d+0.9);
    s+=`<g transform="translate(860,300) scale(${k2})"><rect x="-116" y="-126" width="232" height="242" fill="#F4F1EA" stroke="#fff" stroke-width="4"/><rect x="-104" y="-114" width="208" height="218" fill="#1E2A5A"/>`;
    s+=`<circle cx="50" cy="-70" r="18" fill="#F4F1DE"/>`+[[-80,40],[-30,70],[20,30],[70,60]].map(([xx,hh])=>`<rect x="${xx}" y="${104-hh}" width="40" height="${hh}" fill="#232B4A"/>`).join('');
    for(let i=0;i<16;i++){ const p=(T*1.0+i/16)%1; s+=`<circle cx="${-100+hsh(i)*150+p*130}" cy="${-110+hsh(i+4)*60+p*200}" r="${3+hsh(i+2)*3}" fill="#fff" opacity="${op*(1-p*0.6)}"/>`; }
    s+=`<path d="M-104,-114 L${mix(-2,-150,op)},${mix(-114,-96,op)} L${mix(-2,-150,op)},${mix(104,88,op)} L-104,104Z" fill="#9FC3E6" fill-opacity=".5" stroke="#fff" stroke-width="4"/><path d="M104,-114 L${mix(2,150,op)},${mix(-114,-96,op)} L${mix(2,150,op)},${mix(104,88,op)} L104,104Z" fill="#9FC3E6" fill-opacity=".5" stroke="#fff" stroke-width="4"/>`;
    s+=`<path d="M-126,-136 Q-150,-20 ${-140-10*op+Math.sin(T*5)*6*op},110 L-112,110 L-112,-136Z" fill="#E5383B" stroke="#fff" stroke-width="3"/><path d="M126,-136 Q150,-20 ${140+10*op+Math.sin(T*5+1)*6*op},110 L112,110 L112,-136Z" fill="#E5383B" stroke="#fff" stroke-width="3"/><rect x="-130" y="110" width="260" height="14" rx="4" fill="#F4F1EA" stroke="#fff" stroke-width="3"/>`;
    for(let i=0;i<3;i++){ const p=(T*1.4+i/3)%1; s+=`<path d="M${-60+i*50},${-20+p*120} l${40+p*40},0" stroke="#fff" stroke-width="4" opacity="${op*0.6*Math.sin(p*Math.PI)}" stroke-linecap="round"/>`; }
    s+=`<text y="160" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">OPEN WINDOW</text></g>`;
    const lk=popS(t,P_('m1.4')+1.1); s+=`<g transform="translate(948,206) scale(${lk}) rotate(12)"><path d="M-70,-26 L56,-26 L80,0 L56,26 L-70,26Z" fill="#FFD23F" stroke="#2a2018" stroke-width="4"/><circle cx="56" cy="0" r="6" fill="#fff" stroke="#2a2018" stroke-width="3"/><text x="-6" y="9" text-anchor="middle" font-size="24" font-weight="900" fill="#2a2018">COSY ♥</text></g>`;
    s+=badge(710,60,'THE SHOT IS NOT...',{sc:popS(t,c-0.22),fs:28,bg:'#fff'}); }
  s+=`</g>`;
  if(t>=e+0.25) s+=poll(705,320,0.62*popS(t,e+0.25),{cross:A(t,e+0.5,e+0.85),ok:popS(t,e+0.8)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const G0=CLIP('n4').start; return {G0, no:P_('n4.0'), noE:PE('n4.0'), zip:P_('n4.2'), hat:P_('n4.3'), tea:P_('n4.4'), b0:P_('h4.0'), bE:PE('h4.0'), end:P_('m2.0')-0.25}; }
function goodPath(t){ let panel='', over='', shake=0; const q=goodT();
  let o=heroO({face:'neutral'}); let st=Object.assign({},HERO);
  let z=0.55, hatDy=null, hold=null, holdL=null;
  // 1) no shot: he puts the glass down on the bench behind him
  const put=E(t,q.no+0.2,q.no+0.8)*(1-E(t,q.noE+0.05,q.noE+0.45));
  o.armL=aL(mix(-42,-92,put),mix(-82,-150,put),-1);
  const onBench=t>=q.no+0.8;
  holdL=onBench?null:((hx,hy)=>glass(hx,hy,1,0));
  o.face=t<q.noE?'suspicious':'neutral'; if(t<q.no+0.2) o.lookX=-3;
  if(t>=q.no+0.2&&t<q.noE+0.2) { o.lookX=-5; o.lookY=3; }
  // 2) zip up
  if(t>=q.zip-0.2){ const u=E(t,q.zip-0.05,q.zip+0.45); z=mix(0.55,1,u); const zy=mix(-120,-168,u); o.armR=aR(10,zy,1); if(t>q.zip+0.55) o.armR=aR(42,-82,1); }
  // 3) hat on (slides down from above while both hands pull it on)
  if(t>=q.hat-0.35){ const u=E(t,q.hat-0.3,q.hat+0.35); hatDy=mix(120,0,u); if(t<q.hat+0.55){ o.armL=aL(-62,mix(-300,-262,u),-1); o.armR=aR(62,mix(-300,-262,u),1); } else { o.armL=aL(-42,-82,-1); o.armR=aR(42,-82,1); } }
  // 4) hot tea: thermos in the left hand, cup in the right, sip on "warm"
  let steam=0;
  if(t>=q.tea-0.15){ o.armL=aL(-40,-110,-1); holdL=(hx,hy)=>thermos(hx,hy); const sip=t>=q.b0+1.3?E(t,q.b0+1.3,q.b0+1.7)*(1-E(t,q.bE+0.3,q.bE+0.7)):0; const rp=lerpA([36,-118],[14,-200],sip); o.armR=aR(rp[0],rp[1],sip>0.4?1:-1); steam=1; hold=(hx,hy)=>teaCup(hx,hy,-30*sip,steam); o.face=t<q.b0?'happy':(t<q.b0+1.2?'bored':'happy'); }
  if(t>=q.b0-0.1&&t<q.b0+1.2){ o.face='bored'; o.lookY=2; }
  if(hold) o.holdR=hold; if(holdL) o.holdL=holdL;
  o.mid=midOf(z,hatDy);
  st.skin=lc(HERO.skin,'#F0A68A',0.15*A(t,q.tea,q.tea+1));
  // bus arrives on the road behind him
  const ba=E(t,q.b0-0.4,q.bE+0.2); const busX=mix(1900,360,ba);
  const cv=camK(t,[[q.G0,[1.22,752,-160]],[q.zip-0.2,[1.22,752,-160]],[q.hat+0.2,[1.34,748,-180]],[q.b0-0.3,[1.2,760,-165]],[q.end,[1.02,800,-150]]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
  panel=world({benchGlass:onBench?1:0,hero:person(o,st),led:t<q.b0?'2 MIN':'NOW',bus:busX,busO:{roll:busX/42,door:A(t,q.bE+0.1,q.bE+0.6)}});
  over+=snowfall(0.6,25);
  over+=checklist(22,112,0.84*popS(t,q.G0+0.15),[['NO SHOT',popS(t,q.noE)],['ZIP UP',popS(t,q.zip+0.4)],['HAT ON',popS(t,q.hat+0.4)],['HOT TEA',popS(t,q.tea+0.4)]]);
  if(t>=q.no+0.8&&t<q.tea+0.6){ const kk=popS(t,q.no+0.85)*(1-A(t,q.tea+0.2,q.tea+0.6)); over+=sideLbl(SX(626)-22,SY(-140),'NOT TONIGHT',kk,'#E5383B','#fff',false); }
  if(t>=q.b0+1.4) over+=tag2(SX(HX+60),SY(-150),'REAL WARM','(FROM INSIDE)',popS(t,q.b0+1.5)*(1-A(t,q.end-0.3,q.end)),'#3FB27F','#fff');
  return {panel,over,shake}; }
// ================= PUNCHLINE: body DASHBOARD =================
function gauge(cx,cy,r,v,label,unit,cols){ let s=`<g transform="translate(${cx},${cy})"><circle r="${r}" fill="#0F1218" stroke="#C9CED6" stroke-width="6"/>`;
  for(let i=0;i<=10;i++){ const a=(-210+i*24)*Math.PI/180; s+=`<path d="M${Math.cos(a)*(r-8)},${Math.sin(a)*(r-8)} L${Math.cos(a)*(r-22)},${Math.sin(a)*(r-22)}" stroke="${i<3?cols[0]:i>7?cols[1]:'#fff'}" stroke-width="${i%5?3:5}"/>`; }
  const a=(-210+clamp(v)*240)*Math.PI/180; s+=`<path d="M0,0 L${Math.cos(a)*(r-26)},${Math.sin(a)*(r-26)}" stroke="#FF6B5E" stroke-width="7" stroke-linecap="round"/><circle r="12" fill="#C9CED6"/>`;
  s+=`<text y="${r*0.45}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${label}</text><text y="${r*0.45+26}" text-anchor="middle" font-size="18" font-weight="800" fill="#9AA6B4">${unit}</text>`;
  return s+`</g>`; }
function windshield(){ let s=`<rect width="1080" height="200" fill="#0B1030"/><path d="M330,200 L700,96 L1080,200Z" fill="#DDE6F0"/><path d="M640,200 L700,96 L760,200Z" fill="#4A4E5A"/>`;
  for(let i=0;i<5;i++){ const p=(T*1.2+i/5)%1; const y=96+p*104, w=2+p*8; s+=`<rect x="${700-w/2}" y="${y}" width="${w}" height="${6+p*14}" fill="#E8E2C8" opacity=".8"/>`; }
  for(let i=0;i<5;i++){ const p=(T*0.6+i/5)%1; const sx=p<0.5?-1:1; s+=fir(700+sx*(60+p*p*700),96+p*110,0.15+p*0.6); }
  for(let i=0;i<40;i++){ const p=(T*0.9+hsh(i))%1; const ang=hsh(i+3)*Math.PI*2; s+=`<circle cx="${700+Math.cos(ang)*p*p*700}" cy="${110+Math.sin(ang)*p*p*300}" r="${1+p*4}" fill="#fff" opacity="${0.8*p}"/>`; }
  s+=`<path d="M0,0 L1080,0 L1080,40 Q700,0 330,40 L0,40Z" fill="#0B0D12"/><path d="M0,200 Q700,150 1080,200 L1080,214 L0,214Z" fill="#2A2F38"/>`;
  s+=`<g transform="translate(700,40)"><rect x="-70" y="-10" width="140" height="34" rx="12" fill="#2A2F38" stroke="#5A6470" stroke-width="3"/><path d="M0,24 L0,58" stroke="#C9CED6" stroke-width="2"/><g transform="translate(0,${76+Math.sin(T*2.4)*3}) rotate(${Math.sin(T*2)*8})"><path d="M-12,-16 L12,-16 L9,16 L-9,16Z" fill="#DDEFF7" fill-opacity=".7" stroke="#fff" stroke-width="2"/><path d="M-10,-6 L10,-6 L9,15 L-9,15Z" fill="#D9892B"/></g></g>`;
  return s; }
function punch(t){ let s=''; const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1'), st=m20-0.25;
  s+=`<rect width="1080" height="608" fill="#1A1D24"/>`+windshield();
  s+=`<rect x="0" y="575" width="1080" height="33" fill="#0B0D12"/>`;
  const ck=popS(t,st+0.05); s+=`<g transform="translate(700,390) scale(${ck}) translate(-700,-390)">`;
  s+=`<rect x="336" y="206" width="728" height="372" rx="40" fill="#22262F" stroke="#3A404A" stroke-width="6"/><text x="700" y="246" text-anchor="middle" font-size="28" font-weight="900" fill="#9AA6B4" letter-spacing="3">YOUR BODY</text>`;
  const fall=A(t,st+0.3,m21e+0.8); s+=gauge(500,380,118,mix(0.62,0.12,fall),'BODY HEAT','',['#5EC8FF','#FF6B5E']);
  const fv=t<m21?0.5:mix(0.5,0.92,A(t,m21+0.6,m21+1.2)); s+=gauge(900,380,118,fv,'FEELING','',['#5EC8FF','#3FB27F']);
  const off=t>=m21+0.95; const blink=!off&&Math.sin(T*10)>-0.2;
  s+=`<g transform="translate(700,362)"><circle r="54" fill="#0F1218" stroke="#3A404A" stroke-width="5"/>`;
  if(blink) s+=`<circle r="74" fill="#2F5BFF" opacity=".25"/>`;
  s+=`<circle r="40" fill="${blink?'#2F5BFF':'#1A2440'}"/><path d="M0,-26 L0,26 M-22,-13 L22,13 M-22,13 L22,-13" stroke="${blink?'#fff':'#3A4A70'}" stroke-width="6" stroke-linecap="round"/>`;
  s+=`<text x="0" y="82" text-anchor="middle" font-size="20" font-weight="900" fill="${blink?'#9FD9F5':'#5A6470'}">COLD WARNING</text></g>`;
  // the switch + the shot glass that flips it
  const sw=t>=m21+0.95; s+=`<g transform="translate(700,510)"><rect x="-70" y="-26" width="140" height="52" rx="12" fill="#3A404A" stroke="#C9CED6" stroke-width="3"/><rect x="${sw?2:-62}" y="-18" width="60" height="36" rx="8" fill="${sw?'#5A6470':'#FF6B5E'}" stroke="#fff" stroke-width="2"/><text x="${sw?-34:34}" y="8" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${sw?'OFF':'ON'}</text></g>`;
  if(t>=m21-0.1){ const hk=E(t,m21+0.2,m21+0.85)*(1-E(t,m21+1.3,m21+1.9)); const gx=mix(1180,640,hk), gy=mix(600,500,hk); s+=`<g transform="translate(${gx},${gy}) scale(3) rotate(${-25+hk*10})"><path d="M-10,-14 L10,-14 L7,12 L-7,12Z" fill="#DDEFF7" fill-opacity=".75" stroke="${OL}" stroke-width="2"/><path d="M-8,-8 L8,-8 L7,11 L-7,11Z" fill="#D9892B"/><path d="M-6,-11 L-4,8" stroke="#fff" stroke-width="1.5" opacity=".8"/></g>`; }
  if(t>=m21+1.0){ const k=popS(t,m21+1.05,0.25); s+=`<g transform="translate(700,362) scale(${k*1.25}) rotate(-10)"><circle r="44" fill="#FFD23F" stroke="#2a2018" stroke-width="4"/><circle cx="-14" cy="-8" r="5" fill="#2a2018"/><circle cx="14" cy="-8" r="5" fill="#2a2018"/><path d="M-20,8 Q0,28 20,8" stroke="#2a2018" stroke-width="5" fill="none" stroke-linecap="round"/><text y="-56" text-anchor="middle" font-size="24" font-weight="900" fill="#FFD23F" stroke="#2a2018" stroke-width="5" paint-order="stroke">ALL GOOD!</text></g>`; }
  s+=`</g>`;
  if(t>=m21e-0.2){ const k=popS(t,m21e-0.15,0.25); s+=`<g transform="translate(470,530) scale(${k}) rotate(-6)"><rect x="-130" y="-32" width="260" height="64" rx="12" fill="#E5383B" stroke="#fff" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">STILL FALLING</text></g>`; }
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ let s='';
  if(kind==='glass') s=`<g transform="scale(2.2)"><path d="M-10,-14 L10,-14 L7,12 L-7,12Z" fill="#DDEFF7" fill-opacity=".6" stroke="#fff" stroke-width="2.5"/><path d="M-8,-6 L8,-6 L7,11 L-7,11Z" fill="#D9892B"/></g><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="#FF6B5E" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
  if(kind==='layers') s=`<path d="M-30,-26 L-14,-34 L0,-26 L14,-34 L30,-26 L36,30 L-36,30Z" fill="#2F8F7E" stroke="#fff" stroke-width="3"/><path d="M-36,4 L36,4 M-33,-12 L33,-12" stroke="#fff" stroke-width="3" opacity=".6"/><g transform="translate(30,10)"><path d="M-12,-14 L12,-14 L9,14 L-9,14Z" fill="#C8453A" stroke="#fff" stroke-width="3"/><path d="M-4,-22 q4,-6 0,-12 M4,-22 q4,-6 0,-12" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  if(kind==='help') s=`<circle r="34" fill="#E5383B" stroke="#fff" stroke-width="4"/><path d="M-8,-20 L8,-20 L8,-8 L20,-8 L20,8 L8,8 L8,20 L-8,20 L-8,8 L-20,8 L-20,-8 L-8,-8Z" fill="#fff"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), e=PE('m3.2');
  over+=badge(710,44,'COLD NIGHT OUT?',{sc:popS(t,q),fs:28,bg:'#2F6B8E',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,small,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1); const fs=26; const y0=small?-14:(lines.length==1?9:-6);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-74" width="660" height="148" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.3)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+6)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}${small?`<text x="50" y="${y0+lines.length*(fs+6)+4}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" opacity=".88">${small}</text>`:''}</g>`; };
  over+=tile(705,168,q+0.05,'glass',['ALCOHOL ONLY','FEELS WARM'],'(your body loses heat faster)','#3E6FC0',t<p1);
  over+=tile(705,330,p1,'layers',['WEAR LAYERS','+ DRINK SOMETHING HOT'],null,'#2E8A6E',t>=p1&&t<p2);
  over+=tile(705,492,p2,'help',['SHIVERING? SLURRED WORDS?','CONFUSION?'],'get inside + call for help','#C8453A',t>=p2&&t<e+0.2);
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
    const v=P_('m1.1'), sq=P_('m1.3'), e=PE('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=P_('m1.2')+0.8&&t<sq){ o.emo='worried'; }
    if(t>=sq-0.15&&t<e+0.2){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    if(t>=P_('m1.4')+0.9&&t<e+0.6){ o.emo='neutral'; o.smile=true; o.wink=t>e-0.3&&t<e+0.3; }
    if(t>=e+0.6){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote'}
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
    if(t>=P_('h4.0')) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.2&&t<m21) { f.armR=[120,-10]; f.handR='point'; f.emo='serious'; }
    if(t>=m21&&t<m21e) { f.emo='curious'; f.armR=[120,-10]; f.handR='point'; }
    if(t>=m21e+0.3) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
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
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">The shot can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1030"/><stop offset=".6" stop-color="#1E2A5A"/><stop offset="1" stop-color="#3A4A7A"/></linearGradient>
<radialGradient id="moonGlow"><stop offset="0" stop-color="#F4F1DE" stop-opacity=".35"/><stop offset="1" stop-color="#F4F1DE" stop-opacity="0"/></radialGradient>
<radialGradient id="lampGlow2"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
<linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".35"/><stop offset="1" stop-color="#FFE9A8" stop-opacity=".05"/></linearGradient>
<linearGradient id="heatBar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#140B30"/><stop offset=".3" stop-color="#2F5BFF"/><stop offset=".55" stop-color="#FF3D6E"/><stop offset=".8" stop-color="#FF8A1F"/><stop offset="1" stop-color="#FFF6C8"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="48" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU DRINK A SHOT</text>
      <text x="540" y="618" text-anchor="middle" font-size="48" font-weight="800" fill="#fff" letter-spacing="-1">TO WARM UP IN THE SNOW?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
