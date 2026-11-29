// ---------- ep20: gas smell + light switch — night flat (side "dollhouse" cutaway), macro dive into the switch ----------
const HERO={skin:'#C98D63',hair:'#231A16',top:'#4F7A5A',pants:'#2D3550',shoe:'#E9E4DC',hairStyle:'short'};
const ROOMIE={skin:'#F0C29C',hair:'#5A2E1C',top:'#F28FB0',pants:'#6A5ACD',shoe:'#F4F1EC',hairStyle:'long'};
const FY=540, SWX=760, SWY=352, HX0=680, SOFAX=210, DOORX=-120;
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304}; let NOZOOM=false;
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
const toL=(o,wx,wy)=>[((wx-o.x)/(o.s||1))*(o.flip?-1:1),(wy-o.y)/(o.s||1)];
// ---------- interior ----------
function wallpaper(x0,x1,c1,c2){ let s=`<rect x="${x0}" y="40" width="${x1-x0}" height="${FY-40}" fill="${c1}"/>`;
  for(let x=x0+20;x<x1;x+=56) s+=`<path d="M${x},40 L${x},${FY-90}" stroke="${c2}" stroke-width="10" opacity=".5"/>`;
  s+=`<rect x="${x0}" y="${FY-96}" width="${x1-x0}" height="96" fill="${c2}" opacity=".55"/><path d="M${x0},${FY-96} L${x1},${FY-96}" stroke="#3a2a24" stroke-width="4" opacity=".5"/>`;
  return s; }
function windowNight(x,y,w,h){ let s=`<rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="6" fill="#E9E4DC" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#nightSky)"/>`;
  s+=`<circle cx="${x+w*0.72}" cy="${y+h*0.28}" r="${h*0.13}" fill="#FFF6D8"/><circle cx="${x+w*0.72}" cy="${y+h*0.28}" r="${h*0.24}" fill="#FFF6D8" opacity=".15"/>`;
  for(let i=0;i<10;i++) s+=`<circle cx="${x+hsh(i+x)*w}" cy="${y+hsh(i+y)*h*0.5}" r="1.6" fill="#fff" opacity="${0.4+0.4*Math.sin(T*2+i)}"/>`;
  let sk=`M${x},${y+h}`; for(let i=0;i<7;i++){ const bx=x+i*w/7, bh=h*(0.25+hsh(i+x*3)*0.35); sk+=` L${bx},${y+h-bh} L${bx+w/7},${y+h-bh}`; }
  s+=`<path d="${sk} L${x+w},${y+h}Z" fill="#232A4E"/>`;
  for(let i=0;i<9;i++) if(hsh(i+w)>0.4) s+=`<rect x="${x+8+hsh(i+5)*(w-20)}" y="${y+h-12-hsh(i+9)*h*0.2}" width="6" height="7" fill="#FFD27A" opacity=".8"/>`;
  s+=`<path d="M${x+w/2},${y} L${x+w/2},${y+h} M${x},${y+h/2} L${x+w},${y+h/2}" stroke="#E9E4DC" stroke-width="8"/><rect x="${x-18}" y="${y+h+8}" width="${w+36}" height="14" rx="4" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function sw(x,y,state,sc=1){ // wall light switch; state 0 = off (rocker down), 1 = on
  return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-22" y="-32" width="44" height="64" rx="7" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/><rect x="-10" y="-18" width="20" height="36" rx="4" fill="#E2DCD3" stroke="${OL}" stroke-width="3"/><rect x="-8" y="${state?-16:0}" width="16" height="16" rx="3" fill="#fff" stroke="${OL}" stroke-width="2.5"/></g>`; }
