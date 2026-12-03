def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def tink(t,g=0.12,f=2350):
    n=int(0.5*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*f*tt)+0.6*np.sin(2*np.pi*f*1.58*tt)+0.3*np.sin(2*np.pi*f*2.38*tt))*env(n,0.0008,0.07)*g)
def scratch(t,g=0.2):
    n=int(0.35*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); f=900+700*np.sin(2*np.pi*5*tt)
    add(sfx,t,(x-lp(x,3))*0.5*np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/0.35)*g)
def icestep(t,g=0.1):  # crisp click on ice + tiny slide hiss
    n=int(0.04*sr); tt=np.arange(n)/sr; add(sfx,t,np.sin(2*np.pi*1500*tt)*env(n,0.0005,0.008)*g)
    n=int(0.12*sr); x=rng.standard_normal(n); x=x-lp(x,4); add(sfx,t+0.01,x*env(n,0.002,0.03)*g*0.35)
def pat(t,g=0.08,f=420):
    n=int(0.06*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*f*tt)*0.6+lp(rng.standard_normal(n),6)*0.8)*env(n,0.001,0.02)*g)
def squeak(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=1300+500*tt/d+80*np.sin(2*np.pi*18*tt); x=np.sin(2*np.pi*np.cumsum(f)/sr)+0.3*np.sin(4*np.pi*np.cumsum(f)/sr)
    add(sfx,t,x*np.minimum(1,tt/0.02)*np.minimum(1,(d-tt)/0.06)*g)
def downwhoosh(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); k=tt/d; y=np.zeros(n); w=int(8+60*0)
    y=lp(x,10)*(1-k)+lp(x,60)*k; add(sfx,t,y*np.sin(np.pi*k)**1.5*g)
def roll(a,b,g):  # low timpani roll that swells
    t=a
    while t<b:
        k=(t-a)/max(1e-6,b-a); n=int(0.12*sr); tt=np.arange(n)/sr
        add(mus,t,np.sin(2*np.pi*(70+10*rng.random())*tt)*env(n,0.002,0.06)*g*(0.3+0.7*k)); t+=0.055
def flaps(a,b,g):
    t=a
    while t<b: n=int(0.05*sr); add(sfx,t,lp(rng.standard_normal(n),5)*env(n,0.002,0.02)*g); t+=0.08
def buzz(t,g=0.12):
    n=int(0.45*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*110*tt))*0.6+np.sign(np.sin(2*np.pi*116*tt))*0.4; add(sfx,t,lp(x,6)*np.minimum(1,(0.45-tt)/0.05)*g)
def wobble(a,b,g=0.05):
    n=int((b-a)*sr); tt=np.arange(n)/sr; f=520+60*np.sin(2*np.pi*2.2*tt); add(sfx,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,tt/0.1)*np.minimum(1,(n/sr-tt)/0.1)*g)
def squawk(t,g=0.16,d=0.32):
    n=int(d*sr); tt=np.arange(n)/sr; f=620+260*np.sin(np.pi*tt/d)+40*np.sin(2*np.pi*30*tt); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.5+np.sin(2*np.pi*np.cumsum(f)*2/sr)*0.3
    add(sfx,t,lp(x,5)*np.sin(np.pi*tt/d)*g)
def slide(t,d,f0,f1,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)*(1+0.01*np.sin(2*np.pi*6*tt)); add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)+0.2*np.sin(4*np.pi*np.cumsum(f)/sr))*np.minimum(1,tt/0.03)*np.minimum(1,(d-tt)/0.08)*g)
def boing(t,g=0.15):
    n=int(0.5*sr); tt=np.arange(n)/sr; f=180+120*np.sin(2*np.pi*9*tt)*np.exp(-tt*5); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.002,0.18)*g)
def glock(t,m,g=0.1):
    n=int(0.9*sr); tt=np.arange(n)/sr; f=440*2**((m-69)/12); add(mus,t,(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.76*tt))*env(n,0.001,0.22)*g)
