# ===== ep37: sea selfie. Sound experiment: EVERY PHOTO DELETES AN INSTRUMENT. An original sunny beach tune (steel drum + bass + shaker)
# loses its melody at photo 1, its chords at photo 2 and its bass at photo 3, until only the sea (a swell whose pitch and noise follow the wave height) is left.
def kv(t,K):
    if t<=K[0][0]: return K[0][1]
    for (a,va),(b,vb) in zip(K,K[1:]):
        if t<=b:
            k=(t-a)/max(1e-6,b-a); k=4*k**3 if k<.5 else 1-(-2*k+2)**3/2; return va+(vb-va)*k
    return K[-1][1]
n10,n11,n11e,n12,n12e=P('n1.0'),P('n1.1'),PE('n1.1'),P('n1.2'),PE('n1.2'); h10,h10e,h11,h11e=P('h1.0'),PE('h1.0'),P('h1.1'),PE('h1.1')
n20,n20e,n21,n21e=P('n2.0'),PE('n2.0'),P('n2.1'),PE('n2.1'); p1,p2,p3=PE('n3.0')+0.1,PE('n3.1')+0.12,PE('n3.2')+0.12; n32=P('n3.2'); h20,h20e=P('h2.0'),PE('h2.0')
HIT=n12e+0.16; S2=n20-0.22; HIT2=p2+0.28; FZ=h20e+0.5; pause=C['m1']['start']-0.15; a1,b1,b1e=P('m1.1'),P('m1.2'),PE('m1.2'); c5,c5e=P('m5.0'),PE('m5.0')
rwE=C['h3']['start']-0.05; rwS=rwE-1.0; h3=P('h3.0'); WALK=h3+0.85; n40,n40e,n41,n41e,n42,n42e=P('n4.0'),PE('n4.0'),P('n4.1'),PE('n4.1'),P('n4.2'),PE('n4.2'); CUT=n40-0.8; HIT3=n40e+0.12; SNAP=n41e+0.06
m20,m20e,m21,m21e,m22,m22e,m23,m23e=P('m2.0'),PE('m2.0'),P('m2.1'),PE('m2.1'),P('m2.2'),PE('m2.2'),P('m2.3'),PE('m2.3'); PU=m20-0.25
tip=C['m3']['start']; t0,t1,t2,t3,t4=[P(f'm3.{i}') for i in range(5)]; end=C['m4']['start']-0.2
MEL37=[79,None,84,83,None,79,76,None,77,None,81,79,None,76,74,None,76,None,79,81,None,84,83,None,81,79,None,76,74,None,72,None]
CH37=[[60,64,67],[65,69,72],[67,71,74],[60,64,67]]
def tune(a,b,g=1.0,bpm=116,mel=True,ch=True,bs=True,sh=True,i0=0):
    e=60/bpm/2; t=a; i=i0
    while t<b-0.03:
        c=CH37[(i//8)%4]; m=MEL37[i%32]
        if mel and m: steel(t,m,0.10*g)
        if ch and i%4 in (2,3): pluck(t,c[(i%4)-1],0.10*g,0.22); pluck(t+0.012,c[0]+12,0.07*g,0.2)
        if bs and i%8 in (0,3,6): add(mus,t,note(c[0 if i%8!=3 else 2]-24,e*1.7,0.24*g,0.5))
        if sh: shaker(t,0.030*g if i%2 else 0.015*g)
        t+=e; i+=1
    return i
def sea(a,b,g,per=4.2,ph=0.6):  # calm surf that breathes (no constant hiss)
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),16)*3; sw=0.12+0.88*np.clip(np.sin(2*np.pi*tt/per+ph),0,1)**2; hi=rng.standard_normal(n); hi=hi-lp(hi,4)
    add(sfx,a,(x*sw+hi*0.22*np.clip(np.sin(2*np.pi*tt/per+ph-0.5),0,1)**4)*np.minimum(1,tt/0.4)*np.minimum(1,(n/sr-tt)/0.4)*g)
