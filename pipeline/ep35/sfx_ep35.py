# ===== ep35: fallen power line. Sound experiment: PROXIMITY HUM - the wire's 60 Hz buzz (B) gets louder the closer the hero's feet are,
# and the whole score is written in B so the hum sits inside the music. Hook: hurried 'late for the bus' groove; slow-mo: everything slows,
# heartbeat + reverse swell; bridge: buzz + crackle + tension; pause: thinking keys + creepy 'it sees you' glide; right move: calm groove +
# tiny shuffle scrapes + phone dial; punchline: nature-documentary strings + flute + birds; tip: calm keys; end chime.
def sm_(k):
    k=min(1,max(0,k)); return k*k*(3-2*k)
def hat(t,g):
    n=int(0.03*sr); x=rng.standard_normal(n); x=x-lp(x,2); add(mus,t,x*env(n,0.0005,0.01)*g)
def snareN(t,g):
    n=int(0.12*sr); x=rng.standard_normal(n); x=x-lp(x,3); add(mus,t,x*env(n,0.001,0.05)*g)
n10=P('n1.0'); n11=P('n1.1'); n12=P('n1.2'); h10=P('h1.0'); h10e=PE('h1.0'); h11=P('h1.1'); n20=P('n2.0'); n21=P('n2.1'); n30=P('n3.0'); n31=P('n3.1'); n31e=PE('n3.1')
ARR=h10-0.25; LIFT=h11+0.05; LAND=n20+1.75; FZ=n31e+0.35
W=[w for c in tl['caps'] for w in c['words']]
def fw(txt,after):
    for w in W:
        if ''.join(ch for ch in w[0].lower() if ch.isalpha())==txt and w[1]>=after: return w[1]
    return after