function sofa(x){ return `<g transform="translate(${x},${FY})"><rect x="-190" y="-196" width="380" height="110" rx="34" fill="#3E6FC0" stroke="${OL}" stroke-width="5"/><rect x="-176" y="-186" width="170" height="90" rx="26" fill="#4A7ED0" opacity=".7"/><rect x="6" y="-186" width="170" height="90" rx="26" fill="#4A7ED0" opacity=".7"/><rect x="-224" y="-140" width="58" height="118" rx="26" fill="#355FA8" stroke="${OL}" stroke-width="5"/><rect x="166" y="-140" width="58" height="118" rx="26" fill="#355FA8" stroke="${OL}" stroke-width="5"/><path d="M-180,-22 L-180,0 M180,-22 L180,0" stroke="${OL}" stroke-width="10"/><rect x="-150" y="-178" width="62" height="54" rx="16" fill="#F6C945" stroke="${OL}" stroke-width="4" transform="rotate(-10,-120,-150)"/></g>`; }
function sofaFront(x){ return `<g transform="translate(${x},${FY})"><rect x="-182" y="-96" width="364" height="74" rx="24" fill="#4A7ED0" stroke="${OL}" stroke-width="5"/><path d="M0,-92 L0,-26" stroke="${OL}" stroke-width="3" opacity=".5"/></g>`; }
function floorLamp(x,on=0){ return `<g transform="translate(${x},${FY})"><ellipse cx="0" cy="-4" rx="34" ry="8" fill="#2a2730"/><path d="M0,-4 L0,-300" stroke="#2a2730" stroke-width="7"/><path d="M-44,-300 L44,-300 L28,-370 L-28,-370Z" fill="#F4E3B8" stroke="${OL}" stroke-width="4"/></g>`; }
function plant(x){ return `<g transform="translate(${x},${FY})"><path d="M-30,0 L-36,-60 L36,-60 L30,0Z" fill="#C8653A" stroke="${OL}" stroke-width="4"/>${[-50,-20,10,40,-35,25].map((a,i)=>`<path d="M0,-60 Q${a*0.6},${-120-i*8} ${a},${-150-(i%3)*30}" stroke="#2E7D4F" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}</g>`; }
function frontDoor(x,open=0){ let s=`<rect x="${x-62}" y="${FY-296}" width="124" height="296" fill="#3a2a24"/>`;
  s+=`<g transform="translate(${x-58},0) scale(${1-0.85*open},1)"><rect x="0" y="${FY-290}" width="116" height="290" fill="#8A5A36" stroke="${OL}" stroke-width="4"/><rect x="14" y="${FY-270}" width="88" height="110" rx="6" fill="none" stroke="#6B4428" stroke-width="5"/><rect x="14" y="${FY-140}" width="88" height="110" rx="6" fill="none" stroke="#6B4428" stroke-width="5"/><circle cx="100" cy="${FY-150}" r="8" fill="#F6C945" stroke="${OL}" stroke-width="3"/></g>`;
  return s+`<rect x="${x-70}" y="${FY-304}" width="140" height="14" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/>`; }
function stove(x){ let s=`<g transform="translate(${x},${FY})"><rect x="-80" y="-130" width="160" height="130" fill="#E8E8EE" stroke="${OL}" stroke-width="4"/><rect x="-62" y="-98" width="124" height="70" rx="8" fill="#2a2730" stroke="${OL}" stroke-width="3"/><rect x="-50" y="-88" width="100" height="18" rx="4" fill="#4a4752" opacity=".7"/>`;
  [-54,-18,18,54].forEach((kx,i)=>{ const leak=i===1; s+=`<g transform="translate(${kx},-114) rotate(${leak?-58:0})"><circle r="10" fill="${leak?'#E5383B':'#2a2730'}" stroke="${OL}" stroke-width="2.5"/><path d="M0,-9 L0,0" stroke="#fff" stroke-width="3"/></g>`; });
  s+=`<rect x="-84" y="-140" width="168" height="12" fill="#C9CCD6" stroke="${OL}" stroke-width="3"/><ellipse cx="-38" cy="-142" rx="26" ry="5" fill="#2a2730"/><ellipse cx="38" cy="-142" rx="26" ry="5" fill="#2a2730"/>`;
  s+=`<g transform="translate(38,-150)"><path d="M-30,0 L30,0 L26,-34 L-26,-34Z" fill="#9AA7B4" stroke="${OL}" stroke-width="3"/><path d="M26,-24 L46,-30" stroke="${OL}" stroke-width="6" stroke-linecap="round"/></g>`;
  return s+`</g>`; }
function kitchen(){ let s='';
  // upper cabinets
  s+=`<rect x="870" y="110" width="270" height="120" fill="#E9DCC3" stroke="${OL}" stroke-width="4"/><path d="M1005,110 L1005,230" stroke="${OL}" stroke-width="3"/><circle cx="990" cy="196" r="5" fill="${OL}"/><circle cx="1020" cy="196" r="5" fill="${OL}"/>`;
  s+=windowNight(1180,130,140,150);
  // counter run
  s+=`<rect x="860" y="${FY-122}" width="560" height="122" fill="#E9DCC3" stroke="${OL}" stroke-width="4"/><rect x="850" y="${FY-134}" width="580" height="16" fill="#8C9AA8" stroke="${OL}" stroke-width="3"/>`;
  for(let x=880;x<1420;x+=110) s+=`<rect x="${x}" y="${FY-108}" width="94" height="96" rx="5" fill="none" stroke="#C9B998" stroke-width="3"/>`;
  s+=stove(1060);
  // sink + tap, mugs, kettle
  s+=`<path d="M1200,${FY-134} L1300,${FY-134}" stroke="#4a4752" stroke-width="6"/><path d="M1250,${FY-134} L1250,${FY-170} Q1250,${FY-182} 1270,${FY-182}" stroke="#9AA7B4" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  s+=`<g transform="translate(900,${FY-134})"><path d="M-12,0 L-14,-28 L14,-28 L12,0Z" fill="#E5383B" stroke="${OL}" stroke-width="3"/><path d="M14,-22 q10,6 0,14" stroke="${OL}" stroke-width="3" fill="none"/></g>`;
  // fridge with magnets
  s+=`<rect x="1440" y="${FY-330}" width="150" height="330" rx="12" fill="#F4F1EC" stroke="${OL}" stroke-width="4"/><path d="M1440,${FY-210} L1590,${FY-210}" stroke="${OL}" stroke-width="3"/><path d="M1460,${FY-300} L1460,${FY-240} M1460,${FY-190} L1460,${FY-120}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><rect x="1500" y="${FY-300}" width="40" height="30" fill="#F6C945" transform="rotate(6,1520,${FY-285})"/><circle cx="1560" cy="${FY-250}" r="9" fill="#5EC8FF"/>`;
  // clock on wall (ticking)
  const a=T*6; s+=`<g transform="translate(700,150)"><circle r="34" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M0,0 L0,-22" stroke="${OL}" stroke-width="4" stroke-linecap="round" transform="rotate(${-30})"/><path d="M0,0 L0,-28" stroke="#E5383B" stroke-width="2.5" transform="rotate(${a})"/></g>`;
  // ceiling lamp (off)
  s+=`<path d="M760,40 L760,96" stroke="#2a2730" stroke-width="4"/><path d="M730,96 L790,96 L780,124 L740,124Z" fill="#F4E3B8" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function living(){ let s='';
  s+=windowNight(160,150,200,170);
  s+=`<rect x="-330" y="140" width="90" height="70" fill="#F4F1EC" stroke="#8A5A36" stroke-width="6"/><path d="M-320,200 L-290,170 L-270,185 L-250,160" stroke="#3E6FC0" stroke-width="4" fill="none"/><rect x="380" y="180" width="70" height="90" fill="#F4F1EC" stroke="#8A5A36" stroke-width="6"/><circle cx="415" cy="215" r="16" fill="#F6C945"/>`;
  s+=`<ellipse cx="${SOFAX}" cy="${FY-6}" rx="280" ry="16" fill="#C8453A" opacity=".55"/>`;
  s+=sofa(SOFAX)+floorLamp(470)+plant(-420);
  // coat hooks
  s+=`<path d="M-330,250 L-240,250" stroke="#8A5A36" stroke-width="8"/><path d="M-316,250 q-6,30 -24,50 l30,0Z" fill="#E5383B" stroke="${OL}" stroke-width="3"/><path d="M-260,250 q4,20 -4,46" stroke="#3E6FC0" stroke-width="14" stroke-linecap="round"/>`;
  return s; }
function roomBack(){ let s='';
  s+=`<rect x="-1200" y="-400" width="3400" height="1400" fill="#141826"/>`;
  s+=wallpaper(-700,515,'#D8C3A5','#C7AE8D')+wallpaper(515,1700,'#C9D6C2','#B3C4AA');
  s+=living()+frontDoor(DOORX)+kitchen();
  // partition wall / doorway between rooms
  s+=`<rect x="500" y="40" width="30" height="180" fill="#B8A487" stroke="${OL}" stroke-width="3"/><path d="M500,220 L500,${FY} M530,220 L530,${FY}" stroke="${OL}" stroke-width="3" opacity=".35"/>`;
  // ceiling + floor
  s+=`<rect x="-1200" y="0" width="3400" height="40" fill="#E9E4DC" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="-1200" y="${FY}" width="3400" height="400" fill="#A8774A"/>`;
  for(let x=-1200;x<2200;x+=90) s+=`<path d="M${x},${FY} L${x-60},${FY+300}" stroke="#8E6038" stroke-width="3"/>`;
  s+=`<path d="M-1200,${FY} L2200,${FY}" stroke="${OL}" stroke-width="4"/>`;
  return s; }
function moon(){ // night overlay with soft moonlight beams from the two windows
  return `<rect x="-1200" y="-400" width="3400" height="1400" fill="#0b1236" opacity=".46"/>`+
   `<path d="M180,320 L360,320 L470,${FY+60} L60,${FY+60}Z" fill="#CFE3FF" opacity=".10"/><path d="M1190,280 L1320,280 L1380,${FY} L1110,${FY}Z" fill="#CFE3FF" opacity=".10"/>`; }
// gas wisps (world): level 0..1 grows the cloud from the stove to the left
function gas(level,ox=1060){ let s=''; const n=26;
  for(let i=0;i<n;i++){ const k=i/n; if(k>level) continue; const reach=k*620; const x=ox-30-reach+Math.sin(T*0.7+i*1.7)*26, y=FY-150-hsh(i+3)*230+Math.sin(T*0.9+i)*14; const r=40+hsh(i+9)*50;
    s+=`<ellipse cx="${x}" cy="${y}" rx="${r*1.4}" ry="${r*0.7}" fill="#8EE07A" opacity="${0.16+0.08*Math.sin(T+i)}"/>`; }
  for(let i=0;i<5;i++){ const p=((T*0.6+i*0.2)%1); s+=`<path d="M${ox-40-i*18},${FY-150-p*90} q8,-12 0,-24 q-8,-12 0,-24" stroke="#7BD06A" stroke-width="4" fill="none" opacity="${(1-p)*0.8}" stroke-linecap="round"/>`; }
  return s; }
function stink(x,y,k=1){ if(k<=0.01) return ''; let s=''; for(let i=0;i<3;i++){ const p=(T*0.9+i/3)%1; s+=`<path d="M${x+i*16-16},${y-p*40} q7,-8 0,-16 q-7,-8 0,-16" stroke="#6CC85A" stroke-width="4" fill="none" opacity="${(1-p)*k}" stroke-linecap="round"/>`; } return s; }
// ---------- characters ----------
function heroAt(o){ return person(Object.assign({x:HX0,y:FY,s:1.0,face:'neutral',seed:2,blink:blinkAt(T,2),mouth:envOf('hero')},o),HERO); }
function roomieAt(o){ return person(Object.assign({x:SOFAX-40,y:FY,s:0.95,face:'neutral',seed:5,blink:blinkAt(T,5),mouth:envOf('friend')},o),ROOMIE); }
function phoneGlow(x,y,on=1){ return `<g transform="translate(${x},${y})"><circle r="70" fill="#9FD6FF" opacity="${0.14*on}"/><rect x="-14" y="-24" width="28" height="48" rx="6" fill="#24222A" stroke="${OL}" stroke-width="3"/><rect x="-10" y="-19" width="20" height="36" rx="2" fill="#8FD3FF" opacity="${0.6+0.4*on}"/></g>`; }
function seatedLegs(x,y,st){ return `<path d="M${x-18},${y} L${x-20},${FY-6} M${x+18},${y} L${x+20},${FY-6}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M${x-18},${y} L${x-20},${FY-6} M${x+18},${y} L${x+20},${FY-6}" stroke="${st.pants}" stroke-width="22" stroke-linecap="round"/><ellipse cx="${x-22}" cy="${FY-4}" rx="18" ry="9" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/><ellipse cx="${x+22}" cy="${FY-4}" rx="18" ry="9" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/>`; }
// ---------- overlays ----------
function gasMeter(val,k=1){ if(k<=0.01) return ''; const col=val>0.6?'#FF6B5E':val>0.3?'#F6C945':'#3FB27F';
  let s=`<g transform="translate(36,24) scale(${k})"><rect x="0" y="0" width="276" height="72" rx="14" fill="#1b2318" stroke="${col}" stroke-width="3"/>`;
  s+=`<g transform="translate(36,38)"><ellipse cx="0" cy="0" rx="22" ry="14" fill="#8EE07A" opacity=".85"/><ellipse cx="-10" cy="-8" rx="12" ry="9" fill="#8EE07A"/><ellipse cx="10" cy="-6" rx="11" ry="8" fill="#A5EA8F"/><path d="M-4,-20 q5,-6 0,-12" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  s+=`<text x="70" y="28" font-size="19" font-weight="800" fill="#A5EA8F">GAS IN THE AIR</text><rect x="70" y="40" width="128" height="18" rx="9" fill="#33402c"/><rect x="70" y="40" width="${128*val}" height="18" rx="9" fill="${col}" opacity="${val>0.6?0.75+0.25*Math.sin(T*9):1}"/><text x="262" y="56" text-anchor="end" font-size="20" font-weight="800" fill="${col}">${Math.round(val*100)}%</text>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-280" y="-96" width="560" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">SMELL GAS. NOW WHAT?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-256" y="${yy-24}" width="512" height="48" rx="14" fill="#F1ECE6"/><rect x="-256" y="${yy-24}" width="${512*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-238" y="${yy+10}" font-size="26" font-weight="800" fill="#2a2018">${txt}</text><text x="242" y="${yy+10}" text-anchor="end" font-size="26" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-250,${yy} L${-250+500*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(272,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,'LIGHT ON, FIND THE LEAK',0.78,st.cross||0,0)+row(56,'TOUCH NOTHING, GET OUT',0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018'){ if(sc<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-txt.length*9.5-18}" y="-62" width="${txt.length*19+36}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="-31" text-anchor="middle" font-size="27" font-weight="800" fill="${fg}">${txt}</text><path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/></g>`; }
