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
// ---------- ep36: reaching too far on a ladder (BALANCE DOT + plumb line, house front at dusk, GRAVITY EXPRESS delivery app) ----------
const HERO={skin:'#E9B892',hair:'#4A2A1C',top:'#F0A63A',pants:'#34406A',shoe:'#5A3A2E',hairStyle:'full'};
const FRND={skin:'#C98D63',hair:'#2B1D18',top:'#C2507A',pants:'#3B3F5C',shoe:'#F4F1EC',hairStyle:'wavy'};
const HS=0.86, LW=50, HOOK=[170,-593], GUT=-664;       // hero scale, half ladder width, the last hook, gutter line
const U=162;                                           // world units per metre (hero = 1.75 m)
const BULB=['#FF5A5A','#FFD84D','#5CE08A','#5EC8FF','#FF8AD8'];
function kt(){ if(KT.ok) return KT; Object.assign(KT,{ok:1,
  n10:P_('n1.0'),n11:P_('n1.1'),n11e:PE('n1.1'),n12:P_('n1.2'),n12e:PE('n1.2'),n13:P_('n1.3'),n13e:PE('n1.3'),h10:P_('h1.0'),h10e:PE('h1.0'),h11:P_('h1.1'),h11e:PE('h1.1'),
  n20:P_('n2.0'),n20e:PE('n2.0'),n21:P_('n2.1'),n21e:PE('n2.1'),n22:P_('n2.2'),n22e:PE('n2.2'),h20:P_('h2.0'),h20e:PE('h2.0'),h21:P_('h2.1'),h21e:PE('h2.1'),
  n30:P_('n3.0'),n30e:PE('n3.0'),n31:P_('n3.1'),n31e:PE('n3.1')});
  KT.slip=KT.h20e+0.3; KT.fz=KT.n31e+0.4; return KT; }
// ================= SKY =================
function skyBg(){ let s=`<rect width="1080" height="608" fill="url(#duskSky)"/>`;
  for(let i=0;i<46;i++){ const x=hsh(i)*1080, y=hsh(i+60)*330, tw=0.45+0.4*Math.sin(T*2+i*2.1); s+=`<circle cx="${x}" cy="${y}" r="${1+hsh(i+9)*1.6}" fill="#FFF6DA" opacity="${tw*(1-y/420)}"/>`; }
  const mx=905-CAM.x*0.04, my=92-(CAM.y+350)*0.1; s+=`<circle cx="${mx}" cy="${my}" r="74" fill="#FFF3CF" opacity=".12"/><circle cx="${mx}" cy="${my}" r="38" fill="#FFF3CF"/><circle cx="${mx-11}" cy="${my-8}" r="7" fill="#EADDB2"/><circle cx="${mx+12}" cy="${my+10}" r="5" fill="#EADDB2"/>`;
  for(let i=0;i<4;i++){ const x=((hsh(i+3)*1400+T*9-CAM.x*0.1)%1400+1400)%1400-160; s+=cloud(x,90+hsh(i+7)*130,0.6+hsh(i)*0.5,'#8A6C9C',0.4); }
  const hill=(k,y0,col,amp)=>{ let d=`M-10,620 `; for(let i=0;i<=24;i++){ const x=i*46-10; const wx=x+CAM.x*k*CAM.s; d+=`L${x},${(y0+Math.sin(wx*0.006+k*9)*amp+Math.sin(wx*0.017)*amp*0.35-(CAM.y+350)*k*CAM.s).toFixed(1)} `; } return `<path d="${d}L1100,620Z" fill="${col}"/>`; };
  s+=hill(0.12,430,'#7C6A9A',34)+hill(0.25,490,'#5F5788',26);
  return s; }
// ================= LIGHT BULBS =================
function bulb(x,y,i,on){ const c=BULB[((i%5)+5)%5]; const tw=on>0?on*(0.75+0.25*Math.sin(T*5+i*1.7)):0;
  return (tw>0.02?`<circle cx="${x}" cy="${y+7}" r="20" fill="${c}" opacity="${0.28*tw}"/>`:'')+`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="#2A4A3A"/><ellipse cx="${x}" cy="${y+8}" rx="5.5" ry="8" fill="${lc('#5A5F72',c,0.25+0.75*tw)}" stroke="${OL}" stroke-width="1.8"/>`+(tw>0.3?`<circle cx="${x-1.5}" cy="${y+5}" r="1.8" fill="#fff" opacity=".9"/>`:''); }
function swag(a,b,sag,i0,n,lit){ const c=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag*2]; const q=u=>[(1-u)*(1-u)*a[0]+2*u*(1-u)*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*c[1]+u*u*b[1]];
  let s=`<path d="M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}" stroke="#20382C" stroke-width="3.5" fill="none"/>`; for(let k=0;k<n;k++){ const p=q((k+0.5)/n); s+=bulb(p[0],p[1],i0+k,lit?lit(p[0]):0); } return s; }
// ================= HOUSE =================
function win(x,y,w,h,o={}){ let s=`<rect x="${x-9}" y="${y-9}" width="${w+18}" height="${h+18}" rx="4" fill="#F1ECE2" stroke="${OL}" stroke-width="3"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#warmWin)"/>`;
  s+=o.in||''; s+=`<path d="M${x},${y} L${x+w*0.22},${y} Q${x+w*0.16},${y+h*0.6} ${x},${y+h*0.8}Z M${x+w},${y} L${x+w*0.78},${y} Q${x+w*0.84},${y+h*0.6} ${x+w},${y+h*0.8}Z" fill="${o.cur||'#B8484A'}" opacity=".85"/>`;
  s+=`<path d="M${x+w/2},${y} l0,${h} M${x},${y+h*0.5} l${w},0" stroke="#F1ECE2" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${OL}" stroke-width="2.5"/>`;
  s+=`<rect x="${x-16}" y="${y+h+8}" width="${w+32}" height="10" rx="4" fill="#F1ECE2" stroke="${OL}" stroke-width="2.5"/><path d="M${x-16},${y+h+8} q${w*0.3},-11 ${w*0.55},-3 q${w*0.3},-8 ${w*0.45+32},3Z" fill="#F4F8FF"/>`; return s; }
