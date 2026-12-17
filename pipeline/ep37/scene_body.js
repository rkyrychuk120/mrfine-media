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
// ---------- ep37: turning your back on the sea for a selfie (PHONE CAM view, side surf, photo cards, "new follower") ----------
const HERO={skin:'#EDBB93',hair:'#7A3524',top:'#E8554E',pants:'#34426E',shoe:'#F7F3EC',hairStyle:'wavy'};
const HS=0.86, U=162, FEET=-70, SEA=34;                 // hero scale, units per metre, rock shelf, sea level
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'),n10e:PE('n1.0'),n11:P_('n1.1'),n11e:PE('n1.1'),n12:P_('n1.2'),n12e:PE('n1.2'),h10:P_('h1.0'),h10e:PE('h1.0'),h11:P_('h1.1'),h11e:PE('h1.1'),
  n20:P_('n2.0'),n20e:PE('n2.0'),n21:P_('n2.1'),n21e:PE('n2.1'),n30:P_('n3.0'),n30e:PE('n3.0'),n31:P_('n3.1'),n31e:PE('n3.1'),n32:P_('n3.2'),n32e:PE('n3.2'),h20:P_('h2.0'),h20e:PE('h2.0')});
  KT.hit=KT.n12e+0.16; KT.s2=KT.n20-0.22; KT.p1=KT.n30e+0.1; KT.p2=KT.n31e+0.12; KT.hit2=KT.p2+0.28; KT.p3=KT.n32e+0.12; KT.fz=KT.h20e+0.5; return KT; }
const bez=(a,b,c,d,u)=>{const v=1-u;return [v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*c[0]+u*u*u*d[0],v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*c[1]+u*u*u*d[1]]};
const f1=v=>v.toFixed(1);
// ================= SKY + FAR SEA (screen space, parallax) =================
function farSea(hy,off,dark=0){ let s=`<rect x="0" y="${hy}" width="1080" height="${620-hy}" fill="url(#farSeaG)"/><path d="M0,${hy} L1080,${hy}" stroke="#EAF9FB" stroke-width="2.5" opacity=".7"/>`;
  for(let i=0;i<44;i++){ const d=hsh(i+3), y=hy+6+d*d*(600-hy), w=12+d*70, x=((hsh(i+40)*1300+T*(6+d*26)*(i%2?1:-1)-off*(0.05+d*0.25))%1300+1300)%1300-110; s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/4)},-${f1(1+d*4)} ${f1(w/2)},0 t${f1(w/2)},0" stroke="#DDF6F4" stroke-width="${f1(1.4+d*2.6)}" fill="none" opacity="${f1(0.25+0.4*Math.abs(Math.sin(T*1.3+i)))}" stroke-linecap="round"/>`; }
  return s; }
function sunSky(o={}){ const ox=o.ox||0; let s=`<rect width="1080" height="608" fill="url(#seaSky)"/>`; const sx=(o.sunX||250)-ox*0.02, sy=o.sunY||96;
  s+=`<circle cx="${sx}" cy="${sy}" r="${120+Math.sin(T)*6}" fill="#FFF3C0" opacity=".22"/><circle cx="${sx}" cy="${sy}" r="74" fill="#FFF3C0" opacity=".35"/><circle cx="${sx}" cy="${sy}" r="44" fill="#FFF0A8"/>`;
  for(let i=0;i<5;i++){ const x=((i*290+hsh(i)*120+T*(7+i*2)-ox*0.06)%1500+1500)%1500-200; s+=cloud(x,44+hsh(i+7)*110,0.55+hsh(i+2)*0.5,'#FFFFFF',0.85)+`<ellipse cx="${x}" cy="${44+hsh(i+7)*110+18}" rx="60" ry="8" fill="#C6DCEB" opacity=".6"/>`; }
  return s; }
function headland(x,hy,sc){ const bl=Math.max(0,Math.sin(T*1.6)); return `<g transform="translate(${x},${hy}) scale(${sc})"><path d="M-260,2 Q-220,-50 -150,-58 Q-90,-84 -20,-66 Q40,-58 70,-30 Q100,-20 120,2Z" fill="#7FA3A0" stroke="${OL}" stroke-width="3"/><path d="M-200,2 Q-160,-30 -110,-28 L-90,2Z M-30,2 Q0,-30 40,-24 L50,2Z" fill="#688C8C"/><path d="M-150,-58 Q-90,-84 -20,-66 Q10,-62 30,-52 Q-60,-70 -150,-58Z" fill="#8FC07A"/>
  <path d="M-72,-72 L-66,-150 L-42,-150 L-36,-72Z" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M-69,-112 L-68,-130 L-40,-130 L-39,-112Z M-71,-78 L-70,-96 L-38,-96 L-37,-78Z" fill="#E0483E"/><rect x="-68" y="-168" width="28" height="18" fill="#FFF3A8" stroke="${OL}" stroke-width="3"/><path d="M-72,-168 L-54,-184 L-36,-168Z" fill="#E0483E" stroke="${OL}" stroke-width="3"/><circle cx="-54" cy="-159" r="${16+bl*16}" fill="#FFF3A8" opacity="${0.5*bl}"/></g>`; }
function boat(x,y,sc){ const r=Math.sin(T*1.3)*4; return `<g transform="translate(${x},${y+Math.sin(T*1.3+1)*2}) scale(${sc}) rotate(${r})"><path d="M-34,-4 L34,-4 L24,12 L-24,12Z" fill="#B5483E" stroke="${OL}" stroke-width="3"/><path d="M0,-4 L0,-64" stroke="${OL}" stroke-width="4"/><path d="M5,-62 Q40,-30 34,-10 L5,-10Z" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M-5,-54 L-26,-10 L-5,-10Z" fill="#F6C945" stroke="${OL}" stroke-width="3"/></g>`; }
function skyBg(){ const ox=CAM.x*CAM.s; const hy=clamp(336-(CAM.y+180)*0.35*CAM.s,120,560); return sunSky({ox,sunX:240,sunY:90})+headland(170-ox*0.05,hy+2,0.75)+farSea(hy,ox)+boat(720-ox*0.1+T*3,hy+16,0.5); }
// ================= SIDE-VIEW BREAKING WAVE (faces left) =================
function waveGeo(X,H,c,y0){ const p=(a,b)=>[X+a*H,y0+b*H]; const toe=p(-0.12,0), F=p(0.46,-0.58), lip=p(0.52-0.86*c,-(0.97-0.27*c));
  const A_=[toe,p(0.26,-0.02),p(0.50,-0.26),F], B_=[F,p(0.43,-0.80),p(0.42-0.26*c,-0.93),lip], C_=[lip,[lip[0]+0.01*H,lip[1]-0.16*H*(0.3+0.7*c)],p(0.30-0.16*c,-1.08),p(0.80,-1.0)], D_=[p(0.80,-1.0),p(1.3,-0.92),p(1.7,-0.28),p(2.9,0)];
  return {toe,lip,F,A_,B_,C_,D_}; }
const cP=(b)=>`C${b.slice(1).map(q=>f1(q[0])+','+f1(q[1])).join(' ')} `;
function bigWave(X,H,c,id='a',y0=SEA){ if(H<14) return ''; const g_=waveGeo(X,H,c,y0); const base=y0+70; let s='';
  const d=`M${f1(g_.toe[0])},${f1(g_.toe[1])} ${cP(g_.A_)}${cP(g_.B_)}${cP(g_.C_)}${cP(g_.D_)}L${f1(X+2.9*H)},${base} L${f1(g_.toe[0])},${base}Z`;
  s+=`<clipPath id="wc${id}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#waveG)" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#wc${id})">`;
  // light coming through the top of the wave + dark back
  s+=`<path d="M${f1(X+0.62*H)},${f1(y0-1.06*H)} Q${f1(X+0.95*H)},${f1(y0-0.55*H)} ${f1(X+0.50*H)},${f1(y0)} L${f1(X+3*H)},${f1(y0+90)} L${f1(X+3*H)},${f1(y0-1.1*H)}Z" fill="#0C4560" opacity=".35"/>`;
  s+=`<ellipse cx="${f1(X+0.34*H)}" cy="${f1(y0-0.90*H)}" rx="${f1(0.42*H)}" ry="${f1(0.17*H)}" fill="#A8F0DC" opacity=".45"/>`;
  // streaks that climb the face and follow the curl
  for(let i=0;i<9;i++){ const dx=(0.03+i*0.075)*H, k=1-i*0.06; const q=a=>[a[0]+dx,y0+(a[1]-y0)*k]; const a1=g_.A_.map(q), b1=g_.B_.map(q);
    s+=`<path d="M${f1(a1[0][0])},${f1(a1[0][1])} ${cP(a1)}${cP(b1)}" stroke="${i%3==0?'#E9FFFA':i%3==1?'#7FDCD4':'#0F5F78'}" stroke-width="${f1(Math.max(2,H*(i%3==0?0.010:0.016)))}" fill="none" opacity="${f1(0.75-i*0.06)}" stroke-dasharray="${f1(H*0.16)} ${f1(H*(0.05+hsh(i)*0.12))}" stroke-dashoffset="${f1(-T*H*(0.7+hsh(i+5)*0.5)+i*40)}" stroke-linecap="round"/>`; }
  for(let i=0;i<7;i++){ const yy=y0-H*(0.1+i*0.13); s+=`<path d="M${f1(X+0.9*H)},${f1(yy)} q${f1(0.2*H)},-${f1(0.05*H)} ${f1(0.4*H)},0 t${f1(0.4*H)},${f1(0.06*H)}" stroke="#BFF2EC" stroke-width="3" fill="none" opacity=".35" stroke-dasharray="40 26" stroke-dashoffset="${f1(T*40+i*30)}"/>`; }
  s+=`</g>`;
  // foam on the lip and crest
  for(const ly of [0,1]) for(let i=0;i<44;i++){ const u=(i+hsh(i+ly*50)*0.9)/44; const p=u<0.72?bez(...g_.C_,u/0.72):bez(...g_.D_,(u-0.72)/0.28*0.34); const r=H*mix(0.062,0.012,Math.pow(u,0.8))*(0.45+0.9*hsh(i*3+ly))*(1+0.14*Math.sin(T*8+i*2)); s+=`<circle cx="${f1(p[0]+(hsh(i+7)-0.5)*H*0.02)}" cy="${f1(p[1]+r*0.35+(ly?H*0.018:0))}" r="${f1(r)}" fill="${ly?'#fff':'#D4F0F6'}"/>`; }
  if(c>0.1) for(let i=0;i<18;i++){ const u=0.68+0.32*i/17; const p=bez(...g_.B_,u); s+=`<circle cx="${f1(p[0])}" cy="${f1(p[1]+H*0.008)}" r="${f1(H*0.030*u*u*(0.4+hsh(i+11)*0.9))}" fill="#fff"/>`; }
  for(let i=0;i<22;i++){ const q=(T*(0.9+hsh(i)*0.5)+hsh(i+30))%1; const x=g_.lip[0]+H*(0.25-hsh(i+7)*0.35)-q*H*0.22, y=g_.lip[1]-H*0.05-Math.sin(q*2.2)*H*0.1*hsh(i+2)+q*q*H*0.36; s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1.5,H*0.011*(1-q*0.5)*(0.6+hsh(i+9))))}" fill="#fff" stroke="#9FD6E2" stroke-width="1" opacity="${f1(0.95*(1-q*0.7))}"/>`; }
  for(let i=0;i<12;i++){ const x=g_.toe[0]+(i-3)*H*0.06+Math.sin(T*3+i)*4; s+=`<circle cx="${f1(x)}" cy="${f1(y0+4)}" r="${f1(H*0.035*(0.7+hsh(i+20)*0.7))}" fill="#fff" stroke="#BFE3EA" stroke-width="1.5"/>`; }
  return s; }