function spark(x,y,sc,seed=0){ if(sc<=0.01) return ''; let p=''; const n=7; for(let i=0;i<n;i++){ const a=(i/n)*Math.PI*2+seed, r1=6, r2=26+hsh(i+seed*10+Math.floor(T*20))*22; p+=`M${x+Math.cos(a)*r1},${y+Math.sin(a)*r1} L${x+Math.cos(a+0.15)*r2*0.55},${y+Math.sin(a+0.15)*r2*0.55} L${x+Math.cos(a-0.1)*r2},${y+Math.sin(a-0.1)*r2} `; }
  return `<g transform="translate(${x},${y}) scale(${sc}) translate(${-x},${-y})"><circle cx="${x}" cy="${y}" r="46" fill="#FFF3B0" opacity=".55"/><path d="${p}" stroke="#FFE45C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${p}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="${x}" cy="${y}" r="10" fill="#fff"/></g>`; }
function burst(x,y,r,k=1){ if(r<=1) return ''; let p=''; const n=18; for(let i=0;i<=n*2;i++){ const a=i/(n*2)*Math.PI*2, rr=(i%2?0.62:1)*r*(0.9+0.15*hsh(i+3)); p+=`${i?'L':'M'}${x+Math.cos(a)*rr},${y+Math.sin(a)*rr*0.85} `; }
  let p2=''; for(let i=0;i<=n*2;i++){ const a=i/(n*2)*Math.PI*2+0.1, rr=(i%2?0.55:0.8)*r*0.62; p2+=`${i?'L':'M'}${x+Math.cos(a)*rr},${y+Math.sin(a)*rr*0.85} `; }
  return `<g opacity="${k}"><circle cx="${x}" cy="${y}" r="${r*1.5}" fill="#FFB347" opacity=".25"/><path d="${p}Z" fill="#FF8A3D" stroke="#E5383B" stroke-width="6" stroke-linejoin="round"/><path d="${p2}Z" fill="#FFD84A"/><circle cx="${x}" cy="${y}" r="${r*0.22}" fill="#FFF8D8"/></g>`; }
