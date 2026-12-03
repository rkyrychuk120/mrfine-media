// ---------- ep24: skip the seat belt on a plane (cabin seen from the front, clear-air turbulence, flash-forward hook, boarding-pass punchline) ----------
const HERO={skin:'#E2A77E',hair:'#3A2A22',top:'#E5383B',pants:'#2D3550',shoe:'#F4F1EC',hairStyle:'full'};
const NEIGH={skin:'#F0C29C',hair:'#8A3E26',top:'#3FA7A0',pants:'#3A3550',shoe:'#7A4A3A',hairStyle:'wavy'};
const OLDM={skin:'#E8B48A',hair:'#D8D3CB',top:'#8A6A48',pants:'#4A4038',shoe:'#5A3A2A',hairStyle:'full'};
const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let CAM={s:1,x:540,y:304};
const SX=wx=>540+(wx-CAM.x)*CAM.s, SY=wy=>304+(wy-CAM.y)*CAM.s;
// ----- key times -----
const D0=()=>P_('n3.1')+0.12;            // the plane drops
const SM=()=>D0()+0.3;                   // slow-mo starts
const FZ=()=>PE('n3.3')+0.3;             // freeze
const UB=()=>P_('h1.0')+1.75;            // unbuckle click
const LD0=()=>PE('h1.1')+0.05, LD1=()=>PE('h1.1')+0.95; // lie down
const GD=()=>P_('n4.2')+0.08;            // good path drop
// ----- perspective -----
const VPX=540, VPY=130;
const pf=Z=>600/(600+Z);
const pr=(X,Y,Z)=>{const f=pf(Z);return [VPX+X*f, VPY+Y*f];};
const pt=p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const quad=(a,b,c,d,fill,extra='')=>`<path d="M${pt(a)} L${pt(b)} L${pt(c)} L${pt(d)}Z" fill="${fill}" ${extra}/>`;
let DROPY=0, JOLT=0;   // window view shift, passenger jolt (set per frame)
// ----- cabin shell -----
function windowAt(side,Z,shade){ const X=side*600, f=pf(Z); const c=pr(X,27,Z); const rx=Math.max(4,58*f*0.55), ry=44*f; let s='';
  const id=`w${side>0?'r':'l'}${Math.round(Z)}`;
  s+=`<clipPath id="${id}"><ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}"/></clipPath>`;
  s+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx+7*f}" ry="${ry+8*f}" fill="#D9D4CA" stroke="${OL}" stroke-width="${Math.max(1.2,3*f)}"/>`;
  s+=`<g clip-path="url(#${id})"><rect x="${c[0]-rx}" y="${c[1]-ry}" width="${rx*2}" height="${ry*2}" fill="url(#winSky)"/>`;
  // far haze band (moves up when the plane drops)
  const hy=c[1]+ry*0.55-DROPY*f*1.4; s+=`<rect x="${c[0]-rx}" y="${hy}" width="${rx*2}" height="${ry*2}" fill="#EAF4FB" opacity=".85"/><rect x="${c[0]-rx}" y="${hy+ry*0.35}" width="${rx*2}" height="${ry*2}" fill="#C9DDEB"/>`;
  if(side>0) s+=`<circle cx="${c[0]+rx*0.2}" cy="${c[1]-ry*0.3}" r="${ry*0.7}" fill="#FFF7D6" opacity=".55"/>`;
  s+=`<path d="M${c[0]-rx*0.5},${c[1]-ry*0.6} L${c[0]+rx*0.2},${c[1]+ry*0.5}" stroke="#fff" stroke-width="${4*f}" opacity=".35"/></g>`;
  if(shade) s+=`<path d="M${c[0]-rx-2},${c[1]-ry-2} L${c[0]+rx+2},${c[1]-ry-2} L${c[0]+rx+2},${c[1]-ry+ry*shade*2} L${c[0]-rx-2},${c[1]-ry+ry*shade*2}Z" fill="#E9E5DE" stroke="${OL}" stroke-width="${2*f}" clip-path="url(#${id})"/>`;
  return s; }
function cabin(o={}){ let s=''; const ZF=2400;
  s+=`<rect x="-400" y="-300" width="1900" height="1200" fill="#E7E2D8"/>`;
  // ceiling
  s+=quad(pr(-90,-335,-300),pr(90,-335,-300),pr(90,-335,ZF),pr(-90,-335,ZF),'#F3F0EA');
  s+=quad(pr(-600,-245,-300),pr(-90,-335,-300),pr(-90,-335,ZF),pr(-600,-245,ZF),'#ECE8E0');
  s+=quad(pr(600,-245,-300),pr(90,-335,-300),pr(90,-335,ZF),pr(600,-245,ZF),'#ECE8E0');
  for(const X of [-60,60]){ const a=pr(X,-333,-300), b=pr(X,-333,ZF); s+=`<path d="M${pt(a)} L${pt(b)}" stroke="#FFF6D8" stroke-width="5" opacity=".9"/>`; }
  for(const Z of [300,700,1100,1500,1900]) s+=`<path d="M${pt(pr(-90,-335,Z))} L${pt(pr(90,-335,Z))}" stroke="#D6D1C7" stroke-width="2"/>`;
  // walls
  for(const sd of [-1,1]){ const X=sd*600;
    s+=quad(pr(X,-40,-300),pr(X,-40,ZF),pr(X,430,ZF),pr(X,430,-300),'#E2DDD3');
    s+=quad(pr(X,65,-300),pr(X,65,ZF),pr(X,85,ZF),pr(X,85,-300),'#D6D0C4');
    for(let i=0;i<7;i++){ const Z=150+i*300; s+=windowAt(sd,Z,(sd<0&&i===2)?0.45:(sd>0&&i===4)?0.7:0); } }
  // floor + aisle carpet
  s+=quad(pr(-600,430,-300),pr(600,430,-300),pr(600,430,ZF),pr(-600,430,ZF),'#7C8796');
  s+=quad(pr(-75,430,-300),pr(55,430,-300),pr(55,430,ZF),pr(-75,430,ZF),'#5E6B85');
  for(const Z of [200,500,800,1100,1400,1700,2000]) s+=`<path d="M${pt(pr(-75,430,Z))} L${pt(pr(55,430,Z))}" stroke="#4E5A72" stroke-width="2"/>`;
  for(const X of [-75,55]) s+=`<path d="M${pt(pr(X,430,-300))} L${pt(pr(X,430,ZF))}" stroke="#C9CED6" stroke-width="3" opacity=".8"/>`;
  // far wall: galley curtain + exit sign
  const fa=pr(-600,-245,ZF), fb=pr(600,430,ZF); s+=`<rect x="${fa[0]}" y="${fa[1]}" width="${fb[0]-fa[0]}" height="${fb[1]-fa[1]}" fill="#D9D3C8" stroke="${OL}" stroke-width="2"/>`;
  const cu=pr(-70,-215,ZF), cu2=pr(50,430,ZF); s+=`<rect x="${cu[0]}" y="${cu[1]}" width="${cu2[0]-cu[0]}" height="${cu2[1]-cu[1]}" fill="#2F4A78"/>`;
  for(let i=0;i<5;i++) s+=`<path d="M${cu[0]+4+i*5},${cu[1]} L${cu[0]+4+i*5},${cu2[1]}" stroke="#25395E" stroke-width="2"/>`;
  const ex=pr(-10,-275,ZF); s+=`<rect x="${ex[0]-16}" y="${ex[1]-6}" width="32" height="12" rx="2" fill="#2FAE5E"/><text x="${ex[0]}" y="${ex[1]+4}" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">EXIT</text>`;
  // overhead bins (aisle-facing doors + bottoms)
  for(const sd of [-1,1]){ const Xi=sd*75, Xo=sd*600;
    s+=quad(pr(Xo,-40,-300),pr(Xi,-40,-300),pr(Xi,-40,ZF),pr(Xo,-40,ZF),'#D2CCC1',`stroke="${OL}" stroke-width="2"`);
    s+=quad(pr(Xi,-245,-300),pr(Xi,-40,-300),pr(Xi,-40,ZF),pr(Xi,-245,ZF),'#E4DFD6',`stroke="${OL}" stroke-width="2"`);
    const Zs=[0,320,700,1100,1500,1950,2400];
    for(let i=1;i<Zs.length-1;i++) s+=`<path d="M${pt(pr(Xi,-245,Zs[i]))} L${pt(pr(Xi,-40,Zs[i]))}" stroke="${OL}" stroke-width="${2.6*pf(Zs[i])+0.6}"/>`;
    for(let i=0;i<Zs.length-1;i++){ const Zm=(Zs[i]+Zs[i+1])/2, f=pf(Zm), h=pr(Xi,-65,Zm); s+=`<rect x="${h[0]-14*f}" y="${h[1]-5*f}" width="${28*f}" height="${10*f}" rx="${4*f}" fill="#9EA3AB"/>`; }
    s+=`<path d="M${pt(pr(Xi,-40,-300))} L${pt(pr(Xi,-40,ZF))}" stroke="#B9B2A6" stroke-width="4"/>`; }
  return s; }
