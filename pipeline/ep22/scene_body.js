// ---------- ep22: swallow two tiny magnets (night bedroom + THROAT X-RAY inset + full X-ray GUT MAP + dating-app punchline) ----------
const HERO={skin:'#F0C29C',hair:'#5B3426',top:'#7FB7E6',pants:'#3B3F5C',shoe:'#F4F1EC',hairStyle:'long'};
const HSICK=Object.assign({},HERO,{skin:'#DCC9A0'});
const FRI={skin:'#C98D63',hair:'#1F1A17',top:'#F29B38',pants:'#2D3550',shoe:'#F4F1EC',hairStyle:'short'};
const FY=540, HX=600, FX=930, BOXX=716, DESKY=402;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const FZ=()=>PE('n3.3')+0.3;
// ---------- room (world) ----------
function room(o={}){ let s=''; const tw=T;
  s+=`<rect x="-600" y="-600" width="2600" height="${FY+600}" fill="url(#wallG)"/>`;
  for(let x=-560;x<2000;x+=56) s+=`<rect x="${x}" y="-600" width="22" height="${FY+600}" fill="#fff" opacity=".025"/>`;
  // LED strip glow under the ceiling
  s+=`<rect x="-600" y="-10" width="2600" height="60" fill="url(#ledG)" opacity="${0.75+0.1*Math.sin(tw*1.3)}"/><rect x="-600" y="-14" width="2600" height="8" fill="#FF7AD9"/>`;
  // fairy lights
  let fl='M-200,96'; for(let x=-200;x<1500;x+=120) fl+=` Q${x+60},126 ${x+120},96`; s+=`<path d="${fl}" stroke="#2a2330" stroke-width="2.5" fill="none"/>`;
  const FC=['#FFD45C','#7CE0FF','#FF8FB1','#9BFF8A'];
  for(let i=0;i<28;i++){ const x=-170+i*60, y=96+Math.sin(((x+200)%120)/120*Math.PI)*22; const on=0.55+0.45*Math.sin(tw*3+i*1.7); s+=`<circle cx="${x}" cy="${y+6}" r="16" fill="${FC[i%4]}" opacity="${0.25*on}"/><circle cx="${x}" cy="${y+6}" r="6" fill="${FC[i%4]}" stroke="#2a2330" stroke-width="2"/>`; }
  // window (night city)
  s+=`<g transform="translate(110,150)"><rect x="-10" y="-10" width="250" height="230" rx="8" fill="#E8DCCB" stroke="${OL}" stroke-width="4"/><rect x="0" y="0" width="230" height="210" fill="url(#nightSky)"/>`;
  s+=`<circle cx="176" cy="46" r="24" fill="#FFF3C4"/><circle cx="168" cy="40" r="22" fill="url(#nightSky)" opacity=".0"/><circle cx="176" cy="46" r="44" fill="#FFF3C4" opacity=".12"/>`;
  for(let i=0;i<9;i++){ const bx=i*28-6, h=60+hsh(i+40)*90; s+=`<rect x="${bx}" y="${210-h}" width="26" height="${h}" fill="#232042"/>`; for(let r=0;r<Math.floor(h/18);r++) if(hsh(i*7+r)>0.55) s+=`<rect x="${bx+6+(r%2)*8}" y="${214-h+r*18}" width="6" height="7" fill="#FFD98A" opacity="${0.6+0.4*Math.sin(tw*0.7+i+r)}"/>`; }
  for(let i=0;i<6;i++) s+=`<circle cx="${20+hsh(i+3)*200}" cy="${12+hsh(i+8)*60}" r="1.8" fill="#fff" opacity="${0.5+0.5*Math.sin(tw*2+i)}"/>`;
  s+=`<path d="M115,0 L115,210 M0,105 L230,105" stroke="#E8DCCB" stroke-width="8"/>`;
  s+=`<path d="M-26,-22 Q20,110 -6,236 L-30,236Z" fill="#B85C7A" stroke="${OL}" stroke-width="3"/><path d="M256,-22 Q210,110 236,236 L260,236Z" fill="#B85C7A" stroke="${OL}" stroke-width="3"/><rect x="-40" y="-30" width="310" height="12" rx="6" fill="#6B4428"/></g>`;
  // planet poster + cat poster
  s+=`<g transform="translate(420,190) rotate(-3)"><rect width="104" height="140" fill="#1E2A4F" stroke="${OL}" stroke-width="3"/><circle cx="52" cy="62" r="28" fill="#F2A65A"/><ellipse cx="52" cy="62" rx="48" ry="10" fill="none" stroke="#F6D7A7" stroke-width="5"/><text x="52" y="124" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">SPACE</text></g>`;
  s+=`<g transform="translate(980,170) rotate(4)"><rect width="110" height="140" fill="#FFE8A3" stroke="${OL}" stroke-width="3"/><circle cx="55" cy="66" r="30" fill="#8A8F9E"/><path d="M30,44 L36,22 L48,40Z M80,44 L74,22 L62,40Z" fill="#8A8F9E"/><rect x="30" y="56" width="22" height="12" rx="4" fill="#1E1A24"/><rect x="58" y="56" width="22" height="12" rx="4" fill="#1E1A24"/><text x="55" y="126" text-anchor="middle" font-size="15" font-weight="800" fill="${OL}">STAY COOL</text></g>`;
  // wall clock (hands spin when time jumps)
  const ca=o.clock||0; s+=`<g transform="translate(${HX-40},70)"><circle r="34" fill="#F4F1EC" stroke="${OL}" stroke-width="5"/>${[0,1,2,3].map(k=>`<path d="M0,-27 L0,-21" stroke="${OL}" stroke-width="4" transform="rotate(${k*90})"/>`).join('')}<path d="M0,0 L0,-15" stroke="${OL}" stroke-width="5" stroke-linecap="round" transform="rotate(${ca/12+300})"/><path d="M0,0 L0,-24" stroke="#E5383B" stroke-width="3.5" stroke-linecap="round" transform="rotate(${ca})"/><circle r="4" fill="${OL}"/></g>`;
  // bed (left)
  s+=`<g transform="translate(0,${FY})"><rect x="-80" y="-250" width="30" height="250" rx="8" fill="#7A5230" stroke="${OL}" stroke-width="3"/><rect x="-60" y="-140" width="430" height="110" rx="18" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/><path d="M60,-150 Q220,-176 380,-146 L380,-40 L60,-40Z" fill="#3FA796" stroke="${OL}" stroke-width="4"/><path d="M100,-120 L340,-118 M100,-90 L340,-88" stroke="#fff" stroke-width="4" opacity=".25"/><ellipse cx="0" cy="-152" rx="70" ry="30" fill="#FFF8EA" stroke="${OL}" stroke-width="4"/><rect x="-60" y="-34" width="430" height="20" fill="#7A5230" stroke="${OL}" stroke-width="3"/></g>`;
  // shelf with books + plant over the desk
  s+=`<g transform="translate(640,214)"><rect x="0" y="0" width="240" height="12" fill="#7A5230" stroke="${OL}" stroke-width="3"/>`;
  const BC=['#E5484D','#3E6FC0','#F6C945','#3FB27F','#8E5BC2'];
  for(let i=0;i<5;i++) s+=`<rect x="${12+i*20}" y="${-50+(i%2)*8}" width="18" height="${50-(i%2)*8}" fill="${BC[i]}" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<path d="M176,0 L170,-30 L206,-30 L200,0Z" fill="#D9682F" stroke="${OL}" stroke-width="3"/><path d="M188,-30 Q170,-70 160,-60 M188,-30 Q190,-80 200,-74 M188,-30 Q214,-62 222,-52" stroke="#3E8A55" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  // desk + props
  s+=`<g transform="translate(0,0)"><rect x="650" y="${DESKY}" width="220" height="16" rx="4" fill="#B07A4A" stroke="${OL}" stroke-width="4"/><rect x="664" y="${DESKY+16}" width="14" height="${FY-DESKY-16}" fill="#8A5A34" stroke="${OL}" stroke-width="3"/><rect x="842" y="${DESKY+16}" width="14" height="${FY-DESKY-16}" fill="#8A5A34" stroke="${OL}" stroke-width="3"/>`;
  s+=`<path d="M840,${DESKY} L826,${DESKY-70} L860,${DESKY-100}" stroke="#2a2730" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M846,${DESKY-112} L884,${DESKY-96} L862,${DESKY-78}Z" fill="#F6C945" stroke="${OL}" stroke-width="3"/><ellipse cx="870" cy="${DESKY-60}" rx="60" ry="70" fill="#FFE6A6" opacity=".14"/>`;
  s+=`<rect x="760" y="${DESKY-10}" width="16" height="10" fill="#9AA7B4"/><path d="M758,${DESKY-10} L800,${DESKY-10}" stroke="${OL}" stroke-width="3"/><rect x="782" y="${DESKY-44}" width="22" height="44" rx="5" fill="#2EC4B6" stroke="${OL}" stroke-width="3"/><path d="M784,${DESKY-30} L802,${DESKY-30}" stroke="#fff" stroke-width="4"/>`;
  s+=magnetBox(BOXX,DESKY,o.lid==null?1:o.lid,o.boxBalls==null?0:o.boxBalls)+`</g>`;
  // ring light (behind the friend, pointed at the hero)
  s+=`<g transform="translate(1110,${FY})"><path d="M0,0 L-30,-6 M0,0 L30,-6 M0,0 L0,-330" stroke="#2a2730" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-380" r="62" fill="#FFF6E0" opacity=".18"/><circle cx="0" cy="-380" r="52" fill="none" stroke="#FFF6E0" stroke-width="16"/><circle cx="0" cy="-380" r="52" fill="none" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-380" r="44" fill="none" stroke="${OL}" stroke-width="2"/></g>`;
  // floor
  s+=`<rect x="-600" y="${FY}" width="2600" height="900" fill="#9B6B47"/><rect x="-600" y="${FY-10}" width="2600" height="14" fill="#E8DCCB" stroke="${OL}" stroke-width="3"/>`;
  for(let x=-600;x<2000;x+=110) s+=`<path d="M${x},${FY+4} L${x-50},${FY+300}" stroke="#8A5C3C" stroke-width="3"/>`;
  s+=`<ellipse cx="${HX+90}" cy="${FY+34}" rx="330" ry="34" fill="#C85C82" opacity=".75"/><ellipse cx="${HX+90}" cy="${FY+34}" rx="290" ry="24" fill="none" stroke="#F2A3C0" stroke-width="5" stroke-dasharray="14 10"/>`;
  return s; }