function catIn(x,y,look){ const tl=Math.sin(T*1.8)*8; return `<g transform="translate(${x},${y})"><path d="M20,0 q26,-6 ${20+tl},-34" stroke="#26202E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-20,0 Q-24,-34 0,-38 Q24,-34 20,0Z" fill="#26202E"/><circle cx="0" cy="-48" r="17" fill="#26202E"/><path d="M-15,-56 l-2,-18 l13,9Z M15,-56 l2,-18 l-13,9Z" fill="#26202E"/><ellipse cx="-6" cy="-49" rx="4.2" ry="${blinkAt(T,4)?0.6:5}" fill="#C8F06A"/><ellipse cx="7" cy="-49" rx="4.2" ry="${blinkAt(T,4)?0.6:5}" fill="#C8F06A"/><circle cx="${-6+look}" cy="-49" r="1.8" fill="#141218"/><circle cx="${7+look}" cy="-49" r="1.8" fill="#141218"/></g>`; }
function house(lit,o={}){ let s='';
  // wall with boards
  s+=`<rect x="-520" y="-640" width="790" height="622" fill="url(#wallG)" stroke="${OL}" stroke-width="4"/>`;
  for(let y=-612;y<-20;y+=24) s+=`<path d="M-518,${y} L268,${y}" stroke="#2E4152" stroke-width="2" opacity=".35"/><path d="M-518,${y+2.5} L268,${y+2.5}" stroke="#fff" stroke-width="1.2" opacity=".10"/>`;
  s+=`<rect x="-520" y="-640" width="18" height="622" fill="#F1ECE2" stroke="${OL}" stroke-width="3"/><rect x="252" y="-640" width="18" height="622" fill="#F1ECE2" stroke="${OL}" stroke-width="3"/><rect x="-520" y="-46" width="790" height="28" fill="#6A6672" stroke="${OL}" stroke-width="3"/>`;
  for(let x=-500;x<260;x+=46) s+=`<path d="M${x},-46 l0,28" stroke="${OL}" stroke-width="1.6" opacity=".4"/>`;
  // roof with snow
  s+=`<path d="M-560,${GUT} L-440,-900 L190,-900 L310,${GUT}Z" fill="#4A3B4C" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  let d=`M-552,${GUT+3} L-436,-906 Q-120,-918 186,-906 L302,${GUT+3} `; for(let i=0;i<=14;i++){ const x=302-i*61; d+=`Q${x-15},${GUT-26-hsh(i)*20} ${x-30.5},${GUT-12-hsh(i+3)*16} Q${x-46},${GUT+4} ${x-61},${GUT-4} `; }
  s+=`<path d="${d}Z" fill="#E9F0FB" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M-420,-880 Q-100,-894 160,-882" stroke="#fff" stroke-width="10" opacity=".8" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<16;i++){ const x=-500+hsh(i+2)*760, y=-880+hsh(i+31)*180; const tw=Math.max(0,Math.sin(T*2.4+i*2.6)); s+=`<path d="M${x-5},${y} l10,0 M${x},${y-5} l0,10" stroke="#fff" stroke-width="2" opacity="${tw}"/>`; }
  // chimney + smoke
  s+=`<rect x="-400" y="-980" width="60" height="100" fill="#8E4A3A" stroke="${OL}" stroke-width="3.5"/><rect x="-408" y="-992" width="76" height="16" fill="#E9F0FB" stroke="${OL}" stroke-width="3"/>`;
  for(let i=0;i<5;i++){ const p=((T*0.22+i/5)%1); s+=`<circle cx="${-370+p*60+Math.sin(T+i)*6}" cy="${-996-p*150}" r="${12+p*26}" fill="#CFC6DE" opacity="${0.45*(1-p)}"/>`; }
  // fascia + gutter
  s+=`<rect x="-540" y="-644" width="830" height="36" fill="#F1ECE2" stroke="${OL}" stroke-width="3"/><rect x="-552" y="${GUT}" width="854" height="20" rx="8" fill="#C9CFD8" stroke="${OL}" stroke-width="3"/><path d="M-546,${GUT+6} L296,${GUT+6}" stroke="#fff" stroke-width="3" opacity=".5"/>`;
  s+=`<path d="M262,${GUT+18} L262,-30" stroke="${OL}" stroke-width="15"/><path d="M262,${GUT+18} L262,-30" stroke="#C9CFD8" stroke-width="9"/>`;
  // windows
  s+=win(-420,-510,110,120,{cur:'#4F8A7A',in:`<rect x="-390" y="-450" width="50" height="60" fill="#8A5A3A" opacity=".45"/><circle cx="-365" cy="-476" r="16" fill="#FFF3C4" opacity=".6"/>`});
  s+=win(-230,-510,110,120,{cur:'#4F8A7A'});
  s+=win(128,-512,104,120,{cur:'#8E5BC2',in:catIn(181,-394,o.catLook||0)});
  // big ground window with a tree inside
  s+=win(-250,-300,150,190,{in:`<path d="M-175,-280 L-215,-130 L-135,-130Z" fill="#2F7A4E"/><circle cx="-186" cy="-190" r="5" fill="#FFD84D"/><circle cx="-164" cy="-168" r="5" fill="#FF5A5A"/><circle cx="-190" cy="-146" r="5" fill="#5EC8FF"/><path d="M-175,-296 l5,12 l12,1 l-9,8 l3,12 l-11,-7 l-11,7 l3,-12 l-9,-8 l12,-1Z" fill="#FFD84D"/>`});
  s+=win(128,-300,104,150,{cur:'#8E5BC2'});
  // door + wreath + lamp
  s+=`<rect x="-452" y="-268" width="116" height="250" rx="6" fill="#F1ECE2" stroke="${OL}" stroke-width="3"/><rect x="-440" y="-256" width="92" height="238" fill="#9C3B3B" stroke="${OL}" stroke-width="3"/><circle cx="-360" cy="-134" r="5" fill="#F6C945" stroke="${OL}" stroke-width="2"/><circle cx="-394" cy="-196" r="26" fill="none" stroke="${OL}" stroke-width="17"/><circle cx="-394" cy="-196" r="26" fill="none" stroke="#3F8A54" stroke-width="11"/><path d="M-394,-170 l-14,10 l4,-14 Z M-394,-170 l14,10 l-4,-14Z" fill="#E5383B" stroke="${OL}" stroke-width="2"/>`;
  s+=`<circle cx="-308" cy="-214" r="64" fill="#FFD98A" opacity=".22"/><rect x="-317" y="-232" width="18" height="30" rx="4" fill="#FFE9A8" stroke="${OL}" stroke-width="2.5"/><path d="M-322,-232 l14,-12 l14,12Z" fill="#2A2730" stroke="${OL}" stroke-width="2"/>`;
  // hung strings (all but the last one)
  const L_=[-500,-408,-316,-224,-132,-40,52]; for(let i=0;i<L_.length-1;i++) s+=swag([L_[i],-600],[L_[i+1],-600],15,i*4,4,lit);
  for(const x of [...L_,HOOK[0]]) s+=`<path d="M${x},-612 l0,10 q0,7 7,5" stroke="#2A2730" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return s; }
function neighbourHouse(){ let s=''; // the perfect neighbour: every light already works
  s+=`<rect x="620" y="-470" width="420" height="440" fill="#6A4F6E" stroke="${OL}" stroke-width="4"/><path d="M588,-470 L830,-680 L1072,-470Z" fill="#E9F0FB" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M640,-470 L830,-636 L1020,-470Z" fill="#7A5C7E" stroke="${OL}" stroke-width="3"/>`;
  s+=win(660,-410,90,100,{cur:'#C28A3A'})+win(880,-410,90,100,{cur:'#C28A3A'})+win(660,-220,100,130,{cur:'#C28A3A'});
  s+=swag([592,-466],[711,-466],12,0,5,()=>1)+swag([711,-466],[830,-466],12,5,5,()=>1)+swag([830,-466],[949,-466],12,10,5,()=>1)+swag([949,-466],[1068,-466],12,15,5,()=>1);
  s+=swag([596,-476],[830,-676],-6,3,9,()=>1)+swag([830,-676],[1064,-476],-6,7,9,()=>1);
  s+=`<path d="M830,-600 l9,20 l22,2 l-17,15 l6,22 l-20,-12 l-20,12 l6,-22 l-17,-15 l22,-2Z" fill="#FFE14D" stroke="${OL}" stroke-width="3"/><circle cx="830" cy="-570" r="50" fill="#FFE14D" opacity="${0.18+0.08*Math.sin(T*4)}"/>`;
  return s; }
function reindeer(x,y,on){ const c=on>0.5?'#FFE9A8':'#B9AFA6'; return `<g transform="translate(${x},${y})">${on>0.1?`<ellipse cx="0" cy="-80" rx="110" ry="90" fill="#FFD98A" opacity="${0.22*on}"/>`:''}<g stroke="${OL}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-40,0 L-34,-58 M-22,0 L-26,-58 M26,0 L24,-58 M42,0 L34,-58"/><path d="M-44,-70 Q0,-90 36,-70 L52,-124 M52,-124 L84,-118"/><path d="M50,-128 q-18,-26 -8,-48 M44,-150 l-18,-8 M56,-128 q10,-26 24,-40 M66,-148 l20,2"/></g><g stroke="${c}" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-40,0 L-34,-58 M-22,0 L-26,-58 M26,0 L24,-58 M42,0 L34,-58"/><path d="M-44,-70 Q0,-90 36,-70 L52,-124 M52,-124 L84,-118"/><path d="M50,-128 q-18,-26 -8,-48 M44,-150 l-18,-8 M56,-128 q10,-26 24,-40 M66,-148 l20,2"/></g><ellipse cx="-4" cy="-70" rx="44" ry="20" fill="${on>0.5?'#FFF3CF':'#A79C94'}" stroke="${OL}" stroke-width="3.5"/><circle cx="60" cy="-122" r="14" fill="${on>0.5?'#FFF3CF':'#A79C94'}" stroke="${OL}" stroke-width="3.5"/><circle cx="64" cy="-125" r="3" fill="${OL}"/><circle cx="86" cy="-117" r="7" fill="#FF4A4A" stroke="${OL}" stroke-width="2.5"/></g>`; }
function pine(x,y,h,k){ const sw=Math.sin(T*1.2+k)*2; let s=`<rect x="${x-9}" y="${y-30}" width="18" height="32" fill="#5A3A2E" stroke="${OL}" stroke-width="3"/>`; for(let i=0;i<4;i++){ const yy=y-24-i*h*0.2, w=h*(0.36-i*0.075); s+=`<path d="M${x-w+sw*i*0.4},${yy} L${x+sw*(i+1)},${yy-h*0.34} L${x+w+sw*i*0.4},${yy} Q${x},${yy+14} ${x-w+sw*i*0.4},${yy}Z" fill="${['#24513F','#2A5E49','#306B53','#37785D'][i]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M${x-w*0.5+sw*i*0.5},${yy-h*0.14} L${x+sw*(i+1)},${yy-h*0.33} L${x+w*0.42+sw*i*0.5},${yy-h*0.15} Q${x+w*0.1},${yy-h*0.2} ${x},${yy-h*0.13} Q${x-w*0.2},${yy-h*0.2} ${x-w*0.5+sw*i*0.5},${yy-h*0.14}Z" fill="#E9F0FB" opacity=".92"/>`; } return s; }
function ground(){ let s=`<path d="M-2000,-34 Q-1200,-52 -540,-32 L300,-32 Q700,-48 2000,-34 L2000,900 L-2000,900Z" fill="url(#snowG)" stroke="${OL}" stroke-width="3"/>`;
  // cleared stone terrace along the wall
  s+=`<path d="M-520,-18 L270,-18 L322,24 L-566,24Z" fill="#8F8A9C" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
  for(let x=-480;x<270;x+=62) s+=`<path d="M${x},-18 L${x+(x+120)*0.07},24" stroke="${OL}" stroke-width="1.6" opacity=".35"/>`; s+=`<path d="M-542,2 L295,2" stroke="${OL}" stroke-width="1.6" opacity=".35"/>`;
  s+=`<path d="M-566,24 L322,24 L322,34 L-566,34Z" fill="#6A6678" stroke="${OL}" stroke-width="2.5"/>`;
  for(let i=0;i<26;i++){ const x=-1200+hsh(i+5)*2800, y=50+hsh(i+14)*120; s+=`<ellipse cx="${x}" cy="${y}" rx="${18+hsh(i)*30}" ry="4" fill="#A9B6DA" opacity=".45"/>`; }
  return s; }
function snow(){ let s=''; for(let i=0;i<60;i++){ const sp=34+hsh(i)*40, x=-700+hsh(i+4)*1900+Math.sin(T*0.8+i)*20, y=-800+((hsh(i+8)*860+T*sp)%860); s+=`<circle cx="${x}" cy="${y}" r="${1.8+hsh(i+1)*2.6}" fill="#fff" opacity=".8"/>`; } return s; }
// ================= LADDER =================
function ladder(x,hl){ let s=''; const top=-706;
  for(let y=-40;y>top+10;y-=40) s+=`<path d="M${x-LW},${y} L${x+LW},${y}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M${x-LW},${y} L${x+LW},${y}" stroke="#DDE3EA" stroke-width="7" stroke-linecap="round"/><path d="M${x-LW+8},${y-1.5} L${x+LW-8},${y-1.5}" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  for(const sd of [-1,1]){ const xx=x+sd*LW; s+=`<path d="M${xx},-4 L${xx},${top}" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="M${xx},-4 L${xx},${top}" stroke="#B9C2CE" stroke-width="10.5" stroke-linecap="round"/><path d="M${xx-2.5},-10 L${xx-2.5},${top+4}" stroke="#fff" stroke-width="2.5" opacity=".65"/><rect x="${xx-13}" y="-14" width="26" height="15" rx="5" fill="#E5633B" stroke="${OL}" stroke-width="3"/>`; }
  return s; }