def fanfare(t,g=0.14):
    for m_,o,d in [(67,0,0.18),(72,0.18,0.18),(76,0.36,0.18),(79,0.54,0.7)]:
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); x=sum(np.sin(2*np.pi*f*h*tt)/h for h in range(1,6)); add(mus,t+o,x*np.minimum(1,tt/0.02)*np.minimum(1,(d-tt)/0.05)*g)
def drumroll(a,b,g=0.08):
    t=a
    while t<b: n=int(0.03*sr); k=(t-a)/max(1e-6,b-a); add(sfx,t,rng.standard_normal(n)*env(n,0.001,0.012)*g*(0.4+0.6*k)); t+=0.04
# ===== ep24: skip the seat belt on a plane. Music per scene:
# hook: slow-mo heartbeat + deep wind + reverse swell -> tape-rewind squeal + card pop
# -> calm cabin: soft bossa 'lounge' (Rhodes chords, bass, rim, shaker) + cabin air + PA chime as the sign goes OFF, belt CLICK, bag crinkle, snores
# -> 'No clouds. No warning.': music drops out, only cabin air + one low piano note
# -> DROP: boom + bin rattle + whoosh up + coffee slosh -> slow-mo: pitch-down whoosh, slow heartbeat, timpani roll -> sign 'ding' (too late) -> FREEZE sting + silence
# -> pause: thinking keys, plane fly-by whoosh, bump thumps, knock on hard plastic + wrong buzzer -> rewind sweep
# -> right move: lounge again, belt click + strap zip, drop thump + rattle (music keeps playing), bag whoosh + plop, sign ding, comic pizzicato
# -> punchline: airline ding-dong, upgrade fanfare, stamp THUD, slide whistle -> calm tip pad -> end chime
def cabinair(a,b,g):
    n=int((b-a)*sr); x=rng.standard_normal(n); y=lp(x,90)*3.2+lp(x,18)*0.25; tt=np.arange(n)/sr
    add(sfx,a,y*np.minimum(1,tt/0.4)*np.minimum(1,(n/sr-tt)/0.4)*g)
def rhodes(t,m,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m-69)/12)
    x=(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*2*f*tt)+0.08*np.sin(2*np.pi*3*f*tt))*(1+0.18*np.sin(2*np.pi*5*tt))
    add(mus,t,x*np.minimum(1,tt/0.01)*np.exp(-tt/(d*0.6))*np.minimum(1,(d-tt)/0.05)*g)
def lounge(a,b,g=1.0,bpm=96):
    beat=60/bpm; prog=[[57,60,64,67],[50,54,57,60,64],[55,59,62,66],[48,52,55,59]]; bass=[45,50,43,48]; t=a; i=0
    while t<b-0.05:
        bar=(i//8)%4; ch=prog[bar]; st=i%8
        if st in (0,3,6):
            for m_ in ch[1:]: rhodes(t,m_+12,beat*1.4,0.032*g)
        if st in (0,4): add(mus,t,note(bass[bar]-12,beat*0.9,0.15*g,0.6))
        if st==3 or st==7: add(mus,t,note(bass[bar]-5,beat*0.5,0.09*g,0.6))
        if st in (2,5): n=int(0.025*sr); add(mus,t,np.sin(2*np.pi*1700*np.arange(n)/sr)*env(n,0.0005,0.006)*0.08*g)
        n=int(0.04*sr); add(mus,t,(rng.standard_normal(n)-lp(rng.standard_normal(n),3))*env(n,0.002,0.012)*(0.05 if st%2 else 0.03)*g)
        t+=beat/2; i+=1
def chime2(t,g=0.16):  # airline PA 'ding-dong'
    for f_,o in [(1175,0),(880,0.42)]:
        n=int(1.4*sr); tt=np.arange(n)/sr; add(sfx,t+o,(np.sin(2*np.pi*f_*tt)+0.3*np.sin(2*np.pi*f_*2.01*tt))*env(n,0.003,0.5)*g)
def rattle(a,b,g):
    t=a
    while t<b:
        k=(t-a)/max(1e-6,b-a); n=int(0.03*sr); x=rng.standard_normal(n); add(sfx,t,(x-lp(x,3))*env(n,0.001,0.01)*g*(1-k)); t+=0.03+0.02*rng.random()
def crinkle(t,d,g=0.06):
    tt=t
    while tt<t+d: n=int(0.02*sr); x=rng.standard_normal(n); add(sfx,tt,(x-lp(x,2))*env(n,0.0005,0.004)*g*rng.random()); tt+=0.012+0.02*rng.random()
def slosh(t,g):
    n=int(0.4*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),30)*np.sin(2*np.pi*7*tt)*np.sin(np.pi*tt/0.4); add(sfx,t,x*g*3)
