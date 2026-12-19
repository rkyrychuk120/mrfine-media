# ===== ep39: heater on an extension cord. Sound experiment: the MELTING LULLABY. A music-box lullaby plays while she sleeps;
# as the cord heats up the music box goes out of tune and slows down (like a melting record), then stops dead on 'burnt toast'.
def wordT(n,w,k=0):
    c=C[n]; i=0
    for cap in tl['caps']:
        if cap['start']<c['start']-0.01 or cap['start']>c['start']+c['dur']+0.01: continue
        for x in cap['words']:
            if ''.join(ch for ch in x[0].lower() if ch.isalpha() or ch=="'")==w:
                if i==k: return x[1],x[2]
                i+=1
    return c['start'],c['start']
h10,h10e,h11,h11e=P('h1.0'),PE('h1.0'),P('h1.1'),PE('h1.1'); n10,n10e=P('n1.0'),PE('n1.0')
h20,h20e,h21,h21e=P('h2.0'),PE('h2.0'),P('h2.1'),PE('h2.1'); n20,n20e,n30,n30e=P('n2.0'),PE('n2.0'),P('n3.0'),PE('n3.0')
h30,h30e=P('h3.0'),PE('h3.0'); h3c=C['h3']['start']
CLICK=wordT('h1','cord')[1]-0.06; EASY=wordT('h1','easy')[0]; DROPJ=EASY+0.05
RUG0=h20-0.15; RUG1=h20e+0.05; XR=wordT('h2','so')[0]-0.1; KNOB0=h21+0.15; KNOB1=h21e-0.1
C1A=h21e+0.12; C1B=n20-0.08; C2A=n20e+0.1; C2B=n30-0.08
SOFT=wordT('n3','soft')[0]; SMELL=wordT('n3','something')[0]; CAT=wordT('n3','smells')[0]+0.1
SIT0=h3c+0.05; TOAST=wordT('h3','burnt')[0]; FZ=h30e+0.36
pause=C['m1']['start']-0.15; m5a,m5b,m5c,m5e=P('m5.0'),P('m5.1'),P('m5.2'),PE('m5.2'); m6a,m6b,m6e=P('m6.0'),P('m6.1'),PE('m6.1')
rwE=C['h4']['start']-0.05; rwS=rwE-1.0
h40,h41=P('h4.0'),P('h4.1'); n40,n40e,n41,n41e=P('n4.0'),PE('n4.0'),P('n4.1'),PE('n4.1')
G_DROP=h41+0.15; G_W1=G_DROP+0.35; G_GRAB=G_W1+0.45; G_CARRY=G_GRAB+0.3; G_SET=max(G_CARRY+0.9,n40-0.45); G_PLUG=wordT('n4','outlet')[0]-0.05
G_WARM=n41; G_OFF0=wordT('n4','turn')[0]-0.25; G_OFF1=G_OFF0+0.5
m20,m20e,m21,m21e=P('m2.0'),PE('m2.0'),P('m2.1'),PE('m2.1'); PU=m20-0.25
tip=C['m3']['start']; t0,t1,t2,t3=[P(f'm3.{i}') for i in range(4)]; end=C['m4']['start']-0.2
def hiss_cat(t,g=0.05):
    n=int(0.35*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,6); add(sfx,t,x*np.minimum(1,tt/0.02)*np.exp(-tt/0.18)*g)
def drip(t,g=0.04): slide(t,0.08,1400,500,g)
def rugdrag(a,b,g=0.05):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),12)*(0.7+0.3*np.sin(2*np.pi*3.2*tt)); add(sfx,a,x*np.minimum(1,tt/0.1)*np.minimum(1,(n/sr-tt)/0.15)*g)
def knobclicks(a,b,g=0.05):
    t=a
    while t<b: click(t,g); t+=0.12
def softhum(a,b,g,f=60):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*2*f*tt)+0.25*np.sin(2*np.pi*3*f*tt)
    add(sfx,a,x*np.minimum(1,tt/0.6)*np.minimum(1,(n/sr-tt)/0.3)*g)
# ---- HOOK + DAY PART: light cosy guitar
warm(0.0,C1A-0.05,1.0,96)
pop(0.12,0.07); pop(0.5,0.06)
plugin(CLICK,0.3); sparkle(CLICK+0.02,0.03); swell(CLICK-0.2,0.25,0.03)
tick(CLICK+0.15,0.05); warmUp(CLICK+0.1,0.035)   # heater wakes up
thunk(DROPJ+0.32,0.08); tink(DROPJ+0.34,0.03,1800)
pop(n10+0.4,0.07); slide(n10+0.6,0.4,900,600,0.02)
for q in np.arange(n10+0.15,n10e,0.42): step(q,0.05)
rugdrag(RUG0+0.05,RUG1,0.06)
for q in np.arange(RUG0+0.1,RUG1,0.45): step(q,0.04)
whoosh(XR,0.4,0.04); sparkle(XR+0.1,0.03); pop(h20e-0.1,0.06)
for q in np.arange(RUG1+0.1,KNOB0,0.3): step(q,0.05)
pop(KNOB0,0.07); knobclicks(KNOB0+0.2,KNOB1,0.05); swell(KNOB0+0.3,0.8,0.05); slide(KNOB0+0.25,KNOB1-KNOB0,200,520,0.03)
# ---- TIME CARD 1
whoosh(C1A,0.3,0.06); clockWhirr(C1A+0.1,C1B-C1A-0.15,0.04); ding(C1B-0.1,0.04)
# ---- NIGHT: the melting lullaby
def det1(t):  # 0 = in tune; goes flat and wobbles as the cord heats
    k=A_(t,n20,FZ); return -1.6*k**1.3+0.35*k*np.sin(2*np.pi*1.3*t)
