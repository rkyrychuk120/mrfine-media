# ===== ep34: scarf caught in an escalator. Music per scene (experiment: the escalator's step joints are the metronome):
def sm_(k):
    k=min(1,max(0,k)); return k*k*(3-2*k)
# hook: original Christmas-mall jingle (glock melody, pizzicato bass, sleigh bells) locked to the step 'clack' (one clack per step = 0.8 s)
# 'metal teeth': jingle detunes and slows, a low drone swells, step clacks get louder (closer to the comb)
# snap: music cuts, YANK (stretch + clunk), motor groan; tension drums + pulse that speed up, gift thud, phone clatter; freeze sting
# pause: thinking keys, button pops, calendar flips, tumbleweed + wind, sad 'wah'; rewind tape
# right move: warm calm version of the jingle (major, slower), zipper, pocket rustle, hand on the rail squeak, soft step clacks
# punchline: runway beat (four-on-the-floor + synth bass), camera shutters, crowd 'ooh', scorecard pops; tip calm keys; end chime
n10=P('n1.0'); n11=P('n1.1'); n12=P('n1.2'); n12e=PE('n1.2'); h10=P('h1.0'); h10e=PE('h1.0'); n20=P('n2.0'); n20e=PE('n2.0'); n21=P('n2.1'); n21e=PE('n2.1')
h20=P('h2.0'); h21=P('h2.1'); h22=P('h2.2'); n30=P('n3.0'); n31=P('n3.1'); n31e=PE('n3.1')
TC=n21e-0.12; TOFF=n20+1.55; DROP=h21+0.05; FZ=n31e+0.38
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); d1=P('m1.4'); e1=PE('m1.4')
G0=C['n4']['start']; n40=P('n4.0'); s0=P('h3.0'); s0e=PE('h3.0'); p0=P('h3.1'); r0=P('h3.2'); r0e=PE('h3.2'); STEPON=r0e+0.05
m20=P('m2.0'); m21=P('m2.1'); m21e=PE('m2.1'); PU=m20-0.25
tip=C['m3']['start']; p31=P('m3.1'); p32=P('m3.2'); end=C['m4']['start']-0.2
STEP=36/45.0   # one step joint passes every 0.8 s
def hat(t,g):
    n=int(0.03*sr); x=rng.standard_normal(n); x=x-lp(x,2); add(mus,t,x*env(n,0.0005,0.01)*g)
def snareN(t,g):
    n=int(0.12*sr); x=rng.standard_normal(n); x=x-lp(x,3); add(mus,t,x*env(n,0.001,0.05)*g)
def clack(t,g=0.04):  # step joint passing the comb: two small metallic clicks
    for o,f in [(0,900),(0.05,1300)]:
        n=int(0.04*sr); tt=np.arange(n)/sr; add(sfx,t+o,(np.sin(2*np.pi*f*tt)*0.6+lp(rng.standard_normal(n),3))*env(n,0.0005,0.01)*g)
def motor(a,b,g,f0=60,f1=60):
    n=int((b-a)*sr); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n); ph=2*np.pi*np.cumsum(f)/sr
    x=np.sin(ph)*0.6+np.sin(2*ph)*0.3+lp(rng.standard_normal(n),30)*0.6
    add(sfx,a,x*np.minimum(1,tt/0.3)*np.minimum(1,(n/sr-tt)/0.3)*g)
def pizz(t,m_,g=0.12):
    n=int(0.3*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(mus,t,(np.sin(2*np.pi*f*tt)+0.3*np.sin(4*np.pi*f*tt))*env(n,0.002,0.08)*g)
def jingle(a,b,g=1.0,det=None,slow=None,minor=False):
    # 4 bars of an original bouncy melody in C (or C minor), 2 beats per step clack (beat = 0.4 s)
    mel=[72,76,79,76, 77,74,71,74, 72,76,79,84, 83,79,74,0]
    if minor: mel=[72,75,79,75, 77,74,71,74, 72,75,79,84, 83,79,74,0]
    bass=[48,55,53,55,48,55,55,43]
    t=a; i=0
    while t<b-0.05:
        sl=slow(t) if slow else 1.0; dt_=det(t) if det else 0.0; beat=STEP/2*sl
        m_=mel[i%16]
        if m_:
            n=int(beat*0.9*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12)*(1+dt_*0.03*np.sin(2*np.pi*3*tt))
            add(mus,t,(np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt*9))*env(n,0.002,0.25)*0.07*g)
        if i%2==0: pizz(t,bass[(i//2)%8]-(3 if minor and bass[(i//2)%8]%12==4 else 0),0.16*g)
        if i%2==1: bells(t,0.025*g)
        if i%4==0: kick(t,0.25*g,90)
        hat(t+beat/2,0.025*g)
        t+=beat; i+=1
def runway(a,b,g=1.0,bpm=124):
    beat=60/bpm; t=a; i=0; prog=[45,45,48,43]
    while t<b-0.05:
        kick(t,0.7*g,100); hat(t+beat/2,0.06*g)
        if i%2==1: snareN(t,0.08*g)
        r=prog[(i//4)%4]
        for k_ in (0,0.5): add(mus,t+beat*k_,note(r-12+(12 if (i+int(k_*2))%3==2 else 0),beat*0.42,0.2*g,1.6))
        if i%8==0: pad(t,t+beat*4,[r+12,r+15,r+19],0.05*g)
        t+=beat; i+=1
def crowd(a,b,g,swells=()):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,5)-lp(x,40)
    am=0.5+0.12*np.sin(2*np.pi*0.4*tt)
    for s_,d_ in swells: am=am+0.9*np.exp(-((tt-(s_-a))/d_)**2)
    add(sfx,a,x*am*np.minimum(1,tt/0.25)*np.minimum(1,(n/sr-tt)/0.3)*g)
def ooh(t,g=0.05):  # crowd 'oooh': filtered vowel chord
    n=int(1.0*sr); tt=np.arange(n)/sr; x=0
    for f in (220,277,330,392): x=x+np.sin(2*np.pi*f*tt*(1+0.004*np.sin(2*np.pi*5*tt+f)))
    add(sfx,t,lp(x,6)*np.sin(np.pi*tt/1.0)**1.5*g)
def yank(t,g=0.2):
    n=int(0.35*sr); tt=np.arange(n)/sr; f=np.linspace(500,90,n); add(sfx,t,np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.3*np.exp(-tt/0.1)*g)  # stretch
    thud(t+0.02,g*0.9); knock(t+0.03,g*0.6); clack(t,0.12)
def grind(a,b,g):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),3)*(0.5+0.5*np.abs(np.sin(2*np.pi*11*tt)))
    add(sfx,a,x*np.minimum(1,tt/0.2)*np.minimum(1,(n/sr-tt)/0.2)*g)
def flip(t,g=0.05):
    n=int(0.05*sr); x=rng.standard_normal(n); add(sfx,t,lp(x,4)*env(n,0.001,0.015)*g)
def squeak(t,g=0.04):
    n=int(0.12*sr); tt=np.arange(n)/sr; f=np.linspace(1400,1900,n); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/0.12)*g)