def thud(t,g):
    n=int(0.35*sr); tt=np.arange(n)/sr; f=np.linspace(120,50,n); add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)+lp(rng.standard_normal(n),6)*0.6)*env(n,0.001,0.07)*g)
def knock(t,g=0.2):
    n=int(0.08*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*620*tt)+0.6*np.sin(2*np.pi*1310*tt))*env(n,0.0005,0.02)*g)
def zipup(t,d,g):
    tt=t; k=0
    while tt<t+d: n=int(0.012*sr); add(sfx,tt,rng.standard_normal(n)*env(n,0.0005,0.003)*g); tt+=0.018-0.008*(tt-t)/d
def swell(a,d,g):  # reverse cymbal-ish swell
    n=int(d*sr); x=rng.standard_normal(n); x=x-lp(x,3); tt=np.arange(n)/sr; add(sfx,a,x*(tt/d)**2.5*g)
def lowpiano(t,m,g):
    n=int(3*sr); tt=np.arange(n)/sr; f=440*2**((m-69)/12); add(mus,t,(np.sin(2*np.pi*f*tt)+0.5*np.sin(4*np.pi*f*tt)+0.2*np.sin(6*np.pi*f*tt))*env(n,0.004,1.0)*g)
def wind(a,b,g):
    n=int((b-a)*sr); x=lp(rng.standard_normal(n),60); tt=np.arange(n)/sr; add(sfx,a,x*(1+0.6*np.sin(2*np.pi*0.7*tt))*np.minimum(1,tt/0.3)*np.minimum(1,(n/sr-tt)/0.3)*g*3)
def snore(t,g=0.05):
    n=int(0.7*sr); tt=np.arange(n)/sr; f=80+20*np.sin(np.pi*tt/0.7); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.4+lp(rng.standard_normal(n),12)*1.4; add(sfx,t,lp(x,10)*np.sin(np.pi*tt/0.7)**2*g)