// ================= HERO ON THE LADDER =================
const rot=(x,y,a)=>{const r=a*Math.PI/180;return [x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]};
const L2W=(o,lx,ly)=>{const q=rot(lx*HS,ly*HS,o.lean||0);return [o.x+q[0],o.y+q[1]]};
const W2L=(o,wx,wy)=>{const q=rot(wx-o.x,wy-o.y,-(o.lean||0));return [q[0]/HS,q[1]/HS]};
const tiltP=(p,phi,px)=>{const q=rot(p[0]-px,p[1],phi);return [q[0]+px,q[1]]};
const A1=52,A2=50;
function backMid(o={}){ // seen from behind: hood, seam, belt
  let s=`<path d="M0,-150 L0,-84" stroke="${OL}" stroke-width="2.5" opacity=".45"/><path d="M-40,-178 Q0,-160 40,-178 Q42,-132 0,-120 Q-42,-132 -40,-178Z" fill="#D98A22" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-26,-164 Q0,-150 26,-164" stroke="${OL}" stroke-width="2.5" fill="none" opacity=".5"/>`;
  s+=`<rect x="-49" y="-84" width="98" height="15" rx="4" fill="#6A3F28" stroke="${OL}" stroke-width="3"/><rect x="-9" y="-88" width="18" height="23" rx="4" fill="#F6C945" stroke="${OL}" stroke-width="3"/>`;
  return s; }
function climber(p){ // p: {lx, fy, th, hR:[wx,wy], hL:[wx,wy], fL:[..], fR:[..], face...}
  const o=heroO(Object.assign({x:p.lx+8.5*(p.sx==null?1:p.sx),y:p.fy+4,s:HS,lean:p.th,al1:A1,al2:A2,seed:1},p.o||{}));
  const shR=44, shL=-44;
  const r=W2L(o,...p.hR), l=W2L(o,...p.hL);
  o.armR=ik(shR,-158,r[0],r[1],A1,A2,p.bR==null?-1:p.bR); o.armL=ik(shL,-158,l[0],l[1],A1,A2,p.bL==null?1:p.bL);
  const fl=W2L(o,...p.fL), fr=W2L(o,...p.fR); o.legsSvg=legsSvg(fl,fr,HERO,{rotL:p.rL||0});
  o.mid=backMid(); if(!o.tilt) o.tilt=-p.th*0.55;
  const hp=(a,left)=>{ const R=Math.PI/180,sx=left?-44:44; const ex=sx+Math.sin(a[0]*R)*A1, ey=-158+Math.cos(a[0]*R)*A1; return L2W(o,ex+Math.sin((a[0]+a[1])*R)*A2,ey+Math.cos((a[0]+a[1])*R)*A2); };
  return {svg:person(o,HERO),o,hand:hp(o.armR,false),handL:hp(o.armL,true),com:L2W(o,0,-84),headP:L2W(o,0,-236)}; }
function thetaBad(t){ const k=kt(); return kval(t,[[0,13],[1.2,16],[k.n12+0.1,14],[k.n12e,26],[k.n13+0.35,26.5],[k.h10-0.1,9],[k.h11,10],[k.h11+0.8,16],[k.n20+1.3,17],[k.n20e,21],[k.n21-0.05,21],[k.n21e-0.1,26],[k.n22-0.05,26],[k.n22e,34],[k.h20,36.5],[k.slip,36.5],[k.n30,39],[k.fz,41]])+Math.sin(T*2.6)*0.7; }
function phiBad(t){ const k=kt(); if(t<k.slip) return 0; return kval(t,[[k.slip,0],[k.slip+0.35,2.4],[k.slip+0.8,1.3],[k.n30,2.2],[k.n30e,4.2],[k.n31,5],[k.fz,9]])+Math.sin(T*9)*0.18*L(t,k.slip,k.slip+0.3); }
function heroBad(t){ const k=kt(); const th=thetaBad(t), fy=-440; const p={lx:0,fy,th,o:{face:'neutral',lookX:4,lookY:-2}};
  p.fR=[24,fy]; const lk=sm((th-17)/15); p.fL=[mix(-22,-46,lk),mix(fy,fy-42,lk)+Math.sin(T*4)*2*lk]; p.rL=-25*lk;
  // right hand: holds the end of the string and stretches toward the hook
  const reach=kval(t,[[0,0.3],[k.n12+0.1,0.32],[k.n12e,0.72],[k.n13+0.35,0.72],[k.h10-0.1,0.15],[k.h11,0.2],[k.h11+0.7,0.5],[k.n20+1.3,0.52],[k.n20e,0.66],[k.n21,0.66],[k.n21e-0.1,0.82],[k.n22,0.82],[k.n22e,0.95],[k.h20,1]]); const rest=[98+Math.sin(T*2)*3,-604]; p.hR=[mix(rest[0],HOOK[0],reach),mix(rest[1],HOOK[1],reach)];
  // left hand: on the rail, slides, lets go
  const go=E(t,k.n22-0.05,k.n22+0.35); const wave=Math.sin(T*9)*8*L(t,k.slip,k.slip+0.2);
  p.hL=[mix(-LW,-64,go),mix(mix(-548,-512,lk),-640,go)+wave];
  if(t<k.n20) p.bL=-1; if(go>0.2) p.bL=1; else p.bL=-1;
  const f=p.o;
  if(t<k.n12){ f.face='suspicious'; f.lookX=6; f.lookY=-2; }
  if(t>=k.n12&&t<k.n13+0.3){ f.face='yell'; f.lookX=6; f.lookY=-2; f.mouth=0.02; f.sweat=1; }
  if(t>=k.n13+0.3&&t<k.h10-0.1){ f.face='shock'; f.lookX=-2; f.lookY=8; f.sweat=1; }
  if(t>=k.h10-0.1&&t<k.h11e+0.2){ f.face='grin'; f.lookX=6; f.lookY=-2; }
  if(t>=k.h11e+0.2&&t<k.n21){ f.face='suspicious'; f.lookX=7; f.lookY=-2; }
  if(t>=k.n21&&t<k.h20-0.05){ f.face='yell'; f.lookX=7; f.lookY=-2; f.shake=0.25; f.sweat=1; f.mouth=0.02; }
  if(t>=k.h20-0.05&&t<k.slip){ f.face='grin'; f.lookX=4; f.lookY=-2; }
  const let_=E(t,k.slip+0.15,k.slip+0.5);      // the ladder moves: hand leaves the hook
  if(t>=k.slip){ f.face='shock'; f.lookX=0; f.lookY=9; f.sweat=1; p.hR=[mix(HOOK[0],196,let_),mix(HOOK[1],-640,let_)-wave]; p.bR=1; }
  if(t>=k.n30){ f.face='panic'; f.lookX=-3; f.lookY=8; }
  const c=climber(p); c.phi=phiBad(t); return c; }