// passenger service unit (under the near bin, above each block): reading lights + seat belt sign
function psu(cx,on,glow){ let s=`<g transform="translate(${cx},104)"><rect x="-150" y="-12" width="300" height="30" rx="8" fill="#CFC9BE" stroke="${OL}" stroke-width="2.5"/>`;
  for(const x of [-110,-70,-30]) s+=`<circle cx="${x}" cy="3" r="8" fill="#F1EEE6" stroke="${OL}" stroke-width="2"/>`;
  for(const x of [90,120]) s+=`<circle cx="${x}" cy="3" r="9" fill="#B8B2A7" stroke="${OL}" stroke-width="2"/><circle cx="${x}" cy="3" r="3" fill="#6E6A63"/>`;
  s+=`<rect x="12" y="-8" width="56" height="22" rx="5" fill="${on?'#FFB547':'#6D6A66'}" stroke="${OL}" stroke-width="2"/>`;
  if(on&&glow) s+=`<circle cx="40" cy="3" r="${34+glow*10}" fill="url(#signGlow)" opacity="${0.6+0.4*glow}"/>`;
  s+=`<g transform="translate(40,3)" stroke="${on?'#4A2A00':'#4E4B47'}" stroke-width="2.4" fill="none" stroke-linecap="round"><circle cx="0" cy="-5" r="2.6" fill="${on?'#4A2A00':'#4E4B47'}"/><path d="M0,-2 L0,4 M-6,1 L6,1"/><path d="M-9,5 Q0,11 9,5"/></g>`;
  return s+`</g>`; }
// ----- seats -----
const SEATX=[118,255,392,668,805,942], SEATTOP=236, CUSH=494, FLOOR=562;
function seatBack(cx){ return `<rect x="${cx-66}" y="${SEATTOP}" width="132" height="${CUSH-SEATTOP+14}" rx="26" fill="#3D5A80" stroke="${OL}" stroke-width="4"/><rect x="${cx-48}" y="${SEATTOP+8}" width="96" height="46" rx="12" fill="#F4F1EC" stroke="${OL}" stroke-width="3"/><path d="M${cx-30},${SEATTOP+31} q30,-12 60,0" stroke="#3D5A80" stroke-width="4" fill="none"/><path d="M${cx-52},${SEATTOP+80} L${cx-52},${CUSH-20} M${cx+52},${SEATTOP+80} L${cx+52},${CUSH-20}" stroke="#34507A" stroke-width="5" opacity=".7"/>`; }
function seatFront(cx){ return `<rect x="${cx-68}" y="${CUSH-8}" width="136" height="40" rx="14" fill="#4A6A94" stroke="${OL}" stroke-width="4"/><path d="M${cx-58},${CUSH+2} L${cx+58},${CUSH+2}" stroke="#6C8BB4" stroke-width="4" opacity=".7"/><rect x="${cx-50}" y="${CUSH+32}" width="10" height="${FLOOR-CUSH-32}" fill="#5E636B"/><rect x="${cx+40}" y="${CUSH+32}" width="10" height="${FLOOR-CUSH-32}" fill="#5E636B"/>`; }
function armrest(x){ return `<rect x="${x-9}" y="${CUSH-48}" width="18" height="54" rx="6" fill="#8E949C" stroke="${OL}" stroke-width="3"/><rect x="${x-12}" y="${CUSH-54}" width="24" height="14" rx="6" fill="#6F757D" stroke="${OL}" stroke-width="3"/>`; }
const ARMX=[50,187,323,460,600,737,873,1010];
// lap belt (in the person's mid layer)
function lapBelt(st){ if(!st) return ''; const col=st.glow?'#3FE08A':'#5C6670'; let s='';
  if(st.open){ return ''; }
  const tg=st.tight||0;
  s+=`<path d="M-66,-74 Q0,${-64+tg*4} 66,-74" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-66,-74 Q0,${-64+tg*4} 66,-74" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s+=`<rect x="-17" y="-80" width="34" height="22" rx="4" fill="#C9CED6" stroke="${OL}" stroke-width="3"/><rect x="-9" y="-75" width="18" height="11" rx="2" fill="#9AA1AB"/>`;
  if(st.glow) s+=`<path d="M-66,-74 Q0,-64 66,-74" stroke="#3FE08A" stroke-width="26" fill="none" opacity="${0.25+0.15*Math.sin(T*8)}" stroke-linecap="round"/>`;
  return s; }
function openBelt(cx,k){ // loose belt halves lying on the cushion
  return `<path d="M${cx-64},${CUSH-6} Q${cx-40},${CUSH+8-k*6} ${cx-16},${CUSH+14}" stroke="${OL}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${cx-64},${CUSH-6} Q${cx-40},${CUSH+8-k*6} ${cx-16},${CUSH+14}" stroke="#5C6670" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="${cx-24}" y="${CUSH+6}" width="26" height="18" rx="4" fill="#C9CED6" stroke="${OL}" stroke-width="3"/>
  <path d="M${cx+64},${CUSH-6} Q${cx+40},${CUSH+8} ${cx+22},${CUSH+16}" stroke="${OL}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${cx+64},${CUSH-6} Q${cx+40},${CUSH+8} ${cx+22},${CUSH+16}" stroke="#5C6670" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="${cx+12}" y="${CUSH+9}" width="16" height="14" rx="3" fill="#9AA1AB" stroke="${OL}" stroke-width="2.5"/>`; }
// ----- rigs -----
function legsSvg(L,st){ let s=''; const hip=[[-18,-66],[18,-66]];
  if(L.sit>0.01){ const k=L.sit; [0,1].forEach(i=>{ const sd=i?1:-1, hx=hip[i][0], hy=hip[i][1]; const kx=hx+sd*mix(2,9,k), ky=mix(-35,-44,k); const fx=hx+sd*mix(0,6,k)+(i?L.aR:L.aL)*0.2, fy=0;
      s+=`<path d="M${hx},${hy} L${kx},${ky} L${fx},${fy}" stroke="${OL}" stroke-width="${32+6*k}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${hx},${hy} L${kx},${ky} L${fx},${fy}" stroke="${st.pants}" stroke-width="${24+6*k}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      s+=`<ellipse cx="${kx}" cy="${ky-2}" rx="${15*k+1}" ry="${11*k+1}" fill="${st.pants}" stroke="${OL}" stroke-width="3"/><ellipse cx="${kx-3*sd}" cy="${ky-6}" rx="${6*k}" ry="${3*k}" fill="#fff" opacity=".18"/>`;
      s+=`<g transform="translate(${fx},${fy+2})"><ellipse cx="${sd*5}" cy="0" rx="19" ry="10" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/></g>`; });
    s+=`<path d="M-34,-56 Q0,${-46} 34,-56" stroke="${OL}" stroke-width="3" fill="none" opacity="${0.35*k}"/>`; return s; }
  [[L.aL,L.lL],[L.aR,L.lR]].forEach(([a,lift],i)=>{ const r=a*Math.PI/180, len=62-(lift||0)*0.6; const fx=hip[i][0]+Math.sin(r)*len, fy=hip[i][1]+Math.cos(r)*len;
    s+=`<path d="M${hip[i][0]},${hip[i][1]} L${fx},${fy}" stroke="${OL}" stroke-width="32" stroke-linecap="round"/><path d="M${hip[i][0]},${hip[i][1]} L${fx},${fy}" stroke="${st.pants}" stroke-width="24" stroke-linecap="round"/>`;
    s+=`<g transform="translate(${fx},${fy+2}) rotate(${-a*0.5})"><ellipse cx="${i?6:-6}" cy="0" rx="19" ry="10" fill="${st.shoe}" stroke="${OL}" stroke-width="4"/></g>`; });
  return s; }