def slow1(t): return 1+0.55*A_(t,n20+1.0,FZ)
lullaby(C1B,C2A,96,1.15,det=det1,slow=slow1)
for q in np.arange(C1B+0.2,C2A,1.0): tick(q,0.03)
softhum(n20,C2A,0.012)
whoosh(C2A,0.3,0.06); clockWhirr(C2A+0.1,C2B-C2A-0.15,0.045); ding(C2B-0.1,0.035)
lullaby(C2B,TOAST-0.05,96,1.15,det=det1,slow=slow1)
lowdrone(C2B,FZ+0.1,0.06,47); heatHum(C2B,FZ,0.035)
crackle(SOFT-0.1,FZ,0.02,dens=10); sizzle(SOFT,FZ,0.012)
for q in (SOFT+0.4,SOFT+0.9,SMELL+0.2): drip(q,0.03)
swell(SMELL-0.1,0.6,0.03)
hiss_cat(CAT,0.06); slide(CAT+0.5,0.45,500,1600,0.04); pop(CAT+0.1,0.06)
rustle(SIT0,0.7,0.05); sniff(TOAST-0.75,0.13); sniff(TOAST-0.45,0.12)
slide(TOAST-0.05,0.5,520,110,0.05)   # the music box winds down
heartbeat(TOAST,FZ,0.15)
sting(FZ-0.02,0.45); thud(FZ,0.14); pop(FZ+0.08,0.1)
# ---- PAUSE (thinking keys)
keys(pause+0.25,m6e+0.3,1.0)
whoosh(m5a-0.4,0.35,0.05); pop(m5a-0.25,0.08); pad(m5a-0.2,m6a-0.05,[60,64,71],0.14)
for i in range(10): tick(m5a+0.2+i*0.16,0.035)
slide(m5b,0.6,700,250,0.035); pop(m5b+0.2,0.05)
sizzle(m5c,m5e+0.2,0.02); ding(m5c+0.15,0.06); pop(m5c+0.12,0.08)
whoosh(m6a-0.15,0.3,0.06); thunk(m6a+0.3,0.12); thud(m6a+0.32,0.08)
tink(m6b+0.05,0.06,2600); tink(m6b+0.1,0.05,3200); pop(m6b+0.05,0.07)
stampS(m6e-0.3,0.12); pop(m6e-0.32,0.08)
tape(rwS,1.0,0.12)
# ---- RIGHT MOVE: warm, bright guitar
warm(rwE+0.05,PU-0.1,0.95,102)
pop(h40+0.05,0.05)
thunk(G_DROP+0.3,0.06); tink(G_DROP+0.32,0.03,1900)
for q in np.arange(G_DROP+0.1,G_W1+0.35,0.3): step(q,0.05)
swell(G_GRAB,0.3,0.03); slide(G_GRAB,0.3,300,500,0.02)
for q in np.arange(G_CARRY,G_SET,0.32): step(q,0.06)
thunk(G_SET+0.15,0.07)
plugin(G_PLUG,0.3); chargeUp(G_PLUG+0.1,0.06); warmUp(G_PLUG+0.15,0.03)
pop(G_PLUG+0.2,0.06); pop(n40e-0.05,0.06); slide(n40e-0.6,0.5,500,900,0.02)
clockWhirr(G_WARM+0.05,0.9,0.03); sparkle(G_WARM+0.35,0.035); pop(G_WARM+0.3,0.06)
click(G_OFF0+0.1,0.1); click(G_OFF0+0.25,0.08); slide(G_OFF0+0.2,0.5,500,180,0.03); pop(G_OFF1-0.05,0.07)
for q in np.arange(G_OFF1+0.2,PU-0.1,0.32): step(q,0.05)
pop(G_OFF1+0.3,0.06)
# ---- PUNCHLINE: Extension Cords Anonymous (sad music box + soft chairs)
whoosh(PU,0.4,0.06); sadbox(PU+0.1,tip-0.1,1.1)
pop(m20+0.3,0.07); shutter(m20+0.32,0.15)
pop(m21,0.07); pop(m21e-0.1,0.06); wah(m21e+0.15,0.06)
# ---- TIP + END
pad(tip-0.1,end,[57,60,64,67],0.12); keys(tip,end,0.5)
for q in (t0,t1,t2,t3): pop(q,0.08)
pad(end+0.2,D,[60,64,67,72],0.08)
for q,o in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+o,q,0.16,1.2)