HERE=fw('here',n21-0.1)-0.35; THERE=fw('there',HERE+0.3)-0.35; LEGS=fw('legs',THERE)-0.15
pause=C['m1']['start']-0.15; rwE=C['h3']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); c1=P('m1.2'); d1=P('m1.3'); e1=PE('m1.3')
G0=C['h3']['start']; s0=P('h3.0'); t0=P('h3.1'); t0e=PE('h3.1'); f0=P('h3.2'); SKIP=PE('h3.2')+0.25
m20=P('m2.0'); m21=P('m2.1'); m22=P('m2.2'); m23=P('m2.3'); m23e=PE('m2.3'); PU=m20-0.25
tip=C['m3']['start']; p31=P('m3.1'); p32=P('m3.2'); end=C['m4']['start']-0.2
STAY=next((w[1] for w in W if w[0]=='Stay' and w[1]>=tip),tip+2)
B=47  # B2
def hurry(a,b,g=1.0,bpm=118):  # original 'late for the bus' groove in B minor: ticking hats, plucky bass, short piano stabs
    beat=60/bpm; t=a; i=0; bass=[B-12,B-12,B-5,B-12, B-14,B-14,B-7,B-9]; mel=[71,None,74,71,None,69,66,None, 71,None,74,76,None,74,71,None]
    while t<b-0.05:
        hat(t,0.03*g); hat(t+beat/2,0.02*g)
        if i%2==0: kick(t,0.35*g,95)
        if i%4==2: snareN(t,0.05*g)
        add(mus,t,note(bass[(i//2)%8],beat*0.45,0.16*g,1.4))
        m_=mel[i%16]
        if m_: pluck(t+beat*0.02,m_,0.07*g,0.25)
        tick(t+beat*0.5,0.012*g)
        t+=beat; i+=1
def hum(a,b,gfun):  # proximity hum: 61.7 Hz (B1) + harmonics + buzz, amplitude from a distance function
    n=int((b-a)*sr); tt=np.arange(n)/sr; f=61.74
    x=np.sin(2*np.pi*f*tt)+0.6*np.sin(2*np.pi*2*f*tt)+0.35*np.sin(2*np.pi*3*f*tt)+0.25*np.sign(np.sin(2*np.pi*2*f*tt))*0.4
    gg=np.array([gfun(a+q) for q in tt[::480]]); gg=np.interp(tt,tt[::480],gg)
    add(sfx,a,x*gg*np.minimum(1,tt/0.2)*np.minimum(1,(n/sr-tt)/0.1))
def flute(t,m_,d,g=0.06):
    n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12)*(1+0.006*np.sin(2*np.pi*5.2*tt)); x=np.sin(2*np.pi*np.cumsum(f)/sr)+0.15*np.sin(4*np.pi*np.cumsum(f)/sr)+0.05*lp(rng.standard_normal(n),8)
    add(mus,t,x*np.minimum(1,tt/0.08)*np.minimum(1,(d-tt)/0.15)*g)
def strings(a,b,ch,g):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=0
    for m_ in ch:
        for det in (-0.004,0,0.004): x=x+np.sin(2*np.pi*440*2**((m_-69)/12)*(1+det)*tt+det*900)
    add(mus,a,x/len(ch)/3*np.minimum(1,tt/0.5)*np.minimum(1,(n/sr-tt)/0.5)*g)
def docu(a,b,g=1.0):  # gentle documentary theme in D major (original)
    prog=[[62,66,69],[59,62,66],[55,59,62],[57,61,64]]; bar=2.2; t=a; i=0
    while t<b-0.1:
        strings(t,min(b,t+bar+0.3),prog[i%4],0.07*g); add(mus,t,note(prog[i%4][0]-24,bar,0.12*g,0.4)); t+=bar; i+=1
    mel=[(74,0.55),(76,0.55),(78,1.1),(76,0.55),(74,0.55),(71,1.1),(69,0.55),(71,0.55),(74,1.6)]; t=a+0.4
    for m_,d in mel:
        if t>b-0.3: break
        flute(t,m_,d*0.95,0.05*g); t+=d
def zap(t,g=0.1):
    n=int(0.25*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*(120+rng.random()*40)*tt))*lp(rng.standard_normal(n),2); add(sfx,t,x*env(n,0.001,0.08)*g)
def splash(t,g=0.08):
    n=int(0.3*sr); x=lp(rng.standard_normal(n),3); add(sfx,t,x*env(n,0.002,0.08)*g)
def creepy(t,g=0.06):  # the wire opens its eyes
    slide(t,0.9,180,90,g); n=int(1.2*sr); tt=np.arange(n)/sr; add(mus,t,(np.sin(2*np.pi*46*tt)+0.5*np.sin(2*np.pi*69*tt))*np.exp(-tt*2.0)*g*2)
# ---------------- music per scene ----------------
hurry(0.0,LIFT+0.1,1.2)
swell(LIFT-0.4,0.5,0.03)
# slow-mo: low slowed pad + slow heartbeat, reverse swell into 'electric'
pad(LIFT,LEGS,[B-12,B-5,B+2],0.06); pad(n20+1.6,LEGS,[B,B+3,B+7],0.03)
heartbeat(LIFT+0.2,LEGS,0.35)
swell(LAND-0.6,0.6,0.04)
# bridge: tension pulse + drums (in B)
sting(LEGS,0.32)
pulse(LEGS+0.1,FZ-0.05,124,150,0.5,B-12)
drums(n30-0.05,FZ-0.05,124,150,0.28)
lowdrone(n30-0.3,FZ-0.05,0.05,61.74)
sting(FZ-0.03,0.5)
keys(pause+0.25,rwS,1.1)
creepy(d1-0.05,0.07)
warm(rwE+0.05,PU-0.05,0.9,96)
docu(PU+0.05,tip-0.1,1.0)
pad(tip,end,[59,62,66,71],0.12); keys(tip+0.1,end,0.5); pad(end+0.2,D,[59,63,66,71],0.08)
for m_,a_ in [(71,0),(75,0.08),(78,0.16),(83,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
# ---------------- proximity hum ----------------
def proxBad(t):
    if t<ARR: d=max(0.6,(ARR-t)*0.9+0.9)          # metres to the rings' centre while walking in
    elif t<LAND: d=0.9-0.4*sm_((t-LIFT)/(LAND-LIFT)) if t>LIFT else 0.9
    else: d=0.5
    g=0.022/(d**1.1)
    if t>=LEGS: g*=1.6+0.3*np.sin(2*np.pi*7*t)
    return min(0.05,g)
hum(0.0,FZ-0.02,proxBad)
def proxGood(t):
    if t<t0-0.1: d=0.9
    elif t<SKIP: d=0.9+(t-(t0-0.1))*0.3*1.3
    else: d=10
    return min(0.06,0.022/(d**1.6))
hum(G0,SKIP+0.2,proxGood)
# ---------------- hook / bad path ----------------
wind(0.0,FZ,0.05); wind(G0,PU,0.04)
k_=0.0
while k_<FZ: crackle(k_+0.01,k_+0.14,0.05,90); k_+=1.4/1.9   # sparks at the wire end
k_=G0
while k_<SKIP: crackle(k_+0.01,k_+0.12,0.035,90); k_+=1.4/1.9
for i in range(int(ARR/0.42)): step(0.15+i*0.42,0.05)
for i in range(6): tink(0.6+i*0.9+0.3*np.sin(i),0.012,3200)   # gutter drips
pop(0.1,0.07); pop(n11-0.3,0.08); pop(n12-0.1,0.07)
whoosh(LIFT,0.6,0.04)
splash(LAND-0.02,0.1); step(LAND,0.06)
pop(HERE,0.08); pop(THERE,0.08)
zap(LEGS,0.12); buzz(LEGS+0.02,0.06); crackle(LEGS,FZ-0.05,0.03,25)
pop(LEGS+0.15,0.1); pop(LEGS+0.3,0.08)
pop(n30+0.25,0.09); pop(n31+0.1,0.09); pop(n30+0.45,0.07)
# ---------------- pause ----------------
whoosh(a1-0.4,0.4,0.05); pop(a1-0.25,0.1); pop(a1+0.6,0.1)
whoosh(c1-0.1,0.5,0.04); pop(c1+0.1,0.1); pop(d1+0.2,0.1)
scratch(e1+0.45,0.06); ding(e1+0.7,0.1)
tape(rwS,1.0,0.12)
# ---------------- right move ----------------
pop(s0+0.05,0.06); pop(s0+0.6,0.08)
k_=t0-0.1
while k_<SKIP: scrape(k_,0.12,0.02); k_+=0.24      # tiny shuffle steps
pop(f0-0.1,0.09); pop(t0e,0.08)
whoosh(SKIP,0.5,0.05); tada(SKIP+0.6,0.06)
dial(SKIP+0.45,4,0.035); pop(SKIP+0.8,0.09); pop(SKIP+1.0,0.08)
# ---------------- punchline ----------------
whoosh(PU,0.3,0.05); birds(PU+0.3,tip-0.2,0.02)
pop(m21+0.3,0.08)
for i in range(6): tick(m22+i*0.25,0.05)
for i in range(int((m23e-m22)/0.2)): step(m22+i*0.2,0.035)
pop(m23-0.1,0.08); ding(m23e,0.08)
for tt_ in [tip+0.05,STAY,p31,p32]: pop(tt_,0.12)