// white explosion of spray; p = seconds since the hit
function burst(x,y,p,S,n=46){ if(p<0||p>1.6) return ''; let s=''; const k=1-Math.pow(1-clamp(p/0.5),3), fall=p*p*S*0.75, op=1-sm((p-0.75)/0.85);
  // jets
  for(let i=0;i<13;i++){ const a=-Math.PI*(0.14+0.72*(i+hsh(i)*0.6)/13), l=S*(0.75+0.5*hsh(i+31))*k, w=S*0.062*(1-p*0.55); const ex=x+Math.cos(a)*l*0.85, ey=y+Math.sin(a)*l+fall*0.5, nx=-Math.sin(a)*w, ny=Math.cos(a)*w; s+=`<path d="M${f1(x+Math.cos(a)*S*0.05-nx)},${f1(y-ny)} Q${f1(mix(x,ex,0.6)-nx*1.1)},${f1(mix(y,ey,0.75)-ny*1.1)} ${f1(ex)},${f1(ey)} Q${f1(mix(x,ex,0.6)+nx*1.1)},${f1(mix(y,ey,0.75)+ny*1.1)} ${f1(x+Math.cos(a)*S*0.05+nx)},${f1(y+ny)}Z" fill="${i%3==1?'#D4F0F6':'#fff'}" opacity=".92"/>`; for(let j=1;j<4;j++) s+=`<circle cx="${f1(ex+Math.cos(a)*S*0.07*j)}" cy="${f1(ey+Math.sin(a)*S*0.07*j+fall*0.12*j)}" r="${f1(S*0.026/j*(0.7+hsh(i+j)))}" fill="#fff"/>`; }
  // foam cloud: large soft lobes near the rock, small ones far out
  for(let i=0;i<n;i++){ const d=hsh(i+17), a=-Math.PI*(0.06+0.88*hsh(i+4)), v=S*(0.12+0.95*d); const px=x+Math.cos(a)*v*k*0.9, py=y+Math.sin(a)*v*k*0.95+fall*d; const r=Math.min(1,0.25+k)*S*mix(0.17,0.022,Math.sqrt(d))*(0.7+0.6*hsh(i+8))*(1+0.25*Math.sin(p*5+i)*(1-d)); s+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(Math.max(1.5,r))}" fill="${i%5==0?'#DDF4F8':'#fff'}"/>`; }
  for(let i=0;i<34;i++){ const a=-Math.PI*(0.08+0.84*hsh(i+60)), v=S*(0.8+0.6*hsh(i+71)); s+=`<circle cx="${f1(x+Math.cos(a)*v*k)}" cy="${f1(y+Math.sin(a)*v*k+fall*1.3)}" r="${f1(S*0.012*(0.6+hsh(i+5)))}" fill="#fff"/>`; }
  return `<g opacity="${f1(op*100)/100}">${s}</g>`; }