def clatter(t,g=0.12):
    for i,o in enumerate([0,0.09,0.15,0.22]): knock(t+o,g*(1-i*0.2)); tink(t+o+0.005,g*0.25*(1-i*0.2),2600+i*300)
# ---------------- music per scene ----------------
jingle(0.0,TC-0.05,1.45,det=lambda t:sm_((t-(n20+0.6))/2.0),slow=lambda t:1.0+0.18*sm_((t-(n20+0.6))/2.5),minor=False)
lowdrone(n20+0.6,TC+0.1,0.06,46)
pad(n21,TC,[48,51,55],0.04)
sting(TC-0.02,0.35)
pulse(TC+0.25,FZ-0.05,128,152,0.55,45)
drums(h22-0.05,FZ-0.05,128,152,0.32)
lowdrone(n30-0.2,FZ-0.05,0.05,41)
sting(FZ-0.03,0.5)
keys(pause+0.25,rwS,1.2)
wind(d1-0.2,e1+0.9,0.05)
warm(rwE+0.05,PU-0.05,0.95,96)
runway(PU+0.1,tip-0.15,0.5)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
# ---------------- hook / bad path ----------------
t_=0.0
while t_<TC-0.05:
    k_=sm_((t_-(n20))/4.0); clack(t_+0.1,0.06+0.08*k_); t_+=STEP
motor(0.0,TC,0.012)
for i in range(4): rustle(0.3+i*1.4,0.25,0.02)   # bags rustle
whoosh(h10+0.1,0.3,0.03); pop(h10e-0.95,0.08)
for i in range(4): step(TOFF+i*0.42,0.06)          # walking off
yank(TC,0.24)
motor(TC,FZ-0.05,0.03,60,48); grind(TC+0.05,FZ-0.05,0.025)
thud(DROP+0.3,0.18); clatter(DROP+0.28,0.1); rustle(DROP+0.2,0.4,0.05)
for i in range(6): scrape(TC+0.9+i*0.95,0.35,0.035)  # shoes sliding
# ---------------- pause ----------------
whoosh(a1-0.4,0.4,0.05); pop(b1-0.05,0.12); pop(b1+0.6,0.12)
whoosh(c1-0.2,0.35,0.05); pop(c1-0.05,0.1)
for i in range(12): flip(c1+0.05+i*0.13,0.05)
pop(c1+1.3,0.08); pop(c1+1.5,0.1)
whoosh(d1,0.8,0.03); wah(d1+0.15,0.05)
scratch(e1+0.6,0.06); ding(e1+0.95,0.1)
tape(rwS,1.0,0.12)
# ---------------- right move ----------------
for i in range(3): step(G0+0.05+i*0.45,0.05)
zipdown(s0+0.05,0.45,0.06); rustle(s0,0.35,0.04)
rustle(p0+0.1,0.35,0.05); click(p0+0.35,0.12)
squeak(r0+0.25,0.035)
for i in range(3): step(STEPON+i*0.3,0.05)
t_=STEPON
while t_<PU-0.1: clack(t_+0.2,0.025); t_+=STEP
ding(r0e+0.1,0.06)
# ---------------- punchline ----------------
whoosh(PU,0.3,0.06); crowd(PU,tip-0.1,0.035,swells=((m21+0.4,0.5),))
for i in range(9): shutter(PU+0.3+i*0.38+0.1*np.sin(i),0.12)
ooh(m21+0.15,0.05)
for i in range(3): pop(m21+0.25+i*0.18,0.12)
ding(m21e+0.05,0.08)
for tt_ in [tip+0.05,tip+(PE('m3.0')-tip)*0.72,p31]: pop(tt_,0.12)