function magnetBox(x,y,lid,balls){ // small tin on the desk; lid 1 = open
  let s=`<g transform="translate(${x},${y})"><rect x="-30" y="-24" width="60" height="24" rx="5" fill="#C9CCD6" stroke="${OL}" stroke-width="3"/><text x="0" y="-7" text-anchor="middle" font-size="11" font-weight="800" fill="#E5383B">MAGNETS</text>`;
  for(let i=0;i<balls;i++) s+=`<circle cx="${-8+i*16}" cy="-26" r="7" fill="url(#ball)" stroke="${OL}" stroke-width="2"/>`;
  s+=`<g transform="rotate(${-110*lid},-30,-24)"><rect x="-32" y="-32" width="64" height="10" rx="4" fill="#B3B7C4" stroke="${OL}" stroke-width="3"/></g></g>`; return s; }
// ---------- heroes ----------
function tongue(k,o={}){ // tongue out with a magnet on top and one under the tip; drawn in head coords
  if(k<=0.01) return ''; const ty=-200+22*k;
  let s=`<ellipse cx="0" cy="-203" rx="17" ry="${7+6*k}" fill="#7A2E2E" stroke="${OL}" stroke-width="3.5"/><path d="M-13,-200 Q-15,${ty+6} 0,${ty+10} Q15,${ty+6} 13,-200Z" fill="#F07C8C" stroke="${OL}" stroke-width="3.5"/><path d="M0,-198 L0,${ty}" stroke="#C9566A" stroke-width="2.5"/>`;
  if(o.top) s+=`<circle cx="0" cy="${ty-4}" r="8" fill="url(#ball)" stroke="${OL}" stroke-width="2.5"/>`;
  if(o.under) s+=`<circle cx="0" cy="${ty+13}" r="7.5" fill="url(#ball)" stroke="${OL}" stroke-width="2.5"/>`;
  return s; }
const thumbFist=(down)=>(hx,hy)=>`<g transform="translate(${hx},${hy})"><rect x="-14" y="-12" width="28" height="26" rx="10" fill="${FRI.skin}" stroke="${OL}" stroke-width="3.5"/><rect x="${-6}" y="${down?8:-34}" width="12" height="26" rx="6" fill="${FRI.skin}" stroke="${OL}" stroke-width="3.5"/></g>`;
const phoneR=(hx,hy)=>`<g transform="translate(${hx},${hy}) rotate(-8)"><rect x="-17" y="-34" width="34" height="58" rx="7" fill="#24222A" stroke="${OL}" stroke-width="3"/><circle cx="-7" cy="-24" r="4" fill="#5B5F6B"/><circle cx="-7" cy="-24" r="1.5" fill="#9FD6FF"/><circle cx="7" cy="-24" r="2.5" fill="#FFF2B8"/></g>`;
function friend(o){ return person(Object.assign({x:FX,y:FY,s:1,flip:true,seed:3,blink:blinkAt(T,3),mouth:envOf('friend'),face:'happy',lookX:-6},o),FRI); }
function hero(o){ return person(Object.assign({x:HX,y:FY,s:1,seed:1,blink:blinkAt(T,1),mouth:envOf('hero'),face:'neutral'},o),o.sick?HSICK:HERO); }
// ---------- overlays ----------
function magWidget(k,st){ if(k<=0.01) return ''; // top-left danger widget: where the magnets are + pull meter
  const p=clamp(st.pull||0); let s=`<g transform="translate(30,22) scale(${k})"><rect width="290" height="80" rx="16" fill="#1d1b24" stroke="${p>0.7?'#FF6B5E':'#5EC8FF'}" stroke-width="3"/>`;
  s+=`<circle cx="30" cy="40" r="11" fill="url(#ball)" stroke="#fff" stroke-width="2"/><circle cx="54" cy="40" r="11" fill="url(#ball)" stroke="#fff" stroke-width="2"/>`;
  s+=`<text x="80" y="32" font-size="19" font-weight="800" fill="${st.col||'#9FD6FF'}">${st.label}</text>`;
  s+=`<text x="80" y="60" font-size="15" font-weight="800" fill="#8a8590">PULL</text><rect x="126" y="48" width="146" height="14" rx="7" fill="#3a3744"/><rect x="126" y="48" width="${146*p}" height="14" rx="7" fill="${p>0.7?'#FF6B5E':'#F6C945'}"/>`;
  if(p>0.95) s+=`<text x="268" y="32" text-anchor="end" font-size="17" font-weight="800" fill="#FF6B5E" opacity="${0.6+0.4*Math.sin(T*12)}">MAX</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-280" y="-96" width="560" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">SWALLOWED 2 MAGNETS?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-256" y="${yy-24}" width="512" height="48" rx="14" fill="#F1ECE6"/><rect x="-256" y="${yy-24}" width="${512*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-238" y="${yy+10}" font-size="26" font-weight="800" fill="#2a2018">${txt}</text><text x="242" y="${yy+10}" text-anchor="end" font-size="26" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-250,${yy} L${-250+500*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(272,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,'THEY JUST PASS. FINE!',0.78,st.cross||0,0)+row(56,'GO TO A DOCTOR',0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',down=true){ if(sc<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-txt.length*9.5-18}" y="-62" width="${txt.length*19+36}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="-31" text-anchor="middle" font-size="27" font-weight="800" fill="${fg}">${txt}</text><path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/></g>`; }