// body transform: hip at (x,y), rotate -th about the hip, scale S
function bodyTr(P){ return `translate(${P.x},${P.y}) rotate(${-(P.th||0)}) scale(${P.S||1}) translate(0,66)`; }
function lw(P,lx,ly){ const S=P.S||1, a=-(P.th||0)*Math.PI/180; const x=lx*S, y=(ly+66)*S; return [P.x+x*Math.cos(a)-y*Math.sin(a), P.y+x*Math.sin(a)+y*Math.cos(a)]; }
function body(P,st){ const o=Object.assign({x:0,y:0,s:1,seed:P.seed||1,face:'neutral'},P.o); o.legsSvg=legsSvg(P.legs||{aL:-4,aR:4,sit:1},st); o.mid=(o.mid||'')+lapBelt(P.belt); return g(bodyTr(P),person(o,st)); }
const neckPillow=`<path d="M-50,-170 Q-58,-140 -30,-136 Q0,-130 30,-136 Q58,-140 50,-170" stroke="${OL}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-50,-170 Q-58,-140 -30,-136 Q0,-130 30,-136 Q58,-140 50,-170" stroke="#F6C945" stroke-width="22" fill="none" stroke-linecap="round"/>`;
const bagSvg=(x,y,rot,sc=1)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})"><path d="M-22,-16 L22,-16 L19,16 L-19,16Z" fill="#3E7DD8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M-22,-16 l4,-5 l4,5 l4,-5 l4,5 l4,-5 l4,5 l4,-5 l4,5 l4,-5 l4,5" fill="#3E7DD8" stroke="${OL}" stroke-width="2.5"/><ellipse cx="-4" cy="2" rx="7" ry="5" fill="#E2A25A" stroke="${OL}" stroke-width="2"/><ellipse cx="7" cy="6" rx="6" ry="4.5" fill="#E2A25A" stroke="${OL}" stroke-width="2"/><text x="0" y="-4" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">NUTS</text></g>`;
const cupSvg=(x,y,lid)=>`<g transform="translate(${x},${y})"><path d="M-12,-16 L12,-16 L9,14 L-9,14Z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="-12" y="-4" width="24" height="9" fill="#C8A36A"/>${lid?`<rect x="-14" y="-21" width="28" height="7" rx="3" fill="#F4F1EC" stroke="${OL}" stroke-width="2.5"/>`:`<ellipse cx="0" cy="-15" rx="11" ry="3" fill="#6B3E1E"/>`}</g>`;
const blob=(x,y,r,ph)=>`<path d="M${x-r},${y} C${x-r},${y-r*(0.9+0.2*Math.sin(ph))} ${x+r},${y-r*(1.1-0.2*Math.sin(ph))} ${x+r},${y} C${x+r},${y+r*0.9} ${x-r},${y+r*(0.8+0.2*Math.cos(ph))} ${x-r},${y}Z" fill="#7A4A26" stroke="${OL}" stroke-width="2.5"/><circle cx="${x-r*0.3}" cy="${y-r*0.3}" r="${r*0.22}" fill="#fff" opacity=".5"/>`;
function zzz(x,y,t0,k=1){ if(k<=0.01) return ''; let s=''; for(let i=0;i<3;i++){ const p=((T-t0)*0.6+i/3)%1; s+=`<text x="${x+p*40+i*4}" y="${y-p*70}" font-size="${20+p*16}" font-weight="800" fill="#fff" stroke="${OL}" stroke-width="4" paint-order="stroke" opacity="${k*(p<0.15?p/0.15:1-p)}">Z</text>`; } return s; }
// ----- background passengers in rows behind -----
const ROWS=[{Z:330,pas:[{X:-440,st:OLDM,act:'old'},{X:-170,st:{skin:'#C98D63',hair:'#2B1D18',top:'#8E5BC2',pants:'#333',shoe:'#eee',hairStyle:'curly'},act:'read'},{X:330,st:{skin:'#8D5B3E',hair:'#1E1612',top:'#F6C945',pants:'#333',shoe:'#eee',hairStyle:'full'},act:'drink'}]},
  {Z:720,pas:[{X:-300,st:{skin:'#E2A77E',hair:'#5A3A2A',top:'#3E6FC0',pants:'#333',shoe:'#eee',hairStyle:'full'},act:'sleep'},{X:190,st:{skin:'#F0C29C',hair:'#1E1612',top:'#E86A90',pants:'#333',shoe:'#eee',hairStyle:'wavy'},act:'phone'},{X:460,st:{skin:'#C98D63',hair:'#3A2A22',top:'#7FA6D6',pants:'#333',shoe:'#eee',hairStyle:'full'},act:'read'}]},
  {Z:1150,pas:[{X:-440,st:{skin:'#F0C29C',hair:'#A0452E',top:'#E0AE2A',pants:'#333',shoe:'#eee',hairStyle:'full'}},{X:-170,st:{skin:'#8D5B3E',hair:'#2B1D18',top:'#5FA8A0',pants:'#333',shoe:'#eee',hairStyle:'curly'}},{X:190,st:{skin:'#E8B48A',hair:'#6B3E26',top:'#C8453A',pants:'#333',shoe:'#eee',hairStyle:'wavy'}},{X:330,st:{skin:'#E2A77E',hair:'#1E1612',top:'#4A3B5C',pants:'#333',shoe:'#eee',hairStyle:'full'}}]}];
const RSEAT=[-440,-305,-170,190,330,470];
function rowsBehind(o={}){ let s=''; const ROWYTOP=-140, ROWCUSH=280-215;
  for(let ri=ROWS.length-1;ri>=0;ri--){ const R=ROWS[ri], f=pf(R.Z);
    // seat backs (front faces)
    for(const X of RSEAT){ const a=pr(X-66,SEATTOP-VPY,R.Z), w=132*f, h=(CUSH-SEATTOP+14)*f; s+=`<rect x="${a[0]}" y="${a[1]}" width="${w}" height="${h}" rx="${24*f}" fill="#3D5A80" stroke="${OL}" stroke-width="${3*f+0.6}"/><rect x="${a[0]+18*f}" y="${a[1]+8*f}" width="${96*f}" height="${44*f}" rx="${10*f}" fill="#F4F1EC" stroke="${OL}" stroke-width="${2*f+0.5}"/>`; }
    for(const [i,p] of R.pas.entries()){ const hip=pr(p.X,CUSH-VPY,R.Z); const jy=-JOLT*(12+hsh(ri*7+i)*10)*f;
      let ob={x:hip[0],y:hip[1]+66*f+jy,s:f,seed:ri*3+i,face:JOLT>0.3?'shock':'neutral',blink:blinkAt(T,ri*2+i),noLegs:true,armL:armL(-60,-72),armR:armR(62,-74),lookX:hsh(i+ri)*6-3};
      if(p.act==='read'){ ob.armL=armL(-24,-110,-1); ob.armR=armR(26,-110,1); ob.lookY=4; ob.holdR=(hx,hy)=>`<rect x="${hx-50}" y="${hy-34}" width="54" height="40" rx="4" fill="${['#E5383B','#3E6FC0','#3FB27F'][i%3]}" stroke="${OL}" stroke-width="3" transform="rotate(${Math.sin(T*0.7+i)*3},${hx-24},${hy-14})"/>`; }
      if(p.act==='sleep'){ ob.blink=1; ob.tilt=8; }
      if(p.act==='old'){ ob.blink=JOLT>0.1||o.oldAwake?blinkAt(T,6):1; ob.tilt=JOLT>0.1||o.oldAwake?0:-8; ob.mid=neckPillow; ob.face=JOLT>0.3?'shock':'neutral'; }
      if(p.act==='window'){ ob.lookX=-6; }
      if(p.act==='drink'){ const up=Math.max(0,Math.sin(T*0.9+1))>0.7; ob.armR=up?armR(10,-200,1):armR(40,-110,1); ob.holdR=(hx,hy)=>`<rect x="${hx-8}" y="${hy-24}" width="16" height="24" rx="3" fill="#fff" stroke="${OL}" stroke-width="3"/>`; }
      if(p.act==='phone'){ ob.armR=armR(22,-130,1); ob.lookY=5; ob.holdR=(hx,hy)=>`<rect x="${hx-9}" y="${hy-30}" width="18" height="30" rx="4" fill="#222" stroke="${OL}" stroke-width="2.5"/><rect x="${hx-6}" y="${hy-27}" width="12" height="22" fill="#7FD3FF"/>`; }
      if(JOLT>0.3){ ob.armL=armL(-70,-150); ob.armR=armR(70,-150); }
      s+=person(ob,p.st);
      if(p.act==='old'&&!(JOLT>0.1||o.oldAwake)) s+=`<g transform="translate(${hip[0]},${hip[1]+66*f+jy-238*f}) rotate(-8) scale(${f})"><rect x="-44" y="-12" width="88" height="24" rx="10" fill="#5A4A7A" stroke="${OL}" stroke-width="3"/></g>`;
    }
    // armrests tops
    for(const X of [-510,-372,-237,-100,120,260,400,540]){ const a=pr(X,CUSH-VPY-48,R.Z); s+=`<rect x="${a[0]-8*f}" y="${a[1]}" width="${16*f}" height="${50*f}" rx="${5*f}" fill="#8E949C" stroke="${OL}" stroke-width="${2*f+0.4}"/>`; }
  }
  return s; }
// flight attendant far down the aisle with a trolley
function attendant(o={}){ const Z=1650+Math.sin(T*0.15)*60, f=pf(Z), p=pr(-10,430,Z); const jy=-JOLT*30*f; let s='';
  const cart=pr(-10,430,Z-140), cf=pf(Z-140); s+=`<g transform="translate(${cart[0]},${cart[1]+jy*1.4}) scale(${cf})"><rect x="-46" y="-150" width="92" height="140" rx="6" fill="#B9C2CF" stroke="${OL}" stroke-width="4"/><rect x="-40" y="-140" width="80" height="16" fill="#9EA9B8"/><rect x="-40" y="-104" width="80" height="16" fill="#9EA9B8"/><rect x="-30" y="-176" width="14" height="26" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="2" y="-172" width="22" height="22" fill="#E5383B" stroke="${OL}" stroke-width="3"/><circle cx="-30" cy="-6" r="8" fill="#333"/><circle cx="30" cy="-6" r="8" fill="#333"/></g>`;
  s+=person({x:p[0]+60*f,y:p[1]+jy,s:f*1.0,seed:9,face:JOLT>0.3?'shock':'happy',armL:armL(-40,-110,-1),armR:armR(-20,-120,1),blink:blinkAt(T,9)},{skin:'#E8B48A',hair:'#2B1D18',top:'#2F4A78',pants:'#2F4A78',shoe:'#222',hairStyle:'bun',scarf:'#E5383B'});
  return s; }