// ================= ROCKS =================
const STEPS=[]; for(let i=0;i<12;i++) STEPS.push([-250-i*34,FEET-i*30]);
const groundY=x=>x>-250?FEET:FEET-clamp((-250-x)/34,0,12)*30;
function rocks(o={}){ let s='';
  // cliff body with the steps cut into it
  let d=o.mini?`M-720,900 L-720,-438 L-640,-438 `:`M-1500,900 L-1500,-450 L-640,-438 `; for(let i=11;i>=0;i--){ const [x,y]=STEPS[i]; d+=`L${x-34},${y-30} L${x},${y-30} `; } d+=`L-250,${FEET} Q-150,${FEET-5} -60,${FEET} L70,${FEET} Q130,${FEET-6} 176,${FEET+4} Q214,${FEET+6} 228,${FEET+34} L262,${FEET+60} Q288,${FEET+96} 282,${FEET+150} L316,${FEET+220} L330,900Z`;
  s+=`<path d="${d}" fill="url(#rockG)" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><clipPath id="rkc"><path d="${d}"/></clipPath><g clip-path="url(#rkc)">`;
  for(let i=0;i<7;i++){ const y=-20+i*44; s+=`<path d="M-1500,${y-60} Q-700,${y-20+i*4} -300,${y} T340,${y+14}" stroke="${i%2?'#3E4652':'#8A8F98'}" stroke-width="${i%2?5:3}" fill="none" opacity=".45"/>`; }
  for(let i=0;i<40;i++){ const x=-1200+hsh(i)*1520, y=-380+hsh(i+21)*620; s+=`<path d="M${f1(x)},${f1(y)} l${f1(16+hsh(i+3)*26)},${f1(6-hsh(i+4)*12)} l${f1(10+hsh(i+5)*16)},${f1(14+hsh(i+6)*10)}" stroke="#343B46" stroke-width="3" fill="none" opacity=".4" stroke-linecap="round" stroke-linejoin="round"/>`; }
  // dark wet band near the sea, mussels, barnacles, weed
  s+=`<path d="M-120,-8 Q80,-30 340,-34 L340,900 L-200,900Z" fill="url(#wetG)"/>`;
  for(let i=0;i<34;i++){ const x=-60+hsh(i+50)*350, y=-4+hsh(i+60)*110; s+=i%3?`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="8" ry="4.5" transform="rotate(${f1(hsh(i)*180)},${f1(x)},${f1(y)})" fill="#232A44" stroke="#0E1220" stroke-width="1.5"/>`:`<circle cx="${f1(x)}" cy="${f1(y)}" r="4.5" fill="#D9D3C4" stroke="#8A8272" stroke-width="2"/>`; }
  s+=`</g>`;
  for(let i=0;i<9;i++){ const x=110+i*17+hsh(i)*8, y=FEET+(x>200?(x-200)*1.1:4), l=18+hsh(i+3)*20, w=Math.sin(T*2+i)*5; s+=`<path d="M${f1(x)},${f1(y)} q${f1(w)},${f1(l/2)} ${f1(w*0.4)},${f1(l)}" stroke="#2F6B4A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${f1(x)},${f1(y)} q${f1(w)},${f1(l/2)} ${f1(w*0.4)},${f1(l)}" stroke="#56A06A" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
  // shine + pools on the shelf
  s+=`<path d="M-236,${FEET+3} Q-150,${FEET-2} -60,${FEET+4} L70,${FEET+4} Q120,${FEET-2} 170,${FEET+7}" stroke="#E8F6FA" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round" stroke-dasharray="60 18 20 14"/>`;
  for(const [x,w] of [[-150,56],[112,40]]) s+=`<ellipse cx="${x}" cy="${FEET+12}" rx="${w}" ry="8" fill="#7CC4DC" stroke="${OL}" stroke-width="3"/><path d="M${x-w*0.6},${FEET+10} q${w*0.3},-5 ${w*0.6},0" stroke="#fff" stroke-width="3" fill="none" opacity="${0.5+0.4*Math.sin(T*2+x)}" stroke-linecap="round"/>`;
  if(!o.mini){ let gr='M-1500,-450 L-640,-438 '; for(let i=0;i<=16;i++){ const x=-640-i*54; gr+=`Q${x-13},${-438+14+hsh(i)*14} ${x-27},${-438+4} T${x-54},${-440} `; } s+=`<path d="${gr}Z" fill="#7DB862" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; for(let i=0;i<40;i++){ const x=-655-i*21-hsh(i)*9, w=Math.sin(T*3+i*0.6)*6; s+=`<path d="M${f1(x)},-439 q${f1(w*0.4)},-12 ${f1(w)},${f1(-18-hsh(i+3)*14)}" stroke="#5B9A48" stroke-width="5" fill="none" stroke-linecap="round"/>`; } s+=warnSign(-745,-440,0.95); }
  // step edges + rope rail
  for(const [x,y] of STEPS) s+=`<path d="M${x-36},${y-30} L${x+1},${y-30}" stroke="#B9BEC4" stroke-width="6" stroke-linecap="round"/>`;
  let r=''; for(let i=0;i<=12;i+=3){ const x=-244-i*34, y=FEET-i*30; s+=`<path d="M${x},${y} l0,-86" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M${x},${y} l0,-86" stroke="#B98552" stroke-width="8" stroke-linecap="round"/>`; r+=i?`Q${x+51},${y-18} ${x},${y-78} `:`M${x},${y-78} `; } s+=`<path d="${r}" stroke="${OL}" stroke-width="8" fill="none"/><path d="${r}" stroke="#E9D3A0" stroke-width="4.5" fill="none"/>`;
  return s; }
function warnSign(x,y,s_=1){ return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M0,0 L0,-120" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M0,0 L0,-120" stroke="#B98552" stroke-width="8" stroke-linecap="round"/><g transform="translate(0,-146) rotate(-3)"><rect x="-58" y="-44" width="116" height="88" rx="9" fill="#FFD23F" stroke="${OL}" stroke-width="5"/><path d="M-40,14 q12,-34 34,-34 q22,2 14,20 q-8,-8 -14,0 q2,18 30,14" fill="none" stroke="#141218" stroke-width="7" stroke-linecap="round"/><text y="36" text-anchor="middle" font-size="17" font-weight="900" fill="#141218">BIG WAVES</text></g></g>`; }
function outerRock(){ return `<path d="M392,120 L404,30 Q420,-16 452,-10 Q476,-30 500,0 Q530,14 534,60 L548,120Z" fill="#56606E" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M416,24 Q440,0 466,2" stroke="#A9B4BF" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M430,40 l18,14 l-6,20 M486,20 l10,24" stroke="#343B46" stroke-width="3" fill="none"/>`; }
function seaFront(lv,amp){ const y=lv; let d=`M205,900 L205,${f1(y)} `; for(let x=205;x<=1500;x+=35) d+=`L${x},${f1(y+Math.sin(x*0.018+T*2.1)*amp+Math.sin(x*0.041-T*1.3)*amp*0.5)} `; d+=`L1500,900Z`; let s=`<path d="${d}" fill="url(#frontSeaG)" stroke="${OL}" stroke-width="4"/>`;
  for(let i=0;i<14;i++){ const yy=y+16+i*13, x=300+((hsh(i)*700+T*(14+i*2))%760); s+=`<path d="M${f1(x)},${f1(yy)} q18,-8 36,0 t36,0" stroke="#D8F6F4" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>`; }
  return s; }
function foamEdge(lv,amp){ let s=''; for(const [x0,n,w] of [[268,12,62],[396,9,150]]) for(let i=0;i<n;i++){ const x=x0+w*(i/(n-1)), y=lv+Math.sin(T*2.1+x*0.02)*amp; s+=`<ellipse cx="${f1(x)}" cy="${f1(y+hsh(i)*6)}" rx="${f1(8+hsh(i+x0)*14+Math.sin(T*3+i)*2)}" ry="${f1(5+hsh(i+4)*7)}" fill="${i%3?'#fff':'#D4F0F6'}"/>`; } return s; }
const seaLip=(lv,amp)=>{ let d=`M205,900 L205,${f1(lv+14)} `; for(let x=205;x<=1500;x+=35) d+=`L${x},${f1(lv+14+Math.sin(x*0.02+T*2.1)*amp)} `; return `<path d="${d}L1500,900Z" fill="url(#frontSeaG)" />`; };
// ================= SEAGULL =================
function gull(x,y,sc,mode,o={}){ const f=Math.sin(T*(o.fast?17:9)); const flip=o.flip?-1:1; let s=`<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(sc*flip*100)/100},${sc})">`;
  if(mode==='fly'){ const w=f*34; s+=`<path d="M-4,-4 Q-30,${-34-w} -78,${-18-w*1.2} Q-40,${-6-w*0.4} 6,8Z" fill="#B9C6D2" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }
  else s+=`<path d="M-8,18 l0,22 m-6,0 l14,0 M8,18 l0,22 m-6,0 l14,0" stroke="#F08A2E" stroke-width="5" stroke-linecap="round"/>`;
  s+=`<path d="M-52,6 Q-30,-18 0,-18 Q20,-20 24,-36 Q28,-54 46,-52 Q64,-48 60,-30 Q56,4 22,18 Q-10,28 -30,12Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M60,-40 L86,-34 L60,-28Z" fill="#F6A52E" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="47" cy="-39" r="${o.angry?4:4.5}" fill="${OL}"/>${o.angry?`<path d="M38,-50 L54,-45" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`:''}`;
  if(mode==='fly'){ const w=f*34; s+=`<path d="M8,-6 Q-10,${-44-w} -50,${-52-w*1.4} Q-30,${-10-w*0.4} -12,8Z" fill="#DCE5EC" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-50,${-52-w*1.4} l14,14" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`; }
  else s+=`<path d="M-44,4 Q-20,-12 12,-8 Q10,12 -12,12 Q-32,14 -44,4Z" fill="#C9D5DF" stroke="${OL}" stroke-width="3.5"/><path d="M-60,6 l20,0" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>`;
  return s+`</g>`; }
// ================= HERO PARTS =================
function windHair(o,amp=1){ const st=HERO, s_=o.s||1; let s=''; const W=o.wind==null?-1:o.wind; for(let i=0;i<6;i++){ const bx=W*(30+i*5), by=-268+i*22; const w=Math.sin(T*5.2+i*0.8)*13*amp, w2=Math.sin(T*5.2+i*0.8-1.1)*20*amp; const L_=(64+i*9)*amp; s+=`<path d="M${bx},${by} C${f1(bx+W*L_*0.35)},${f1(by-10+w*0.5)} ${f1(bx+W*L_*0.7)},${f1(by+16+w)} ${f1(bx+W*L_)},${f1(by+6+w2)} C${f1(bx+W*L_*0.65)},${f1(by+34+w)} ${f1(bx+W*L_*0.3)},${f1(by+34)} ${bx-W*20},${by+40}Z" fill="${st.hair}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`; }
  return g(`translate(${o.x},${o.y}) scale(${s_}) rotate(${o.lean||0})`,g(`rotate(${o.tilt||0})`,s)); }
const jacket=()=>`<path d="M0,-156 L0,-62" stroke="${OL}" stroke-width="3.5"/><path d="M0,-150 L0,-66" stroke="#F6C945" stroke-width="2.4" stroke-dasharray="4 4"/><path d="M-36,-172 Q0,-146 36,-172" stroke="${OL}" stroke-width="21" fill="none" stroke-linecap="round"/><path d="M-36,-172 Q0,-146 36,-172" stroke="#FFE7C2" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-34,-92 l20,-5 M34,-92 l-20,-5" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/><path d="M-47,-70 L47,-70" stroke="${OL}" stroke-width="2.5" opacity=".5"/>`;
const vSign=(hx,hy,r=0,sk=HERO.skin)=>`<g transform="translate(${f1(hx)},${f1(hy)}) rotate(${r})"><path d="M-4,-8 L-13,-38 M5,-8 L13,-38" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M-4,-8 L-13,-38 M5,-8 L13,-38" stroke="${sk}" stroke-width="8" stroke-linecap="round"/><circle r="13" fill="${sk}" stroke="${OL}" stroke-width="4"/><path d="M-9,-1 Q0,6 8,0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const phoneSide=(hx,hy,r)=>`<g transform="translate(${f1(hx)},${f1(hy)}) rotate(${r})"><rect x="-9" y="-40" width="17" height="58" rx="5" fill="#1E1A24" stroke="${OL}" stroke-width="3"/><rect x="5" y="-35" width="5" height="48" rx="2" fill="#8FE3FF"/></g>`+handOver(hx,hy);
// ================= PHONE CAMERA VIEW (what the phone sees) =================
// o: {H wave height px, peak x, hitT seconds since the wave hit the rocks, face, mouth, tilt, dark, v (V sign 0..1), empty}
function frontWave(H,o){ if(H<4) return ''; const base=452; const pk=o.peak||770; const top=x=>base-H*(0.62+0.38*Math.exp(-Math.pow((x-pk)/330,2)))+Math.sin(x*0.02+T*2.4)*H*0.022+Math.sin(x*0.051-T*3)*H*0.012; let s='';
  const edge=(dy,k)=>{ let d=`M-20,620 L-20,${f1(top(-20)+dy)} `; for(let x=0;x<=1100;x+=44) d+=`L${x},${f1(mix(base,top(x),k)+dy)} `; return d+`L1100,620Z`; };
  s+=`<path d="${edge(0,1)}" fill="url(#fwaveG)" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><clipPath id="fwc"><path d="${edge(0,1)}"/></clipPath><g clip-path="url(#fwc)">`;
  s+=`<path d="${edge(H*0.10,1)}" fill="#1B7F96" opacity=".75"/><path d="${edge(H*0.34,1)}" fill="#10607B" opacity=".8"/><path d="${edge(H*0.62,1)}" fill="#0B4761" opacity=".8"/>`;
  for(let i=0;i<30;i++){ const x=i*38+hsh(i)*26, yt=top(x); s+=`<path d="M${f1(x-14+hsh(i+2)*28)},${base+20} Q${f1(x+18)},${f1(mix(base,yt,0.5))} ${f1(x)},${f1(yt+8)}" stroke="${i%3?'#8FE6DC':'#E9FFFA'}" stroke-width="${i%3?4:3}" fill="none" opacity="${i%3?0.45:0.6}" stroke-dasharray="${f1(26+hsh(i)*46)} ${f1(18+hsh(i+4)*40)}" stroke-dashoffset="${f1(-T*130-i*17)}" stroke-linecap="round"/>`; }
  s+=`</g>`;
  for(const ly of [0,1]) for(let i=0;i<84;i++){ const x=i*13+hsh(i+ly*90)*12, r=(3+hsh(i*3+ly)*13)*(0.55+H/420)*(1+0.14*Math.sin(T*8+i*1.7)); s+=`<circle cx="${f1(x)}" cy="${f1(top(x)+(ly?5:-2)+hsh(i+9)*5)}" r="${f1(r)}" fill="${ly?'#fff':'#D4F0F6'}"/>`; }
  for(let i=0;i<26;i++){ const x=20+i*42, l=(14+hsh(i+2)*24)*(H/300); s+=`<path d="M${x-9},${f1(top(x)+4)} Q${f1(x-2)},${f1(top(x)+l*0.6)} ${f1(x+2+Math.sin(T*3+i)*4)},${f1(top(x)+l)} Q${f1(x+6)},${f1(top(x)+l*0.5)} ${x+11},${f1(top(x)+4)}Z" fill="#fff" opacity=".6"/>`; }
  for(let i=0;i<26;i++){ const q=(T*(0.8+hsh(i)*0.5)+hsh(i+12))%1, x=hsh(i+3)*1080; s+=`<circle cx="${f1(x-q*30)}" cy="${f1(top(x)-14-Math.sin(q*2.6)*34*(0.4+H/300))}" r="${f1(2+3.5*(1-q))}" fill="#fff" opacity="${f1(0.9*(1-q))}"/>`; }
  return s; }
function camView(o){ let s=sunSky({sunX:118,sunY:84})+headland(170,302,0.8)+farSea(300,0)+boat(560,316,0.42); const H=o.H||0;
  s+=frontWave(H,o);
  // rocks between the sea and you
  const rk=(d,c)=>`<path d="${d}" fill="${c}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  s+=rk('M700,620 L716,498 Q742,452 792,462 Q826,430 878,452 Q930,440 956,486 L1010,500 L1100,540 L1100,620Z','#56606E')+`<path d="M738,490 Q770,466 806,478 M850,470 Q890,458 926,478" stroke="#A9B4BF" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M790,500 l24,18 l-8,30 M900,500 l16,36" stroke="#343B46" stroke-width="4" fill="none"/>`;
  s+=rk('M-20,620 L-20,470 Q40,446 92,474 Q150,470 190,520 L230,620Z','#4B5562')+`<path d="M10,486 Q50,466 88,490" stroke="#A9B4BF" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if(o.hitT!=null) s+=burst(840,470,o.hitT,330,56)+burst(80,480,o.hitT-0.12,220,36);
  if(!o.empty){ const bx=430, by=700, S=1.72; const oo={x:bx,y:by,s:S,noLegs:true,face:o.face||'grin',mouth:o.mouth||0,blink:o.blink||0,lookX:o.lookX||0,lookY:o.lookY||0,tilt:o.tilt||0,lean:o.lean||0,seed:1,nose:0,wind:-1,armL:o.v?aL(mix(-62,-122,o.v),mix(-74,-176,o.v),1):aL(-62,-74),armR:[78,6]};
    if(o.v>0.5) oo.holdL=(hx,hy)=>vSign(hx,hy,-12+Math.sin(T*4)*5); oo.mid=jacket();
    s+=windHair(oo,1.05)+person(oo,HERO);
    // the arm that holds the phone comes toward the lens
    const ax=bx+44*S, ay=by-158*S, sw=Math.sin(T*2.2)*5; const q=`M${ax-8},${ay-32} Q${ax+150},${ay-6+sw} ${ax+330},${ay+96+sw} L${ax+230},${ay+250} Q${ax+110},${ay+110} ${ax-26},${ay+34} Q${ax-48},${ay-8} ${ax-8},${ay-32}Z`;
    s+=`<path d="${q}" fill="${HERO.top}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M${ax+60},${ay+22+sw*0.5} Q${ax+150},${ay+60+sw} ${ax+230},${ay+150+sw}" stroke="#B83C3A" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/><path d="M${ax+92},${ay-4} q16,30 -4,62 M${ax+176},${ay+30} q10,40 -24,80" stroke="${OL}" stroke-width="4" fill="none" opacity=".4"/>`; }
  if(o.dark) s+=`<rect width="1080" height="608" fill="#06202F" opacity="${0.5*o.dark}"/>`;
  if(o.drops) for(let i=0;i<15;i++){ const k=clamp((o.drops-hsh(i)*0.25)/0.18); if(k<=0) continue; const x=70+hsh(i+5)*940, y=50+hsh(i+9)*400+Math.max(0,o.drops-0.5)*hsh(i+1)*95, r=(9+hsh(i+2)*19)*k; s+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r*1.14)}" fill="#E7F8FF" opacity=".5" stroke="#fff" stroke-width="2.5"/><ellipse cx="${f1(x-r*0.3)}" cy="${f1(y-r*0.4)}" rx="${f1(r*0.28)}" ry="${f1(r*0.2)}" fill="#fff"/>`; }
  return s; }
// phone frame + camera app controls
function camUI(o={}){ let s=`<path fill-rule="evenodd" d="M0,0 L1080,0 L1080,608 L0,608Z M52,18 L1028,18 Q1052,18 1052,42 L1052,566 Q1052,590 1028,590 L52,590 Q28,590 28,566 L28,42 Q28,18 52,18Z" fill="#0E0D12"/><rect x="28" y="18" width="1024" height="572" rx="24" fill="none" stroke="#3A3742" stroke-width="3"/><circle cx="14" cy="304" r="5" fill="#2B3A55"/>`;
  s+=`<g opacity=".28" stroke="#fff" stroke-width="2"><path d="M369,18 L369,590 M710,18 L710,590 M28,208 L1052,208 M28,399 L1052,399"/></g>`;
  s+=`<circle cx="1000" cy="304" r="34" fill="none" stroke="#fff" stroke-width="6"/><circle cx="1000" cy="304" r="${o.press?20:26}" fill="#fff"/><rect x="976" y="392" width="48" height="48" rx="10" fill="#7CC4DC" stroke="#fff" stroke-width="4"/><path d="M978,430 l14,-18 l12,12 l8,-8 l10,14" stroke="#fff" stroke-width="4" fill="none"/>`;
  return s; }
const fbox=(x,y,w,h,c,k,txt,dash)=>{ if(k<=0.01) return ''; const q=20; let s=`<g transform="translate(${x+w/2},${y+h/2}) scale(${k}) translate(${-w/2},${-h/2})"><path d="M0,${q} L0,0 L${q},0 M${w-q},0 L${w},0 L${w},${q} M${w},${h-q} L${w},${h} L${w-q},${h} M${q},${h} L0,${h} L0,${h-q}" stroke="#141218" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0,${q} L0,0 L${q},0 M${w-q},0 L${w},0 L${w},${q} M${w},${h-q} L${w},${h} L${w-q},${h} M${q},${h} L0,${h} L0,${h-q}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`; const tw=txt.length*14.2+28; s+=`<rect x="${w/2-tw/2}" y="${-46}" width="${tw}" height="38" rx="10" fill="${c}" stroke="#141218" stroke-width="3.5"/><text x="${w/2}" y="-19" text-anchor="middle" font-size="23" font-weight="900" fill="${c==='#E5383B'?'#fff':'#141218'}">${txt}</text>`; return s+`</g>`; };
// printed photos
const SHOT={1:{H:205,face:'grin',v:1,tilt:-4},2:{H:300,face:'happy',v:1,tilt:5},3:{H:560,face:'spark',v:1,tilt:-6,dark:0.45}};
function photoCard(n,x,y,k,rot_){ if(k<=0.01) return ''; const keep=T; T=n*3.3; const v=camView(SHOT[n]); T=keep; const L_=['','SMALL.','BIGGER.','HELLO.'][n];
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(${rot_})"><rect x="-104" y="-74" width="208" height="156" rx="7" fill="#fff" stroke="${OL}" stroke-width="4"/><svg x="-95" y="-65" width="190" height="107" viewBox="0 0 1080 608">${v}</svg><rect x="-95" y="-65" width="190" height="107" fill="none" stroke="${OL}" stroke-width="2.5"/><text x="0" y="70" text-anchor="middle" font-size="23" font-weight="900" fill="${n==3?'#E5383B':'#2a2018'}">WAVE: ${L_}</text></g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">THE SEA IS CLOSE. YOU...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+250*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"ONE MORE PHOTO",0.78,st.cross||0,0)+row(56,"MOVE BACK",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function clockCard(x,y,k,l1,l2,c2,bad){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-140" y="-50" width="280" height="102" rx="18" fill="#141218" stroke="${bad?'#FF3B3B':'#fff'}" stroke-width="5"/><text y="-14" text-anchor="middle" font-size="23" font-weight="900" fill="#fff">${l1}</text><text y="34" text-anchor="middle" font-size="42" font-weight="900" fill="${c2}" style="font-variant-numeric:tabular-nums">${l2}</text></g>`; }
// ================= BAD PATH =================
function hookShot(t){ const k=kt(); let over=''; const H=kval(t,[[0,246],[k.n11,268],[k.n11e,312],[k.n12e-0.1,372],[k.hit,384],[k.hit+0.5,120],[k.hit+1.3,60],[k.s2,74]]);
  const hit=t-k.hit; const o={H,hitT:hit>0?hit:null,v:kval(t,[[0,1],[k.hit,1],[k.hit+0.22,0.0],[k.h10e,0.0],[k.h11+0.1,1]]),face:'grin',tilt:Math.sin(t*1.7)*4,mouth:envOf('hero'),blink:blinkAt(T,1),drops:hit>0.12?hit-0.12:0};
  if(t<k.n12) { o.face=t<k.n10e?'grin':'happy'; } if(t>=k.n12&&hit<0) o.face='spark';
  if(hit>0&&t<k.h10+0.05){ o.face='shock'; o.lean=-3; o.blink=hit<0.3?1:0; } if(t>=k.h10+0.05) o.face='grin'; if(t>=k.h11) { o.face=t<k.h11+0.45?'happy':'grin'; }
  const z=kval(t,[[0,1.0],[k.n12e,1.07],[k.hit+0.2,1.0],[k.s2,1.03]]); const sh=hit>0&&hit<0.5?(0.5-hit)*16:0;
  const panel=`<g transform="translate(${540+Math.sin(t*47)*sh},${304+Math.cos(t*41)*sh}) scale(${z}) translate(-540,-304)">${camView(o)}</g>`;
  CAM={s:1,x:540,y:304};
  over+=camUI({press:Math.abs(t-k.hit-0.02)<0.12});
  if(t<k.n11+0.35) over+=fbox(318,120,224,226,'#FFE14D',(0.96+0.04*Math.sin(T*7))*(t<0.3?1:1)*(1-A(t,k.n11+0.15,k.n11+0.35)),'HAIR: PERFECT');
  if(t>=k.n11-0.1&&t<k.hit){ const gr=A(t,k.n11,k.n12e); over+=fbox(640-18*gr,mix(172,92,gr),300+26*gr,mix(240,330,gr),'#E5383B',popS(t,k.n11-0.05)*(0.98+0.02*Math.sin(T*9)),t<k.n12-0.05?'SMALL PROBLEM':'NOT SMALL'); }
  if(hit>=0&&hit<0.22) over+=`<rect x="28" y="18" width="1024" height="572" rx="24" fill="#fff" opacity="${0.9*(1-hit/0.22)}"/>`;
  over+=poll(790,132,0.66*popS(t,k.h10e-0.25)*(1-A(t,k.s2-0.2,k.s2)),{fill:A(t,k.h10e-0.1,k.h11e-0.2)});
  if(t>=k.h11-0.05) over+=badge(242,548,'SHOES: A LITTLE WET',{sc:popS(t,k.h11),fs:25,bg:'#5EC8FF'});
  return {panel,over,shake:0}; }
function waves_(t){ const k=kt(); const S3=Math.max(k.n32-0.55,k.hit2+0.5), L2=t<S3;
  if(L2) return {X:kval(t,[[k.n30e-0.1,980],[k.hit2,300]]),H:kval(t,[[k.n30e-0.1,0],[k.n31,90],[k.hit2-0.1,205],[k.hit2+0.12,150],[k.hit2+0.45,0]]),c:kval(t,[[k.n31,0],[k.hit2,0.75]]),lv:SEA+4*Math.sin(t*1.5)*(1-A(t,k.n31,k.hit2))};
  return {X:kval(t,[[S3,1200],[k.n32e,560],[k.h20,400],[k.h20e,225],[k.fz,172]]),H:kval(t,[[S3,60],[S3+0.3,190],[k.n32e,390],[k.h20,470],[k.h20e,590],[k.fz,612]]),c:kval(t,[[k.n32e,0.02],[k.h20,0.22],[k.h20e,0.85],[k.fz,1.04]]),lv:SEA+kval(t,[[S3,0],[k.p3,44],[k.h20,60]])}; }
function heroSide(t){ const k=kt(); const o=heroO({x:0,y:FEET+3,s:HS,face:'neutral',wind:-1}); o.mid=jacket(); let pre='';
  const relaxL=[-60,-74], selL=[-132,-186]; const up=E(t,k.n21e-0.35,k.n21e+0.15), dn=E(t,k.h20+0.1,k.h20e); const r=lerp2(lerp2(relaxL,selL,up),[-104,-128],dn);
  o.armL=aL(r[0],r[1]+Math.sin(T*2.4)*1.5,1); o.holdL=(hx,hy)=>phoneSide(hx,hy,mix(60,-8,up)+dn*-30);
  o.armR=aR(61,-76,1);
  if(t<k.n21){ o.lookX=7; o.lookY=0; o.face=t<k.n20+0.9?'happy':'neutral'; if(t>k.n20+0.9) o.lookX=7; }
  else if(t<k.n30-0.1){ o.lean=-5*Math.sin(Math.PI*L(t,k.n21,k.n21+0.6)); o.lookX=mix(7,-6,A(t,k.n21+0.08,k.n21+0.4)); o.lookY=-1; o.face='grin'; }
  else if(t<k.p2+0.1){ o.lookX=-6; o.lookY=-2; o.face=t<k.p1+0.1?'grin':'happy'; o.tilt=kval(t,[[k.n30,0],[k.p1,-6],[k.n31,-4],[k.p2,6]]); }
  else if(t<k.p3+0.2){ o.lookX=-6; o.lookY=-2; o.face=t<k.hit2+0.5?'happy':t<k.n32+0.4?'grin':'spark'; o.tilt=kval(t,[[k.p2,6],[k.n32,0],[k.p3,-7]]); o.lean=kval(t,[[k.hit2,0],[k.hit2+0.15,-3],[k.hit2+0.6,0]]); }
  else if(t<k.h20+0.25){ o.face='neutral'; o.lookX=-5; o.lookY=-3; }
  else if(t<k.h20e-0.25){ o.face='suspicious'; o.lookX=mix(-5,0,A(t,k.h20+0.2,k.h20+0.7)); o.lookY=-5; o.tilt=mix(0,5,A(t,k.h20+0.3,k.h20+0.9)); }
  else { o.face='shock'; o.lookX=5; o.lookY=-8; o.tilt=8; o.blink=0; o.shake=0.25; }
  // V sign while posing
  const v=kval(t,[[k.n21e+0.1,0],[k.n30+0.2,1],[k.p3+0.1,1],[k.h20+0.2,0]]); if(v>0.02){ const q=lerp2([61,-76],[122,-180],v); o.armR=aR(q[0],q[1],v>0.35?-1:1); if(v>0.6) o.holdR=(hx,hy)=>vSign(hx,hy,14+Math.sin(T*4)*5); }
  const fear=E(t,k.h20e-0.2,k.h20e+0.2); if(fear>0) { const q=lerp2([61,-76],[126,-190],fear); o.armR=aR(q[0],q[1],fear>0.35?-1:1); }
  // the turn: a quick squash on the x axis
  const tk=L(t,k.n21+0.1,k.n21+0.42); const sx=1-0.42*Math.sin(Math.PI*tk);
  let sv=windHair(o,1+0.5*fear)+person(o,HERO); if(tk>0&&tk<1) sv=`<g transform="translate(${o.x},0) scale(${f1(sx*100)/100},1) translate(${-o.x},0)">${sv}</g>`; return sv; }
function sideWorld(w,hero,o={}){ let s=''; const sh=o.shade||0; if(sh>0.01) s+=`<rect x="-3000" y="-2000" width="7000" height="5000" fill="#0A3A52" opacity="${f1(sh*100)/100}"/>`;
  const wave=bigWave(w.X,w.H,w.c,o.id||'a',w.lv); const low=w.H>14?w.X-0.1*w.H:9999;
  s+=seaFront(w.lv,o.amp==null?5:o.amp)+(low<470?outerRock()+wave:wave+outerRock())+seaLip(w.lv,5)+(o.mid||'');
  s+=`<g ${sh>0.01?`style="filter:brightness(${f1((1-sh*0.66)*100)/100}) saturate(${f1((1-sh*0.3)*100)/100})"`:''}>${rocks({mini:o.mini})}${o.back||''}${hero}</g>`+foamEdge(w.lv+8,5)+(o.front||''); return s; }
const cA=[0.92,150,-168], cB=[0.98,120,-176], cC=[0.745,138,-252];
function sideShot(t){ const k=kt(); let over=''; const w=waves_(t); const b2=t-k.hit2;
  const gx=kval(t,[[k.n20e-0.1,190],[k.n30,-200]]), fly=t>k.n20e-0.1; const gl=fly?gull(gx+ (t>k.n30?-(t-k.n30)*300:0),-388-24*A(t,k.n20e,k.n30),0.62,'fly',{flip:true,fast:true}):'';
  const gStand=t<k.n20e-0.1?gull(462,-40,0.6,'stand',{flip:false}):'';
  const shade=0.42*A(t,k.p3-0.1,k.h20e);
  const panel=sideWorld(w,heroSide(t),{mid:gStand,back:'',front:burst(300,-30,b2,250,44)+gl,shade});
  const cv=camK(t,[[k.s2,[0.88,170,-172]],[k.n21,cA],[k.n30-0.1,cB],[k.n31e,[0.94,126,-182]],[k.n32+0.1,[0.9,130,-196]],[k.h20+0.2,cC],[k.fz,[0.765,132,-250]]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
  const sec=Math.floor(kval(t,[[k.s2,1170],[k.n20e-0.1,1200]])); const brk=t>=k.hit2-0.1;
  if(t<k.n32+0.3) over+=clockCard(904,74,popS(t,k.s2+0.05)*(1-A(t,k.n32+0.1,k.n32+0.3)),'SEA: CALM FOR',brk?'0:00':Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),brk?'#FF5A5A':'#3FE08A',brk);
  if(t>=k.n20+0.75&&t<k.n30+0.1) over+=tag2(SX(284)+18,Math.min(548,SY(FEET+196)),'WHY DO YOU THINK',"I'M WET?",popS(t,k.n20+0.8)*(1-A(t,k.n30-0.1,k.n30+0.1)),'#D7DCE2','#2a2018',-2);
  if(t>=k.n21-0.05&&t<k.n30e) over+=sideLbl(SX(gx)+50,Math.max(44,SY(-388-24*A(t,k.n20e,k.n30))-18),"I'M LEAVING.",popS(t,k.n21)*(1-A(t,k.n30,k.n30+0.25)),'#fff','#2a2018',true);
  for(const [n,ts,x,y,r] of [[1,k.p1,106,84,-5],[2,k.p2,292,82,4],[3,k.p3,116,226,-4]]) if(t>=ts){ const fl=t-ts; if(fl<0.2) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.85*(1-fl/0.2)}"/>`; over+=photoCard(n,x,y,0.88*popS(t,ts+0.1),r); }
  if(t>=k.n32+0.2){ const m=w.H*1.07/U; over+=`<g transform="translate(884,536) scale(${popS(t,k.n32+0.25)})"><rect x="-176" y="-46" width="352" height="92" rx="18" fill="#141218" stroke="${m>2?'#FF3B3B':'#fff'}" stroke-width="5"/><text x="-154" y="-8" font-size="24" font-weight="900" fill="#fff">YOU: 1.7 M</text><text x="-154" y="28" font-size="27" font-weight="900" fill="#FF6B6B">WAVE: ${m.toFixed(1)} M</text><path d="M120,30 l0,-58 m-18,20 l18,-20 l18,20" stroke="#FF6B6B" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
  return {panel,over,shake:t>k.h20?1.5*A(t,k.h20,k.fz):(b2>0&&b2<0.4?3:0)}; }
function badPath(t){ return t<kt().s2?hookShot(t):sideShot(t); }
// ================= PAUSE =================
function seaFace(x,y,sc,awake,o={}){ let s=`<g transform="translate(${x},${y}) scale(${sc})"><path d="M-92,64 Q-96,-6 -40,-44 Q10,-84 58,-58 Q92,-38 72,-12 Q58,-30 36,-20 Q22,10 60,30 Q92,44 110,64Z" fill="url(#waveG)" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-70,50 Q-66,4 -24,-26 M-42,54 Q-38,18 -8,-8" stroke="#CFF7F0" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>`;
  for(let i=0;i<9;i++){ const p=bez([-46,-40],[10,-92],[84,-70],[74,-10],i/8); s+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(11+3*Math.sin(T*4+i))}" fill="#fff" stroke="#BFE3EA" stroke-width="2"/>`; }
  for(const ex of [-34,6]) s+=awake>0.5?`<circle cx="${ex}" cy="14" r="15" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="${ex+(o.look||-3)}" cy="16" r="7" fill="${OL}"/>${o.evil?`<path d="M${ex-16},${ex<0?-8:0} L${ex+16},${ex<0?0:-8}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`:''}`:`<path d="M${ex-12},14 q12,9 24,0" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  s+=awake>0.5?`<path d="M-32,40 Q-14,${54} 4,40Z" fill="#7A2E2E" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-22,42 q8,5 16,0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`; return s+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), be=PE('m1.2'), c=P_('m5.0'), e=PE('m5.0'); let s=''; const f1_=A(t,a-0.4,a-0.05)*(1-A(t,c-0.2,c-0.02)), f2_=A(t,c-0.2,c)*(1-A(t,e+0.15,e+0.35));
  if(f1_>0.01){ const aw=t>=b-0.05, pr=aw?mix(0.12,0.99,E(t,b,be-0.15)):0.05; s+=`<g opacity="${f1_}"><rect x="372" y="70" width="676" height="470" rx="24" fill="#DFF3F7" stroke="#fff" stroke-width="6"/><path d="M372,132 L372,94 Q372,70 396,70 L1024,70 Q1048,70 1048,94 L1048,132Z" fill="#1B6E88"/><circle cx="408" cy="101" r="10" fill="#FF6B6B"/><circle cx="440" cy="101" r="10" fill="#FFD84D"/><circle cx="472" cy="101" r="10" fill="#5CE08A"/><text x="724" y="111" text-anchor="middle" font-size="27" font-weight="900" fill="#fff">THE SEA</text>`;
    const bob=aw?Math.sin(T*22)*3*L(t,b,be):Math.sin(T*2)*5; s+=seaFace(700+(aw?Math.sin(T*31)*2:0),268+bob,mix(1.1,1.45,aw?E(t,b,be):0),aw?1:0,{evil:t>be-0.3});
    if(!aw) for(let i=0;i<3;i++){ const q=(T*0.5+i/3)%1; s+=`<text x="${820+q*50}" y="${220-q*70}" font-size="${24+q*22}" font-weight="900" fill="#1B6E88" opacity="${1-q}">Z</text>`; }
    s+=`<text x="710" y="${420}" text-anchor="middle" font-size="31" font-weight="900" fill="#12465A">${aw?'LOADING BIG WAVE...':'CALM?'}</text><rect x="424" y="442" width="572" height="46" rx="23" fill="#fff" stroke="#12465A" stroke-width="5"/><rect x="431" y="449" width="${558*pr}" height="32" rx="16" fill="${pr>0.9?'#E5383B':'#2FA7B8'}"/><text x="710" y="475" text-anchor="middle" font-size="25" font-weight="900" fill="${pr>0.55?'#fff':'#12465A'}">${Math.round(pr*100)}%</text>`;
    if(aw) s+=`<text x="710" y="522" text-anchor="middle" font-size="21" font-weight="800" fill="#12465A" opacity="${L(t,b+0.3,b+0.5)}">PLEASE TURN AROUND AND SMILE</text>`; s+=`</g>`; }
  if(f2_>0.01){ const X0=392,X1=1010,M=m=>X0+(X1-X0)*m/45, gy=x=>430-(x-X0)*0.16; const run=E(t,c+0.35,PE('m5.0')-0.15)*45; s+=`<g opacity="${f2_}"><rect x="360" y="60" width="700" height="486" rx="24" fill="#BFE6F2" stroke="#fff" stroke-width="5"/><clipPath id="d2c"><rect x="363" y="63" width="694" height="480" rx="22"/></clipPath><g clip-path="url(#d2c)">${cloud(470,120,0.5)}${cloud(900,104,0.6)}<path d="M340,${gy(340)} L1080,${gy(1080)} L1080,560 L340,560Z" fill="#F0D79A" stroke="${OL}" stroke-width="5"/>`;
    for(let i=0;i<30;i++) s+=`<circle cx="${380+hsh(i)*660}" cy="${470+hsh(i+4)*70}" r="3" fill="#CFAE6A"/>`;
    // four buses = 45 m
    for(let i=0;i<4;i++){ const x=M(11.25*i+5.6), y=gy(x), kk=popS(t,c+0.5+i*0.55); s+=`<g transform="translate(${x},${y-2}) rotate(-9) scale(${kk})"><rect x="-68" y="-64" width="136" height="54" rx="10" fill="${['#E5383B','#F6A52E','#8E5BC2','#3E6FC0'][i]}" stroke="${OL}" stroke-width="4"/>${[0,1,2,3].map(j=>`<rect x="${-58+j*30}" y="-54" width="23" height="20" rx="3" fill="#E4F6FF" stroke="${OL}" stroke-width="2.5"/>`).join('')}<circle cx="-38" cy="-9" r="11" fill="#2A2730" stroke="${OL}" stroke-width="3"/><circle cx="38" cy="-9" r="11" fill="#2A2730" stroke="${OL}" stroke-width="3"/><circle cx="-38" cy="-9" r="4" fill="#C9CFD8"/><circle cx="38" cy="-9" r="4" fill="#C9CFD8"/></g>`; }
    // the run-up tongue
    const wx=M(run); let d=`M340,560 L340,${gy(340)-52} `; for(let x=340;x<=wx;x+=12){ const q=(x-340)/(wx-340+1); d+=`L${x},${f1(gy(x)-mix(54,20,q)+Math.sin(x*0.05+T*8)*4)} `; } d+=`Q${wx+16},${gy(wx)-16} ${wx+10},${gy(wx)+3} L340,${gy(340)+60}Z`; s+=`<path d="${d}" fill="#2FA7B8" opacity=".85" stroke="${OL}" stroke-width="4"/>`; for(let i=0;i<9;i++) s+=`<circle cx="${f1(wx-i*9+6)}" cy="${f1(gy(wx-i*9)-14-Math.sin(i*1.3+T*9)*8)}" r="${9+hsh(i)*6}" fill="#fff" stroke="#BFE3EA" stroke-width="2"/>`;
    // you, three metres from the water
    const yx=M(3.2), wet=run>3; s+=`<g transform="translate(${yx},${gy(yx)-2-(wet?10+Math.sin(T*8)*4:0)}) rotate(${wet?Math.sin(T*6)*8:0})"><circle cy="-62" r="15" fill="${HERO.skin}" stroke="${OL}" stroke-width="4"/><path d="M-17,-62 Q-20,-84 0,-84 Q20,-84 17,-62 Q8,-74 -17,-62Z" fill="${HERO.hair}" stroke="${OL}" stroke-width="3"/><rect x="-14" y="-47" width="28" height="30" rx="8" fill="${HERO.top}" stroke="${OL}" stroke-width="4"/><path d="M-6,-17 L-6,0 M6,-17 L6,0" stroke="${OL}" stroke-width="7"/></g>`+tagUp(yx+20,gy(yx)-92-(wet?10:0),'YOU: 3 M','',popS(t,c+0.1),'#FFE14D');
    s+=`<path d="M${X0},520 L${X1},520" stroke="#2a2018" stroke-width="6"/>`; for(let m=0;m<=45;m+=5) s+=`<path d="M${M(m)},520 l0,${m%15==0?-20:-12}" stroke="#2a2018" stroke-width="5"/>`;
    s+=`</g><g transform="translate(850,150) scale(${popS(t,c+0.3)})"><rect x="-120" y="-44" width="240" height="88" rx="18" fill="#141218" stroke="#fff" stroke-width="5"/><text y="18" text-anchor="middle" font-size="52" font-weight="900" fill="${run>44.5?'#FF5A5A':'#fff'}">${Math.round(run)} M</text></g></g>`;
    if(t>=e-0.75) s+=badge(850,226,'= 4 BUSES',{sc:popS(t,e-0.7),fs:27,bg:'#F6C945'}); }
  if(t>=e+0.3) s+=poll(700,304,0.98*popS(t,e+0.3),{cross:A(t,e+0.5,e+0.75),ok:popS(t,e+0.65)});
  return s; }
// ================= RIGHT MOVE =================
function goodT(){ const h=P_('h3.0'), he=PE('h3.0'), n0=P_('n4.0'); return {h,he,walk:h+0.85,cut:n0-0.8,n0,n0e:PE('n4.0'),n1:P_('n4.1'),n1e:PE('n4.1'),n2:P_('n4.2'),n2e:PE('n4.2'),hit:PE('n4.0')+0.12,snap:PE('n4.1')+0.06}; }
function goodPath(t){ let over='', shake=0; const q=goodT();
  if(t<q.cut){ // look at the sea, then up the steps
    const wk=t>q.walk; const d=wk?(t-q.walk)*395*sm((t-q.walk)/0.45+0.1):0; const x=-d, y=groundY(x); const o=heroO({x,y:y+3,s:HS,wind:-1,face:t<q.h+0.5?'sheepish':'happy',lookX:t<q.h+0.35?6:-6,lookY:t<q.h+0.35?0:-3,walk:wk?((t-q.walk)*2.5)%1:null,lean:wk?-4:0,mid:jacket()});
    const pt=E(t,q.h+0.35,q.h+0.75)*(1-E(t,q.walk+0.1,q.walk+0.45)); const sw=wk?Math.sin((t-q.walk)*2.5*Math.PI*2)*16:0; const a=lerp2([-60+sw*0.5,-76],[-124,-206],pt); o.armL=aL(a[0],a[1],1); o.armR=aR(61+sw*0.5,-76,1); o.holdR=(hx,hy)=>phoneP(hx+2,hy-10,20,true)+handOver(hx,hy);
    const panel=sideWorld({X:900,H:0,c:0,lv:SEA+5*Math.sin(t*1.4)},windHair(o,1)+person(o,HERO),{id:'g'}); const cx=mix(130,x+130,E(t,q.walk,q.walk+0.9)); CAM={s:0.92,x:Math.max(cx,-520),y:mix(-168,y-100,E(t,q.walk,q.walk+0.9))};
    if(t>=q.h+0.4) over+=badge(770,74,'THE PHOTO CAN WALK TOO',{sc:popS(t,q.h+0.45)*(1-A(t,q.cut-0.2,q.cut)),fs:27,bg:'#3FB27F',fg:'#fff'});
    over+=wipe(t,q.cut); return {panel,over,shake}; }
  // clifftop, far back and high up; the old place is small and far below
  CAM={s:1,x:540,y:304}; const b=t-q.hit; const X=kval(t,[[q.cut,1150],[q.hit,215]]), H=kval(t,[[q.cut,220],[q.n0,470],[q.hit-0.05,640],[q.hit+0.12,520],[q.hit+0.7,0]]), c=kval(t,[[q.n0-0.3,0],[q.hit,1.1]]);
  const mini=sideWorld({X,H,c,lv:SEA},'',{id:'m',mini:1,front:burst(70,-70,b,560,70)+burst(-60,-60,b-0.15,400,50)});
  let s=sunSky({sunX:560,sunY:78})+headland(700,226,0.5)+farSea(224,0)+boat(900+t*2-q.cut*2,244,0.42);
  s+=`<g transform="translate(862,560) scale(.38)">${mini}</g>`;
  // marker on the old place
  const mk=popS(t,q.cut+0.35)*(1-A(t,q.hit+0.02,q.hit+0.2)); const M_=[862,560+FEET*0.38];
  // foreground cliff with grass, flowers, rail and sign
  s+=`<path d="M-20,440 Q200,422 430,432 Q560,434 612,446 Q634,468 624,510 L650,620 L-20,620Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-20,440 Q200,422 430,432 Q560,434 612,446 Q614,462 592,466 Q560,456 530,468 Q490,458 450,468 Q400,456 350,470 Q300,458 240,470 Q180,460 120,472 Q60,462 -20,474Z" fill="#7DB862" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  for(let i=0;i<34;i++){ const x=10+i*17+hsh(i)*8, w=Math.sin(T*3+i*0.6)*6; s+=`<path d="M${f1(x)},${442} q${f1(w*0.4)},-10 ${f1(w)},${f1(-16-hsh(i+3)*12)}" stroke="#5B9A48" stroke-width="4" fill="none" stroke-linecap="round"/>`; if(i%7==3) s+=`<circle cx="${f1(x+w)}" cy="${f1(422-hsh(i+3)*8)}" r="6" fill="#FFE14D" stroke="${OL}" stroke-width="2"/>`; }
  s+=`<g><path d="M300,440 l0,-86 M420,440 l0,-86 M568,444 l0,-86" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M300,440 l0,-86 M420,440 l0,-86 M568,444 l0,-86" stroke="#B98552" stroke-width="9" stroke-linecap="round"/><path d="M240,366 L600,370 M240,400 L600,404" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M240,366 L600,370 M240,400 L600,404" stroke="#D9A566" stroke-width="7" stroke-linecap="round"/></g>`;
  const snapT=t-q.snap; const o=heroO({x:420,y:456,s:0.92,wind:-1,lookX:7,lookY:2,face:b<0?(t<q.n0?'neutral':'suspicious'):b<0.55?'shock':'happy',mid:jacket(),mouth:0}); const up=E(t,q.cut+0.25,q.cut+0.8); const a=lerp2([61,-76],[128,-178],up); o.armR=aR(a[0],a[1],up>0.35?-1:1); o.holdR=(hx,hy)=>phoneSide(hx,hy,mix(40,180,up)); o.armL=aL(-61,-78,1); if(t>=q.n2){ o.face='grin'; } if(t>=q.n2-0.05){ o.lookX=0; o.lookY=8; }
  s+=windHair(o,1)+person(o,HERO)+gull(570,338,0.66,'stand',{flip:false});
  // dry shoes: one proud little kick
  if(t>=q.n2){ const z=popS(t,q.n2+0.05); for(let i=0;i<5;i++){ const an=-Math.PI*(0.15+i*0.175); s+=`<path d="M${420+Math.cos(an)*58},${454+Math.sin(an)*24} l${Math.cos(an)*18*z},${Math.sin(an)*14*z}" stroke="#FFE14D" stroke-width="6" stroke-linecap="round"/>`; } }
  over+=mk>0.01?tagUp(M_[0],M_[1]-4,'YOU WERE HERE','',mk,'#E5383B','#fff',-2):'';
  if(b>0.75&&t<q.snap+0.1) over+='';
  if(snapT>=0){ if(snapT<0.2) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.85*(1-snapT/0.2)}"/>`; const kk=popS(t,q.snap+0.12); const keep=T; T=q.hit+0.36; const ph=`<g transform="translate(560,470) scale(.80)">${sideWorld({X:215,H:560,c:1.1,lv:SEA},'',{id:'p',mini:1,front:burst(70,-70,0.36,620,70)+burst(-80,-60,0.3,430,50)})}</g>`; const bgp=sunSky({sunX:200,sunY:90})+farSea(250,0); T=keep;
    over+=`<g transform="translate(846,172) scale(${kk}) rotate(4)"><rect x="-186" y="-128" width="372" height="262" rx="9" fill="#fff" stroke="${OL}" stroke-width="5"/><svg x="-172" y="-114" width="344" height="194" viewBox="0 0 1080 608">${bgp}${ph}</svg><rect x="-172" y="-114" width="344" height="194" fill="none" stroke="${OL}" stroke-width="3"/><text y="116" text-anchor="middle" font-size="26" font-weight="900" fill="#2a2018">LIKES: 1 (YOUR MUM)</text></g>`; }
  if(t>=q.n2) over+=badge(446,530,'SHOES: DRY',{sc:popS(t,q.n2+0.05),fs:30,bg:'#3FB27F',fg:'#fff'});
  if(t>=q.cut+0.5&&t<q.hit) over+=badge(440,530,'FAR BACK. HIGH UP.',{sc:popS(t,q.cut+0.55)*(1-A(t,q.hit-0.1,q.hit)),fs:27,bg:'#3FB27F',fg:'#fff'});
  if(t>=q.n2e+0.15) over+=tagUp(610,300,'FINALLY.','',popS(t,q.n2e+0.2),'#fff','#2a2018',3);
  if(b>0&&b<0.5) shake=4*(1-b/0.5);
  over+=wipe(t,q.cut); return {panel:s,over,shake}; }
// a foam wipe between two shots
function wipe(t,c){ let k=(t-c)/0.62; if(k<-1||k>1) return ''; k=Math.sign(k)*Math.pow(Math.abs(k),2.6); const W=1500, x=-210-k*1560; let s=`<rect x="${f1(x)}" y="-10" width="${W}" height="630" fill="#E9F8FB"/>`; for(let i=0;i<13;i++) for(const e of [0,W]) s+=`<circle cx="${f1(x+e+14*Math.sin(i*2+T*6))}" cy="${i*52}" r="${f1(38+hsh(i)*28)}" fill="${i%3?'#fff':'#D4F0F6'}"/>`;
  for(let i=0;i<26;i++) s+=`<circle cx="${f1(x+80+hsh(i)*(W-160))}" cy="${f1(hsh(i+5)*608)}" r="${f1(6+hsh(i+8)*20)}" fill="none" stroke="#9FD6E2" stroke-width="4" opacity=".6"/>`;
  return s+`<text x="${f1(x+W/2)}" y="292" text-anchor="middle" font-size="66" font-weight="900" fill="#12465A">5 MINUTES LATER</text><text x="${f1(x+W/2)}" y="356" text-anchor="middle" font-size="36" font-weight="800" fill="#E5383B">(STILL DRY. STILL HERE.)</text>`; }
// ================= PUNCHLINE: YOUR NEW FOLLOWER =================
function punch(t){ const a=P_('m2.0'),b=P_('m2.1'),be=PE('m2.1'),c=P_('m2.2'),ce=PE('m2.2'),d=P_('m2.3'),de=PE('m2.3'),st=a-0.25; let s='';
  s+=`<rect width="1080" height="608" fill="url(#punchG)"/>`;
  for(let i=0;i<16;i++){ const q=((hsh(i)+T*(0.12+hsh(i+3)*0.12))%1), x=hsh(i+5)*1080, y=640-q*700, r=12+hsh(i+2)*14; const drop=t>=b; s+=drop?`<path d="M${f1(x)},${f1(608-y-r*1.6)} q${r},${r*1.5} 0,${r*2.2} q${-r},${-r*0.7} 0,${-r*2.2}Z" fill="#BFEAF5" opacity=".55"/>`:`<path d="M${f1(x)},${f1(y+r)} C${f1(x-r*1.8)},${f1(y-r*0.4)} ${f1(x-r*0.7)},${f1(y-r*1.5)} ${f1(x)},${f1(y-r*0.4)} C${f1(x+r*0.7)},${f1(y-r*1.5)} ${f1(x+r*1.8)},${f1(y-r*0.4)} ${f1(x)},${f1(y+r)}Z" fill="#FF8FB0" opacity=".6"/>`; }
  const up=E(t,st-0.12,st+0.22), buzz=(t>=a+0.75&&t<a+1.15)||(t>=d-0.05&&t<d+0.5)?Math.sin(T*70)*5:0;
  s+=`<g transform="translate(${buzz},${(1-up)*620})"><rect x="322" y="18" width="736" height="572" rx="38" fill="#141218"/><clipPath id="phc"><rect x="336" y="32" width="708" height="544" rx="28"/></clipPath><g clip-path="url(#phc)"><rect x="336" y="32" width="708" height="544" fill="#F7FBFD"/>`;
  if(t<b-0.02){ // page 1: your photo + the good news
    const keep=T; T=2.2; const v=camView(SHOT[2]); T=keep; s+=`<svg x="336" y="32" width="708" height="400" viewBox="0 0 1080 608" preserveAspectRatio="xMidYMid slice">${v}</svg><rect x="336" y="432" width="708" height="144" fill="#fff"/><path d="M336,432 L1044,432" stroke="#DDE6EA" stroke-width="4"/><text x="366" y="488" font-size="31" font-weight="900" fill="#1C1A20">NEW PHOTO</text><text x="366" y="532" font-size="25" font-weight="800" fill="#6C7A84">"Me. The sea. So calm."</text><path d="M964,520 C930,492 948,468 964,486 C980,468 998,492 964,520Z" fill="#FF4D7A" stroke="${OL}" stroke-width="4" transform="translate(0,${Math.sin(T*6)*2})"/>`;
    const k=popS(t,a+0.72); s+=k>0.01?`<g transform="translate(690,122) scale(${k})"><rect x="-300" y="-58" width="600" height="116" rx="28" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-236" cy="0" r="38" fill="#C9D3DA" stroke="${OL}" stroke-width="4"/><text x="-236" y="17" text-anchor="middle" font-size="48" font-weight="900" fill="#fff">?</text><text x="-178" y="-8" font-size="31" font-weight="900" fill="#1C1A20">+1 NEW FOLLOWER!</text><text x="-178" y="30" font-size="23" font-weight="800" fill="#6C7A84">somebody likes you. a lot.</text></g>`:'';
    if(t>a+0.8) for(let i=0;i<22;i++){ const q=t-a-0.8, x=690+(hsh(i)-0.5)*700*Math.min(1,q*2), y=130-120*q+260*q*q+hsh(i+4)*60; s+=`<rect x="${f1(x)}" y="${f1(y)}" width="13" height="8" fill="${['#FF4D7A','#FFD84D','#5CE08A','#5EC8FF'][i%4]}" transform="rotate(${f1(T*300+i*40)},${f1(x)},${f1(y)})"/>`; } }
  else if(t<c-0.12){ // page 2: the profile
    const k=popS(t,b+0.02), wow=t>=P_('m2.1')+0.75; s+=`<rect x="336" y="32" width="708" height="176" fill="#2FA7B8"/>`; for(let i=0;i<4;i++) s+=`<path d="M336,${90+i*34} q44,-22 88,0 t88,0 t88,0 t88,0 t88,0 t88,0 t88,0 t88,0" stroke="#CFF7F0" stroke-width="6" fill="none" opacity=".5" transform="translate(${f1(-((T*60*(1+i*0.3))%176))},0)"/>`;
    s+=`<g transform="translate(470,220) scale(${k})"><circle r="104" fill="#fff" stroke="${OL}" stroke-width="5"/><clipPath id="avc"><circle r="94"/></clipPath><g clip-path="url(#avc)"><rect x="-100" y="-100" width="200" height="200" fill="#BFE6F2"/>${seaFace(-2,30+Math.sin(T*3)*3,0.92,1,{look:t>be-0.3?4:-3,evil:false})}</g></g>`;
    s+=`<text x="596" y="262" font-size="46" font-weight="900" fill="#1C1A20">THE SEA</text><circle cx="826" cy="246" r="20" fill="#3E9BEF"/><path d="M816,246 l7,8 l14,-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="596" y="302" font-size="25" font-weight="800" fill="#6C7A84">71% of the planet. Wants more.</text>`;
    const cell=(x,n,l,ts,hot)=>`<g transform="translate(${x},392) scale(${popS(t,ts)})"><rect x="-108" y="-46" width="216" height="96" rx="18" fill="${hot?'#FFE3E6':'#EAF3F7'}" stroke="${hot?'#E5383B':'#C5D6DE'}" stroke-width="4"/><text y="2" text-anchor="middle" font-size="38" font-weight="900" fill="${hot?'#E5383B':'#1C1A20'}">${n}</text><text y="34" text-anchor="middle" font-size="20" font-weight="800" fill="#6C7A84">${l}</text></g>`;
    s+=cell(464,'0','REFUNDS',b+0.25)+cell(690,'ALL','WET SHOES',b+0.4)+cell(916,'1','FOLLOWING',b+0.7,true)+tagUpS(916,496,'YOU',popS(t,b+1.0)); s+=`<rect x="366" y="476" width="420" height="66" rx="33" fill="#141218" opacity="${L(t,b+0.6,b+0.8)}"/><text x="576" y="519" text-anchor="middle" font-size="27" font-weight="900" fill="#fff" opacity="${L(t,b+0.6,b+0.8)}">BLOCK? (NOT POSSIBLE)</text>`; }
  else { // page 3: the chat
    const fill=E(t,d-0.1,d+1.2); s+=`<rect x="336" y="32" width="708" height="86" fill="#2FA7B8"/><circle cx="388" cy="75" r="30" fill="#BFE6F2" stroke="#fff" stroke-width="4"/><g transform="translate(388,82) scale(.26)">${seaFace(0,0,1,1)}</g><text x="434" y="72" font-size="28" font-weight="900" fill="#fff">THE SEA</text><text x="434" y="100" font-size="19" font-weight="800" fill="#E3F8F7">online since forever</text>`;
    const msg=(y,txt,ts,big)=>{ const kk=popS(t,ts); if(kk<=0.01) return ''; const w=txt.length*(big?26:20)+64, h=big?98:68; return `<g transform="translate(372,${y}) scale(${kk})"><rect x="0" y="${-h/2}" width="${w}" height="${h}" rx="${h/2.6}" fill="${big?'#E5383B':'#DDF0F5'}" stroke="${OL}" stroke-width="4"/><path d="M18,${h/2-14} l-22,22 l40,-10" fill="${big?'#E5383B':'#DDF0F5'}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="14" y="${h/2-22}" width="30" height="18" fill="${big?'#E5383B':'#DDF0F5'}"/><text x="${w/2}" y="${big?14:10}" text-anchor="middle" font-size="${big?45:34}" font-weight="900" fill="${big?'#fff':'#1C1A20'}">${txt}</text></g>`; };
    s+=msg(168,'hi :)',c-0.1)+msg(248,'nice shoes',c+0.3)+msg(328,'dry. for now.',c+0.8);
    { const ty=t<c+0.3?248:t<c+0.8?328:408; if(t<d-0.02) s+=`<g transform="translate(372,${ty})"><rect y="-30" width="110" height="58" rx="26" fill="#DDF0F5" stroke="${OL}" stroke-width="4"/>${[0,1,2].map(i=>`<circle cx="${32+i*23}" cy="${-1-Math.max(0,Math.sin(T*9-i))*8}" r="7" fill="#6C7A84"/>`).join('')}</g>`; }
    s+=msg(424,"I'M BEHIND YOU.",d-0.02,true);
    if(fill>0){ const yy=600-fill*112; let q=`M336,620 L336,${yy} `; for(let x=336;x<=1044;x+=20) q+=`L${x},${f1(yy+Math.sin(x*0.03+T*6)*9)} `; s+=`<path d="${q}L1044,620Z" fill="#2FA7B8" opacity=".88" stroke="${OL}" stroke-width="4"/>`; for(let i=0;i<9;i++) s+=`<circle cx="${380+i*76+Math.sin(T*2+i)*10}" cy="${f1(yy+26+((T*-30+i*40)%70+70)%70)}" r="${5+hsh(i)*6}" fill="none" stroke="#DDF6F4" stroke-width="3"/>`; s+=seaFace(930,mix(660,470,E(t,d+0.15,d+0.7)),0.95,1,{look:-5}); } }
  s+=`</g><rect x="336" y="32" width="708" height="544" rx="28" fill="none" stroke="#3A3742" stroke-width="3"/>`;
  if(t>=d) for(let i=0;i<9;i++){ const q=((t-d)*0.8+hsh(i))%1; s+=`<path d="M${350+i*84},${584+q*q*90} q7,11 0,17 q-7,-6 0,-17Z" fill="#7FD0E4" stroke="${OL}" stroke-width="2" opacity="${1-q}"/>`; }
  s+=`</g>`; if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
const tagUpS=(x,y,txt,k)=>k<=0.01?'':`<g transform="translate(${x},${y}) scale(${k})"><path d="M-12,-20 L0,-44 L12,-20Z" fill="#E5383B" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="-60" y="-22" width="120" height="56" rx="14" fill="#E5383B" stroke="${OL}" stroke-width="4"/><text y="17" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">${txt}</text></g>`;
// ================= TIP =================
function tipIcon(kind){ if(kind==='eye') return `<path d="M-36,0 Q0,-34 36,0 Q0,34 -36,0Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><circle r="12" fill="#FFE14D"/>`;
  if(kind==='far') return `<path d="M-40,28 L-10,28 L-10,6 L10,6 L10,-16 L38,-16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-30,2 L-2,-28 m-18,0 l18,0 l0,18" stroke="#FFE14D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(kind==='nojump') return `<path d="M-36,24 q12,-12 24,0 t24,0 t24,0" stroke="#FFE14D" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-10" cy="-26" r="9" fill="#fff"/><path d="M-6,-14 L10,2 M-4,-12 L18,-16" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-34,-36 L34,34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  return `<circle r="25" fill="none" stroke="#fff" stroke-width="16"/><path d="M-25,0 l0,0.1 M25,0 l0,0.1 M0,-25 l0.1,0 M0,25 l0.1,0" stroke="#E5383B" stroke-width="17"/><circle r="33" fill="none" stroke="#FFE14D" stroke-width="4"/>`; }
function tip(t){ let over=''; const q=CLIP('m3').start, p0=P_('m3.0'), p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), p4=P_('m3.4'), e=PE('m3.4'); const w=TL.caps.flatMap(c=>c.words); const cl=(w.find(x=>x[0]==='call'&&x[1]>=p4)||[0,p4+1])[1];
  over+=badge(710,42,t<p2-0.05?'SEA RULES':'SOMEONE FALLS IN?',{sc:popS(t,t<p2-0.05?q-0.1:p2-0.05),fs:30,bg:'#F6C945'});
  const tile=(x,y,ts,te,ic,l1,small,bgc)=>{ if(t<ts) return ''; const hl=t<te; const k=popS(t,ts)*(hl?1.015+0.01*Math.sin(T*6):1);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-56" width="660" height="112" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-262,0) scale(1.05)">${tipIcon(ic)}</g><text x="46" y="${small?-4:11}" text-anchor="middle" font-size="29" font-weight="800" fill="#fff">${l1}</text>${small?`<text x="46" y="29" text-anchor="middle" font-size="${small[0]==='+'?28:21}" font-weight="${small[0]==='+'?900:700}" fill="${small[0]==='+'?'#FFE14D':'#fff'}">${small}</text>`:''}</g>`; };
  over+=tile(705,146,p0,p1,'eye','NEVER TURN YOUR BACK','the sea does not say hello first','#3E6FC0')+tile(705,268,p1,p2,'far','FAR FROM WET ROCKS','wet rock = the waves come here','#2F9A6B')+tile(705,390,p3,p4,'nojump','DO NOT JUMP IN','one person in trouble is enough','#C8453A')+tile(705,512,p4,e+0.3,'ring','THROW SOMETHING THAT FLOATS',t<cl-0.05?null:'+ CALL FOR HELP','#8E5BC2');
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), H3=CLIP('h3'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=H3.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); bgL=skyBg(); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.05) over+=badge(186,430,'BAD IDEA',{sc:popS(t,fz+0.08),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); bgL=skyBg(); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), c=P_('m5.0'), d=P_('m1.2'), e=PE('m5.0');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#0B1A26" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v-0.1&&t<d-0.05){ o.armR=[120,-10]; o.handR='point'; o.emo='curious'; }
    if(t>=d-0.05&&t<c-0.05){ o.emo='serious'; o.armR=[70,50]; o.handR='remote'; o.wink=t>PE('m1.2')+0.02; }
    if(t>=c-0.05&&t<e+0.3){ o.emo='serious'; o.armR=[120,-10]; o.handR='point'; }
    if(t>=e+0.4){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote';o.emo='neutral'}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,k.s2+0.45,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); bgL=skyBg(); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over+=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); bgL=skyBg(); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=goodT().n2) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const b1=P_('m2.1'), c1=P_('m2.2'), d1=P_('m2.3'), d1e=PE('m2.3');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t<b1-0.1){ f.emo=t<PE('m2.0')?'neutral':'happy'; f.handR='thumb'; f.armR=[30,120]; f.smile=true; }
    else if(t<c1-0.1){ f.emo='serious'; f.armR=[120,-10]; f.handR='point'; }
    else if(t<d1-0.1){ f.emo='curious'; }
    else { f.emo='neutral'; f.wink=t>d1e+0.25&&t<d1e+0.95; f.smile=t>d1e+0.1; }
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); bgL=skyBg(); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`; bgL+=`<rect width="1080" height="608" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.0')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">One more photo can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB4E5"/><stop offset=".55" stop-color="#BFE6F5"/><stop offset="1" stop-color="#FBEFD2"/></linearGradient>
<linearGradient id="farSeaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FB0C6"/><stop offset=".5" stop-color="#2B8FAB"/><stop offset="1" stop-color="#17667F"/></linearGradient>
<linearGradient id="frontSeaG" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#2E9DB4"/><stop offset=".16" stop-color="#1B7690"/><stop offset=".5" stop-color="#0D4560"/></linearGradient>
<linearGradient id="waveG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE0D2"/><stop offset=".25" stop-color="#38B0B8"/><stop offset=".6" stop-color="#1A7D97"/><stop offset="1" stop-color="#0D4B66"/></linearGradient>
<linearGradient id="fwaveG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CEBDA"/><stop offset=".4" stop-color="#2FA7B8"/><stop offset="1" stop-color="#0D4B66"/></linearGradient>
<linearGradient id="rockG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C929C"/><stop offset=".3" stop-color="#69717E"/><stop offset="1" stop-color="#3D4552"/></linearGradient>
<linearGradient id="punchG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7C7D4"/><stop offset="1" stop-color="#7CC9DC"/></linearGradient>
<linearGradient id="wetG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1E2A38" stop-opacity="0"/><stop offset=".45" stop-color="#1E2A38" stop-opacity=".42"/><stop offset="1" stop-color="#1E2A38" stop-opacity=".5"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU TURN YOUR BACK</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">ON THE SEA FOR A SELFIE?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