// ---------- timing ----------
const K=()=>({n10:P_('n1.0'),n11:P_('n1.1'),n12:P_('n1.2'),h10:P_('h1.0'),h11:P_('h1.1'),h11e:PE('h1.1'),n20:P_('n2.0'),n21:P_('n2.1'),n22:P_('n2.2'),n22e:PE('n2.2'),n30:P_('n3.0'),n31:P_('n3.1'),n32:P_('n3.2')});
const CLICK=()=>PE('h1.1')+0.12;     // finger presses the switch
const BOOM=()=>PE('n2.2')+0.06;      // white flash
const FZ=()=>P_('n3.2')+0.42;
// inside-the-switch macro view (screen space, full panel)
function switchMacro(t,k){ const kk=K(); let s='';
  const close=E(t,kk.n20+0.2,kk.n21+0.15);           // moving contact closes slowly (slow-mo)
  s+=`<rect width="1080" height="608" fill="#141826"/><rect width="1080" height="608" fill="url(#xgrid)"/>`;
  // switch body cutaway
  s+=`<g transform="translate(600,320)"><rect x="-300" y="-230" width="600" height="440" rx="30" fill="#2b3350" stroke="#9FB7E8" stroke-width="5"/><rect x="-280" y="-210" width="560" height="400" rx="22" fill="#1a2036"/>`;
  // wires in
  s+=`<path d="M-300,120 L-160,120 L-160,60" stroke="#E5383B" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M300,120 L170,120 L170,60" stroke="#3E6FC0" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  // fixed contact (right) + moving lever contact (left)
  s+=`<rect x="120" y="0" width="90" height="60" rx="10" fill="#D98C4A" stroke="#F6C78A" stroke-width="4"/><circle cx="120" cy="10" r="16" fill="#F0A35E" stroke="#F6C78A" stroke-width="4"/>`;
  const ang=mix(-26,0,close); s+=`<g transform="translate(-160,40) rotate(${ang})"><rect x="0" y="-12" width="262" height="24" rx="12" fill="#D98C4A" stroke="#F6C78A" stroke-width="4"/><circle cx="262" cy="-24" r="16" fill="#F0A35E" stroke="#F6C78A" stroke-width="4"/><circle cx="0" cy="0" r="20" fill="#9AA7B4" stroke="#fff" stroke-width="4"/></g>`;
  // spring + rocker
  s+=`<path d="M-60,-150 ${Array.from({length:8},(_,i)=>`l${i%2?-24:24},${12+close*-3}`).join(' ')}" stroke="#9AA7B4" stroke-width="6" fill="none"/><rect x="-140" y="-210" width="280" height="44" rx="12" fill="#F4F1EC" stroke="#9FB7E8" stroke-width="4" transform="rotate(${mix(-8,8,close)})"/>`;
  s+=`</g>`;
  // gas dots drifting in
  const gl=A(t,kk.n22,kk.n22e); for(let i=0;i<34;i++){ const x=80+((hsh(i)*1000+T*(18+hsh(i+5)*20))%940), y=60+hsh(i+20)*500+Math.sin(T*1.3+i)*14; const dd=Math.hypot(x-720,y-322); const ig=clamp(gl*1.6-dd/500); s+=`<circle cx="${x}" cy="${y}" r="${9+hsh(i+2)*7}" fill="${lc('#8EE07A','#FF8A3D',ig)}" opacity="${0.55+0.35*ig}"/>`; }
  // spark at the gap (contact point ~ screen 720,322)
  const sp=t>=kk.n21-0.05? popS(t,kk.n21-0.05,0.25)*(0.85+0.15*Math.sin(T*40)):0; s+=spark(720,318,sp*1.4,2);
  if(gl>0) s+=`<circle cx="720" cy="318" r="${40+gl*420}" fill="#FF8A3D" opacity="${0.32*gl}"/><circle cx="720" cy="318" r="${20+gl*200}" fill="#FFD84A" opacity="${0.4*gl}"/>`;
  // labels
  s+=badge(600,62,'INSIDE THE SWITCH',{sc:popS(t,kk.n20+0.1),fs:30,bg:'#fff'});
  if(t>=kk.n20+0.6&&t<kk.n21) s+=arrowLbl(420,190,'METAL',popS(t,kk.n20+0.6),'#F6C945');
  if(t>=kk.n20+0.9&&t<kk.n21) s+=arrowLbl(780,300,'METAL',popS(t,kk.n20+0.9),'#F6C945');
  if(t>=kk.n21+0.05) s+=arrowLbl(720,250,'SPARK',popS(t,kk.n21+0.1),'#FFE45C');
  if(t>=kk.n22) s+=arrowLbl(330,140,'GAS',popS(t,kk.n22),'#8EE07A');
  // slow-mo letterbox
  s+=`<rect width="1080" height="44" fill="#000"/><rect y="564" width="1080" height="44" fill="#000"/><text x="1040" y="32" text-anchor="end" font-size="24" font-weight="800" fill="#fff" opacity="${0.6+0.4*Math.sin(T*6)}">SLOW-MO 0.01x</text>`;
  return `<g opacity="${k}">${s}</g>`; }
// ---------- BAD PATH ----------
function badPath(t){ let panel='', over='', shake=0; const k=K(), CL=CLICK(), BM=BOOM();
  const lvl=mix(0.55,1,A(t,0,k.n20));
  panel+=roomBack()+moon();
  // hero: hand on the switch from frame 1 (hovering), sniffs, presses on 'One click'
  let o={face:'suspicious',lookX:8,lookY:-2};
  const tgt=(dx,dy)=>armR(...toL({x:HX0,y:FY},SWX+dx,SWY+dy));
  const hover=tgt(-4,26), press=tgt(0,-2);
  const pk=E(t,k.h11-0.05,CL);
  o.armR=lerpA(hover,press,pk);
  o.armL=armL(-56,-90);
  if(t<k.n12){ o.face='suspicious'; o.lookX=-3; o.lookY=-6; o.nose=0; o.tilt=Math.sin(T*1.4)*2; }
  if(t>=k.n12&&t<k.h10){ o.face='bored'; o.lookX=8; }
  if(t>=k.h10&&t<k.h11){ o.face='suspicious'; o.lookX=-6; o.lookY=-4; o.armL=armL(-60,-140,1); }
  if(t>=k.h11){ o.face='grin'; o.lookX=8; o.lookY=-1; }
  if(t>=BM){ const bk=E(t,BM,BM+0.5); o.face='shock'; o.messy=true; o.lean=-6*bk; o.armR=lerpA(press,armR(70,-240,-1),bk); o.armL=lerpA(armL(-56,-90),armL(-80,-236,1),bk); o.lookX=8; o.lookY=-4; o.shake=0.4; }
  // switch + spark (in room)
  const on=t>=CL; panel+=sw(SWX,SWY,on?1:0);
  if(t>=CL&&t<CL+0.12) panel+=spark(SWX+2,SWY-6,0.4,1);
  // gas (rises), glow burst after the boom
  panel+=gas(lvl);
  if(t>=BM){ const bk=E(t,BM,BM+3.6); panel+=burst(SWX,SWY,mix(60,300,Math.pow(bk,0.6)),1); }
  // roommate silhouette not in this shot; hero in front of the burst
  panel+=heroAt(o);
  panel+=stink(HX0+6,FY-300,t<k.h11?1:0);
  // camera
  const camK=[[0,[1.30,740,345]],[k.n11,[1.24,760,345]],[k.n12+0.4,[1.22,775,348]],[k.h10,[1.26,760,345]],[k.h11,[1.4,745,340]],[CL,[1.55,750,345]],[BM,[1.25,790,345]],[k.n31,[1.18,800,345]],[FZ(),[1.16,800,345]]];
  const cv=(()=>{ if(t<=camK[0][0]) return camK[0][1]; for(let i=0;i<camK.length-1;i++) if(t<=camK[i+1][0]){ const e=E(t,camK[i][0],camK[i+1][0]); return camK[i][1].map((v,j)=>mix(v,camK[i+1][1][j],e)); } return camK[camK.length-1][1]; })();
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  if(t>=BM&&t<BM+0.6) shake=9*(1-(t-BM)/0.6);
  // ---- overlays
  if(t<k.n12+0.4){ const ko=1-A(t,k.n12+0.1,k.n12+0.4);
    over+=arrowLbl(SX(1060),SY(FY-190),'GAS LEAK',(t<0.05?1:popS(t,0))*ko,'#8EE07A','#13331a');
    over+=badge(SX(HX0)+150,SY(FY-330),'ROTTEN EGGS?',{sc:popS(t,0.3)*ko,fs:28,bg:'#fff',rot:4}); }
  if(t>=k.n12-0.05&&t<k.h10+0.3) over+=badge(SX(SWX)+190,SY(SWY)+4,'◀ LIGHT SWITCH',{sc:popS(t,k.n12)*(1-A(t,k.h10,k.h10+0.3)),fs:28,bg:'#F6C945'});
  over+=gasMeter(lvl,t<0.05?1:popS(t,0));
  if(t>=k.n11-0.1){ const out=1-A(t,k.h11-0.1,k.h11+0.2); over+=poll(200,200,0.6*popS(t,k.n11-0.1)*out,{fill:A(t,k.n11,k.n11+1.0)}); }
  if(t>=k.h11&&t<CL+0.6) over+=badge(SX(SWX)+120,SY(SWY-90),'CLICK',{sc:popS(t,CL-0.05)*(1-A(t,CL+0.35,CL+0.6)),fs:40,bg:'#fff',rot:-5});
  // macro dive into the switch
  const dv=A(t,CL+0.1,k.n20+0.35), dvOut=1-A(t,BM-0.05,BM+0.02);
  if(t>=CL+0.1&&t<BM+0.05&&!NOZOOM){ const zoom=mix(1,7,E(t,CL+0.1,k.n20+0.5)); over+=`<g opacity="${A(t,CL+0.15,CL+0.45)}">${switchMacro(t,dvOut)}</g>`; CAM={s:cv[0]*zoom,x:mix(cv[1],SWX,A(t,CL+0.1,k.n20+0.3)),y:mix(cv[2],SWY,A(t,CL+0.1,k.n20+0.3))}; }
  if(t>=BM-0.02&&t<BM+0.45) over+=`<rect width="1080" height="608" fill="#fff" opacity="${1-A(t,BM+0.05,BM+0.45)}"/>`;
  if(t>=BM+0.1&&t<k.n31+0.1) over+=badge(SX(SWX)+40,Math.max(110,SY(FY-430)),'FWOOM!',{sc:popS(t,BM+0.1)*(1-A(t,k.n31-0.1,k.n31+0.1)),fs:56,bg:'#FFD84A',rot:-6});
  if(t>=k.n32) over+=badge(560,548,'BAD IDEA',{sc:popS(t,k.n32+0.02),bg:'#E5383B',fg:'#fff',fs:46,rot:-3});
  return {panel,over,shake}; }
// ---------- PAUSE DIAGRAM ----------
function miniSwitch(x,y,state,sp,lbl,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-90" y="-110" width="180" height="220" rx="20" fill="#F4F1EC" stroke="#fff" stroke-width="5"/><rect x="-40" y="-70" width="80" height="140" rx="12" fill="#E2DCD3" stroke="#2a2018" stroke-width="4"/><rect x="-34" y="${state?-64:6}" width="68" height="58" rx="10" fill="#fff" stroke="#2a2018" stroke-width="4"/>${spark(70,-90,sp*0.9,state?1:3)}<text x="0" y="150" text-anchor="middle" font-size="34" font-weight="800" fill="#fff">${lbl}</text></g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), oo=P_('m1.2'), gr=P_('m1.3'), mt=P_('m1.4'), mte=PE('m1.4'), rw=P_('m1.5'); let s='';
  s+=`<g clip-path="url(#pdc)" opacity="${A(t,a-0.45,a-0.05)}">`;
  // part A: every switch sparks; on / off
  const pa=1-A(t,gr-0.25,gr+0.05);
  if(pa>0.01){ s+=`<g opacity="${pa}">`;
    s+=badge(705,52,'EVERY SWITCH = TINY SPARK',{sc:popS(t,a),fs:27,bg:'#fff'});
    const cyc=(T*1.1)%1; const stA=t<oo? (cyc<0.5?1:0) : 1;
    if(t<oo){ s+=miniSwitch(705,290,stA,Math.max(0,1-Math.abs(cyc-0.5)*12)+Math.max(0,1-cyc*12)+Math.max(0,1-(1-cyc)*12),'',popS(t,a+0.1)); }
    else { const ko=1; const c2=(T*0.9)%1;
      s+=miniSwitch(560,270,1,c2<0.15?1:0,'ON',ko)+miniSwitch(850,270,0,(c2>0.5&&c2<0.65)?1:0,'OFF',popS(t,oo+0.25));
      s+=`<text x="705" y="290" text-anchor="middle" font-size="40" font-weight="800" fill="#FFE45C" opacity="${A(t,oo+0.3,oo+0.5)}">+</text>`; }
    s+=`</g>`; }
  // part B: room full of gas -> spark = match
  if(t>=gr-0.25){ const pb=A(t,gr-0.25,gr+0.1); s+=`<g opacity="${pb}">`;
    s+=badge(705,52,'ROOM FULL OF GAS',{sc:popS(t,gr-0.1),fs:30,bg:'#8EE07A',fg:'#13331a'});
    s+=`<rect x="420" y="110" width="290" height="330" rx="18" fill="#2b3350" stroke="#fff" stroke-width="4"/>`;
    for(let i=0;i<22;i++){ const x=440+hsh(i+300)*250, y=130+hsh(i+330)*290+Math.sin(T*1.5+i)*8; s+=`<circle cx="${x}" cy="${y}" r="${10+hsh(i)*8}" fill="#8EE07A" opacity="${0.5*A(t,gr,gr+0.6)}"/>`; }
    s+=`<g transform="translate(565,300) scale(.55)">${sw(0,0,1,2.2)}</g>`+spark(600,250,popS(t,gr+0.6)*0.7*(0.8+0.2*Math.sin(T*30)),1);
    if(t>=mt-0.1){ s+=`<text x="770" y="300" text-anchor="middle" font-size="80" font-weight="800" fill="#fff" opacity="${A(t,mt-0.1,mt+0.1)}">=</text>`;
      const mk=popS(t,mt+0.05); const fl=1+0.12*Math.sin(T*18);
      s+=`<g transform="translate(900,330) scale(${mk}) rotate(18)"><rect x="-10" y="-40" width="20" height="170" rx="6" fill="#E9C48A" stroke="#fff" stroke-width="4"/><ellipse cx="0" cy="-52" rx="20" ry="26" fill="#C8453A" stroke="#fff" stroke-width="4"/><g transform="translate(0,-96) scale(${fl})"><path d="M0,-50 C26,-20 26,8 0,18 C-26,8 -26,-20 0,-50Z" fill="#FF8A3D"/><path d="M0,-26 C12,-10 12,4 0,10 C-12,4 -12,-10 0,-26Z" fill="#FFE45C"/></g></g>`;
      s+=badge(900,520,'A MATCH',{sc:popS(t,mt+(mte-mt)*0.5)*(1-A(t,rw-0.2,rw)),fs:34,bg:'#E5383B',fg:'#fff',rot:-3}); }
    s+=`</g>`; }
  s+=`</g>`;
  if(t>=rw-0.2) s+=poll(712,500,0.5*popS(t,rw-0.2),{cross:A(t,rw,rw+0.35),ok:popS(t,rw+0.3)});
  return s; }
// ---------- RIGHT MOVE (inside) ----------
function insideMove(t){ let panel='', over='';
  const a0=P_('n4.0'), a1=P_('n4.1'), a1e=PE('n4.1'), h0=P_('h2.0'), h1=P_('h2.1'), h2=P_('h2.2'), h2e=PE('h2.2'), f0=P_('f1.0'), f1=P_('f1.1'), fe=PE('f1.1');
  const WALK0=h2e+0.05, DOORT=CLIP('n5').start-0.02;
  panel+=roomBack()+moon();
  panel+=sw(SWX,SWY,0);
  panel+=gas(0.85);
  // roommate on the sofa, scrolling; stands up on her line
  const up=E(t,f1-0.1,f1+0.6);
  let r={x:SOFAX-40,face:'bored',lookY:5,lookX:2,armL:armL(-20,-120),armR:armR(26,-118),holdR:(x,y)=>phoneGlow(x-10,y-20,1)};
  if(t>=h2-0.05){ r.face='suspicious'; r.lookX=9; r.lookY=-2; }
  if(t>=f0){ r.face='suspicious'; r.lookX=9; r.nose=1; r.armL=armL(-6,-216); r.tilt=4; }
  if(t>=f1+0.6){ const wk=E(t,f1+0.6,DOORT+0.3); r.x=mix(SOFAX-40,DOORX-10,wk); r.flip=true; r.walk=wk>0&&wk<1?(t*1.9)%1:null; r.face='scared'; r.lookX=8; }
  // hero
  let o={face:'suspicious',lookX:8,lookY:-2};
  const tgt=(dx,dy)=>armR(...toL({x:HX0,y:FY},SWX+dx,SWY+dy));
  const hover=tgt(-4,26), near=tgt(-30,8), back=armR(60,-90);
  o.armL=armL(-56,-90);
  if(t<a1){ o.armR=hover; o.face='suspicious'; o.lookX=-3; o.lookY=-6; }
  else if(t<h0){ const kk=E(t,a1,a1+0.6), kb=E(t,a1+(a1e-a1)*0.55,a1e); o.armR=lerpA(lerpA(hover,near,kk),back,kb); o.face=kb>0.5?'proud':'neutral'; o.lookX=8; }
  else { o.armR=back; o.face='proud'; o.lookX=6; }
  if(t>=h0&&t<h2){ const hk=E(t,h0-0.1,h0+0.25); o.armR=lerpA(back,armR(78,-262,-1),hk); o.armL=lerpA(armL(-56,-90),armL(-78,-262,1),hk); o.face=t<h1?'serious':'proud'; if(t<h1) o.tilt=Math.sin((t-h0)*16)*8*(1-A(t,h1-0.2,h1)); }
  if(t>=h2){ o.flip=true; o.face='yell'; o.lookX=8; o.armL=armL(40,-196,-1); o.armR=armR(30,-150); }
  if(t>=WALK0){ const w1=E(t,WALK0,f0+0.3), w2=E(t,f1+0.7,DOORT+0.3); o.x=mix(mix(HX0,420,w1),80,w2); o.walk=(w1>0&&w1<1)||(w2>0&&w2<1)?(t*2.2)%1:null; o.flip=true; o.face='serious'; o.lookX=8; o.armL=armL(-10,-60); o.armR=armR(10,-60); if(w1>=1&&w2<=0){ o.armL=armL(-80,-200+Math.sin(T*9)*20,1); o.face='serious'; } }
  let ro='';
  if(up<1){ const hipY=mix(FY-92,FY-66,up); ro=sofa(SOFAX)+person(Object.assign({s:0.95,seed:5,blink:blinkAt(T,5),mouth:envOf('friend')},r,{x:SOFAX-40,y:hipY+66*0.95-0,noLegs:up<0.6}),ROOMIE)+(up<0.6?seatedLegs(SOFAX-40,hipY+8,ROOMIE)+sofaFront(SOFAX):''); }
  else ro=sofa(SOFAX)+roomieAt(r);
  // replace the earlier provisional draw
  panel=roomBack()+moon()+sw(SWX,SWY,0)+gas(0.85)+ro+heroAt(o);
  // red X on the switch
  if(t>=a1+0.3){ const xk=popS(t,a1+(a1e-a1)*0.5); panel+=`<g transform="translate(${SWX},${SWY}) scale(${xk})"><circle r="48" fill="none" stroke="#E5383B" stroke-width="10"/><path d="M-34,34 L34,-34" stroke="#E5383B" stroke-width="10"/></g>`; }
  const cam={s:kval(t,[[a0,1.22],[a1,1.3],[h0,1.24],[h2-0.1,1.14],[h2+0.6,1.0],[f0+0.3,1.0],[DOORT,1.0]]),x:kval(t,[[a0,760],[a1,750],[h2-0.1,700],[h2+0.6,470],[f0+0.3,330],[f1+0.7,330],[DOORT,110]]),y:kval(t,[[a0,345],[h2-0.1,345],[h2+0.6,330],[DOORT,330]])}; CAM=cam;
  if(t>=a0&&t<a1+0.3) over+=arrowLbl(SX(1060),SY(FY-190),'SAME LEAK',popS(t,a0+0.05)*(1-A(t,a1,a1+0.3)),'#8EE07A','#13331a');
  over+=gasMeter(0.85,popS(t,a0));
  if(t>=a1+0.5&&t<h2) over+=badge(SX(SWX)+190,SY(SWY)+4,"◀ DON'T TOUCH",{sc:popS(t,a1+0.6)*(1-A(t,h2-0.2,h2)),fs:28,bg:'#E5383B',fg:'#fff'});
  if(t>=h2&&t<WALK0+0.5) over+=badge(Math.max(380,SX(HX0)-150),Math.max(110,SY(FY-360)),'EVERYBODY OUT!',{sc:popS(t,h2)*(1-A(t,WALK0+0.2,WALK0+0.5)),fs:32,bg:'#fff',rot:-3});
  if(t>=f1-0.05) over+=badge(SX(SOFAX)+80,Math.max(110,SY(FY-330)),'EGGS??',{sc:popS(t,f1)*(1-A(t,DOORT-0.3,DOORT)),fs:32,bg:'#fff',rot:4});
  return {panel,over,cam}; }
// ---------- OUTSIDE ----------
function bldg(){ let s='';
  s+=`<rect x="-200" y="-60" width="660" height="${FY+60}" fill="#7A4E5E" stroke="${OL}" stroke-width="4"/>`;
  for(let r=0;r<12;r++) for(let c=0;c<14;c++) s+=`<rect x="${-196+c*47+(r%2)*23}" y="${-56+r*24}" width="44" height="21" fill="none" stroke="#6A4050" stroke-width="2"/>`;
  for(let r=0;r<3;r++) for(let c=0;c<4;c++){ const x=-160+c*150, y=20+r*140; const ours=(r===2&&c===2); const lit=!ours&&hsh(r*7+c)>0.45;
    s+=`<rect x="${x}" y="${y}" width="90" height="96" fill="${ours?'#2b3d2a':lit?'#FFCF7A':'#2B3156'}" stroke="#E9E4DC" stroke-width="7"/><path d="M${x+45},${y} L${x+45},${y+96}" stroke="#E9E4DC" stroke-width="4"/>`;
    if(ours) s+=`<ellipse cx="${x+45}" cy="${y+60}" rx="40" ry="24" fill="#8EE07A" opacity=".35"/>`+stink(x+46,y+16,1); }
  s+=`<rect x="140" y="${FY-150}" width="110" height="150" fill="#3a2a24"/><rect x="146" y="${FY-144}" width="98" height="144" fill="#FFCF7A" opacity=".85"/><rect x="120" y="${FY-162}" width="150" height="14" fill="#E9E4DC"/><text x="195" y="${FY-170}" text-anchor="middle" font-size="18" font-weight="800" fill="#E9E4DC">12</text>`;
  return s; }
function neighbour(){ let s=`<rect x="1240" y="120" width="520" height="${FY-120}" fill="#4E5F8C" stroke="${OL}" stroke-width="4"/><path d="M1220,124 L1500,10 L1780,124Z" fill="#3A3F66" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="1300" y="200" width="130" height="120" fill="#FFCF7A" stroke="#E9E4DC" stroke-width="8"/><rect x="1540" y="200" width="130" height="120" fill="#2B3156" stroke="#E9E4DC" stroke-width="8"/>`;
  return s; }
function cat(x,y,shades,look=0){ return `<g transform="translate(${x},${y})"><path d="M-26,0 Q-30,-40 0,-44 Q30,-40 26,0Z" fill="#3a2a24"/><circle cx="0" cy="-54" r="22" fill="#3a2a24"/><path d="M-18,-68 L-14,-88 L-4,-72Z M18,-68 L14,-88 L4,-72Z" fill="#3a2a24"/>${shades?`<rect x="-20" y="-62" width="17" height="11" rx="4" fill="#111"/><rect x="3" y="-62" width="17" height="11" rx="4" fill="#111"/><path d="M-3,-57 L3,-57" stroke="#111" stroke-width="3"/>`:`<circle cx="${-8+look}" cy="-56" r="4" fill="#F6E05E"/><circle cx="${8+look}" cy="-56" r="4" fill="#F6E05E"/>`}<path d="M20,-4 Q44,-20 36,-46" stroke="#3a2a24" stroke-width="7" fill="none" stroke-linecap="round"/></g>`; }
function outsideWorld(t,o2={}){ let s='';
  s+=`<rect x="-1200" y="-700" width="3400" height="1400" fill="url(#nightSky)"/>`;
  for(let i=0;i<50;i++){ const tw=0.5+0.5*Math.sin(T*2+i); s+=`<circle cx="${-300+hsh(i+200)*2000}" cy="${-260+hsh(i+300)*420}" r="${1+hsh(i)*1.5}" fill="#fff" opacity="${0.3+0.5*tw}"/>`; }
  s+=`<circle cx="1000" cy="-30" r="40" fill="#FFF6D8"/><circle cx="1000" cy="-30" r="80" fill="#FFF6D8" opacity=".12"/>`;
  s+=`<path d="M-1200,${FY-260} ${Array.from({length:45},(_,i)=>{const x=-1200+i*80; const h=140+hsh(i+40)*170; return `L${x},${FY-h} L${x+80},${FY-h}`}).join(' ')} L2400,${FY} L-1200,${FY}Z" fill="#232A4E"/>`;
  s+=bldg()+neighbour();
  s+=cat(1365,318,o2.shades,o2.look||0);
  // tree, lamp
  s+=`<g transform="translate(1090,${FY})"><rect x="-14" y="-170" width="28" height="170" fill="#6B4428"/><circle cx="0" cy="-210" r="80" fill="#2E5E44"/><circle cx="-50" cy="-170" r="50" fill="#2E5E44"/><circle cx="50" cy="-170" r="54" fill="#356B4E"/></g>`;
  s+=`<g transform="translate(640,${FY})"><path d="M0,0 L0,-330 Q0,-350 30,-350 L60,-350" stroke="#2a2730" stroke-width="12" fill="none"/><path d="M40,-356 L84,-356 L76,-334 L48,-334Z" fill="#FFE9A8" stroke="#2a2730" stroke-width="4"/><path d="M48,-334 L76,-334 L170,0 L-40,0Z" fill="#FFE9A8" opacity=".12"/></g>`;
  // sidewalk + road
  s+=`<rect x="-1200" y="${FY}" width="3400" height="60" fill="#8A8F9E"/><path d="M-1200,${FY} L2400,${FY}" stroke="${OL}" stroke-width="3"/>`;
  for(let x=-1200;x<2400;x+=120) s+=`<path d="M${x},${FY} L${x-20},${FY+60}" stroke="#757A88" stroke-width="3"/>`;
  s+=`<rect x="-1200" y="${FY+60}" width="3400" height="400" fill="#3A3F4E"/>`;
  for(let x=-1200;x<2400;x+=200) s+=`<rect x="${x}" y="${FY+130}" width="110" height="12" fill="#F6E05E" opacity=".8"/>`;
  return s; }
function outside(t){ let panel='', over='';
  const n0=CLIP('n5').start, b1=P_('n5.1'), b2=P_('n5.2'), m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
  const lot=m21+(m21e-m21)*0.52;
  const blind=t>=lot? popS(t,lot,0.25)*(1-A(t,m21e+0.1,m21e+0.7)):0;
  panel+=outsideWorld(t,{shades:t>=lot+0.25,look:t>=m20?-3:0});
  // van arrives with amber light on 'or the firefighters'
  // walkers
  const wk=E(t,n0,b1-0.1);
  let o={x:mix(260,960,wk),y:FY,flip:false,walk:wk<1?(t*2.2)%1:null,face:'serious',lookX:6,armL:armL(-10,-60),armR:armR(10,-60)};
  let r={x:mix(200,800,E(t,n0+0.6,b1+0.3)),y:FY,flip:false,walk:t<b1+0.2?(t*2.3)%1:null,face:'scared',lookX:6,armL:armL(-6,-216),nose:1,armR:armR(20,-80)};
  if(t>=b1){ o.walk=null; o.face='serious'; o.lookX=-6; o.armR=armR(52,-236,-1); o.holdR=(x,y)=>`<rect x="${x-10}" y="${y-30}" width="22" height="40" rx="5" fill="#24222A" stroke="${OL}" stroke-width="3"/>`; }
  if(t>=b1+0.2){ r.walk=null; r.face='neutral'; r.lookX=8; r.flip=false; r.armL=armL(-20,-120); r.nose=0; }
  if(t>=m20){ r.face='happy'; o.face='proud'; }
  if(t>=lot){ o.face='shock'; r.face='shock'; }
  if(t>=m21e+0.3){ o.face='happy'; r.face='grin'; }
  panel+=(t>=n0+0.55?person(Object.assign({s:0.95,seed:5,blink:blinkAt(T,5),mouth:envOf('friend')},r),ROOMIE):'')+person(Object.assign({s:1.0,seed:2,blink:blinkAt(T,2),mouth:envOf('hero')},o),HERO);
  const cam={s:kval(t,[[n0,1.0],[b1,1.05],[m20,1.05],[lot,1.06]]),x:kval(t,[[n0,560],[b1,760],[m20,820],[lot,960]]),y:kval(t,[[n0,300],[b1,310],[m20,310]])}; CAM=cam;
  // far-away arrow
  if(t>=n0+0.3&&t<b1+0.4){ const ak=popS(t,n0+0.4)*(1-A(t,b1+0.1,b1+0.4)); const x0=SX(260), x1=SX(o.x)-40, y=SY(FY+28);
    over+=`<g opacity="${ak}"><path d="M${x0},${y} L${x1},${y}" stroke="#3FB27F" stroke-width="10" stroke-dasharray="20 12" stroke-linecap="round"/><path d="M${x1},${y-18} L${x1+24},${y} L${x1},${y+18}Z" fill="#3FB27F"/></g>`+badge((x0+x1)/2,y-36,'FAR AWAY',{sc:ak,fs:28,bg:'#3FB27F',fg:'#fff'}); }
  // phone call inset
  if(t>=b1-0.05&&t<m20+0.2){ const pk=popS(t,b1)*(1-A(t,m20-0.1,m20+0.2)); const sec=Math.floor(Math.max(0,t-b1));
    over+=`<g transform="translate(860,150) scale(${pk})"><rect x="-130" y="-110" width="260" height="220" rx="26" fill="#1b1a22" stroke="#fff" stroke-width="5"/><circle cx="0" cy="-48" r="30" fill="#3FB27F"/><path d="M-12,-58 q-4,16 8,24 l6,-6 q8,4 10,8 l-6,8 q-22,-8 -26,-30Z" fill="#fff"/><text x="0" y="12" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">${t<b2?'GAS COMPANY':'FIREFIGHTERS'}</text><text x="0" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="#9FD6FF">CALLING 0:0${sec}</text><text x="0" y="86" text-anchor="middle" font-size="18" font-weight="800" fill="#7CFFB2">FROM OUTSIDE ✓</text></g>`; }
  // brightness slider gag
  if(t>=m20-0.05&&t<m21e+0.8){ const sk=popS(t,m20)*(1-A(t,m21e+0.5,m21e+0.8)); const v=t<lot? mix(0.12,0.3,E(t,m20+0.3,m20+1.0)) : mix(0.3,1.0,E(t,lot,lot+0.3)); const pct=t<lot?Math.round(v*100):Math.round(mix(30,9999,E(t,lot,lot+0.4)));
    over+=`<g transform="translate(700,92) scale(${sk})"><rect x="-300" y="-46" width="600" height="92" rx="46" fill="#ffffffee" stroke="#2a2018" stroke-width="4"/><g transform="translate(-250,0)"><circle r="16" fill="#F6C945" stroke="#2a2018" stroke-width="3"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${Math.cos(i*0.785)*22},${Math.sin(i*0.785)*22} L${Math.cos(i*0.785)*30},${Math.sin(i*0.785)*30}" stroke="#2a2018" stroke-width="4" stroke-linecap="round"/>`).join('')}</g><rect x="-200" y="-9" width="330" height="18" rx="9" fill="#ddd"/><rect x="-200" y="-9" width="${330*v}" height="18" rx="9" fill="#F6C945"/><circle cx="${-200+330*v+(t>=lot?Math.sin(T*50)*3:0)}" cy="0" r="20" fill="#fff" stroke="#2a2018" stroke-width="4"/><text x="270" y="11" text-anchor="end" font-size="30" font-weight="800" fill="${t>=lot?'#E5383B':'#2a2018'}">${pct}%</text></g>`;
    if(t>=m20) over+=badge(700,170,'BRIGHTNESS',{sc:popS(t,m20+0.1)*(1-A(t,lot-0.1,lot)),fs:22,bg:'#2a2018',fg:'#fff'}); }
  if(blind>0) over+=`<rect width="1080" height="608" fill="#FFF8D8" opacity="${0.45*blind}"/>`;
  if(t>=lot+0.25&&t<m21e+1.2) over+=arrowLbl(SX(1365),SY(318-100),'TOO BRIGHT',popS(t,lot+0.35)*(1-A(t,m21e+0.8,m21e+1.2)),'#2a2018','#fff');
  return {panel,over,cam}; }
// ---------- TIP ----------
function tipIcon(kind){ let s='';
  const X=`<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="#FF6B5E" stroke-width="6" stroke-linecap="round"/>`;
  if(kind==='egg') s=`<ellipse cx="-4" cy="4" rx="22" ry="28" fill="#F4F1EC"/><path d="M-20,0 l8,-6 l6,8 l8,-8 l6,8 l8,-6" stroke="#a89" stroke-width="3" fill="none"/>`+stink(18,-18,1).replace(/stroke-width="4"/g,'stroke-width="3"');
  if(kind==='switch') s=`<g transform="scale(.9)">${sw(0,0,1,1)}</g>`+X;
  if(kind==='flame') s=`<path d="M0,-30 C18,-10 18,10 0,20 C-18,10 -18,-10 0,-30Z" fill="#FF8A3D"/><path d="M0,-12 C8,-2 8,8 0,12 C-8,8 -8,-2 0,-12Z" fill="#FFE45C"/>`+X;
  if(kind==='out') s=`<rect x="-26" y="-34" width="36" height="66" fill="#8A5A36" stroke="#fff" stroke-width="3"/><path d="M14,0 L34,0 M26,-8 L34,0 L26,8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="18" y="-34" width="14" height="22" rx="3" fill="#fff"/>`;
  return s; }