// ----- front row: everything in the near row -----
function sideWall(sd){ const x0=sd>0?1012:48, x1=sd>0?1500:-440; const wx=sd>0?1090:-30; const id='nw'+(sd>0?'r':'l');
  return `<path d="M${x0},96 L${x1},40 L${x1},640 L${x0},600Z" fill="#DDD7CC" stroke="${OL}" stroke-width="3"/><path d="M${x0},330 L${x1},330" stroke="#CFC8BB" stroke-width="10"/><clipPath id="${id}"><ellipse cx="${wx}" cy="200" rx="34" ry="52"/></clipPath><ellipse cx="${wx}" cy="200" rx="44" ry="62" fill="#D9D4CA" stroke="${OL}" stroke-width="3"/><g clip-path="url(#${id})"><rect x="${wx-40}" y="140" width="80" height="120" fill="url(#winSky)"/><rect x="${wx-40}" y="${232-DROPY*1.2}" width="80" height="60" fill="#EAF4FB" opacity=".85"/><rect x="${wx-40}" y="${248-DROPY*1.2}" width="80" height="60" fill="#C9DDEB"/><path d="M${wx-20},160 L${wx+10},230" stroke="#fff" stroke-width="5" opacity=".35"/></g>`; }
function frontRow(st){ let s=sideWall(1)+sideWall(-1);
  for(const cx of SEATX) s+=seatBack(cx);
  // neighbour (aisle seat, left block)
  const nj=-st.jolt*16;
  const nP={x:392,y:CUSH+nj,S:1,seed:4,legs:{aL:-6,aR:6,sit:1},belt:{glow:st.beltGlow},o:{face:st.nFace||'neutral',lookX:st.nLook==null?4:st.nLook,blink:blinkAt(T,4),mouth:envOf('friend'),armL:st.jolt>0.3?armL(-70,-150):armL(-60,-72),armR:st.nArmR||armR(30,-104,1),holdR:st.cup?((hx,hy)=>cupSvg(hx+4,hy-12,st.lid)):null}};
  // window passenger (old man, eye mask, neck pillow)
  const oj=-st.jolt*14;
  const oP={x:118,y:CUSH+oj,S:1,seed:6,legs:{aL:-6,aR:6,sit:1},belt:{glow:st.beltGlow},o:{face:st.oFace||'neutral',blink:st.oAwake?blinkAt(T,6):1,tilt:st.oAwake?0:-8,armL:st.jolt>0.3?armL(-70,-150):armL(-30,-96,-1),armR:st.jolt>0.3?armR(70,-150):armR(32,-92,1),mid:neckPillow}};
  s+=seatFront(118)+seatFront(255)+seatFront(392)+seatFront(668)+seatFront(805)+seatFront(942);
  // jacket on the empty middle seat (left block) + backpack on the window seat (right block)
  s+=`<path d="M205,${CUSH-14} Q255,${CUSH-40-st.jolt*20} 305,${CUSH-12} L300,${CUSH+16} L210,${CUSH+16}Z" fill="#6B7F4A" stroke="${OL}" stroke-width="3"/>`;
  s+=`<g transform="translate(${st.packX||965},${CUSH-40-st.jolt*26}) rotate(${st.jolt*-12})"><rect x="-38" y="-46" width="76" height="86" rx="20" fill="#2F6F68" stroke="${OL}" stroke-width="4"/><rect x="-26" y="-6" width="52" height="34" rx="8" fill="#3E8A82" stroke="${OL}" stroke-width="3"/></g>`;
  s+=`<g transform="translate(118,${CUSH-10-st.jolt*22})"><path d="M-60,-6 Q0,-26 60,-6 L58,26 L-58,26Z" fill="#B7465A" stroke="${OL}" stroke-width="3"/><path d="M-50,4 L50,4 M-50,14 L50,14" stroke="#9A3446" stroke-width="3"/><rect x="-30" y="-60" width="60" height="40" rx="16" fill="#F4F1EC" stroke="${OL}" stroke-width="3" transform="rotate(${-6+st.jolt*20})"/></g>`;
  s+=body(nP,NEIGH);
  if(st.coffeeBlob) s+=st.coffeeBlob;
  s+=st.heroBelow||'';
  if(st.openBelt) s+=openBelt(805,st.openK||0);
  s+=st.hero||'';
  for(const x of ARMX) if(!(st.noArm&&st.noArm.includes(x))) s+=armrest(x);
  s+=st.heroFront||'';
  return s; }
// ----- HUD -----
function beltWidget(k,on,air){ if(k<=0.01) return ''; const col=on?'#3FE08A':'#FF6B5E'; let s=`<g transform="translate(26,20) scale(${k})"><rect width="322" height="86" rx="16" fill="#1d1b24" stroke="${col}" stroke-width="3"/>`;
  s+=`<g transform="translate(40,44)"><path d="M-24,-6 L24,-6" stroke="${col}" stroke-width="9" stroke-linecap="round"/>${on?`<rect x="-10" y="-14" width="20" height="16" rx="3" fill="#C9CED6"/>`:`<path d="M-24,4 L-6,14 M24,4 L6,14" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`}</g>`;
  s+=`<text x="78" y="38" font-size="22" font-weight="800" fill="${col}">SEAT BELT: ${on?'ON':'OFF'}</text>`;
  s+=`<text x="78" y="68" font-size="19" font-weight="800" fill="${air.bad?'#FF9A90':'#9FD6FF'}">${air.txt}</text>`;
  if(!on) s+=`<circle cx="300" cy="22" r="7" fill="#FF6B5E" opacity="${0.5+0.5*Math.sin(T*10)}"/>`;
  return s+`</g>`; }