def swellW(a,b,K,g):  # wave swell: loudness, brightness and rumble pitch follow the wave height 0..1
    n=int((b-a)*sr); tt=np.arange(n)/sr; h=np.interp(tt,tt[::480],[kv(a+q,K) for q in tt[::480]]); r_=rng.standard_normal(n); lo=lp(r_,60)*6; mid=lp(r_,10)*2.2
    f=34+30*h; sub=np.sin(2*np.pi*np.cumsum(f)/sr); add(sfx,a,(lo*h+mid*h**2*0.8+sub*0.9*h**1.4)*np.minimum(1,tt/0.2)*np.minimum(1,(n/sr-tt)/0.05)*g)
def crash(t,g):  # breaking wave on rock
    whump(t,g*0.9); n=int(1.7*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,3)*1.4; add(sfx,t,x*np.minimum(1,tt/0.02)*np.exp(-tt/0.42)*g*0.55); splash(t+0.05,g*0.5)
    for i in range(16): tink(t+0.35+rng.random()*0.9,0.010+0.012*rng.random(),1500+rng.random()*2200)
def gullS(t,g=0.045):
    for k,o in enumerate([0,0.2,0.38]):
        n=int(0.18*sr); tt=np.arange(n)/sr; f=1750-650*tt/0.18+70*np.sin(2*np.pi*30*tt); ph=2*np.pi*np.cumsum(f)/sr; add(sfx,t+o,(np.sin(ph)+0.35*np.sin(2*ph))*np.sin(np.pi*tt/0.18)*g*(1-0.25*k))