function tip(t){ let over='';
  const q=P_('m3.0'), sw_=P_('m3.2'), fl=P_('m3.3'), out=P_('m3.4');
  over+=badge(690,64,'SMELL GAS?',{sc:popS(t,CLIP('m3').start),fs:30,bg:'#8EE07A',fg:'#13331a'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.06+0.025*Math.sin(T*6):1); const fs=lines.length>2?22:25; const y0=lines.length==1?10:lines.length==2?-8:-22;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-176" y="-80" width="352" height="160" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?8:5}"/><g transform="translate(-116,0) scale(1.15)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(500,200,q,'egg',['ROTTEN EGGS','= THINK GAS'],'#3FB27F',t>=q&&t<sw_);
  over+=tile(870,200,sw_,'switch',["DON'T TOUCH",'SWITCHES','ON OR OFF'],'#E5383B',t>=sw_&&t<fl);
  over+=tile(500,380,fl,'flame',['NO FLAMES,','NO LIGHTERS'],'#D9682F',t>=fl&&t<out);
  over+=tile(870,380,out,'out',['GET OUT, THEN','CALL FROM','OUTSIDE'],'#3E6FC0',t>=out);
  return over; }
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
    const v=P_('m1.1'), oo=P_('m1.2'), gr=P_('m1.3'), rw=P_('m1.5');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.9*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<gr?'curious':t<rw?'serious':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o;
  }
  else if(t<rwEnd){
    const k=L(t,rwStart,rwEnd); const back=mix(fz,0.3,Math.pow(k,0.8));
    const keep=T; T=back; NOZOOM=true; const b=badPath(back); NOZOOM=false; T=keep;
    panel=b.panel; cam=CAM; gray=k<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'};
  }
  else if(t<N5.start){ const r=insideMove(t); panel=r.panel; over=r.over; cam=r.cam;
    const a1=P_('n4.1'); fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:t<a1?'serious':'neutral'};
    if(t>=P_('h2.0')){ fine.mouth=0; fine.emo='happy'; fine.armR=[30,150]; fine.handR='thumb'; }
    if(t>=P_('f1.0')){ fine.armR=[11,0]; fine.handR=''; fine.emo='neutral'; }
  }
  else if(t<M3.start){ const r=outside(t); panel=r.panel; over=r.over; cam=r.cam;
    const m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:t<M2.start?'neutral':'curious'};
    if(t>=m21){ f.emo='neutral'; f.smile=true; f.armR=[120,-10]; f.handR='point'; }
    f.wink=t>m21e-0.2&&t<m21e+0.5; if(f.wink) f.smile=true;
    fine=t<P_('n5.1')?null:f;
  }
  else if(t<M4.start){
    panel+=roomBack()+moon();
    panel+=`<rect x="-3200" y="-1600" width="9200" height="4000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.0')+0.3&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; cam={s:0.9,x:mix(560,760,L(t,M3.start,M4.start)),y:330};
  }
  else {
    const e0=M4.start-0.2;
    panel+=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/>`;
    panel+=`<g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">The light can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    cam={s:1.0,x:540,y:304};
    return {panel,cam,gray,over:mrFine(fine)+over,raw:true,shake,rot};
  }
  over=(fine?mrFine(fine):'')+over;
  return {panel,cam,gray,over,shake,rot};
}
const DEFS2=`<defs><linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141A3E"/><stop offset=".7" stop-color="#2B3570"/><stop offset="1" stop-color="#4A4F8C"/></linearGradient><pattern id="xgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40,0 L0,0 L0,40" stroke="#2a3558" stroke-width="2" fill="none"/></pattern><clipPath id="pdc"><rect x="330" y="0" width="750" height="608"/></clipPath></defs>`;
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
      <text x="540" y="548" text-anchor="middle" font-size="52" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU SMELL GAS</text>
      <text x="540" y="618" text-anchor="middle" font-size="52" font-weight="800" fill="#fff" letter-spacing="-1">AND TURN ON THE LIGHT?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