function poll(x,y,sc,st={}){ if(sc<=0.01) return ''; const fill=clamp(st.fill==null?1:st.fill); let s='';
  s+=`<rect x="-300" y="-96" width="600" height="192" rx="22" fill="#fff" stroke="#2a2018" stroke-width="5"/><text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" fill="#2a2018">CLEAR SKY. SEAT BELT?</text>`;
  const row=(yy,txt,pct,cross,ok)=>{ let r=`<rect x="-276" y="${yy-24}" width="552" height="48" rx="14" fill="#F1ECE6"/><rect x="-276" y="${yy-24}" width="${552*pct*fill}" height="48" rx="14" fill="${ok?'#3FB27F':cross?'#E5383B':'#5EC8FF'}" opacity="${ok||cross?0.9:0.75}"/><text x="-258" y="${yy+10}" font-size="25" font-weight="800" fill="#2a2018">${txt}</text><text x="262" y="${yy+10}" text-anchor="end" font-size="25" font-weight="800" fill="#2a2018">${Math.round(pct*100*fill)}%</text>`;
    if(cross) r+=`<path d="M-270,${yy} L${-270+520*cross},${yy}" stroke="#2a2018" stroke-width="6" stroke-linecap="round"/>`;
    if(ok) r+=`<g transform="translate(292,${yy-22}) scale(${ok})"><circle r="24" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-11,0 L-3,8 L12,-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; return r; };
  s+=row(-6,"OFF. IT'S SAFE",0.78,st.cross||0,0)+row(56,'ON WHEN I SIT',0.22,0,st.ok||0);
  return `<g transform="translate(${x},${y}) scale(${sc})">${s}</g>`; }
function arrowLbl(x,y,txt,sc,col='#F6C945',fg='#2a2018',up=false){ if(sc<=0.01) return ''; const w=txt.length*19+36; return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="${up?18:-62}" width="${w}" height="44" rx="14" fill="${col}" stroke="#2a2018" stroke-width="4"/><text y="${up?49:-31}" text-anchor="middle" font-size="27" font-weight="800" fill="${fg}">${txt}</text>${up?`<path d="M-14,18 L14,18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`:`<path d="M-14,-18 L14,-18 L0,0Z" fill="${col}" stroke="#2a2018" stroke-width="4" stroke-linejoin="round"/>`}</g>`; }
function check(x,y,k){ if(k<=0.01) return ''; return `<g transform="translate(${x},${y}) scale(${k})"><circle r="20" fill="#3FB27F" stroke="#fff" stroke-width="4"/><path d="M-9,0 L-2,7 L10,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function slowmo(k,label){ if(k<=0.01) return ''; return `<rect x="0" y="0" width="1080" height="${30*k}" fill="#000"/><rect x="0" y="${608-26*k}" width="1080" height="${26*k}" fill="#000"/><g opacity="${k}"><text x="1050" y="${24+30*(1-k)}" text-anchor="end" font-size="22" font-weight="800" fill="#fff">${label}</text></g>`; }
// ----- BAD PATH -----
const LIEY=446, FLY=262;
function heroBad(t){ const ub=UB(), l0=LD0(), l1=LD1(), d0=D0(), sm=SM(), fz=FZ();
  let P={x:805,y:CUSH,th:0,S:1.04,seed:1,legs:{aL:-5,aR:5,sit:1},belt:{},o:{face:'neutral',lookX:2,blink:blinkAt(T,1),armL:armL(-60,-72),armR:armR(62,-74)}};
  const o=P.o, h10=P_('h1.0'), h11=P_('h1.1'), n22=P_('n2.2');
  if(t>=n22-0.1&&t<h10){ o.lookY=-6; o.lookX=3; o.face='neutral'; }
  if(t>=h10&&t<ub-0.35){ const k=(t-h10); o.lookX=Math.sin(k*3.2)*6; o.face='proud'; o.mouth=envOf('hero'); }
  if(t>=ub-0.4&&t<h11){ const k=E(t,ub-0.4,ub-0.1); o.armL=lerpA(armL(-60,-72),armL(-16,-84,-1),k); o.armR=lerpA(armR(62,-74),armR(18,-84,1),k); o.lookY=6; o.face='grin'; }
  if(t>=ub) P.belt={open:true};
  if(t>=h11-0.1&&t<l0+0.3){ const k=E(t,h11-0.1,h11+0.3); o.armL=lerpA(armL(-16,-84,-1),armL(-74,-196),k); o.armR=lerpA(armR(18,-84,1),armR(74,-196),k); o.face='happy'; o.mouth=envOf('hero'); }
  if(t>=l0){ const k=E(t,l0,l1); P.th=90*k; P.x=mix(805,822,k); P.y=mix(CUSH,LIEY,k); P.legs={aL:mix(-5,-2,k),aR:mix(5,6,k),sit:1-E(k,0,0.45)};
    const kA=E(t,l0+0.25,l1); o.armL=lerpA(armL(-74,-196),armL(-30,-98,-1),kA); o.armR=lerpA(armR(74,-196),armR(32,-94,1),kA); o.face=k<0.5?'happy':'neutral'; o.blink=k>0.7?1:o.blink; o.tilt=0; }
  // wave off the neighbour
  const f1e=PE('f1.0');
  if(t>=f1e+0.05&&t<f1e+0.9&&t<d0){ const w=Math.sin((t-f1e)*16); o.armR=armR(70+w*14,-150); o.face='neutral'; o.blink=1; }
  if(t>=l1&&t<d0){ o.blink=1; o.face=t>=P_('f1.0')-0.2&&t<f1e+0.95?'bored':'happy'; if(o.face==='happy') o.blink=1; }
  if(t>=d0){ const kq=E(t,d0,d0+0.28); const ks=t<sm?0:E(t,sm,fz-0.05); const lift=60*kq+(LIEY-FLY-60)*ks;
    P.y=LIEY-lift; P.th=90-12*ks+Math.sin((t-d0)*2.2)*3*ks; P.x=822-14*ks;
    const w=Math.sin((t-d0)*5)*1;
    o.armL=armL(-40+w*14,-206); o.armR=armR(106,-120+w*14); o.face=t<sm+0.4?'shock':'panic'; o.blink=0; o.sweat=t>sm+0.6; o.lookX=4; o.lookY=-5;
    P.legs={aL:-18+w*10,aR:24-w*8}; }
  return P; }
function badState(t){ const d0=D0(), sm=SM(), fz=FZ(), ub=UB();
  const jolt=t<d0?0:(t<d0+0.3?Math.sin(L(t,d0,d0+0.3)*Math.PI):0)+ (t>=sm? 0.55*E(t,sm,sm+0.6):0);
  return {jolt:clamp(jolt), drop:t<d0?0:E(t,d0,d0+0.4)*30+(t>sm?E(t,sm,fz)*40:0)}; }
function badPath(t){ let panel='', over='', shake=0;
  const n20=P_('n2.0'), n21=P_('n2.1'), n22=P_('n2.2'), h10=P_('h1.0'), h11=P_('h1.1'), f10=P_('f1.0'), f1e=PE('f1.0'), n30=P_('n3.0'), n31=P_('n3.1'), n32=P_('n3.2'), n33=P_('n3.3'), d0=D0(), sm=SM(), fz=FZ(), ub=UB(), l0=LD0(), l1=LD1();
  const P=heroBad(t); const BS=badState(t); JOLT=BS.jolt; DROPY=BS.drop;
  // camera
  const wide=[1.0,540,304], hero0=[1.16,700,292], hero=hero0, two=[1.04,600,318], drop=[1.0,560,300], fly=[1.07,620,286];
  let K=[[n20,wide],[n22-0.2,[1.02,560,300]],[h10-0.2,[1.02,570,300]],[h10+0.4,hero],[l1+0.2,hero],[f10-0.25,two],[d0-0.1,two],[d0+0.1,drop],[sm+0.5,drop],[fz,fly]];
  let cv=K[0][1]; for(let i=0;i<K.length-1;i++){ if(t>=K[i][0]&&t<K[i+1][0]){ const e=E(t,K[i][0],K[i+1][0]); cv=K[i][1].map((v,j)=>mix(v,K[i+1][1][j],e)); break;} if(t>=K[K.length-1][0]) cv=K[K.length-1][1]; }
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  if(t>=d0&&t<d0+0.45) shake=10*(1-L(t,d0,d0+0.45)); else if(t>=sm) shake=1.2;
  // neighbour state
  let st={jolt:BS.jolt,beltGlow:t>=n32+0.05,cup:true,lid:false,nFace:'neutral',nLook:-2};
  if(t>=n22) st.nLook=-2;
  if(t>=h10+0.2) st.nLook=5;
  if(t>=ub-0.1&&t<f10-0.1){ st.nFace='suspicious'; st.nLook=6; }
  if(t>=f10-0.15&&t<d0){ st.nFace='neutral'; st.nLook=6; st.nArmR=armR(70,-120); }
  if(t>=f1e+0.2&&t<d0){ st.nFace='bored'; st.nArmR=armR(30,-104,1); }
  if(t>=d0){ st.nFace='shock'; st.nArmR=armR(30,-104,1); }
  st.oAwake=t>=d0+0.15; st.oFace=t>=d0?'shock':'neutral';
  // coffee jumps out of her cup
  if(t>=d0){ const k=E(t,d0,d0+0.3)*0.4+(t>sm?E(t,sm,fz)*0.6:0); const cupP=[392+56,CUSH-140-BS.jolt*16]; st.coffeeBlob=blob(cupP[0]+8*k,cupP[1]-30-110*k,14+4*k,T*3); }
  // hero
  const lying=t>=l0;
  st.openBelt=t>=ub; st.openK=E(t,ub,ub+0.3);
  const hs=body(P,HERO);
  st.hero=hs;
  // peanut bag on his belly -> floats away
  let bag='';
  if(lying){ let bp=lw(P,0,-118), rot=-90+P.th*0; if(t<d0){ bp=lw(P,0,-104); bag=bagSvg(bp[0],bp[1]-26,-8); }
    else { const k=E(t,d0,d0+0.3)*0.3+(t>sm?E(t,sm,fz)*0.7:0); const b0=lw(P,0,-104); bag=bagSvg(mix(b0[0],480,k),mix(b0[1]-26,200,k),mix(-8,200,k),1.15); } }
  st.heroFront=bag;
  // phone floats out of his pocket
  if(t>=d0){ const k=E(t,d0,fz); st.heroFront+=`<g transform="translate(${mix(900,960,k)},${mix(470,300,k)}) rotate(${k*260})"><rect x="-14" y="-24" width="28" height="48" rx="6" fill="#222" stroke="${OL}" stroke-width="3"/><rect x="-10" y="-19" width="20" height="36" fill="#7FD3FF"/></g>`; }
  st.noArm=lying?[737,873]:[];
  panel+=cabin()+attendant()+rowsBehind({oldAwake:t>=d0})+psu(255,t>=fz-0.25,t>=fz-0.25?popS(t,fz-0.25):0)+psu(805,t<n22+0.05||t>=fz-0.25,t>=fz-0.25?popS(t,fz-0.25):0)+frontRow(st);
  // sign OFF zoom label
  if(t>=n22-0.05&&t<h10+0.3) over+=arrowLbl(SX(845),SY(150),'SIGN: OFF',popS(t,n22)*(1-A(t,h10,h10+0.3)),'#fff','#2a2018',true);
  if(t>=n21-0.05&&t<n22) over+=badge(SX(250),SY(176),'☀ CLEAR SKY',{sc:popS(t,n21)*(1-A(t,n22-0.2,n22)),fs:24,bg:'#BFE4FF'});
  // unbuckle CLICK
  if(t>=ub-0.05&&t<ub+0.8) over+=badge(SX(805)+120,SY(CUSH-90),'CLICK',{sc:popS(t,ub)*(1-A(t,ub+0.5,ub+0.8)),fs:26,bg:'#fff',rot:-6});
  if(t>=l1-0.2&&t<f10) over+=badge(SX(720),SY(330),'3 SEATS = 1 BED',{sc:popS(t,l1-0.2)*(1-A(t,f10-0.3,f10)),fs:24,bg:'#F6C945',rot:-3});
  if(t>=f1e+0.6&&t<d0) over+=zzz(SX(640),SY(380),f1e,1);
  // poll
  if(t>=h10-0.1&&t<n30) { const pk=popS(t,h10-0.05)*(1-A(t,n30-0.35,n30-0.05)); over+=poll(735,136,0.6*pk,{fill:A(t,h10,h10+1.3)}); }
  // no clouds / no warning
  if(t>=n30-0.05&&t<d0+0.1){ const k=popS(t,n30)*(1-A(t,d0-0.1,d0+0.1)); over+=badge(SX(250),SY(176),'NO CLOUDS',{sc:k,fs:24,bg:'#BFE4FF'}); }
  // drop: labels
  if(t>=d0-0.02&&t<sm+0.6) over+=badge(330,190,'DROP!',{sc:popS(t,d0)*(1-A(t,sm+0.3,sm+0.6))*1.4,fs:44,bg:'#E5383B',fg:'#fff',rot:-4});
  if(t>=sm) over+=slowmo(A(t,sm,sm+0.25),'SLOW-MO 0.1x');
  if(t>=n32){ const k=popS(t,n32); over+=check(SX(392)+58,SY(CUSH-76),k); over+=badge(SX(392),SY(CUSH+44),'BELTED = STAYS',{sc:k*(1-A(t,n33,n33+0.3)),fs:22,bg:'#3FB27F',fg:'#fff'}); }
  if(t>=n33-0.05){ const hd=lw(P,0,-236); over+=badge(SX(hd[0])+200,SY(hd[1])+70,'NO BELT',{sc:popS(t,n33),fs:26,bg:'#E5383B',fg:'#fff'}); }
  if(t>=n32+0.6&&t<fz+0.1){ const bp=[SX(480),SY(200)]; over+=badge(bp[0]-10,bp[1]+56,'ALSO NOT BUCKLED',{sc:popS(t,n32+0.6),fs:18,bg:'#fff',rot:4}); }
  if(t>=n33+0.25){ const hd=lw(P,0,-236); over+=arrowLbl(SX(hd[0])+10,SY(96)+6,'CEILING',popS(t,n33+0.25),'#F6C945','#2a2018',true); }
  if(t>=fz-0.25) over+=badge(SX(295),SY(150)+40,"NOW it's ON",{sc:popS(t,fz-0.2),fs:20,bg:'#FFB547',rot:-4});
  // HUD
  const on=t<ub, bad=t>=d0; over+=beltWidget(t<0.05?1:popS(t,0),on,{txt:bad?'AIR: BUMPY!':'SKY: CLEAR ✓',bad});
  return {panel,over,shake,P}; }
// ----- PAUSE DIAGRAM -----
function planeIcon(x,y,rot,sc){ return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})"><path d="M-90,0 Q-90,-18 -60,-20 L60,-20 Q96,-18 104,0 Q96,14 60,16 L-60,16 Q-90,16 -90,0Z" fill="#F4F1EC" stroke="${OL}" stroke-width="5"/><path d="M-84,-8 L-104,-50 L-80,-50 L-56,-18Z" fill="#DC273B" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-10,4 L-44,46 L-20,46 L30,6Z" fill="#C9CED6" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${-40+i*18}" cy="-6" r="4.5" fill="#7FB8E0" stroke="${OL}" stroke-width="2"/>`).join('')}<path d="M80,-12 Q92,-10 98,-2 L82,-2Z" fill="#2a3a55"/></g>`; }
function miniSeat(x,y,belted,lift,face){ let s=`<rect x="${x-40}" y="${y-150}" width="80" height="150" rx="16" fill="#3D5A80" stroke="${OL}" stroke-width="3"/><rect x="${x-44}" y="${y-8}" width="88" height="26" rx="10" fill="#4A6A94" stroke="${OL}" stroke-width="3"/>`;
  const P={x,y:y-6-lift,th:0,S:0.55,legs:{aL:-6+lift*0.1,aR:6-lift*0.1,sit:lift>4?0:1},belt:belted?{glow:true}:{open:true},o:{face,armL:lift>4?armL(-80,-170):armL(-60,-72),armR:lift>4?armR(80,-170):armR(62,-74),blink:0}};
  return s+body(P,belted?NEIGH:HERO); }
function pauseDiagram(t){ const a=P_('m1.1'), b=P_('m1.2'), c=P_('m1.3'), rw=P_('m1.4'); let s='';
  const fade=A(t,a-0.45,a-0.05)*(1-A(t,rw-0.3,rw)); s+=`<g clip-path="url(#pdc)" opacity="${fade}">`;
  let label='', lcol='#F6C945', lfg='#2a2018', lk=0;
  if(t<b){ // clear sky, invisible bumpy air
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="url(#winSky)" stroke="#fff" stroke-width="4"/>`;
    s+=`<circle cx="960" cy="170" r="60" fill="#FFF7D6" opacity=".7"/><circle cx="960" cy="170" r="28" fill="#FFF3B8"/>`;
    const k=A(t,a+0.9,a+1.4); // x-ray reveal of the bumpy air
    for(let r=0;r<4;r++){ let d=''; for(let x=380;x<=1040;x+=20){ const yy=250+r*58+Math.sin(x/38+T*2+r)*16*(x>640&&x<860?2.4:0.6); d+=(x===380?'M':'L')+x+','+yy; } s+=`<path d="${d}" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="12 10" opacity="${0.75*k}"/>`; }
    const cyc=((t-a)%2.2)/2.2; const px=mix(420,1000,cyc); const dip=(px>640&&px<860)?Math.sin((px-640)/220*Math.PI)*70:0;
    s+=planeIcon(px,300+dip,(px>640&&px<750)?12:(px>=750&&px<860)?-10:0,0.85);
    if(dip>20) s+=badge(px,300+dip-90,'BUMP!',{sc:1,fs:24,bg:'#E5383B',fg:'#fff',rot:-5});
    s+=badge(520,150,'NO CLOUDS',{sc:popS(t,a+0.1),fs:22,bg:'#fff'});
    s+=badge(750,500,'BUMPY AIR YOU CAN’T SEE',{sc:popS(t,a+1.0),fs:22,bg:'#141218',fg:'#fff'});
    label='CLEAR SKY ≠ SMOOTH AIR'; lk=popS(t,a); lcol='#F6C945';
  } else if(t<c){ // belted stays, unbelted flies
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#E7E2D8"/><rect x="370" y="96" width="680" height="70" rx="24" fill="#D2CCC1"/><path d="M370,166 L1050,166" stroke="${OL}" stroke-width="4"/>`;
    const cyc=((t-b)%1.6)/1.6; const dp=cyc<0.15?Math.sin(cyc/0.15*Math.PI)*16:0; const lift=Math.min(1,cyc/0.55)*210*(cyc<0.85?1:1-(cyc-0.85)/0.15);
    s+=g(`translate(0,${dp})`,miniSeat(560,500,true,0,'shock')+miniSeat(860,500,false,lift,lift>20?'panic':'neutral'));
    s+=badge(560,560,'BELT: STAYS ✓',{sc:popS(t,b+0.2),fs:22,bg:'#3FB27F',fg:'#fff'})+badge(860,560,'NO BELT: FLIES',{sc:popS(t,b+0.5),fs:22,bg:'#E5383B',fg:'#fff'});
    label='THE PLANE DROPS. YOU DON’T.'; lk=popS(t,b); lcol='#fff';
  } else { // the ceiling is not soft
    s+=`<rect x="370" y="96" width="680" height="440" rx="24" fill="#E7E2D8"/>`;
    s+=`<rect x="370" y="96" width="680" height="120" rx="24" fill="#BFB8AC" stroke="${OL}" stroke-width="4"/>`; for(let i=0;i<12;i++) s+=`<circle cx="${400+i*56}" cy="196" r="5" fill="#8E877C"/>`;
    s+=`<text x="710" y="166" text-anchor="middle" font-size="30" font-weight="800" fill="#4E4940" letter-spacing="3">CEILING</text>`;
    // pillow crossed out
    const pk=popS(t,c+0.2); s+=`<g transform="translate(600,380) scale(${pk})"><path d="M-90,-50 Q0,-74 90,-50 Q106,0 90,50 Q0,74 -90,50 Q-106,0 -90,-50Z" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M-60,-20 Q0,-34 60,-20" stroke="#D9D3CA" stroke-width="5" fill="none"/></g>`+stampX(600,380,80,popS(t,c+0.55));
    s+=`<g transform="translate(880,390)">${[0,1,2].map(i=>`<rect x="-70" y="${-80+i*44}" width="140" height="36" rx="4" fill="#9EA3AB" stroke="${OL}" stroke-width="3"/>`).join('')}</g>`+badge(880,510,'HARD PLASTIC',{sc:popS(t,c+0.7),fs:22,bg:'#141218',fg:'#fff'});
    label='CEILING ≠ PILLOW'; lk=popS(t,c); lcol='#E5383B'; lfg='#fff';
  }
  s+=badge(710,52,label,{sc:lk,fs:28,bg:lcol,fg:lfg});
  s+=`</g>`;
  if(t>=rw-0.25) s+=poll(705,330,0.62*popS(t,rw-0.25),{cross:A(t,rw+0.05,rw+0.4),ok:popS(t,rw+0.35)});
  return s; }