// ================= FRIEND =================
function friendIdle(t,mood){ const o={x:300,y:24,s:HS,seed:3,face:'bored',lookX:2,lookY:7,blink:blinkAt(T,3),mouth:0,armL:aL(-62,-74),armR:aR(36,-114,-1)};
  if(mood==='look'){ o.face='suspicious'; o.lookX=-6; o.lookY=-6; o.tilt=-5; }
  if(mood==='panic'){ o.face='shock'; o.lookX=-6; o.lookY=-6; o.armL=aL(-66,-246,-1); o.armR=aR(66,-246,1); o.blink=0; }
  else { o.holdR=(hx,hy)=>phoneP(hx+2,hy-14,8,true)+handOver(hx,hy,FRND.skin); o.holdL=(hx,hy)=>mug(hx,hy)+handOver(hx,hy,FRND.skin); }
  o.mid=coat(); return person(o,FRND); }
const coat=()=>`<path d="M0,-156 L0,-62" stroke="${OL}" stroke-width="3" opacity=".6"/><path d="M-48,-140 L48,-140 M-48,-110 L48,-110 M-48,-84 L48,-84" stroke="${OL}" stroke-width="2.5" opacity=".35"/><path d="M-38,-170 Q0,-146 38,-170" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-38,-170 Q0,-146 38,-170" stroke="#F4E3B8" stroke-width="15" fill="none" stroke-linecap="round"/>`;
const mug=(x,y)=>`<g transform="translate(${x},${y-8})"><rect x="-12" y="-16" width="24" height="26" rx="5" fill="#E5383B" stroke="${OL}" stroke-width="3"/><path d="M-5,-20 q-6,-10 0,-18 M5,-20 q6,-10 0,-18" stroke="#fff" stroke-width="3" fill="none" opacity="${0.45+0.25*Math.sin(T*4)}" stroke-linecap="round"/></g>`;
// ================= WORLD =================
function world(o){ const lit=o.lit||(()=>0); let s='';
  s+=pine(-760,-30,360,1)+pine(-640,-26,250,2)+neighbourHouse()+pine(500,-30,290,3)+pine(1140,-30,380,4);
  s+=`<g>`; for(let x=330;x<1500;x+=34) s+=`<path d="M${x},-34 L${x},-92 l11,-13 l11,13 L${x+22},-34Z" fill="#D8CFC4" stroke="${OL}" stroke-width="2.5"/>`; s+=`<rect x="326" y="-74" width="1200" height="9" fill="#D8CFC4" stroke="${OL}" stroke-width="2.5"/></g>`;
  s+=house(lit,o)+ground();
  s+=o.onWall||'';
  s+=reindeer(486,34,o.deer||0);
  s+=o.front||''; s+=snow(); return s; }
