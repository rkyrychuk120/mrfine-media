# ===== ep38: keys in the MRI room. Sound experiment: the MUSIC IS MADE FROM MRI SOUNDS. The scanner's own beeps and knocks
# (square-wave bursts, hollow knocks, a gradient 'whirr') form the beat; it starts light and curious and speeds up as the pull grows.
def kv(t,K):
    if t<=K[0][0]: return K[0][1]
    for (a,va),(b,vb) in zip(K,K[1:]):
        if t<=b:
            k=(t-a)/max(1e-6,b-a); k=4*k**3 if k<.5 else 1-(-2*k+2)**3/2; return va+(vb-va)*k
    return K[-1][1]
n10,n10e,n11,n11e=P('n1.0'),PE('n1.0'),P('n1.1'),PE('n1.1'); k10,k10e,k11,k11e=P('k1.0'),PE('k1.0'),P('k1.1'),PE('k1.1')
h10,h10e,h11,h11e=P('h1.0'),PE('h1.0'),P('h1.1'),PE('h1.1'); n20,n20e,n21,n21e=P('n2.0'),PE('n2.0'),P('n2.1'),PE('n2.1')
n30,n30e,n31,n31e=P('n3.0'),PE('n3.0'),P('n3.1'),PE('n3.1'); h20,h20e=P('h2.0'),PE('h2.0')
FLY=n21+0.55; LAND=FLY+0.32; PULL=n31+0.5; FZ=h20e+0.42; pause=C['m1']['start']-0.15
m10,m11=P('m1.0'),P('m1.1'); m5,m5e=P('m5.0'),PE('m5.0'); m6,m6e=P('m6.0'),PE('m6.0')
rwE=C['h3']['start']-0.05; rwS=rwE-1.0; h30,h30e,h31,h31e,h32,h32e=P('h3.0'),PE('h3.0'),P('h3.1'),PE('h3.1'),P('h3.2'),PE('h3.2')
n40,n40e,n41,n41e,n42,n42e=P('n4.0'),PE('n4.0'),P('n4.1'),PE('n4.1'),P('n4.2'),PE('n4.2'); CUT=n42+0.5; DROP=n40+0.6
m20,m20e,m21,m21e=P('m2.0'),PE('m2.0'),P('m2.1'),PE('m2.1'); PU=m20-0.25
tip=C['m3']['start']; t0,t1,t2,t3=[P(f'm3.{i}') for i in range(4)]; end=C['m4']['start']-0.2
def sq(t,f,d,g):  # MRI gradient beep: soft square burst
    n=int(d*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sin(2*np.pi*f*tt)*0.5; x=lp(x,3); add(mus,t,x*np.minimum(1,tt/0.004)*np.minimum(1,(d-tt)/0.01)*g)
def mknock(t,g):  # hollow MRI knock
    n=int(0.09*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),8)*2.5+np.sin(2*np.pi*190*tt); add(mus,t,x*env(n,0.001,0.025)*g)
def whirr(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=380+260*np.sin(np.pi*tt/d); add(mus,t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/d)**2*g)
RIFF=[69,None,72,None,74,None,72,69, 67,None,69,None,72,None,None,None]
def mriBeat(a,b,bpm0,bpm1,g=1.0,tense=0.0,mel=True,i0=0):
    t=a; i=i0
    while t<b-0.02:
        k=(t-a)/max(1e-6,b-a); bpm=bpm0+(bpm1-bpm0)*k; e=60/bpm/2; tz=tense if not callable(tense) else tense(t)
        if i%2==0: mknock(t,0.30*g)
        if i%4==2: mknock(t,0.22*g)
        if tz>0.5 and i%2==1: mknock(t,0.14*g)
        sq(t+e*0.5,1046 if i%4<2 else 988,e*0.28,0.030*g)
        root=[45,45,48,43][(i//8)%4]-(1 if tz>0.6 and (i//8)%2 else 0)
        if i%4==0: add(mus,t,note(root-12,e*1.8,0.26*g,0.6))
        m=RIFF[i%16]
        if mel and m: pluck(t,m+(0 if tz<0.5 else -1),0.11*g,0.25)
        if i%16==15: whirr(t,e*1.6,0.03*g)
        t+=e; i+=1
    return i
def squeak(t,g=0.03): slide(t,0.07,1700+rng.random()*500,2300,g)
def shoe(t,g=0.05): step(t,g); squeak(t+0.01,g*0.5)
def jingle(t,d=0.4,g=0.03):
    for i in range(int(d*30)): tink(t+rng.random()*d,g*(0.5+rng.random()*0.6),2600+rng.random()*2800)
def clangM(t,g=0.3):  # keys hitting the scanner bore
    clank(t,g); tink(t,g*0.5,3400); tink(t+0.02,g*0.4,4100)
    n=int(1.4*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*870*tt)+0.6*np.sin(2*np.pi*1330*tt)+0.3*np.sin(2*np.pi*2210*tt))*np.exp(-tt/0.45)*g*0.18)