// ----- RIGHT MOVE -----
function goodPath(t){ let panel='', over='', shake=0;
  const G0=CLIP('n4').start-0.05, n41=P_('n4.1'), n41e=PE('n4.1'), n42=P_('n4.2'), n43=P_('n4.3'), gd=GD(), h30=P_('h3.0'), h31=P_('h3.1'), m20=P_('m2.0');
  JOLT=t>=gd&&t<gd+0.5?Math.sin(L(t,gd,gd+0.5)*Math.PI):0; DROPY=t>=gd?E(t,gd,gd+0.5)*30:0;
  const wide=[1.04,600,312], belt=[1.25,915,360];
  let cv=wide; if(t>=n41-0.3&&t<n41e+0.4){ const e=E(t,n41-0.3,n41-0.3+0.5)*(1-E(t,n41e,n41e+0.4)); cv=wide.map((v,j)=>mix(v,belt[j],e)); }
  CAM={s:cv[0],x:cv[1],y:cv[2]};
  if(t>=gd&&t<gd+0.45) shake=8*(1-L(t,gd,gd+0.45));
  const tight=E(t,n41+0.5,n41+0.9);
  const hj=-JOLT*12;
  const awake=t>=h30-0.05;
  let P={x:805,y:CUSH+hj,th:0,S:1.04,seed:1,legs:{aL:-5,aR:5,sit:1},belt:{glow:t>=n41+0.4,tight},o:{face:awake?'neutral':'happy',blink:awake?blinkAt(T,1):1,tilt:awake?0:7,armL:armL(-30,-98,-1),armR:armR(32,-94,1),mid:neckPillow,lookX:0}};
  if(t>=n41+0.3&&t<n41+0.9){ P.o.armR=armR(24,-80,1); P.o.armL=armL(-24,-80,-1); }
  if(JOLT>0.2){ P.o.face='happy'; }
  if(awake){ P.o.face=t<h31?'shock':'neutral'; P.o.lookX=t<h31?0:Math.sin((t-h31)*4)*6; P.o.mouth=envOf('hero'); P.o.armL=armL(-60,-72); P.o.armR=t>=h31?armR(48,-140,1):armR(62,-74); }
  let st={packX:985,jolt:JOLT,beltGlow:t>=gd+0.3,cup:true,lid:true,nFace:JOLT>0.3?'shock':'neutral',nLook:-2,oAwake:t>=gd+0.2,oFace:'neutral'};
  if(t>=h31) { st.nFace='bored'; st.nLook=6; }
  st.hero=body(P,HERO);
  // peanut bag flies up from his lap and lands on his head
  let bag; const lap=[905,CUSH-22];
  if(t<gd) bag=bagSvg(lap[0],lap[1],-6);
  else { const k=L(t,gd,h30-0.1); const top=150; const y=k<0.45?mix(lap[1],top,E(k,0,0.45)):mix(top,CUSH-326,clamp((k-0.45)/0.55)**2); bag=bagSvg(mix(lap[0],796,k),y,mix(-6,380,Math.min(1,k*1.1)),1.0); }
  st.heroFront=bag;
  panel+=cabin()+attendant()+rowsBehind({oldAwake:t>=gd})+psu(255,t>=gd+0.4,t>=gd+0.4?popS(t,gd+0.4):0)+psu(805,t>=gd+0.4,t>=gd+0.4?popS(t,gd+0.4):0)+frontRow(st);
  if(!awake) over+=zzz(SX(860),SY(250),G0,1);
  if(t>=n41+0.4&&t<n41e+0.4){ const k=popS(t,n41+0.45)*(1-A(t,n41e+0.1,n41e+0.4)); const y=SY(CUSH-72); over+=`<g opacity="${k}"><path d="M${SX(735)},${y+34} L${SX(735)},${y+46} L${SX(875)},${y+46} L${SX(875)},${y+34}" stroke="#F6C945" stroke-width="7" fill="none"/></g>`+badge(SX(805),y+90,'LOW + TIGHT',{sc:k,fs:30,bg:'#F6C945'})+badge(SX(805),y-70,'CLICK',{sc:popS(t,n41+0.55)*(1-A(t,n41+1.0,n41+1.2)),fs:26,bg:'#fff',rot:-5}); }
  if(t>=gd-0.02&&t<gd+0.9) over+=badge(330,190,'DROP!',{sc:popS(t,gd)*(1-A(t,gd+0.6,gd+0.9))*1.4,fs:42,bg:'#E5383B',fg:'#fff',rot:-4});
  if(t>=n43) over+=badge(SX(805),SY(CUSH+48),'STILL IN SEAT ✓',{sc:popS(t,n43)*(1-A(t,m20-0.3,m20)),fs:24,bg:'#3FB27F',fg:'#fff'});
  if(t>=n43-0.2) over+=check(SX(392)+58,SY(CUSH-76),popS(t,n43-0.2))+check(SX(805)+64,SY(CUSH-76),popS(t,n43));
  if(t>=h30-0.12&&t<h31+0.4) over+=badge(SX(860),SY(150),'PLOP',{sc:popS(t,h30-0.1)*(1-A(t,h31,h31+0.4)),fs:24,bg:'#fff',rot:8});
  over+=beltWidget(popS(t,G0),true,{txt:t>=gd?'AIR: BUMPY. YOU: FINE':'SKY: CLEAR ✓',bad:false});
  return {panel,over,shake,P}; }