def tape(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=np.linspace(300,2400,n)**1.0; add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.6+lp(rng.standard_normal(n),4)*0.5)*np.sin(np.pi*tt/d)*g)
# ---- times
n10=P('n1.0'); n20=P('n2.0'); n21=P('n2.1'); n22=P('n2.2'); h10=P('h1.0'); h11=P('h1.1'); h11e=PE('h1.1'); f10=P('f1.0'); f1e=PE('f1.0')
n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2'); n33=P('n3.3'); n33e=PE('n3.3')
D0=n31+0.12; SM=D0+0.3; FZ=n33e+0.3; UB=h10+1.75; LD0=h11e+0.05; HK=n20-0.45
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); rw=P('m1.4')
G0=C['n4']['start']-0.05; n41=P('n4.1'); n42=P('n4.2'); n43=P('n4.3'); GD=n42+0.08; h30=P('h3.0'); h31=P('h3.1')
m20=P('m2.0'); m21=P('m2.1'); m21e=PE('m2.1'); PU=m20-0.1
tip=C['m3']['start']; end=C['m4']['start']-0.2
# ---------------- MUSIC
heartbeat(0.05,HK,0.26); roll(0.6,HK-0.1,0.09)
lounge(n20-0.1,n30-0.05,1.0,96)
lowpiano(n30+0.05,33,0.14); lowpiano(n31-0.4,32,0.1)
heartbeat(SM+0.2,FZ-0.1,0.15); roll(n32,FZ-0.05,0.12)
sting(FZ-0.03,0.55)
keys(pause+0.25,rwS,1.3)
lounge(rwE+0.05,PU-0.1,0.85,96)
for i,m_ in enumerate([72,74,76,79,76,74]): pluck(h31+0.05+i*0.12,m_,0.07,0.25)
fanfare(m20+0.85,0.1)
pad(m21e+0.3,tip-0.1,[57,60,64],0.05)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(FZ+0.9,pause,0.0)
k=int(0.06*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# ---------------- SFX
# hook (slow-mo float)
wind(0.0,HK+0.1,0.08); swell(0.3,HK-0.3,0.05); whoosh(0.2,1.6,0.05)
tape(HK,0.45,0.07); whoosh(HK,0.5,0.1); pop(n20-0.05,0.12)
# cabin air through the cabin scenes
cabinair(HK+0.2,FZ,0.05); cabinair(rwE,PU,0.045)
chime2(n22+0.15,0.11)
pop(n21,0.08)
for i in range(4): blip(h10+0.05+i*0.25)
click(UB,0.3); zipup(UB+0.05,0.2,0.04)
whoosh(h11,0.5,0.05); crinkle(LD0+0.2,0.7,0.05); whoosh(LD0,0.9,0.06); thud(LD0+0.85,0.12)
whoosh(f1e+0.05,0.5,0.05); crinkle(f1e+0.1,0.4,0.03)
for ts in [f1e+0.9,f1e+2.1]:
    if ts<n31-0.3: snore(ts,0.06)
# the drop
boom(D0,0.32); thud(D0,0.3); rattle(D0,D0+1.2,0.12); whoosh(D0,0.7,0.14); slosh(D0+0.05,0.08); crinkle(D0+0.05,0.5,0.06)
downwhoosh(SM,2.2,0.12); whoosh(SM+0.4,2.4,0.04)
for ts in [n32+0.05]: pop(ts,0.1)
pop(n33,0.12); pop(n33+0.25,0.1)
ding(FZ-0.25,0.16)
n_=int(0.05*sr); add(sfx,FZ,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.5)
pop(FZ+0.3,0.14)
# pause diagram
whoosh(a1-0.4,0.6,0.12); pop(a1,0.12)
cyc0=a1
for j in range(5):
    ts=cyc0+j*2.2
    if ts<b1-0.3: whoosh(ts,2.0,0.05); thud(ts+2.2*0.42,0.1)
pop(b1,0.12)
for j in range(4):
    ts=b1+j*1.6
    if ts<c1-0.1: thud(ts+0.02,0.12); whoosh(ts+0.05,0.8,0.05)
pop(c1,0.12); knock(c1+0.7,0.2); knock(c1+0.85,0.2); buzz(c1+0.6,0.08)
pop(rw-0.25); click(rw,0.2); ding(rw+0.35,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+lp(rng.standard_normal(n_),8)*0.05)*np.sin(np.pi*tt/1.0))
# right move
snore(G0+0.4,0.05)
click(n41+0.55,0.3); zipup(n41+0.6,0.3,0.05); pop(n41+0.45,0.08)
thud(GD,0.26); boom(GD,0.12); rattle(GD,GD+0.8,0.09); whoosh(GD,0.6,0.1); crinkle(GD+0.05,0.5,0.06)
ding(GD+0.4,0.12)
pop(n43,0.1)
whoosh(h30-0.6,0.5,0.05); crinkle(h30-0.12,0.25,0.07); thud(h30-0.1,0.06)
# punchline
n_=int(0.05*sr); add(sfx,PU,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.4)
chime2(PU+0.05,0.1)
thud(m20+1.15,0.3); boom(m20+1.15,0.08)
slide(m21-0.05,0.7,500,1400,0.06); pop(m21,0.12)
for k2 in ['m3.0','m3.1']: blip(P(k2))
blip(PE('m3.1')+0.1)
pop(tip,0.12)