def cam(t,g=0.3): shutter(t,g); click(t+0.02,g*0.4)
def tomlow(t,m_,g): kick(t,g,130*2**((m_)/12)); thud(t,g*0.35)
def wetstep(t,g=0.05): step(t,g); squish(t+0.01,g*0.35)
# ---- HOOK (bright tune over a wave that grows)
i_=tune(0.0,n12-0.02,1.05); swellW(0.0,HIT,[[0,0.42],[n11,0.5],[n11e,0.68],[n12e,0.8],[HIT,1.0]],0.10); slide(n12-0.02,0.5,520,180,0.05)
heartbeat(n12,HIT-0.1,0.25); pop(0.1,0.07); ding(0.35,0.05); pop(n11-0.03,0.1); pop(n12-0.02,0.07)
cam(HIT-0.03,0.34); crash(HIT+0.02,0.36)
for i in range(7): drips_t=HIT+0.35+i*0.11; tink(drips_t,0.02,1200+i*130)
tune(h10-0.1,S2,0.8,i0=0); sea(HIT+0.8,S2,0.05); pop(h10e-0.2,0.08); pop(h11,0.08); sparkle(h11+0.25,0.03)
# ---- SIDE VIEW: tune loses one instrument per photo
sea(S2,n32,0.06); j=tune(S2+0.05,p1,0.95); whoosh(S2-0.1,0.3,0.04); gullS(n20+0.35); pop(S2+0.1,0.07); pop(n20+0.85,0.07)
for q in (0.25,0.5,0.75,1.0,1.25,1.5): tick(S2+0.1+q,0.035)
swoosh(n21+0.05,0.35,0.06); flaps(n21-0.1,n21+1.2,0.035); gullS(n21+0.2,0.035)
cam(p1,0.34); tomlow(p1,0,0.35); pop(p1+0.14,0.08)
j=tune(p1+0.05,p2,0.9,mel=False,i0=j); swellW(P('n3.1')-0.3,HIT2+0.1,[[P('n3.1')-0.3,0],[HIT2,0.55]],0.11)
cam(p2,0.34); tomlow(p2,-3,0.5); pop(p2+0.14,0.08); crash(HIT2,0.22); boom(HIT2,0.10); beep(HIT2-0.05,0.04)
j=tune(p2+0.05,p3,0.85,mel=False,ch=False,sh=False,i0=j)
cam(p3,0.34); tomlow(p3,-7,0.75); sting(p3+0.12,0.16); pop(p3+0.14,0.08); pop(n32+0.25,0.07)
swellW(n32-0.5,FZ,[[n32-0.5,0.05],[p3,0.45],[h20,0.6],[h20e,0.86],[FZ,1.0]],0.125); groan(h20-0.35,1.0,0.05); heartbeat(p3+0.45,FZ,0.34); slide(h20e-0.1,FZ-h20e+0.08,170,520,0.05)
sting(FZ-0.02,0.5); thud(FZ,0.16); pop(FZ+0.08,0.1)
# ---- PAUSE
keys(pause+0.25,a1-0.1,1.05)
whoosh(a1-0.4,0.35,0.05); pop(a1-0.25,0.08); pad(a1-0.2,b1-0.05,[60,64,71],0.20); vib(a1,72,0.7,0.10); vib(a1+0.6,79,0.7,0.08); snore(a1+0.15,0.04)
for i in range(12): blip_t=b1+i*(b1e-0.15-b1)/12; square(blip_t,60+i*2,0.06,0.055)
warmUp(b1,0.04); dash(b1e-0.1,0.05); stampS(b1e-0.02,0.12)
pulse(c5-0.05,c5e,108,132,0.42,48); sea(c5,c5e+0.2,0.07,per=3.6,ph=0); swellW(c5+0.2,c5e,[[c5+0.2,0.1],[c5e-0.1,0.6]],0.10)
for i in range(4): pop(c5+0.5+i*0.55,0.09); horn(c5+0.55+i*0.55,0.10,0.018)
pop(c5+0.1,0.07); ding(c5e-0.65,0.08); pop(c5e-0.7,0.08); scratch(c5e+0.5,0.06); ding(c5e+0.65,0.1)
tape(rwS,1.0,0.12)
# ---- RIGHT MOVE
warm(rwE+0.05,HIT3-0.05,0.95,104); sea(rwE,CUT,0.045); pop(h3+0.45,0.08)
for i in range(7): wetstep(WALK+0.12+i*0.2,0.05)
swoosh(CUT-0.5,0.5,0.07); splash(CUT-0.3,0.07); ding(CUT-0.02,0.05); swoosh(CUT+0.2,0.45,0.05)
swellW(CUT+0.3,HIT3,[[CUT+0.3,0.1],[HIT3,0.85]],0.11); pop(CUT+0.36,0.07); crash(HIT3,0.30); gullS(HIT3+0.45,0.03)
cam(SNAP,0.34); pop(SNAP+0.14,0.09); tada(SNAP+0.1,0.045); tune(n41-0.1,PU-0.02,0.85,i0=0)
pop(n42+0.05,0.1)
for i in range(5): sparkle(n42+0.1+i*0.14,0.025)
squish(n42+0.1,0.03); pop(n42e+0.2,0.07); gullS(n42e+0.22,0.035)
# ---- PUNCHLINE: phone, follower, chat
whoosh(PU,0.4,0.06); tune(PU+0.1,m21-0.12,0.9,bpm=124); notifPing(m20+0.74,0.13); sparkle(m20+0.85,0.05); tada(m20+0.95,0.035)
slide(m21-0.08,0.5,620,170,0.07); wah(m21e+0.02,0.07); bossa(m21+0.5,m23-0.12,0.9); gurgle(m21+0.1,m21+0.9,0.05)
for q in (0.25,0.4,0.7,1.0): pop(m21+q,0.08)
for k_,q in enumerate([m22-0.1,m22+0.3,m22+0.8]): plopS(q,0.13); airpop(q+0.02,0.03,1300+k_*250)
sting(m23-0.03,0.22); notifPing(m23,0.12,True); crash(m23e+0.02,0.20); gurgle(m23e+0.1,tip-0.2,0.07); sadbox(m23e+0.25,tip-0.05,0.8)
# ---- TIP + END
pad(tip-0.1,end,[57,60,64,67],0.12); keys(tip,end,0.5); sea(tip,end,0.035)
for q in (t0,t1,t2,t3,t4): pop(q,0.11)
pop(next((w[1] for c in tl['caps'] for w in c['words'] if w[0]=='call' and w[1]>=t4),t4+1),0.12)
pad(end+0.2,D,[60,64,67,72],0.08)
for q,o in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+o,q,0.16,1.2)