// ----- PUNCHLINE: boarding pass -----
function punch(t){ let s=''; const st=P_('m2.0')-0.1, m20=P_('m2.0'), m21=P_('m2.1'), m20e=PE('m2.0');
  s+=`<rect width="1080" height="608" fill="url(#passBg)"/>`;
  for(let i=0;i<6;i++){ const x=((i*230+T*30)%1400)-200; s+=`<g opacity=".5"><ellipse cx="${x}" cy="${90+i%3*170}" rx="70" ry="22" fill="#fff"/><ellipse cx="${x+40}" cy="${80+i%3*170}" rx="50" ry="22" fill="#fff"/></g>`; }
  const k=popS(t,st+0.05); s+=`<g transform="translate(705,312) scale(${k*0.9}) rotate(-3)">`;
  s+=`<rect x="-330" y="-180" width="660" height="360" rx="26" fill="#FFFDF8" stroke="${OL}" stroke-width="5"/><path d="M-330,-110 L330,-110 L330,-154 Q330,-180 304,-180 L-304,-180 Q-330,-180 -330,-154Z" fill="#2F4A78"/>`;
  s+=`<text x="-300" y="-134" font-size="30" font-weight="800" fill="#fff" letter-spacing="2">BOARDING PASS</text><text x="300" y="-134" text-anchor="end" font-size="22" font-weight="800" fill="#F6C945">MR FINE AIR</text>`;
  s+=`<path d="M170,-110 L170,180" stroke="#C9C2B6" stroke-width="3" stroke-dasharray="10 8"/>`;
  const field=(x,y,lab,val,hl,col='#2a2018')=>`<text x="${x}" y="${y}" font-size="18" font-weight="800" fill="#8a8590">${lab}</text><text x="${x}" y="${y+40}" font-size="36" font-weight="800" fill="${col}">${val}</text>${hl?`<rect x="${x-10}" y="${y+6}" width="${val.length*24+24}" height="46" rx="10" fill="none" stroke="#E5383B" stroke-width="5" opacity="${hl}"/>`:''}`;
  s+=field(-300,-70,'PASSENGER','YOU',0)+field(-60,-70,'FLIGHT','MF 404',0);
  s+=field(-300,30,'FROM','SEAT 23B',0)+field(-60,30,'TO',t>=m21?'CEILING ▲':'SEAT 23B',t>=m21?popS(t,m21):0,t>=m21?'#E5383B':'#2a2018');
  s+=field(-300,110,'CLASS','NO BELT',0);
  for(let i=0;i<26;i++) s+=`<rect x="${200+i*4.4}" y="-80" width="${i%3?2:3.5}" height="200" fill="#2a2018" opacity="${i%5?0.9:0.5}"/>`;
  s+=`</g>`;
  if(t>=m20+1.1){ const kk=popS(t,m20+1.15,0.25); s+=`<g transform="translate(880,452) rotate(-10) scale(${(2-kk)*kk})" opacity="${kk}"><rect x="-150" y="-40" width="300" height="80" rx="12" fill="none" stroke="#E5383B" stroke-width="8"/><text x="0" y="16" text-anchor="middle" font-size="40" font-weight="800" fill="#E5383B">FREE UPGRADE!</text></g>`; }
  
  if(t<st+0.15) s+=`<rect width="1080" height="608" fill="#fff" opacity="${1-L(t,st,st+0.15)}"/>`;
  return s; }
// ----- TIP -----
function tipIcon(kind){ let s='';
  if(kind==='belt') s=`<path d="M-34,0 Q0,12 34,0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-12" y="-6" width="24" height="18" rx="4" fill="#F6C945"/><circle cx="0" cy="-34" r="11" fill="#fff"/><path d="M0,-22 L0,-6" stroke="#fff" stroke-width="7"/>`;
  if(kind==='sign') s=`<rect x="-34" y="-22" width="68" height="44" rx="8" fill="#6D6A66" stroke="#fff" stroke-width="3"/><circle cx="0" cy="-8" r="4" fill="#fff"/><path d="M0,-4 L0,6 M-9,2 L9,2 M-13,10 Q0,18 13,10" stroke="#fff" stroke-width="3" fill="none"/><text x="0" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">OFF</text>`;
  if(kind==='tight') s=`<path d="M-36,-6 L36,-6" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-36,14 L-20,14 M36,14 L20,14" stroke="#F6C945" stroke-width="5" stroke-linecap="round"/><path d="M-20,8 L-12,14 L-20,20 M20,8 L12,14 L20,20" stroke="#F6C945" stroke-width="4" fill="none"/>`;
  return s; }