function insetFrame(x,y,w,h,label,k,inner){ if(k<=0.01) return ''; const id='ic'+Math.round(x)+Math.round(y); return `<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="22" fill="#fff"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="18"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" stroke="#2a2018" stroke-width="4"/><rect x="10" y="10" width="${label.length*13+34}" height="30" rx="10" fill="#E5383B"/><circle cx="24" cy="25" r="6" fill="#fff" opacity="${0.6+0.4*Math.sin(T*8)}"/><text x="36" y="33" font-size="19" font-weight="800" fill="#fff">${label}</text></g>`; }
// THROAT X-RAY: side profile, two balls slide from the mouth down the food pipe; q 0..1
function throatCam(q){ const w=260,h=200; let s=`<rect width="${w}" height="${h}" fill="#0E1A33"/>`;
  for(let i=0;i<8;i++) s+=`<path d="M0,${i*26} L${w},${i*26}" stroke="#16284A" stroke-width="2"/>`;
  s+=`<g stroke="#7FE3FF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><path d="M150,40 C110,36 92,60 96,92 L84,104 L96,112 L94,124 Q100,140 126,138 L130,200"/><path d="M190,40 C220,60 222,110 196,140 L190,200"/><path d="M150,40 Q176,30 190,40"/></g>`;
  s+=`<path d="M112,118 Q140,124 148,150 L150,200" stroke="#FF8FB1" stroke-width="16" fill="none" opacity=".35" stroke-linecap="round"/><path d="M112,118 Q140,124 148,150 L150,200" stroke="#FF8FB1" stroke-width="3" fill="none" stroke-dasharray="6 6" opacity=".9"/>`;
  const pt=u=>{ if(u<0.3){const k=u/0.3; return [mix(112,138,k),mix(118,128,k)];} const k=(u-0.3)/0.7; return [mix(138,150,k),mix(128,214,k)]; };
  const a=pt(clamp(q)), b=pt(clamp(q-0.16));
  s+=`<circle cx="${a[0]}" cy="${a[1]}" r="9" fill="url(#ball)" stroke="#fff" stroke-width="2"/><circle cx="${b[0]}" cy="${b[1]}" r="9" fill="url(#ball)" stroke="#fff" stroke-width="2"/>`;
  s+=`<text x="${w-12}" y="${h-12}" text-anchor="end" font-size="16" font-weight="800" fill="#7FE3FF">X-RAY</text>`;
  return s; }
// ---------- X-RAY GUT MAP (screen space) ----------
let GUT=null;
function buildGut(){ const pts=[]; const rows=5, y0=214, dy=70, xL=520, xR=900, r=dy/2;
  // entry from the stomach outlet
  for(let i=0;i<=20;i++){ const k=i/20; pts.push([mix(566,xL,k),mix(160,y0,k)+Math.sin(k*Math.PI)*-6]); }
  for(let row=0;row<rows;row++){ const y=y0+row*dy, dir=row%2===0?1:-1; const a=dir>0?xL:xR, b=dir>0?xR:xL;
    for(let i=1;i<=60;i++) pts.push([mix(a,b,i/60),y]);
    if(row<rows-1) for(let i=1;i<=20;i++){ const th=Math.PI*i/20; pts.push([b+dir*Math.sin(th)*r,y+r-Math.cos(th)*r]); } }
  const L_=[0]; for(let i=1;i<pts.length;i++) L_.push(L_[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const near=(x,y)=>{ let bi=0,bd=1e9; pts.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-y); if(d<bd){bd=d;bi=i}}); return L_[bi]; };
  GUT={pts,L:L_,tot:L_[L_.length-1],sA:near(712,284),sB:near(712,354),d:'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')}; }