def lockerDoor(t,g=0.2,shut=False):
    if shut: clank(t,g); thud(t,g*0.6); rattle(t+0.02,t+0.25,0.04)
    else: creak(t,0.35,g*0.25); click(t,g*0.4)
# ---- HOOK + BAD PATH (MRI-sound beat, light and curious -> tense)
j=mriBeat(0.0,k10-0.1,100,100,0.6)
for q in np.arange(0.12,n11e,0.52): shoe(q,0.05)
jingle(0.05,0.3,0.02); jingle(n11+0.2,0.4,0.03); pop(0.08,0.08); sparkle(n11+0.05,0.03); whoosh(0.0,0.5,0.03)
icom(k10-0.25,0.05); j=mriBeat(k10-0.1,n20-0.05,100,100,0.45,mel=False,i0=j); icom(k11e+0.15,0.03)
pop(h11,0.06); jingle(h11,0.55,0.045); squeak(h10+0.05,0.025)
j=mriBeat(n20-0.05,FLY,104,124,0.62,tense=0.4,i0=j)
for q in (n20+0.15,n20+0.55): shoe(q,0.055)
pop(n20+0.2,0.07); slide(n21,0.55,300,900,0.035); jingle(n21,0.5,0.04)
whoosh(FLY-0.05,0.36,0.10); slide(FLY,0.32,600,1900,0.05); clangM(LAND,0.34); boom(LAND,0.08); pop(LAND+0.35,0.07)
sting(LAND+0.03,0.18)
j=mriBeat(LAND+0.4,PULL,120,132,0.55,tense=0.6,mel=False,i0=j)
for q in (n30+0.12,n30+0.5): shoe(q,0.055)
tink(n31+0.3,0.05,2900); heatHum(n31+0.2,PULL+0.4,0.03); pop(n31+0.4,0.07)
j=mriBeat(PULL,FZ,132,156,0.6,tense=1.0,i0=j); screech(PULL,FZ,0.012); heartbeat(PULL,FZ,0.18); slide(h20-0.1,FZ-h20+0.1,200,700,0.04)
for i in range(6): squeak(PULL+0.1+i*0.28,0.035)
sting(FZ-0.02,0.5); thud(FZ,0.16); pop(FZ+0.08,0.1)
# ---- PAUSE (thinking keys)
keys(pause+0.25,m6e+0.3,1.0)
whoosh(m5-0.4,0.35,0.05); pop(m5-0.25,0.08); pad(m5-0.2,m6-0.05,[60,64,71],0.16)
whoosh(m5+0.4,1.8,0.04); slide(m5+0.4,1.8,300,1200,0.03)
for i in range(14): tick(m5+0.4+i*0.18,0.04)
ding(m5+2.25,0.06); pop(m6-0.05,0.1); sparkle(m6+0.05,0.04); boing_t=m6+0.1; slide(boing_t,0.4,180,90,0.05)
for i in range(6): square(m6+0.2+i*0.1,64+i*2,0.07,0.05)
stampS(m6e-0.2,0.12); pop(m6e-0.22,0.08)
tape(rwS,1.0,0.12)
# ---- RIGHT MOVE: locker room (warm light music)
warm(rwE+0.05,CUT,0.9,100)
pop(h30,0.07); squeak(h30+0.05,0.02); jingle(h31,0.4,0.035); jingle(h31+0.3,0.3,0.03); pop(h32,0.07); lockerDoor(h32-0.05,0.22)
jingle(DROP-0.15,0.45,0.04); tink(DROP,0.05,2400); ding(DROP+0.05,0.04)
zipdown(n41+0.15,0.35,0.025); whoosh(n41+0.15,0.4,0.04); slide(n41e+0.08,0.45,700,250,0.04); pop(n41e+0.3,0.08)
lockerDoor(n41e+0.4,0.24,shut=True); pop(n41e+0.5,0.06)
# ---- MRI room again: calm scan, happy machine
whoosh(CUT-0.15,0.45,0.07); mriBeat(CUT+0.15,PU-0.05,92,92,0.6,i0=0)
hum(CUT+0.4,n42e+0.4,0.02); chime2(CUT+0.45,0.06); tada(n42e-0.2,0.04)
# ---- PUNCHLINE: the scan result
whoosh(PU,0.4,0.06); sneaky(PU+0.1,m21-0.15,0.9); beep(m20+0.1,0.05); beep(m20+0.4,0.05)
scratch(m21-0.12,0.08); hissing(m21-0.15,m21+0.15,0.03); jingle(m21+0.05,0.4,0.04); sparkle(m21+0.1,0.04)
sneaky(m21+0.2,tip-0.1,0.8,bpm=104); pop(m21e-0.35,0.08); wah(m21e+0.1,0.06)
# ---- TIP + END
pad(tip-0.1,end,[57,60,64,67],0.12); keys(tip,end,0.5)
for q in (t0,t1,t2,t3): pop(q,0.08)
pad(end+0.2,D,[60,64,67,72],0.08)
for q,o in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+o,q,0.16,1.2)