function strand(hand,lit){ const d=Math.hypot(hand[0]-52,hand[1]+600); return swag([52,-600],hand,clamp((150-d)/150,0.05,1)*44,24,5,lit); }
function lastLight(p,on,hung){ const a=Math.sin(T*(hung?3:5))*8; const c=lc('#8A8FA6','#FFD84D',on); return `<g transform="translate(${p[0]},${p[1]+(hung?2:6)}) rotate(${a})">${on>0.05?`<circle cx="0" cy="22" r="48" fill="#FFD84D" opacity="${0.35*on}"/>`:''}<rect x="-7" y="-4" width="14" height="12" rx="2" fill="#2A4A3A" stroke="${OL}" stroke-width="2.5"/><path d="M0,42 C-19,32 -17,8 -8,7 L8,7 C17,8 19,32 0,42Z" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M-7,14 q-5,8 -2,15" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/>${on>0.5?`<path d="M-9,21 q3.500,-5 7,0 M3,21 q3.500,-5 7,0 M-5,28 q5,5 10,0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:`<path d="M-9,20 l7,0 M3,20 l7,0 M-4,29 l8,0" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>`}</g>`; }
// balance dot + plumb line (drawn in the world, on top of everybody)
function balance(com,base,o={}){ const out=com[0]>base[1]; const c=out?'#FF3B3B':(com[0]>base[1]-14?'#FFB03A':'#3FE08A'); const r=15+Math.sin(T*6)*2; let s='';
  const k=o.k==null?1:o.k; if(k<=0.01) return '';
  if(o.part==='line') return `<g opacity="${k}"><rect x="${base[1]}" y="-900" width="120" height="902" fill="url(#redZone)"/><path d="M${base[1]},-900 L${base[1]},10" stroke="#fff" stroke-width="9" opacity=".75"/><path d="M${base[1]},-900 L${base[1]},10" stroke="#FF2B2B" stroke-width="6" stroke-dasharray="26 12" stroke-dashoffset="${-T*20}"/></g>`;
  s+=`<g opacity="${k}"><path d="M${base[0]},13 L${base[1]},13" stroke="#141218" stroke-width="15" stroke-linecap="round"/><path d="M${base[0]},13 L${base[1]},13" stroke="#3FE08A" stroke-width="9" stroke-linecap="round"/>`;
  s+=`<path d="M${com[0]},${com[1]} L${com[0]},13" stroke="#141218" stroke-width="8" opacity=".55"/><path d="M${com[0]},${com[1]} L${com[0]},13" stroke="${c}" stroke-width="4.5" stroke-dasharray="12 9"/><circle cx="${com[0]}" cy="13" r="9" fill="${c}" stroke="#141218" stroke-width="3.5"/>`;
  s+=`<circle cx="${com[0]}" cy="${com[1]}" r="${r+15+((T*30)%16)}" fill="none" stroke="${c}" stroke-width="4" opacity="${0.8*(1-((T*30)%16)/16)}"/><circle cx="${com[0]}" cy="${com[1]}" r="${r+7}" fill="${c}" opacity=".35"/><circle cx="${com[0]}" cy="${com[1]}" r="${r}" fill="${c}" stroke="#fff" stroke-width="4.5"/><circle cx="${com[0]-4}" cy="${com[1]-5}" r="4" fill="#fff"/></g>`; return s; }
// ================= WIDGETS =================
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="29" font-weight="800" fill="#2a2018">ONE LIGHT LEFT. YOU...</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+9}" font-size="23" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+9}" text-anchor="end" font-size="24" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+290*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"LEAN A LITTLE MORE",0.78,st.cross||0,0)+row(56,"MOVE THE LADDER",0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function gauge(x,y,k,v){ if(k<=0.01) return ''; const out=v>0.7; const px=clamp(v,0,1)*300-150; // v: 0 centre-left .. 0.7 red line .. 1
  let s=`<g transform="translate(${x},${y}) scale(${k})"><rect x="-176" y="-50" width="352" height="104" rx="18" fill="#141218" stroke="${out?'#FF3B3B':'#fff'}" stroke-width="${out?6:4}"/><text y="-18" text-anchor="middle" font-size="24" font-weight="900" fill="${out?'#FF6B6B':'#fff'}">${out?'BALANCE: GONE':'YOUR BALANCE'}</text>`;
  s+=`<rect x="-150" y="2" width="210" height="26" rx="13" fill="#2E8F5E"/><rect x="60" y="2" width="90" height="26" rx="13" fill="#B3272A"/><rect x="50" y="2" width="20" height="26" fill="#2E8F5E"/><path d="M60,-8 L60,38" stroke="#FF3B3B" stroke-width="6"/><circle cx="${px}" cy="15" r="15" fill="${out?'#FF3B3B':'#3FE08A'}" stroke="#fff" stroke-width="4"/>`;
  return s+`</g>`; }
function footCam(x,y,k,phi){ if(k<=0.01) return ''; const up=Math.sin(phi*Math.PI/180)*100; const cm=Math.max(0,up/U*100);
  let s=`<g transform="translate(${x},${y}) scale(${k})"><g clip-path="url(#footC)"><circle r="112" fill="#5A7387"/>`; for(let i=-4;i<3;i++) s+=`<path d="M-120,${i*26} l240,0" stroke="#2E4152" stroke-width="2" opacity=".4"/>`;
  s+=`<rect x="-120" y="44" width="240" height="90" fill="#8F8A9C" stroke="${OL}" stroke-width="4"/><path d="M-60,44 l-16,80 M30,44 l10,80" stroke="${OL}" stroke-width="2" opacity=".4"/>`;
  const dy=-up*4.2; s+=`<ellipse cx="0" cy="56" rx="${40-up}" ry="8" fill="#2a2330" opacity=".4"/><g transform="translate(0,${dy}) rotate(${phi})"><rect x="-17" y="-220" width="34" height="254" fill="#B9C2CE" stroke="${OL}" stroke-width="5"/><rect x="-11" y="-220" width="6" height="250" fill="#fff" opacity=".6"/><rect x="-30" y="24" width="60" height="30" rx="9" fill="#E5633B" stroke="${OL}" stroke-width="5"/></g>`;
  s+=`</g><circle r="112" fill="none" stroke="#fff" stroke-width="8"/><circle r="117" fill="none" stroke="#141218" stroke-width="4"/>`;
  s+=`<g transform="translate(0,104)"><rect x="-92" y="-22" width="184" height="46" rx="14" fill="#E5383B" stroke="#fff" stroke-width="4"/><text y="10" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">${cm.toFixed(0)} CM UP</text></g></g>`; return s; }
// ================= BAD PATH =================
const cF=[0.765,100,-372], cP=[1.16,76,-540], cQ=[1.30,94,-546], cW=[0.765,116,-372];
function badPath(t){ const k=kt(); let over='', shake=0; const h=heroBad(t);
  const tip_=g(`rotate(${h.phi},${LW},0)`,ladder(0)), hs=g(`rotate(${h.phi},${LW},0)`,h.svg);
  const hooked=t>=k.h20; const flash=hooked&&t<k.h20+0.5?(Math.sin(t*50)>0?1:0.2):0;
  const end=hooked?[HOOK[0],HOOK[1]]:h.hand;
  const com=tiltP(h.com,h.phi,LW);
  const friend=friendIdle(t,t>=k.slip+0.35?'panic':(t>=k.h11&&t<k.n20+1.2)||t>=k.n21?'look':'idle');
  const panel=world({catLook:t>k.h10?-2:0,onWall:friend+tip_+balance(com,[-LW,LW],{part:'line'})+strand(end,()=>flash)+(t>=k.slip?lastLight(end,0,true)+hs:hs+lastLight(end,flash,false))+balance(com,[-LW,LW]),deer:0});
  const cv=camK(t,[[k.n11e+0.1,cF],[k.n12e,[0.88,90,-418]],[k.h10-0.2,[0.90,90,-424]],[k.h10+0.6,cP],[k.n20,cP],[k.h20,cQ],[k.h20e,cQ],[k.slip+0.45,cW],[k.fz,[0.79,122,-364]]]);
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  // ---- overlays ----
  const gv=clamp((com[0]+30)/(LW+30)*0.7,0.05,0.97);
  over+=gauge(884,74,0.95*popS(t,k.n11-0.1),gv);
  if(t<k.n12){ const q=popS(t,0.12,0.25)*(1-A(t,k.n12-0.3,k.n12)); over+=sideLbl(SX(com[0])+46,SY(com[1]),t<k.n11?'THIS DOT':'YOUR BALANCE',q,'#3FE08A','#14301f',true); }
  if(t>=k.n12&&t<k.h10+0.2){ const q=popS(t,k.n12+0.25)*(1-A(t,k.h10-0.1,k.h10+0.2)); over+=sideLbl(SX(LW)+20,SY(-340),'DO NOT CROSS',q,'#E5383B','#fff',true); }
  // the goal: the gap between the hand and the hook
  if(t>=k.h10&&t<k.h20){ const a=[SX(h.hand[0]),SY(h.hand[1])], b=[SX(HOOK[0]),SY(HOOK[1])]; const gap=Math.hypot(HOOK[0]-h.hand[0],HOOK[1]-h.hand[1])/U*100; const q=popS(t,k.h10+0.2);
    over+=`<circle cx="${b[0]+4}" cy="${b[1]}" r="${20+3*Math.sin(T*7)}" fill="none" stroke="#FFE14D" stroke-width="5" opacity="${q}"/>`; over+=tagUp(b[0]+92,b[1]-12,'ONLY '+Math.max(1,Math.round(gap))+' CM!','',q*(1-A(t,k.n21-0.15,k.n21)),'#FFE14D','#2a2018',4); }
  over+=poll(262,112,0.5*popS(t,k.h11+0.1)*(1-A(t,k.n20+1.4,k.n20+1.7)),{fill:A(t,k.h11+0.2,k.n20+0.2)});
  if(t>=k.n20+1.5&&t<k.h20){ over+=tag2(SX(236),SY(-440),'I HAVE 9 LIVES.','YOU?',popS(t,k.n20+1.75),'#26202E','#C8F06A',2,false); }
  if(t>=k.n21+0.1&&t<k.h20+0.1){ over+=tag2(SX(HOOK[0])+52,SY(HOOK[1])+14,"I'M THE LAST LIGHT.","I DON'T EVEN WORK.",popS(t,k.n21+0.05)*(t>k.h20?1-L(t,k.h20,k.h20+0.1):1),'#fff','#2a2018',-3,false); }
  const cross=k.n22+0.42; if(t>=cross&&t<cross+0.3) over+=`<rect width="1080" height="608" fill="#FF2B2B" opacity="${0.35*(1-L(t,cross,cross+0.3))}"/>`;
  if(t>=k.h20&&t<k.slip+0.1) over+=starburst(SX(HOOK[0])+80,SY(HOOK[1])-40,popS(t,k.h20,0.2)*(1-A(t,k.slip-0.05,k.slip+0.1)),'CLICK!','#FFE14D','#2a2018',32);
  over+=footCam(150,418,popS(t,k.slip+0.2),h.phi);
  if(t>=k.n30){ over+=`<g transform="translate(40,44) scale(${popS(t,k.n30+0.1)})"><rect width="366" height="104" rx="16" fill="#141218" stroke="#fff" stroke-width="4"/><text x="20" y="42" font-size="25" font-weight="900" fill="#3FE08A">TIME SAVED: 30 s</text><text x="20" y="82" font-size="25" font-weight="900" fill="#FF6B6B">WAY DOWN: 0.7 s</text></g>`; }
  if(t>=k.n31) over+=tagUp(SX(520),SY(-160),'WE CAN FLY.',"YOU CAN'T.",popS(t,k.n31+0.15),'#FFF3CF','#2a2018',4);
  if(t>=k.slip) shake=1.2;
  return {panel,over,shake}; }
// ================= PAUSE =================
function beltIcon(x,y,sc,legs,walk){ let s=`<g transform="translate(${x},${y}) scale(${sc})">`;
  if(legs>0.01){ for(const [i,lx] of [[0,-24],[1,24]]){ const sw=Math.sin(walk*Math.PI*2+i*Math.PI)*12; s+=`<path d="M${lx},14 L${lx+sw},${14+32*legs}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><ellipse cx="${lx+sw+6}" cy="${16+32*legs}" rx="12" ry="6" fill="#fff"/>`; }
    s+=`<g opacity="${legs}"><path d="M66,0 L84,14" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="66" y="16" width="44" height="32" rx="6" fill="#C2507A" stroke="#fff" stroke-width="4"/><path d="M78,16 q10,-14 20,0" stroke="#fff" stroke-width="4" fill="none"/></g>`; }
  s+=`<rect x="-70" y="-15" width="140" height="30" rx="9" fill="#8A5234" stroke="#fff" stroke-width="4"/><rect x="-20" y="-22" width="40" height="44" rx="8" fill="#F6C945" stroke="#fff" stroke-width="4"/><circle cx="-7" cy="-3" r="4" fill="#141218"/><circle cx="8" cy="-3" r="4" fill="#141218"/><path d="M-6,8 Q1,${legs>0.5?14:8} 8,8" stroke="#141218" stroke-width="3" fill="none" stroke-linecap="round"/>`; return s+`</g>`; }
function pauseDiagram(t){ const a=P_('m1.1'), d=P_('m1.2'), e=PE('m1.2'); let s=''; const fade=A(t,a-0.45,a-0.05)*(1-A(t,e+0.15,e+0.35));
  s+=`<g clip-path="url(#pdc)" opacity="${fade}"><rect x="360" y="88" width="700" height="462" rx="24" fill="#10213A" stroke="#fff" stroke-width="4"/>`;
  s+=badge(710,60,t<d-0.05?'BELT BETWEEN THE SIDES':'BELT: NOT HOME',{sc:popS(t,t<d-0.05?a-0.25:d-0.05),fs:26,bg:t<d-0.05?'#3FB27F':'#E5383B',fg:'#fff'});
  const cx=540, G=490; s+=`<path d="M380,${G} L1040,${G}" stroke="#7FD8FF" stroke-width="5"/>`;
  const zk=E(t,a+0.1,a+0.8); s+=`<rect x="${cx-92*zk}" y="112" width="${184*zk}" height="${G-114}" fill="#3FE08A" opacity="${0.22+0.06*Math.sin(T*5)}"/>`;
  for(let y=G-46;y>120;y-=52) s+=`<path d="M${cx-92},${y} L${cx+92},${y}" stroke="#fff" stroke-width="6" opacity=".55"/>`;
  for(const sd of [-1,1]){ const on=t>=P_('m1.1')+1.0; s+=`<path d="M${cx+sd*92},${G} L${cx+sd*92},112" stroke="${on&&t<d?'#3FE08A':'#fff'}" stroke-width="${on&&t<d?13:10}" stroke-linecap="round"/>`; }
  // small neighbour house
  s+=`<g transform="translate(930,${G})"><rect x="-74" y="-120" width="148" height="120" fill="#7A5C7E" stroke="#fff" stroke-width="4"/><path d="M-92,-118 L0,-196 L92,-118Z" fill="#E9F0FB" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect x="-18" y="-66" width="40" height="66" fill="#9C3B3B" stroke="#fff" stroke-width="3"/><rect x="-60" y="-96" width="32" height="32" fill="#FFE9A8" stroke="#fff" stroke-width="3"/><rect x="34" y="-96" width="32" height="32" fill="#FFE9A8" stroke="#fff" stroke-width="3"/></g>`;
  for(let x=672;x<830;x+=26) s+=`<path d="M${x},${G} l0,-46 l9,-11 l9,11 l0,46Z" fill="#D8CFC4" stroke="#10213A" stroke-width="3"/>`;
  // the belt: at home in the green zone, then it walks out with a suitcase
  const go=E(t,d-0.05,d+1.0), bx=mix(cx,812,go), hop=-Math.abs(Math.sin((t-d)*9))*14*(go>0&&go<1?1:0); const by=t<d-0.05?268:mix(268,G-58,E(t,d-0.05,d+0.35))-Math.sin(Math.PI*clamp((bx-620)/200))*78+hop*0.4;
  const inn=popS(t,a-0.05); s+=beltIcon(bx,by,0.95*inn,A(t,d-0.1,d+0.15),(T*2.4)%1);
  if(t<d-0.05&&t>=a+1.0){ const q=popS(t,a+1.1); s+=`<g transform="translate(${cx+92+120},268) scale(${q})"><rect x="-92" y="-28" width="184" height="56" rx="16" fill="#3FB27F" stroke="#fff" stroke-width="4"/><text y="9" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">STAY HERE</text></g>`; }
  if(t>=d+0.7) s+=tagUp(930,G-200,'OH. HELLO!','',popS(t,d+0.75),'#fff','#2a2018',3);
  s+=`</g>`; if(t>=e+0.3) s+=poll(705,320,0.62*popS(t,e+0.3),{cross:A(t,e+0.5,e+0.75),ok:popS(t,e+0.65)});
  return s; }
// ================= RIGHT MOVE =================
const LX2=110;
function goodT(){ const G0=CLIP('h3').start; return {G0,h0:P_('h3.0'),h0e:PE('h3.0'),skip:PE('h3.0')+0.1,show:PE('h3.0')+1.35,f0:P_('f3.0'),f0e:PE('f3.0'),click:PE('f3.0')+0.55,end:P_('m2.0')-0.25}; }
function goodPath(t){ let over='', shake=0; const q=goodT();
  if(t<q.show-0.1){ // climbing down, one hand and one foot at a time
    const k=E(t,q.h0+0.15,q.show-0.35)*0.15+L(t,q.h0+0.15,q.show-0.35)*0.85; const STEP=40, tot=8; const n=k*tot, i=Math.floor(n), f=sm(n-i);
    const yR=-440+STEP*(i+(i%2==0?f:1))- (i%2==0?0:0), yL=-440+STEP*(i+(i%2==1?f:(i%2==0?0:1)));
    const fy=-440+STEP*n; const fr=[24,Math.min(0,fy+(i%2==0?(f-(n-i))*STEP:STEP*(1-(n-i))*0+0)-Math.sin(Math.PI*f)*(i%2==0?10:0))], fl=[-22,Math.min(0,fy+(i%2==1?(f-(n-i))*STEP:0)-Math.sin(Math.PI*f)*(i%2==1?10:0))];
    const c=climber({lx:0,fy,th:mix(4,0,k)+Math.sin(n*Math.PI)*2.5,sx:-1,hR:[LW,fy-72-Math.sin(n*Math.PI)*16],hL:[-LW,fy-72+Math.sin(n*Math.PI)*16],bR:1,bL:-1,fL:fl,fR:fr,o:{face:t<q.h0e?'sheepish':'neutral',lookX:0,lookY:t<q.h0+0.5?2:8}});
    const panel=world({onWall:ladder(0)+balance([0,0],[-LW,LW],{part:'line'})+strand([60,-552],()=>0)+lastLight([60,-552],0,true)+c.svg+balance(L2W(c.o,0,-84),[-LW,LW]),deer:0});
    const cy=mix(-566,-300,E(t,q.h0+0.3,q.show-0.1)); CAM={s:1.06,x:60,y:cy};
    over+=gauge(884,74,0.95,0.34);
    if(t>=q.h0+0.35) over+=tagUp(SX(150),SY(fy-190),'SMARTEST THING','YOU DID TODAY',popS(t,q.h0+0.5)*(1-A(t,q.skip,q.skip+0.2)),'#3FB27F','#fff',3);
    if(t>=q.skip+0.15){ const kk=A(t,q.skip+0.15,q.skip+0.3); over+=card30(kk,t-q.skip); }
    return {panel,over,shake}; }
  // the ladder is under the hook, a friend holds it
  const up=E(t,q.f0e-0.05,q.click-0.05); const done=t>=q.click;
  const hR=done?lerp2(HOOK,[196,-690],E(t,q.click+0.25,q.click+0.6)):[mix(206,HOOK[0],up),mix(-520,HOOK[1],up)];
  const c=climber({lx:LX2,fy:-400,th:kval(t,[[q.show,0],[q.f0e,1],[q.click,3],[q.click+0.5,0]]),sx:-1,hR,hL:[LX2-LW,-474],bR:done&&t>q.click+0.3?1:1,bL:-1,fL:[LX2-22,-400],fR:[LX2+24,-400],
    o:{face:done?'happy':t<q.f0e?'neutral':'grin',lookX:done?0:5,lookY:t<q.f0e?7:-2}});
  const lit=x=>done?L(t,q.click+0.12+Math.abs(x-170)/1500,q.click+0.3+Math.abs(x-170)/1500):0;
  const bounce_=done?-Math.abs(Math.sin((t-q.click)*7))*5*(1-L(t,q.click+1.2,q.click+1.5)):0;
  const fo={x:LX2,y:30+bounce_*0,s:HS*0.96,seed:3,face:done?'happy':'neutral',lookX:0,lookY:-8,blink:done?0:blinkAt(T,3),mouth:envOf('friend'),armL:aL(-61,-88,-1),armR:aR(61,-88,1),mid:coat()};
  const com=L2W(c.o,0,-84); const bk=1-A(t,q.click+0.1,q.click+0.5);
  const panel=world({lit,deer:lit(486),onWall:ladder(LX2)+balance([0,0],[LX2-LW,LX2+LW],{part:'line',k:bk})+strand(done?HOOK:c.hand,lit)+c.svg+lastLight(done?HOOK:c.hand,lit(170),done)+balance(com,[LX2-LW,LX2+LW],{k:bk})+person(fo,FRND)+handOver(LX2-LW,SYh(fo),FRND.skin)+handOver(LX2+LW,SYh(fo),FRND.skin)});
  const cv=camK(t,[[q.show,[0.80,146,-352]],[q.click,[0.82,146,-356]],[q.click+1.2,[0.765,100,-366]]]); CAM={s:cv[0],x:cv[1],y:cv[2]};
  over+=gauge(884,74,0.95*(1-A(t,q.click+0.2,q.click+0.45)),0.36+Math.sin(T*3)*0.01);
  if(t<q.click+0.3) over+=sideLbl(SX(LX2+LW)+34,SY(-120),'A FRIEND HOLDS IT',popS(t,q.f0+0.2)*(1-A(t,q.click+0.1,q.click+0.3)),'#3FB27F','#fff',true);
  if(done){ over+=starburst(SX(HOOK[0])+150,SY(HOOK[1])+6,popS(t,q.click,0.2)*(1-A(t,q.click+0.6,q.click+0.8)),'CLICK!','#FFE14D','#2a2018',32);
    over+=`<g transform="translate(700,44) scale(${popS(t,q.click+0.75)})"><rect width="350" height="104" rx="16" fill="#141218" stroke="#fff" stroke-width="4"/><text x="20" y="42" font-size="25" font-weight="900" fill="#FFE14D">TIME LOST: 30 s</text><text x="20" y="82" font-size="25" font-weight="900" fill="#3FE08A">BONES BROKEN: 0</text></g>`; }
  if(t<q.show+0.15) over+=card30(1-A(t,q.show-0.1,q.show+0.15),9);
  return {panel,over,shake}; }
const SYh=o=>o.y-88*o.s;
function card30(k,dt){ if(k<=0.01) return ''; return `<g opacity="${k}"><rect width="1080" height="608" fill="#23395E"/>${[...Array(24)].map((_,i)=>`<circle cx="${hsh(i)*1080}" cy="${(hsh(i+5)*608+T*40)%608}" r="3" fill="#fff" opacity=".5"/>`).join('')}<text x="680" y="286" text-anchor="middle" font-size="54" font-weight="900" fill="#fff">30 SECONDS LATER</text><text x="680" y="348" text-anchor="middle" font-size="33" font-weight="800" fill="#FFE14D" opacity="${L(dt,0.4,0.6)}">(YES. THAT WAS ALL.)</text></g>`; }
// ================= PUNCHLINE: GRAVITY EXPRESS =================
function parcel(x,y,r,fear,sc=1){ return `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})"><path d="M-16,-36 q-6,-22 4,-18 q2,-16 12,-4 q12,-10 10,6 q10,0 4,16Z" fill="#4A2A1C" stroke="${OL}" stroke-width="3"/><rect x="-36" y="-36" width="72" height="66" rx="6" fill="#D9A566" stroke="${OL}" stroke-width="4"/><path d="M-36,-22 L36,-22" stroke="#B9854A" stroke-width="4"/><rect x="-9" y="-36" width="18" height="16" fill="#F0D9A6" stroke="${OL}" stroke-width="2"/><circle cx="-13" cy="-4" r="${fear?10:8}" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="13" cy="-4" r="${fear?10:8}" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="-13" cy="${fear?0:-2}" r="3.6" fill="${OL}"/><circle cx="13" cy="${fear?0:-2}" r="3.6" fill="${OL}"/>${fear?`<ellipse cx="0" cy="17" rx="7" ry="8" fill="#7A2E2E" stroke="${OL}" stroke-width="3"/>`:`<path d="M-9,17 q5,-5 9,0 q5,5 9,0" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}</g>`; }
function earth(x,y,r,o={}){ const br=Math.sin(T*2)*2; return `<g transform="translate(${x},${y+br}) scale(${r/70})"><path d="M-62,20 Q-100,${30+(o.wave?Math.sin(T*9)*16-60:0)} -104,${8+(o.wave?Math.sin(T*9)*20-72:0)}" stroke="${OL}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-62,20 Q-100,${30+(o.wave?Math.sin(T*9)*16-60:0)} -104,${8+(o.wave?Math.sin(T*9)*20-72:0)}" stroke="#4FA3E0" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M62,20 Q92,40 78,64" stroke="${OL}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M62,20 Q92,40 78,64" stroke="#4FA3E0" stroke-width="11" fill="none" stroke-linecap="round"/><circle r="70" fill="#4FA3E0" stroke="${OL}" stroke-width="5"/><path d="M-52,-30 Q-30,-56 -8,-40 Q-4,-20 -26,-12 Q-50,-6 -52,-30Z M20,-52 Q52,-44 56,-12 Q36,-4 30,-24 Q12,-34 20,-52Z M-44,28 Q-20,18 -14,40 Q-22,58 -36,50Z M22,34 Q48,20 52,32 Q40,58 24,56Z" fill="#5CB86A" stroke="${OL}" stroke-width="2.5" opacity=".95"/><circle cx="-20" cy="2" r="13" fill="#fff" stroke="${OL}" stroke-width="3.5"/><circle cx="20" cy="2" r="13" fill="#fff" stroke="${OL}" stroke-width="3.5"/><circle cx="${-18+(o.look||0)}" cy="3" r="6" fill="${OL}"/><circle cx="${22+(o.look||0)}" cy="3" r="6" fill="${OL}"/><path d="M-20,26 Q0,48 20,26Z" fill="#7A2E2E" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-58,-44 C-58,-92 58,-92 58,-44 Q0,-62 -58,-44Z" fill="#F0622D" stroke="${OL}" stroke-width="4.5"/><path d="M-60,-44 Q0,-66 60,-44 Q80,-34 84,-28 Q30,-46 -60,-44Z" fill="#C9481A" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-70" r="13" fill="#fff"/><path d="M0,-78 L0,-62 M-6,-68 L0,-61 L6,-68" stroke="#F0622D" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function punch(t){ const a=P_('m2.0'),b=P_('m2.1'),c=P_('m2.2'),d=P_('m2.3'),e=P_('m2.4'),ee=PE('m2.4'),st=a-0.25; let s='';
  s+=`<rect width="1080" height="608" fill="#FFB27A"/><path d="M0,608 L0,420 Q260,360 540,430 T1080,400 L1080,608Z" fill="#F58A4A"/>`;
  for(let i=0;i<9;i++){ const yy=((hsh(i)*700+T*120*(0.6+hsh(i+2)))%700)-50; s+=`<path d="M${hsh(i+4)*1080},${yy} l0,40 m-12,-14 l12,14 l12,-14" stroke="#fff" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round" stroke-linejoin="round"/>`; }
  const up=E(t,st,st+0.45); s+=`<g transform="translate(0,${(1-up)*620})">`;
  s+=`<rect x="322" y="22" width="736" height="566" rx="34" fill="#141218"/><rect x="334" y="34" width="712" height="542" rx="26" fill="#FFF7EE"/><path d="M334,108 L334,60 Q334,34 360,34 L1020,34 Q1046,34 1046,60 L1046,108Z" fill="#F0622D"/><text x="364" y="84" font-size="38" font-weight="900" fill="#fff" letter-spacing="-.5">GRAVITY EXPRESS</text><path d="M1004,54 l0,34 m-13,-13 l13,13 l13,-13" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // courier card
  s+=`<rect x="352" y="126" width="266" height="322" rx="20" fill="#fff" stroke="#E6D8C8" stroke-width="3"/>`+earth(485,234,64,{wave:t<b+0.2||t>ee,look:t>=b?4:0})+`<text x="485" y="350" text-anchor="middle" font-size="27" font-weight="900" fill="#1C1A20">YOUR COURIER</text><text x="485" y="384" text-anchor="middle" font-size="29" fill="#F6A81C" letter-spacing="3">★★★★★</text><text x="485" y="411" text-anchor="middle" font-size="19" font-weight="800" fill="#7A6A5A">4.5 BILLION YEARS</text><text x="485" y="434" text-anchor="middle" font-size="19" font-weight="800" fill="#7A6A5A">OF EXPERIENCE</text>`;
  // live map
  s+=`<clipPath id="mapc"><rect x="634" y="126" width="394" height="322" rx="20"/></clipPath><g clip-path="url(#mapc)"><rect x="634" y="126" width="394" height="322" fill="#CDE6F7"/>${cloud(720+Math.sin(T*0.5)*14,170,0.45,'#fff',0.9)}${cloud(960-Math.sin(T*0.4)*14,200,0.35,'#fff',0.9)}<rect x="634" y="402" width="394" height="60" fill="#F4F8FF"/><path d="M634,402 L1028,402" stroke="${OL}" stroke-width="3"/>`;
  s+=`<rect x="650" y="210" width="110" height="192" fill="#5F7A8C" stroke="${OL}" stroke-width="3"/><path d="M640,212 L705,160 L770,212Z" fill="#E9F0FB" stroke="${OL}" stroke-width="3"/><rect x="670" y="240" width="30" height="34" fill="#FFE9A8" stroke="${OL}" stroke-width="2"/><rect x="670" y="320" width="30" height="34" fill="#FFE9A8" stroke="${OL}" stroke-width="2"/><path d="M776,402 L776,190 M800,402 L800,190" stroke="${OL}" stroke-width="7"/><path d="M776,402 L776,190 M800,402 L800,190" stroke="#DDE3EA" stroke-width="3.5"/>${[...Array(9)].map((_,i)=>`<path d="M776,${390-i*23} l24,0" stroke="${OL}" stroke-width="4"/>`).join('')}`;
  const X0=868,Y0=212,Y1=382; s+=`<path d="M${X0},${Y0} L${X0},${Y1}" stroke="#F0622D" stroke-width="6" stroke-dasharray="4 13" stroke-linecap="round"/><circle cx="${X0}" cy="402" r="26" fill="#F0622D" opacity="${0.25+0.15*Math.sin(T*6)}"/><path d="M${X0},408 c-16,-18 -16,-34 0,-34 c16,0 16,16 0,34Z" fill="#E5383B" stroke="${OL}" stroke-width="3"/>`;
  const drop=(t0)=>{ const u=(t-t0)/0.7; if(u<0) return null; return u<1?{y:mix(Y0,Y1,u*u),r:u*18,sq:1}:{y:Y1-Math.abs(Math.sin((u-1)*5))*14*Math.exp(-(u-1)*3),r:18*Math.exp(-(u-1)*2),land:u-1}; };
  const d1=drop(b+0.55), d2=drop(e+0.15); const cur=t>=e+0.15?d2:t<c-0.1?d1:null;
  if(cur){ s+=parcel(X0,cur.y,cur.r,!cur.land,0.95); if(cur.land!=null&&cur.land<0.9) for(let i=0;i<9;i++){ const an=Math.PI*(1+i/8), q=cur.land; s+=`<circle cx="${X0+Math.cos(an)*(30+q*60)}" cy="${404+Math.sin(an)*(10+q*40)}" r="${11*(1-q)}" fill="#fff" stroke="#BFD0E6" stroke-width="2"/>`; }
    if(!cur.land) for(const dx of [-22,0,22]) s+=`<path d="M${X0+dx},${cur.y-56} l0,-30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`; }
  else s+=parcel(X0,Y0+Math.sin(T*2)*3,Math.sin(T*5)*3,t>=b,0.95*(t>=c-0.1?popS(t,c-0.1):1));
  s+=`<g transform="translate(964,300) scale(${popS(t,b+0.25)})"><rect x="-52" y="-42" width="104" height="84" rx="14" fill="#141218"/><text y="-12" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">ARRIVES IN</text><text y="24" text-anchor="middle" font-size="32" font-weight="900" fill="#FFE14D">0.7 s</text></g></g><rect x="634" y="126" width="394" height="322" rx="20" fill="none" stroke="#E6D8C8" stroke-width="3"/>`;
  { const ok_=1-A(t,c-0.2,c); if(ok_>0.01) s+=`<g opacity="${ok_}"><rect x="352" y="466" width="676" height="92" rx="18" fill="#fff" stroke="#E6D8C8" stroke-width="3"/><text x="380" y="522" font-size="30" font-weight="900" fill="#1C1A20">YOUR ORDER:</text><text x="1000" y="522" text-anchor="end" font-size="30" font-weight="900" fill="#F0622D">1 × YOU</text></g>`; }
  const chip=(x,w,l1,l2,k,col)=>`<g transform="translate(${x+w/2},512) scale(${k})"><rect x="${-w/2}" y="-46" width="${w}" height="92" rx="18" fill="${col}" stroke="#141218" stroke-width="4"/><text y="-8" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${l1}</text><text y="28" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">${l2}</text></g>`;
  s+=chip(352,214,'ALWAYS OPEN','24 / 7',popS(t,c),'#3E6FC0')+chip(583,214,'DELIVERY FEE','0.00',popS(t,d),'#3FB27F')+chip(814,214,'LOST PACKAGES','0',popS(t,e+0.5),'#8E5BC2');
  if(t>=ee-0.55) s+=`<g transform="translate(840,250) rotate(-11) scale(${mix(2.2,1,E(t,ee-0.55,ee-0.32))})" opacity="${L(t,ee-0.55,ee-0.45)}"><rect x="-150" y="-38" width="300" height="76" rx="12" fill="#fff" opacity=".92"/><rect x="-150" y="-38" width="300" height="76" rx="12" fill="none" stroke="#E5383B" stroke-width="8"/><text y="17" text-anchor="middle" font-size="46" font-weight="900" fill="#E5383B">DELIVERED</text></g>`;
  if(t>=ee) s+=`<g transform="translate(486,404) rotate(-3) scale(${popS(t,ee)})"><rect x="-146" y="-44" width="292" height="88" rx="16" fill="#FFE14D" stroke="#141218" stroke-width="4"/><text y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="#141218">★☆☆☆☆  "TOO FAST"</text><text y="24" text-anchor="middle" font-size="20" font-weight="800" fill="#141218">- YOU, JUST NOW</text></g>`;
  s+=`</g>`; if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ================= TIP =================
function tipIcon(kind){ if(kind==='down') return `<path d="M-14,-30 L-14,30 M14,-30 L14,30 M-14,-18 l28,0 M-14,0 l28,0 M-14,18 l28,0" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M34,-18 l0,34 m-10,-10 l10,10 l10,-10" stroke="#FFE14D" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(kind==='move') return `<path d="M-26,-30 L-26,30 M-4,-30 L-4,30 M-26,-18 l22,0 M-26,0 l22,0 M-26,18 l22,0" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M8,0 l34,0 m-11,-11 l11,11 l-11,11" stroke="#FFE14D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(kind==='flat') return `<path d="M-38,22 L38,22" stroke="#FFE14D" stroke-width="9" stroke-linecap="round"/><path d="M-14,18 L-14,-30 M14,18 L14,-30 M-14,4 l28,0 M-14,-14 l28,0" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  return `<path d="M8,-32 L8,30 M34,-32 L34,30 M8,-16 l26,0 M8,4 l26,0 M8,22 l26,0" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="-22" cy="-16" r="11" fill="#FFE14D"/><path d="M-22,-4 L-22,30 M-22,4 L8,0 M-22,12 L8,10" stroke="#FFE14D" stroke-width="7" stroke-linecap="round"/>`; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), p2=P_('m3.2'), p3=P_('m3.3'), e=PE('m3.3'); const w=TL.caps.flatMap(c=>c.words); const mv=(w.find(x=>x[0]==='move'&&x[1]>=q)||[0,p1+0.7])[1];
  over+=badge(710,44,"CAN'T REACH IT?",{sc:popS(t,q),fs:30,bg:'#F6C945'});
  const tile=(x,y,ts,te,ic,l1,small,bgc)=>{ if(t<ts) return ''; const hl=t<te; const k=popS(t,ts)*(hl?1.03+0.02*Math.sin(T*6):1);
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-330" y="-56" width="660" height="112" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?7:4}"/><g transform="translate(-258,0) scale(1.1)">${tipIcon(ic)}</g><text x="50" y="${small?-4:11}" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">${l1}</text>${small?`<text x="50" y="28" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" opacity=".95">${small}</text>`:''}</g>`; };
  over+=tile(705,148,p1,mv,'down','CLIMB DOWN',null,'#C8453A')+tile(705,270,mv,p2,'move','MOVE THE LADDER','belt stays between the two sides','#3E6FC0')+tile(705,392,p2,p3,'flat','FLAT, HARD GROUND','no snow, no ice, no mud','#2F9A6B')+tile(705,514,p3,e+0.3,'friend','A FRIEND HOLDS IT',null,'#8E5BC2');
  return over; }
// ================= SCENE =================
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null, bgL='';
  const M1=CLIP('m1'), H3=CLIP('h3'), M3=CLIP('m3'), M4=CLIP('m4'); const k=kt();
  const pauseAt=M1.start-0.15, rwEnd=H3.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.25, fz=k.fz;
  if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); bgL=skyBg(); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.05) over+=badge(212,212,'BAD IDEA',{sc:popS(t,fz+0.08),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); bgL=skyBg(); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), c=P_('m1.2'), d=c, e=PE('m1.2');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.04*pk),x:cam.x+12*pk,y:cam.y-4*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':'serious'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=v+0.2&&t<c-0.1){ o.armR=[120,-10]; o.handR='point'; o.emo='serious'; }
    
    if(t>=d&&t<e+0.4){ o.emo='curious'; o.armR=[70,50]; o.handR='remote'; o.wink=t>e+0.02; o.smile=t>e; }
    if(t>=e+0.4){o.armR=[70,50];o.press=t>rwStart-0.45&&t<rwStart-0.1;o.handR='remote';o.emo='neutral'}
    fine=o; }
  else if(t<rwEnd){
    const kk=L(t,rwStart,rwEnd); const back=mix(fz,k.h10+0.1,Math.pow(kk,0.8));
    const keep=T; T=back; const b=badPath(back); bgL=skyBg(); T=keep;
    panel=b.panel; cam=CAM; gray=kk<0.4;
    over+=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'}; }
  else if(t<PU){ const r=goodPath(t); bgL=skyBg(); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral',armR:[-11,0],handR:'remote',remoteAng:100};
    if(t>=goodT().click) fine.smile=true; }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m24=P_('m2.4'), m24e=PE('m2.4');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20-0.1&&t<P_('m2.2')-0.1) { f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m24-0.1&&t<m24e) { f.emo='serious'; }
    f.wink=t>m24e+0.15&&t<m24e+0.75; if(t>=m24e+0.1) f.smile=true;
    fine=f; }
  else if(t<M4.start){
    const keep=T; T=PU-0.05; const r=goodPath(T); bgL=skyBg(); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".88"/>`; bgL+=`<rect width="1080" height="608" fill="#14181f" opacity=".88"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o; }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="40" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">The last light can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',bg:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0}; }
  over=(fine?mrFine(fine):'')+over;
  return {panel,bg:bgL,cam,gray,over,shake,rot,scr}; }
const DEFS2=`<defs><linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2A5E"/><stop offset=".45" stop-color="#6A4A8A"/><stop offset=".8" stop-color="#E08A7A"/><stop offset="1" stop-color="#F7C48A"/></linearGradient>
<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E7C92"/><stop offset="1" stop-color="#4A6478"/></linearGradient>
<linearGradient id="snowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4EAF8"/><stop offset="1" stop-color="#AEBBE0"/></linearGradient>
<linearGradient id="redZone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF2B2B" stop-opacity=".34"/><stop offset="1" stop-color="#FF2B2B" stop-opacity="0"/></linearGradient>
<radialGradient id="warmWin" cx=".5" cy=".6" r=".8"><stop offset="0" stop-color="#FFEDB0"/><stop offset="1" stop-color="#F2B25A"/></radialGradient>
<clipPath id="footC"><circle r="112"/></clipPath>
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
      <text x="540" y="548" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU REACH</text>
      <text x="540" y="618" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" letter-spacing="-1">TOO FAR ON A LADDER?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