function tip(t){ let over=''; const q=CLIP('m3').start, p1=P_('m3.1'), e=PE('m3.1');
  over+=badge(710,58,'ON A PLANE',{sc:popS(t,q),fs:32,bg:'#2F4A78',fg:'#fff'});
  const tile=(x,y,ts,ic,lines,bgc,hl)=>{ if(t<ts) return ''; const k=popS(t,ts)*(hl?1.06+0.025*Math.sin(T*6):1); const fs=25; const y0=lines.length==1?10:-8;
    return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-166" y="-78" width="332" height="156" rx="20" fill="${bgc}" stroke="${hl?'#F6C945':'#fff'}" stroke-width="${hl?8:5}"/><g transform="translate(-116,0) scale(1.25)">${tipIcon(ic)}</g>${lines.map((l,i)=>`<text x="50" y="${y0+i*(fs+8)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff">${l}</text>`).join('')}</g>`; };
  over+=tile(560,230,q+0.05,'belt',['BELT ON','WHEN YOU SIT'],'#3FB27F',t<p1);
  over+=tile(870,400,p1,'sign',['EVEN IF THE','SIGN IS OFF'],'#3E6FC0',t>=p1&&t<e+0.2);
  
  return over; }
// ----- scene -----
function scene(t){
  let panel='', cam={s:1,x:540,y:304}, gray=false, over='', fine=null, shake=0, rot=0, scr=null;
  const M1=CLIP('m1'), N4=CLIP('n4'), M2=CLIP('m2'), M3=CLIP('m3'), M4=CLIP('m4');
  const pauseAt=M1.start-0.15, rwEnd=N4.start-0.05, rwStart=rwEnd-1.0, PU=P_('m2.0')-0.1;
  const fz=FZ(), HK=P_('n2.0')-0.45;
  if(t<HK+0.45){ // HOOK: flash-forward of the float in ultra slow-mo
    const tt=mix(fz-1.25,fz-0.75,t/(HK+0.45)); const keep=T; T=tt; const b=badPath(tt); T=keep; panel=b.panel; cam=CAM; shake=0.8;
    over=b.over;
    if(t<HK){ const hd=lw(b.P,0,-236); over+=arrowLbl(SX(hd[0])+10,SY(96)+6,'CEILING',popS(t,0.25),'#F6C945','#2a2018',true); }
    over+=`<g opacity="${A(t,0.1,0.4)}"><rect x="760" y="560" width="300" height="40" rx="8" fill="#141218" opacity=".8"/><text x="910" y="588" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">FLIGHT MF 404 · NOW</text></g>`;
    if(t>=HK){ const k=L(t,HK,HK+0.45); over+=`<rect width="1080" height="608" fill="#fff" opacity="${Math.sin(k*Math.PI)}"/>`; }
  }
  else if(t<pauseAt){ const tt=Math.min(t,fz); const keep=T; if(t>fz) T=fz; const b=badPath(tt); T=keep; panel=b.panel; over=b.over; cam=CAM; shake=t>fz?0:b.shake;
    const card=HK+0.45; if(t<card+1.2){ const k=popS(t,card)*(1-A(t,card+0.9,card+1.2)); over+=`<rect x="0" y="236" width="1080" height="${136*k}" y2="0" fill="#141218" opacity="${0.8*k}" transform="translate(0,${68*(1-k)})"/>`+badge(540,304,'10 SECONDS EARLIER',{sc:k,fs:44,bg:'#F6C945'}); }
    if(t>=fz) over+=`<rect width="1080" height="608" fill="#fff" opacity="${0.55*(1-A(t,fz,fz+0.25))}"/>`;
    if(t>=fz+0.25) over+=badge(560,548,'BAD IDEA',{sc:popS(t,fz+0.3),bg:'#E5383B',fg:'#fff',fs:46,rot:-3}); }
  else if(t<rwStart){
    gray=true; const keep=T; T=fz; const b=badPath(fz); T=keep; panel=b.panel; cam=CAM;
    over+=`<g opacity="${A(t,pauseAt,pauseAt+0.2)}"><rect x="34" y="34" width="14" height="46" fill="#141218"/><rect x="58" y="34" width="14" height="46" fill="#141218"/><text x="88" y="70" font-size="30" font-weight="800" fill="#141218" stroke="#fff" stroke-width="5" paint-order="stroke">PAUSED</text></g>`;
    const v=P_('m1.1'), sq=P_('m1.2'), ho=P_('m1.3'), rw=P_('m1.4');
    if(t>=v-0.45) over+=`<rect x="330" y="0" width="750" height="608" fill="#141218" opacity="${0.93*A(t,v-0.45,v-0.05)}"/>`;
    over+=pauseDiagram(t);
    { const pk=A(t,pauseAt,v+0.2); CAM={s:cam.s*(1+0.045*pk),x:cam.x-12*pk,y:cam.y-6*pk}; cam=CAM; }
    const wi=A(t,pauseAt,pauseAt+0.9), fx=mix(-120,150,wi);
    let o={x:fx,y:575,s:0.86,mouth:fineMouth(),walk:t<pauseAt+0.9?(t*2)%1:null,armL:[-8,2],armR:[40,60],handR:'remote',remoteAng:70,
      emo:t<v?'neutral':t<sq?'curious':t<ho?'serious':t<rw?'worried':'neutral'};
    if(t<pauseAt+1.1&&t>=pauseAt+0.9){o.armR=[70,50];o.press=true}
    if(t>=rw){o.armR=[70,50];o.press=t>rw+0.1&&t<rw+0.5}
    fine=o;
  }
  else if(t<rwEnd){
    const k=L(t,rwStart,rwEnd); const back=mix(fz,P_('n3.0')-0.2,Math.pow(k,0.8));
    const keep=T; T=back; const b=badPath(back); T=keep;
    panel=b.panel; cam=CAM; gray=k<0.4;
    over=`<g><path d="M40,40 L60,58 L40,76Z M64,40 L84,58 L64,76Z" fill="#fff" stroke="#141218" stroke-width="3" transform="rotate(180,62,58)"/><text x="100" y="70" font-size="30" font-weight="800" fill="#fff" stroke="#141218" stroke-width="5" paint-order="stroke">REWIND</text></g>`;
    for(let i=0;i<5;i++){const yy=(i*137+t*900)%608;over+=`<rect x="0" y="${yy}" width="1080" height="${6+i%3*4}" fill="#fff" opacity=".25"/>`}
    fine={x:150,y:575,s:0.86,armR:[70,50],handR:'remote',remoteAng:70,press:true,mouth:0,emo:'neutral'};
  }
  else if(t<PU){ const r=goodPath(t); panel=r.panel; over=r.over; cam=CAM; shake=r.shake;
    fine={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=P_('h3.1')) { fine.emo='curious'; }
  }
  else if(t<M3.start){ scr=punch(t); cam={s:1,x:540,y:304};
    const m20=P_('m2.0'), m21=P_('m2.1'), m21e=PE('m2.1');
    let f={x:150,y:575,s:0.86,mouth:fineMouth(),emo:'neutral'};
    if(t>=m20+0.4&&t<m21e+0.3){ f.armR=[120,-10]; f.handR='point'; f.emo='curious'; }
    if(t>=m21) f.smile=true;
    f.wink=t>m21e-0.1&&t<m21e+0.55; if(f.wink) f.smile=true;
    fine=f;
  }
  else if(t<M4.start){
    const keep=T; T=P_('h3.1')+0.6; const r=goodPath(T); T=keep; panel=r.panel; cam=CAM;
    panel+=`<rect x="-6000" y="-3000" width="20000" height="8000" fill="#14181f" opacity=".86"/>`;
    over+=tip(t);
    let o={x:150,y:575,s:0.95,mouth:fineMouth(),emo:'serious'};
    if(t>=P_('m3.1')&&t<M4.start-0.3){o.armR=[120,-10];o.handR='point'}
    fine=o;
  }
  else {
    const e0=M4.start-0.2;
    scr=`<rect x="0" y="0" width="1080" height="608" fill="url(#cardbg)"/><g opacity="${A(t,e0,e0+0.3)}"><text x="740" y="230" text-anchor="middle" font-size="98" font-weight="800" fill="#1C1A20" letter-spacing="-2">MR FINE</text>
      <text x="740" y="305" text-anchor="middle" font-size="42" font-weight="700" fill="#1f1b24" opacity="${A(t,e0+0.3,e0+0.6)}">Stretching out can wait.</text>
      <g transform="translate(752,390) scale(${popS(t,P_('m4.1'))})"><text x="0" y="0" text-anchor="middle" font-size="48" font-weight="800" fill="#E86A90">YOUR LIFE CAN'T.</text></g></g>`;
    const m=fineMouth();
    fine={x:300,y:548,s:1.4,mouth:m,armR:t<P_('m4.1')?[150+Math.sin(t*14)*12,10]:[30,150],handR:t<P_('m4.1')?'':'thumb',wink:t>M4.start+M4.dur+0.3,emo:'neutral',smile:t>M4.start+M4.dur+0.2};
    return {panel:'',cam:{s:1,x:540,y:304},gray:false,over:mrFine(fine),scr,shake:0,rot:0};
  }
  over=(fine?mrFine(fine):'')+over;
  return {panel,cam,gray,over,shake,rot,scr};
}
const DEFS2=`<defs><linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8FD6"/><stop offset=".6" stop-color="#8CC4EC"/><stop offset="1" stop-color="#D4EAF8"/></linearGradient>
<radialGradient id="signGlow"><stop offset="0" stop-color="#FFC56A" stop-opacity=".8"/><stop offset="1" stop-color="#FFC56A" stop-opacity="0"/></radialGradient>
<linearGradient id="passBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB3E8"/><stop offset="1" stop-color="#CFE7F8"/></linearGradient>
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
      <text x="540" y="548" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">WHAT IF YOU SKIP THE</text>
      <text x="540" y="618" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" letter-spacing="-1">SEAT BELT ON A PLANE?</text>`;
  s+=captions(t);
  document.getElementById('v').innerHTML=s;
}
window.render=render;