function gutAt(sv){ const P=GUT.pts, Ls=GUT.L; sv=clamp(sv,0,GUT.tot); let lo=0,hi=Ls.length-1; while(hi-lo>1){const m=(lo+hi)>>1; if(Ls[m]<sv) lo=m; else hi=m;} const k=(sv-Ls[lo])/Math.max(1e-6,Ls[hi]-Ls[lo]); return lerp2(P[lo],P[hi],k); }
function magFace(x,y,r,o={}){ let s=`<circle cx="${x}" cy="${y}" r="${r*1.9}" fill="#BFF4FF" opacity="${o.glow==null?0.25:o.glow}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#ball)" stroke="#fff" stroke-width="3"/>`;
  const e=r*0.28; if(o.love){ s+=`<path d="M${x-e-6},${y-4} l6,6 l6,-6" stroke="#E5383B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${x+e-6},${y-4} l6,6 l6,-6" stroke="#E5383B" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
  else s+=`<circle cx="${x-e}" cy="${y-3}" r="${r*0.13}" fill="#1E1A24"/><circle cx="${x+e}" cy="${y-3}" r="${r*0.13}" fill="#1E1A24"/>`;
  s+=o.smile?`<path d="M${x-e},${y+r*0.3} Q${x},${y+r*0.55} ${x+e},${y+r*0.3}" stroke="#1E1A24" stroke-width="3" fill="none" stroke-linecap="round"/>`:`<path d="M${x-e*0.6},${y+r*0.38} L${x+e*0.6},${y+r*0.38}" stroke="#1E1A24" stroke-width="3" stroke-linecap="round"/>`;
  s+=`<ellipse cx="${x-r*0.55}" cy="${y+r*0.18}" rx="${r*0.18}" ry="${r*0.1}" fill="#FF8FB1" opacity=".8"/><ellipse cx="${x+r*0.55}" cy="${y+r*0.18}" rx="${r*0.18}" ry="${r*0.1}" fill="#FF8FB1" opacity=".8"/>`;
  return s; }
function gutMap(t){ if(!GUT) buildGut(); const a=P_('n3.0'), b=P_('n3.1'), c=P_('n3.2'), d=P_('n3.3');
  let s=`<rect width="1080" height="608" fill="#0B1630"/>`;
  for(let i=0;i<24;i++) s+=`<path d="M0,${i*26} L1080,${i*26}" stroke="#12234A" stroke-width="2"/>`;
  // torso silhouette (X-ray) with ribs + spine hint
  s+=`<path d="M430,-20 Q420,120 452,260 Q470,420 446,640 L966,640 Q940,420 958,260 Q990,120 980,-20" fill="#10264F" stroke="#7FE3FF" stroke-width="5" opacity=".95"/>`;
  for(let i=0;i<4;i++) s+=`<path d="M705,${10+i*30} Q${600-i*10},${30+i*30} ${470+i*8},${70+i*34}" stroke="#7FE3FF" stroke-width="5" fill="none" opacity=".25"/><path d="M705,${10+i*30} Q${810+i*10},${30+i*30} ${940-i*8},${70+i*34}" stroke="#7FE3FF" stroke-width="5" fill="none" opacity=".25"/>`;
  // food pipe + stomach
  s+=`<path d="M598,-20 L596,70" stroke="#FF8FB1" stroke-width="26" stroke-linecap="round" opacity=".35"/><path d="M560,70 C520,70 500,120 520,150 C540,180 600,176 630,150 C660,124 650,72 610,66Z" fill="#FF8FB1" opacity=".3" stroke="#FFB3C8" stroke-width="4"/>`;
  // intestine tube
  s+=`<path d="${GUT.d}" stroke="#FFB3C8" stroke-width="58" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="${GUT.d}" stroke="#C2557A" stroke-width="48" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${GUT.d}" stroke="#E07A9C" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
  s+=`<text x="924" y="590" text-anchor="end" font-size="22" font-weight="800" fill="#7FE3FF" opacity=".8">YOUR GUT: ~7 m</text>`;
  // travel: A goes first and stops in loop 2; B follows further to loop 3 (right under A)
  const sA=GUT.sA, sB=GUT.sB;
  const uA=E(t,a-0.05,b+0.9), uB=E(t,a+0.25,b+1.5);
  let pA=gutAt(mix(-60,sA,uA)), pB=gutAt(mix(-140,sB,uB));
  if(mix(-60,sA,uA)<0) pA=[598,mix(-30,70,clamp((mix(-60,sA,uA)+60)/60))];
  if(mix(-140,sB,uB)<0) pB=[598,mix(-30,70,clamp((mix(-140,sB,uB)+140)/140))];
  const snap=E(t,c-0.05,c+0.12); const pull=A(t,b+1.0,c);
  // wobble toward each other as they feel the pull
  const wob=Math.sin(T*30)*3*pull*(1-snap);
  pA=[pA[0],pA[1]+wob+mix(0,24,snap)]; pB=[pB[0],pB[1]-wob-mix(0,24,snap)];
  // field lines between them
  if(pull>0.02){ for(let i=-2;i<=2;i++){ const xo=i*16; s+=`<path d="M${pA[0]+xo},${pA[1]+10} Q${pA[0]+xo*2.4},${(pA[1]+pB[1])/2} ${pB[0]+xo},${pB[1]-10}" stroke="#F6E05E" stroke-width="3" fill="none" stroke-dasharray="7 7" stroke-dashoffset="${-T*40}" opacity="${0.8*pull*(1-0.5*snap)}"/>`; } }
  // pinched walls between them after the click
  if(snap>0){ const mx=pA[0], my=(pA[1]+pB[1])/2; s+=`<path d="M${mx-46},${my-18} Q${mx},${my-4} ${mx+46},${my-18} L${mx+46},${my+18} Q${mx},${my+4} ${mx-46},${my+18}Z" fill="#9E3B5E" stroke="#FFB3C8" stroke-width="3" opacity="${snap}"/>`;
    s+=`<path d="M${mx-60},${my-34} L${mx-40},${my-14} M${mx+60},${my-34} L${mx+40},${my-14} M${mx-60},${my+34} L${mx-40},${my+14} M${mx+60},${my+34} L${mx+40},${my+14}" stroke="#FF6B5E" stroke-width="5" stroke-linecap="round" opacity="${snap*(0.6+0.4*Math.sin(T*14))}"/>`; }
  s+=magFace(pA[0],pA[1],19,{smile:t<c,glow:0.3+0.3*pull})+magFace(pB[0],pB[1],19,{smile:t<c,glow:0.3+0.3*pull});
  // labels
  if(t>=a+0.2&&t<b+1.2){ const k=popS(t,a+0.25)*(1-A(t,b+0.9,b+1.2)); s+=badge(pA[0]-120,pA[1]-50,'MAGNET 1',{sc:k,fs:20,bg:'#fff'}); }
  if(t>=a+0.6&&t<b+1.2){ const k=popS(t,a+0.65)*(1-A(t,b+0.9,b+1.2)); s+=badge(pB[0]+130,pB[1]+50,'MAGNET 2',{sc:k,fs:20,bg:'#fff'}); }
  if(t>=b+1.0&&t<c) s+=arrowLbl(pA[0]+200,pA[1]+30,'GUT WALL',popS(t,b+1.05)*(1-A(t,c-0.15,c)),'#FFB3C8','#2a2018');
  if(t>=c){ s+=`<circle cx="${pA[0]}" cy="${(pA[1]+pB[1])/2}" r="${40+120*L(t,c,c+0.3)}" fill="none" stroke="#fff" stroke-width="${8*(1-L(t,c,c+0.3))}" opacity="${1-L(t,c,c+0.3)}"/>`;
    s+=badge(pA[0]+180,pA[1]-30,'CLICK!',{sc:popS(t,c),fs:40,bg:'#F6E05E',rot:-6}); s+=badge(pA[0]+190,pB[1]+44,'STUCK',{sc:popS(t,c+0.3),fs:30,bg:'#E5383B',fg:'#fff',rot:4}); }
  if(t<c+0.1&&t>=c) s+=`<rect width="1080" height="608" fill="#fff" opacity="${0.6*(1-L(t,c,c+0.1))}"/>`;
  s+=`<g><rect x="760" y="20" width="200" height="44" rx="12" fill="#00000088"/><circle cx="784" cy="42" r="9" fill="#7FE3FF" opacity="${0.5+0.5*Math.sin(T*9)}"/><text x="802" y="51" font-size="25" font-weight="800" fill="#fff">X-RAY</text></g>`;
  return {s,pull:Math.max(pull,snap)}; }
// ---------- BAD PATH ----------
function badPath(t){ let panel='', over='', shake=0, scr=null;
  const n10=P_('n1.0'), n11=P_('n1.1'), n12=P_('n1.2'), f10=P_('f1.0'), h10=P_('h1.0'), h10e=PE('h1.0'), n20=P_('n2.0'), n21=P_('n2.1'), h20=P_('h2.0'), h21=P_('h2.1'), n30=P_('n3.0'), n31=P_('n3.1'), n32=P_('n3.2'), n33=P_('n3.3');
  const GULP=h10e+0.18, XR0=n30+0.45, XR1=n33-0.1;
  let pull=0, label='ON YOUR TONGUE: 2', lcol='#9FD6FF';
  if(t>=XR0&&t<XR1){ // full X-ray gut map
    const gm=gutMap(t); scr=gm.s; pull=gm.pull; label='IN YOUR GUT: 2'; lcol='#FF9A90';
    if(t<XR0+0.25){ const k=L(t,XR0,XR0+0.25); scr+=`<rect width="1080" height="608" fill="#7FE3FF" opacity="${0.5*(1-k)}"/>`; }
    CAM={s:1,x:540,y:304};
  } else {
    // ---- camera
    const close=[2.6,HX,296], wide=[1.1,HX+130,300], throat=[1.9,HX-60,330], belly=[3.4,HX,440], hurt=[1.35,HX+80,360];
    let cv=close.slice();
    if(t>=f10-0.35){ const e=E(t,f10-0.35,f10+0.45); cv=[mix(close[0],wide[0],e),mix(close[1],wide[1],e),mix(close[2],wide[2],e)]; }
    if(t>=GULP-0.25){ const e=E(t,GULP-0.25,GULP+0.15); cv=[mix(cv[0],throat[0],e),mix(cv[1],throat[1],e),mix(cv[2],throat[2],e)]; }
    if(t>=n21-0.1){ const e=E(t,n21-0.1,n21+0.6); cv=[mix(cv[0],wide[0],e),mix(cv[1],wide[1],e),mix(cv[2],wide[2],e)]; }
    if(t>=n30-0.05&&t<XR0){ const e=E(t,n30-0.05,XR0); cv=[mix(cv[0],belly[0],e),mix(cv[1],belly[1],e),mix(cv[2],belly[2],e)]; }
    if(t>=XR1){ cv=[mix(hurt[0]*1.08,hurt[0],E(t,XR1,XR1+0.5)),hurt[1],hurt[2]]; }
    CAM={s:cv[0],x:cv[1],y:cv[2]};
    const later=t>=XR1;
    panel+=room({clock:later?kval(t,[[XR1-0.1,0],[XR1+0.9,1440*4]]):T*6,lid:1,boxBalls:0});
    // ---- friend
    let fo={face:'happy',lookX:-7,armR:armR(78,-238),holdR:phoneR};
    if(t>=GULP&&t<XR1) { fo.face='shock'; fo.armR=armR(64,-150); }
    if(later){ fo={face:'scared',lookX:-8,lookY:4,armR:armR(70,-120),holdR:phoneR,lean:-6}; }
    panel+=friend(fo);
    // ---- hero
    let ho={face:'neutral',lookX:0,lookY:0}; let tk=0, top=false, under=false;
    if(t<f10+0.4){ tk=1; top=true; under=true; ho.face=t<n11+0.25?'neutral':'grin'; ho.lookY=-2; ho.mouth=0; ho.tilt=Math.sin(t*2.2)*2;
      ho.armL=armL(-60,-72); ho.armR=t<n11-0.3?armR(60,-72):armR(mix(60,104,E(t,n11-0.3,n11+0.1)),mix(-72,-214,E(t,n11-0.3,n11+0.1))+Math.sin(t*7)*4); }
    else if(t<h10){ tk=1-E(t,f10+0.4,f10+0.8); top=under=tk>0.3; ho.face='happy'; ho.mouth=tk>0.1?0:ho.mouth; ho.lookX=4; ho.armR=armR(62,-74); ho.armL=armL(-60,-72); }
    else if(t<GULP-0.06){ const w=Math.sin((t-h10)*9); ho.face=t<h10+0.9?'happy':'grin'; ho.lookX=5; ho.armR=armR(80+w*14,-300); ho.armL=armL(-60,-72); ho.tilt=t>h10+1.0?-8+Math.sin(t*18)*4:0; ho.lean=t>h10+1.0?-3:0; }
    else if(t<n21){ ho.face='shock'; ho.mouth=0; ho.lookY=4; ho.armL=armL(-8,-172); ho.armR=armR(62,-72); ho.sweat=t>n20; ho.shake=t<GULP+0.3?1:0; }
    else if(t<h20){ ho.face='scared'; ho.lookX=-4; ho.armL=armL(-8,-170); ho.armR=armR(62,-72); ho.sweat=true; }
    else if(t<n30){ ho.face=t<h21?'sheepish':'scared'; ho.lookX=t<h21?3:-5; ho.lookY=t<h21?0:-3; ho.armL=armL(-60,-178); ho.armR=armR(60,-178); ho.tilt=t<h21?4:-4; ho.sweat=t>=h21; }
    else if(!later){ ho.face='neutral'; ho.lookY=6; ho.armL=armL(-30,-96,-1); ho.armR=armR(32,-92,1); }
    else { ho.face='panic'; ho.sick=true; ho.lean=6; ho.slump=1; ho.lookY=6; ho.armL=armL(-30,-96,-1); ho.armR=armR(32,-90,1); ho.sweat=true; ho.shake=0.4; }
    if(tk>0.01) ho.mid=tongue(tk,{top,under});
    panel+=hero(ho);
    if(t>=GULP-0.06&&t<GULP+0.25) shake=3;
    // pain lines on the belly
    if(later){ const k=popS(t,XR1+0.3); for(let i=0;i<3;i++){ const ang=-30+i*30; s0=`M${SX(HX)+Math.cos(ang*Math.PI/180)*90},${SY(FY-110)+Math.sin(ang*Math.PI/180)*60}`; } over+=painMarks(SX(HX),SY(FY-108),k); }
    // ---- overlays
    if(t<f10){ over+=badge(820,150,'FAKE PIERCING',{sc:t<0.05?1:popS(t,0),fs:32,bg:'#FF8FB1',rot:-4});
      over+=arrowLbl(SX(HX+70)+40,SY(FY-178)-20,'2 TINY MAGNETS',t<0.05?1:popS(t,0.02)*(t>=n11&&t<n11+0.4?1+0.12*Math.sin((t-n11)*Math.PI/0.4):1),'#F6E05E');
      if(t>=n12) over+=badge(820,520,'NO HOLE!',{sc:popS(t,n12),fs:36,bg:'#3FB27F',fg:'#fff',rot:3});
      if(t>=n11+0.25&&t<n11+0.55) over+=badge(SX(HX)-170,SY(FY-190),'CLICK',{sc:popS(t,n11+0.25)*(1-A(t,n11+0.4,n11+0.55)),fs:26,bg:'#fff',rot:-8}); }
    // side X-ray of the tongue in the hook
    if(t<f10+0.4){ const k=(t<0.05?1:popS(t,0.05))*(1-A(t,f10,f10+0.35)); over+=insetFrame(30,112,260,200,'SIDE VIEW',k,tongueSide(t>=n11+0.25?1:0.75)); }
    if(t>=f10+0.2&&t<h10+0.6) over+=arrowLbl(SX(FX)-30,SY(FY-420),'FILMING',popS(t,f10+0.25)*(1-A(t,h10+0.3,h10+0.6)),'#fff');
    if(t>=GULP-0.08&&t<GULP+0.6) over+=badge(SX(HX)+150,SY(FY-260),'GULP!',{sc:popS(t,GULP-0.05)*(1-A(t,GULP+0.4,GULP+0.6)),fs:44,bg:'#F6E05E',rot:6});
    if(t>=GULP-0.1&&t<n21+0.6){ const k=popS(t,GULP-0.05)*(1-A(t,n21+0.3,n21+0.6)); over+=insetFrame(30,112,260,200,'THROAT CAM',k,throatCam(E(t,GULP,n21))); }
    if(t>=n21&&t<h20+0.4) over+=badge(SX(HX)+170,SY(FY-330),'MAGNETS: GONE',{sc:popS(t,n21+0.1)*(1-A(t,h20+0.1,h20+0.4)),fs:28,bg:'#E5383B',fg:'#fff',rot:-3});
    if(t>=h20-0.1&&t<n30+0.2){ const pk=popS(t,h20-0.05)*(1-A(t,n30-0.1,n30+0.2)); over+=poll(700,128,0.55*pk,{fill:A(t,h20,h20+1.3)}); }
    if(later){ over+=badge(780,96,'4 HOURS LATER',{sc:popS(t,XR1+0.05),fs:32,bg:'#141218',fg:'#fff',rot:-2}); over+=badge(SX(HX)+200,SY(FY-90),'◀ BELLY PAIN',{sc:popS(t,XR1+0.6),fs:26,bg:'#E5383B',fg:'#fff'}); }
    if(t>=n30-0.05&&t<XR0) over+=`<rect width="1080" height="608" fill="#7FE3FF" opacity="${0.6*A(t,XR0-0.25,XR0)}"/>`;
    if(t>=n30&&t<XR0) for(let i=0;i<1;i++){ const yy=mix(-20,640,L(t,n30,XR0)); over+=`<rect x="0" y="${yy}" width="1080" height="10" fill="#BFF4FF" opacity=".8"/>`; }
  }
  if(t<GULP) { pull=t<n11+0.25?0.15:0.35; }
  else if(t<XR0) { pull=0.3; label='SWALLOWED: 2'; lcol='#FF9A90'; }
  else if(t>=XR1) { pull=1; label='IN GUT: 2'; lcol='#FF9A90'; }
  over+=magWidget(t<0.05?1:popS(t,0),{pull,label,col:lcol});
  if(t>=n33+0.9) over+=badge(560,548,'BAD IDEA',{sc:popS(t,n33+0.95),bg:'#E5383B',fg:'#fff',fs:46,rot:-3});
  return {panel,over,shake,scr}; }
let s0='';
function painMarks(x,y,k){ if(k<=0.01) return ''; let s=''; for(let i=0;i<4;i++){ const a=(i*90+45)*Math.PI/180, r=70+6*Math.sin(T*14+i); const cx=x+Math.cos(a)*r*1.1, cy=y+Math.sin(a)*r*0.8;
  s+=`<path d="M${cx-10},${cy-6} L${cx},${cy+4} L${cx+4},${cy-8} L${cx+14},${cy+4}" stroke="#FF4B3E" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="scale(1)" opacity="${k}"/>`; } return s; }
function tongueSide(clamp_){ // side cross-section: tongue with a magnet on top and one under, clamping it
  const w=260,h=200; let s=`<rect width="${w}" height="${h}" fill="#2B1F2E"/>`;
  s+=`<path d="M0,70 Q90,60 150,74 Q200,84 214,100 Q200,118 150,124 Q90,136 0,128Z" fill="#F07C8C" stroke="#111" stroke-width="4"/><path d="M0,98 Q100,96 200,100" stroke="#C9566A" stroke-width="3" fill="none"/>`;
  const gap=mix(46,30,clamp_); s+=`<circle cx="160" cy="${99-gap}" r="15" fill="url(#ball)" stroke="#111" stroke-width="3"/><circle cx="160" cy="${99+gap}" r="15" fill="url(#ball)" stroke="#111" stroke-width="3"/>`;
  for(let i=-1;i<=1;i++) s+=`<path d="M${160+i*12},${99-gap+16} L${160+i*12},${99+gap-16}" stroke="#F6E05E" stroke-width="3" stroke-dasharray="5 5" opacity=".9"/>`;
  s+=`<text x="16" y="34" font-size="17" font-weight="800" fill="#fff">MAGNET</text><path d="M86,30 L140,${99-gap-6}" stroke="#fff" stroke-width="3"/><text x="16" y="186" font-size="17" font-weight="800" fill="#fff">MAGNET</text><path d="M86,180 L140,${99+gap+8}" stroke="#fff" stroke-width="3"/>`;
  return s; }
// ---------- PAUSE DIAGRAM (right dark panel) ----------
function tube(x0,x1,y,hw,dent,dir){ // horizontal gut tube from x0..x1 centred at y; dent pushes the wall at mid (dir +1 = bottom wall up? -1 top wall down)
  const mx=(x0+x1)/2; const top=dir<0?`M${x0},${y-hw} L${mx-80},${y-hw} Q${mx},${y-hw+dent} ${mx+80},${y-hw} L${x1},${y-hw}`:`M${x0},${y-hw} L${x1},${y-hw}`;
  const bot=dir>0?`L${x1},${y+hw} L${mx+80},${y+hw} Q${mx},${y+hw-dent} ${mx-80},${y+hw} L${x0},${y+hw}Z`:`L${x1},${y+hw} L${x0},${y+hw}Z`;
  return `<path d="${top} ${bot}" fill="#C2557A" stroke="#FFB3C8" stroke-width="6" stroke-linejoin="round"/><path d="M${x0},${y} L${x1},${y}" stroke="#E07A9C" stroke-width="10" opacity=".35"/>`; }
function pauseDiagram(t){ const a=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4'); let s='';
  s+=`<g clip-path="url(#pdc)" opacity="${A(t,a-0.45,a-0.05)}">`;
  const close=E(t,a+0.9,a+2.4); const mx=705;
  const dent=mix(0,26,close);
  s+=tube(360,1060,200,46,dent,1)+tube(360,1060,380,46,dent,-1);
  s+=`<text x="380" y="140" font-size="22" font-weight="800" fill="#FFB3C8">GUT</text><text x="380" y="460" font-size="22" font-weight="800" fill="#FFB3C8">GUT</text>`;
  const yA=mix(200,236,close), yB=mix(380,344,close);
  // pull field
  if(t<sq+0.2) for(let i=-2;i<=2;i++){ const xo=i*20; s+=`<path d="M${mx+xo},${yA+18} Q${mx+xo*2.2},290 ${mx+xo},${yB-18}" stroke="#F6E05E" stroke-width="4" fill="none" stroke-dasharray="9 8" stroke-dashoffset="${-T*50}" opacity=".85"/>`; }
  if(t<sq) { s+=`<path d="M${mx-60},${yA+4} L${mx-60},${yA+46} M${mx-74},${yA+32} L${mx-60},${yA+50} L${mx-46},${yA+32}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${1-close}"/><path d="M${mx+60},${yB-4} L${mx+60},${yB-46} M${mx+46},${yB-32} L${mx+60},${yB-50} L${mx+74},${yB-32}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${1-close}"/>`; }
  // hole risk: pinch spot darkens
  if(t>=ho-0.1){ const hk=A(t,ho,ho+0.6); s+=`<ellipse cx="${mx}" cy="290" rx="${46*hk}" ry="${16*hk}" fill="#3A0E1E" stroke="#FF6B5E" stroke-width="4" stroke-dasharray="8 6"/>`; }
  s+=magFace(mx,yA,26,{glow:0.35})+magFace(mx,yB,26,{glow:0.35});
  s+=badge(705,52,t<sq?'2 MAGNETS PULL TOGETHER':t<ho?"THEY DON'T LET GO":'CAN MAKE HOLES',{sc:t<sq?popS(t,a):t<ho?popS(t,sq):popS(t,ho),fs:28,bg:t<sq?'#F6E05E':'#E5383B',fg:t<sq?'#2a2018':'#fff'});
  if(t>=sq){ const k=popS(t,sq+0.05); // squeeze clamps + clock
    s+=`<g opacity="${k}"><path d="M${mx-150},250 L${mx-60},284 M${mx-150},330 L${mx-60},296 M${mx+150},250 L${mx+60},284 M${mx+150},330 L${mx+60},296" stroke="#FF6B5E" stroke-width="8" stroke-linecap="round"/></g>`;
    s+=`<g transform="translate(960,520) scale(${k})"><circle r="40" fill="#141218" stroke="#fff" stroke-width="5"/><path d="M0,0 L0,-26" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="rotate(${T*360})"/><path d="M0,0 L16,0" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="rotate(${T*30})"/></g>`+badge(840,520,'HOURS',{sc:k,fs:26,bg:'#fff'}); }
  if(t>=ho) s+=badge(mx+200,290,'◀ HOLE RISK',{sc:popS(t,ho+0.15),fs:26,bg:'#E5383B',fg:'#fff'});
  s+=`</g>`;
  if(t>=rw-0.2) s+=poll(712,500,0.5*popS(t,rw-0.2),{cross:A(t,rw,rw+0.35),ok:popS(t,rw+0.3)});
  return s; }
// ---------- RIGHT MOVE ----------
function goodMove(t){ let panel='', over=''; const N4=CLIP('n4').start, n40=P_('n4.0'), n40e=PE('n4.0'), f20=P_('f2.0'), h30=P_('h3.0'), h30e=PE('h3.0');
  // steps: look (n40) -> reach mouth -> pinch -> pull out -> carry -> drop in box -> close lid
  const kReach=E(t,n40+0.2,n40+0.6), kPull=E(t,n40+0.75,n40+1.05), kCarry=E(t,n40+1.15,n40+1.7), kDrop=t>=n40+1.85, kLid=E(t,n40+2.0,n40+2.35);
  const wide=[1.12,HX+150,330], med=[1.3,HX+90,320];
  const zin=E(t,N4,N4+0.4)*(1-E(t,n40+1.0,n40+1.6));
  CAM={s:mix(wide[0],med[0],zin),x:mix(wide[1],med[1],zin),y:mix(wide[2],med[2],zin)};
  panel+=room({clock:T*6,lid:1-kLid,boxBalls:kDrop?2:0});
  // friend
  let fo={face:'happy',lookX:-7,armR:armR(78,-238),holdR:phoneR};
  if(t>=f20-0.15&&t<h30+0.3){ fo={face:'bored',lookX:-7,armR:armR(96,-120),holdR:thumbFist(true),armL:armL(-60,-72)}; }
  if(t>=h30+0.3){ fo={face:'neutral',lookX:-6,armR:armR(78,-238),holdR:phoneR}; }
  panel+=friend(fo);
  // hero
  const mouthP=[10,-198], boxP=[BOXX-HX-4,DESKY-FY-12];
  let hp; if(kCarry<=0) hp=[mix(62,mouthP[0],kReach),mix(-74,mouthP[1],kReach)+kPull*8]; else { const q=kCarry; hp=[mix(mouthP[0]+4,boxP[0],q),mix(mouthP[1]+8,boxP[1],q)-Math.sin(q*Math.PI)*30]; }
  if(t>n40+1.85) hp=[mix(boxP[0],boxP[0]-2,kLid),mix(boxP[1],boxP[1]-6,kLid)];
  if(t>n40e+0.1) { const b=E(t,n40e+0.1,n40e+0.5); hp=[mix(hp[0],62,b),mix(hp[1],-74,b)]; }
  const tk=t<n40+0.95?1:1-E(t,n40+0.95,n40+1.15);
  let ho={face:t<n40+0.2?'neutral':'proud',lookX:t<n40+1.15?0:6,lookY:t>n40+1.1&&t<n40+2.4?6:0,armR:armR(hp[0],hp[1],BEND),armL:armL(-60,-72)};
  if(tk>0.01) { ho.mid=tongue(tk,{top:t<n40+0.95,under:t<n40+0.95}); ho.mouth=0; }
  // magnets in the fingers while carrying
  if(t>=n40+0.95&&t<n40+1.9) ho.holdR=(hx,hy)=>`<circle cx="${hx-5}" cy="${hy-10}" r="6.5" fill="url(#ball)" stroke="${OL}" stroke-width="2.5"/><circle cx="${hx+7}" cy="${hy-8}" r="6.5" fill="url(#ball)" stroke="${OL}" stroke-width="2.5"/>`;
  if(t>=f20) { ho.face=t<h30?'suspicious':'proud'; ho.lookX=6; ho.armR=armR(62,-74); ho.armL=armL(-60,-72); }
  if(t>=h30+0.2) { ho.armL=armL(-100,-150); }
  panel+=hero(ho);
  // overlays
  if(t>=n40+1.85&&t<n40+2.6) over+=badge(SX(BOXX)+10,SY(DESKY-80),'CLACK',{sc:popS(t,n40+2.3)*(1-A(t,n40+2.45,n40+2.6)),fs:24,bg:'#fff',rot:8});
  if(t>=n40+1.0&&t<f20) over+=badge(SX(BOXX)+20,SY(DESKY)+60,'BACK IN THE BOX ✓',{sc:popS(t,n40+1.2),fs:26,bg:'#3FB27F',fg:'#fff'});
  if(t>=f20-0.1&&t<h30+0.2) over+=badge(SX(FX)-20,SY(FY-400),'BORING!',{sc:popS(t,f20)*(1-A(t,h30,h30+0.2)),fs:34,bg:'#fff',rot:6});
  if(t>=h30+0.1) over+=badge(640,150,'BORING > SURGERY',{sc:popS(t,h30+0.6),fs:32,bg:'#3FB27F',fg:'#fff',rot:-3});
  over+=magWidget(popS(t,N4),{pull:t<n40+1.9?0.15:0,label:t<n40+1.9?'ON YOUR TONGUE: 2':'IN THE BOX: 2',col:t<n40+1.9?'#9FD6FF':'#7CF0A8'});
  return {panel,over}; }
// ---------- PUNCHLINE: dating app ----------
function heartAt(x,y,s,c='#FF4B6E'){ return `<path transform="translate(${x},${y}) scale(${s})" d="M0,10 C-26,-10 -14,-34 0,-20 C14,-34 26,-10 0,10Z" fill="${c}" stroke="#fff" stroke-width="2"/>`; }
function punch(t){ let s=''; const st=CLIP('m2').start, m0=P_('m2.0'), m1=P_('m2.1'), m2=P_('m2.2'), m3=P_('m2.3'), m3e=PE('m2.3');
  s+=`<rect width="1080" height="608" fill="url(#appBg)"/>`;
  for(let i=0;i<14;i++){ const x=(hsh(i)*1100+T*20*(0.5+hsh(i+3)))%1100, y=(hsh(i+7)*620-T*30*(0.4+hsh(i+1)))%620; s+=heartAt(x,(y+620)%620,0.5+hsh(i+5)*0.5,'#FFB3C8'); }
  // phone UI frame
  const zo=E(t,m3-0.1,m3+0.5);
  const ps=mix(1,0.92,zo), py=mix(0,-10,zo);
  s+=`<g transform="translate(705,${304+py}) scale(${ps}) translate(-705,-304)">`;
  s+=`<rect x="390" y="-40" width="630" height="700" rx="46" fill="#1d1b24" stroke="#111" stroke-width="6"/><rect x="408" y="-20" width="594" height="660" rx="34" fill="#FFF5F8"/>`;
  s+=`<text x="705" y="40" text-anchor="middle" font-size="34" font-weight="800" fill="#FF4B6E">MAG-NET ♥</text><path d="M440,62 L970,62" stroke="#F5C6D4" stroke-width="3"/>`;
  // two profile cards slide together on "found each other"
  const tog=E(t,m2-0.05,m2+0.35), sep=E(t,m3-0.1,m3+0.3); const ax=mix(540,620,tog)-75*sep, bx=mix(870,790,tog)+75*sep;
  const card=(x,name,rot)=>`<g transform="translate(${x},270) rotate(${rot})"><rect x="-130" y="-170" width="260" height="330" rx="22" fill="#fff" stroke="#E7B6C6" stroke-width="5"/><rect x="-112" y="-152" width="224" height="200" rx="16" fill="#E8F7FF"/>${magFace(0,-52,52,{smile:true,glow:0.2,love:t>=m2+0.1})}<text x="-108" y="88" font-size="30" font-weight="800" fill="#2a2018">${name}</text><text x="-108" y="124" font-size="20" font-weight="700" fill="#8a8590">5 mm · very attractive</text></g>`;
  s+=card(ax,'Mag, 2',mix(-6,-2,tog))+card(bx,'Neta, 2',mix(6,2,tog));
  if(t>=m1-0.05&&t<m2+0.2){ const k=A(t,m1,m1+0.3)*(1-A(t,m2-0.05,m2+0.2)); s+=`<path d="M${ax+60},470 L${bx-60},470" stroke="#FF4B6E" stroke-width="5" stroke-dasharray="12 9" opacity="${k}"/>`+badge(705,520,'DISTANCE: 3 m OF GUT',{sc:k,fs:24,bg:'#fff'}); }
  if(t>=m2){ for(let i=0;i<10;i++){ const q=(L(t,m2+0.1,m2+1.4)+i*0.07)%1; s+=heartAt(705+Math.cos(i*0.63)*q*320,300-q*200+Math.sin(i)*30,0.8+q,'#FF4B6E').replace('fill="#FF4B6E"',`fill="#FF4B6E" opacity="${(1-q)*(1-sep)}"`); }
    const k=popS(t,m2+0.12); s+=`<g transform="translate(705,96) scale(${k})"><rect x="-200" y="-34" width="400" height="68" rx="34" fill="#FF4B6E" stroke="#fff" stroke-width="4"/><text x="0" y="14" text-anchor="middle" font-size="40" font-weight="800" fill="#fff">IT'S A MATCH!</text></g>`; }
  // the gut wall squeezed between the two of them
  if(sep>0.01){ const sq=1+0.06*Math.sin(T*16); s+=`<g transform="translate(705,300) scale(${sep*sq},${sep})"><rect x="-30" y="-150" width="60" height="300" rx="20" fill="#C2557A" stroke="#FFB3C8" stroke-width="5"/><path d="M-30,-60 Q-14,0 -30,60 M30,-60 Q14,0 30,60" stroke="#9E3B5E" stroke-width="6" fill="none"/><circle cx="-10" cy="-30" r="5" fill="#1E1A24"/><circle cx="10" cy="-30" r="5" fill="#1E1A24"/><path d="M-12,-6 Q0,-16 12,-6" stroke="#1E1A24" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M18,-44 q6,10 0,16" stroke="#8CC8EE" stroke-width="4" fill="none"/></g>`;
    s+=`<path d="M630,300 L664,300 M780,300 L746,300" stroke="#FF6B5E" stroke-width="8" stroke-linecap="round" opacity="${sep}"/>`+badge(705,520,'▲ YOUR GUT',{sc:popS(t,m3+0.2),fs:28,bg:'#C2557A',fg:'#fff'}); }
  s+=`</g>`;
  if(t>=m3+0.15&&t<m3+0.3) s+=`<rect width="1080" height="608" fill="#fff" opacity="${0.35*(1-L(t,m3+0.15,m3+0.3))}"/>`;
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ---------- TIP ----------
function tipIcon(kind){ let s='';
  if(kind==='mouth') s=`<ellipse cx="0" cy="0" rx="34" ry="20" fill="#F07C8C" stroke="#fff" stroke-width="4"/><circle cx="-8" cy="-2" r="8" fill="url(#ball)" stroke="#fff" stroke-width="2"/><circle cx="10" cy="-2" r="8" fill="url(#ball)" stroke="#fff" stroke-width="2"/><path d="M-36,-30 L36,30" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
  if(kind==='swallow') s=`<circle cx="0" cy="-6" r="24" fill="none" stroke="#fff" stroke-width="5"/><path d="M0,18 L0,36" stroke="#fff" stroke-width="5"/><circle cx="-6" cy="-6" r="7" fill="url(#ball)" stroke="#fff" stroke-width="2"/><circle cx="8" cy="-6" r="7" fill="url(#ball)" stroke="#fff" stroke-width="2"/><text x="26" y="-18" font-size="28" font-weight="800" fill="#fff">?</text>`;
  if(kind==='doctor') s=`<rect x="-30" y="-30" width="60" height="60" rx="12" fill="#fff"/><path d="M0,-18 L0,18 M-18,0 L18,0" stroke="#E5383B" stroke-width="10" stroke-linecap="round"/>`;
  if(kind==='fine') s=`<circle r="28" fill="#F6C945" stroke="#fff" stroke-width="4"/><circle cx="-9" cy="-6" r="4" fill="#2a2018"/><circle cx="9" cy="-6" r="4" fill="#2a2018"/><path d="M-12,9 Q0,18 12,9" stroke="#2a2018" stroke-width="4" fill="none" stroke-linecap="round"/><text x="22" y="-14" font-size="26" font-weight="800" fill="#fff">!</text>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3');
  over+=badge(650,64,'MAGNETS',{sc:popS(t,q),fs:32,bg:'#E5383B',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.06+0.025*Math.sin(T*6):1); const fs=lines.length>2?22:25; const y0=lines.length==1?10:lines.length==2?-8:-22;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-176" y="-80" width="352" height="160" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?8:5}"/><g transform="translate(-116,0) scale(1.25)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(470,200,q+0.05,'mouth',['NO MAGNETS','IN YOUR MOUTH'],'#3FB27F',t<p1);
  over+=tile(830,200,p1,'swallow',['SWALLOWED','ONE OR MORE?'],'#3E6FC0',t>=p1&&t<p2);
  over+=tile(470,380,p2,'doctor',['GET MEDICAL','HELP RIGHT AWAY'],'#D9382F',t>=p2&&t<p3);
  over+=tile(830,380,p3,'fine',['EVEN IF YOU','FEEL FINE'],'#6A4FB0',t>=p3);
  return over; }
// ---------- scene ----------
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null;
  const M1=CLIP('m1'), N4=CLIP('n4'), M2=CLIP('m2'), M3=CLIP('m3'), M4=CLIP('m4');
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0;
  const fz=FZ();
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; scr=b.scr; shake=t<fz?b.shake:0;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.5*(1-A(t,fz,fz+0.25))}"/>`; }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.92*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'curious':t<ho?'serious':t<rw?'worried':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o;
  }
  else if(t<rwEnd){
    const k=L(t,rwStart,rwEnd); const back=mix(fz,1.4,Math.pow(k,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; cam=CAM; scr=b.scr; gray=k<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'};
  }
  else if(t<M2.start){ const r=goodMove(t); panel=r.panel; over=r.over; cam=CAM;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=P_('h3.0')+0.5){ fine.emo='happy'; fine.armR=[30,150]; fine.handR='thumb'; fine.mouth=0; }
  }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m21=P_('m2.2'), m3=P_('m2.3'), m3e=PE('m2.3');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=P_('m2.1')&&t<m3){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m3){ f.smile=true; }
    f.wink=t>m3e-0.25&&t<m3e+0.45; if(f.wink) f.smile=true;
    fine=f;
  }
  else if(t<M4.start){
    const keep=T; const r=goodMove(PE('h3.0')+0.3); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o;
  }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Fake piercings can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0};
  }
  over=(fine?mrFine(fine):'')+over;
  return {panel,cam,gray,over,shake,rot,scr};
}
const DEFS2=`<defs><linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3E6B"/><stop offset="1" stop-color="#5C4F7E"/></linearGradient>
<linearGradient id="ledG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7AD9" stop-opacity=".55"/><stop offset="1" stop-color="#FF7AD9" stop-opacity="0"/></linearGradient>
<linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1F4A"/><stop offset="1" stop-color="#3B3F7A"/></linearGradient>
<linearGradient id="appBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD1DE"/><stop offset="1" stop-color="#FF9FB9"/></linearGradient>
<radialGradient id="ball" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#D9DEE8"/><stop offset="1" stop-color="#6E7686"/></radialGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="52" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU SWALLOW</text>
      <text x="540" y="618" text-anchor="middle" font-size="52" font-weight="800" fill="#fff" letter-spacing="-1">TWO TINY MAGNETS?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
let BEND=1;
