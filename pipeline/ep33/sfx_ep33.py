# ===== ep33: five energy drinks before an exam. Music per scene (experiment: the hero's HEART RATE is the metronome):
# hook: lo-fi study beat where every quarter note IS a heartbeat (112 -> 118 bpm), quiet ECG beeps on each beat; pssht + fizz on can 5
# drink: beat speeds up with the heart (118 -> 138), gulps, clank; hands shake: keys detune, beat thins, heartbeat thumps get louder (-> 156)
# 'so loud': music drops out, only heartbeat + fast ECG + low swell -> freeze sting
# pause: thinking keys, can tinks, bar whooshes, time-card punch; rewind tape
# right move: slow calm lo-fi (heart 84), can slide, water gulps, phone taps + alarm-set chime, lamp click; bed: soft night pad, clock whirr, birds at dawn, alarm beeps
# punchline: original sports-broadcast theme (drums + brass stabs), crowd roar, whistle, cheer, sad trombone 'wah' on 'never left your chair'; tip calm keys; end chime
n10=P('n1.0'); n11=P('n1.1'); n11e=PE('n1.1'); h10=P('h1.0'); h10e=PE('h1.0'); n20=P('n2.0'); n20e=PE('n2.0'); n30=P('n3.0'); n31=P('n3.1'); h20=P('h2.0'); h20e=PE('h2.0')
OPEN=n11e-0.55; CHEER=h10+0.05; FLEX=h10e-1.05; DR0=n20-0.15; DR1=n20e-0.55; SLAM=n20e-0.2; FZ=h20e+0.35
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); d1=P('m1.4'); e1=PE('m1.4')
G0=C['n4']['start']; n40=P('n4.0'); n40e=PE('n4.0'); w0=P('h3.0'); w0e=PE('h3.0'); al0=P('h3.1'); bd0=P('h3.2'); bd0e=PE('h3.2')
m20=P('m2.0'); m21=P('m2.1'); m22=P('m2.2'); m22e=PE('m2.2'); PU=m20-0.25; CUT=bd0-0.12
tip=C['m3']['start']; p31=P('m3.1'); p32=P('m3.2'); end=C['m4']['start']-0.2
def sm_(k): k=min(1,max(0,k)); return k*k*(3-2*k)
def ease_(k):
    k=min(1,max(0,k)); return 4*k*k*k if k<.5 else 1-(-2*k+2)**3/2
def bpmAt(t):
    if t<n20: return 112+6*min(1,t/n20)
    if t<n30: return 118+20*ease_((t-n20)/(n30-n20))
    return 138+18*ease_((t-n30)/(h20e-n30))
def beats(a,b):  # heart beat times (same integration as the video)
    out=[]; t=a; ph=0.0; dt=1/600
    while t<b:
        p0=ph; ph+=bpmAt(t)/60*dt; t+=dt
        if int(ph)>int(p0): out.append(t)
    return out
def snareN(t,g):
    n=int(0.12*sr); x=rng.standard_normal(n); x=x-lp(x,3); add(mus,t,x*env(n,0.001,0.05)*g)
def hat(t,g):
    n=int(0.03*sr); x=rng.standard_normal(n); x=x-lp(x,2); add(mus,t,x*env(n,0.0005,0.01)*g)
def rhodes(t,ch,d,g,det=0.0):
    n=int(d*sr); tt=np.arange(n)/sr; x=0
    for m_ in ch:
        f=440*2**((m_-69)/12)*(1+det*np.sin(2*np.pi*0.7*tt))
        x=x+np.sin(2*np.pi*f*tt+0.6*np.sin(2*np.pi*f*tt)*np.exp(-tt*4))
    add(mus,t,x/len(ch)*np.minimum(1,tt/0.01)*np.exp(-tt/1.2)*np.minimum(1,(d-tt)/0.1)*g)
def lofiHeart(a,b,g=1.0,thin=None,det=None):  # every beat = a heartbeat
    B=[x for x in beats(0,b+2) if a<=x<b]; prog=[[57,60,64,67],[53,57,60,64],[55,59,62,65],[52,55,59,62]]
    for i,t in enumerate(B):
        th=thin(t) if thin else 0; dt_=det(t) if det else 0
        bpm=bpmAt(t); beat=60/bpm
        if i%4==0: rhodes(t,prog[(i//4)%4],beat*4,0.13*g,dt_*0.012)
        if i%2==0: kick(t,0.55*g*(1-0.4*th),80)
        else: snareN(t,0.09*g*(1-0.7*th))
        hat(t+beat/2,0.05*g*(1-th))
        if i%4==2: add(mus,t,note(prog[(i//4)%4][0]-24,beat*1.8,0.16*g,0.5))
def ecg(a,b,g=0.02,f=1000):
    for t in [x for x in beats(0,b+2) if a<=x<b]:
        n=int(0.07*sr); tt=np.arange(n)/sr; add(sfx,t+0.03,np.sin(2*np.pi*f*tt)*np.minimum(1,tt/0.003)*np.minimum(1,(0.07-tt)/0.01)*g)
def thumps(a,b,g0,g1):
    for t in [x for x in beats(0,b+2) if a<=x<b]:
        k=(t-a)/max(1e-6,b-a); g_=g0+(g1-g0)*k
        for off,amp in [(0,1),(0.16,0.65)]:
            n=int(0.14*sr); tt=np.arange(n)/sr; add(mus,t+off,(np.sin(2*np.pi*52*tt)+0.4*np.sin(2*np.pi*104*tt))*env(n,0.003,0.06)*g_*amp)
def pssht(t,g=0.12):
    n=int(0.45*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,2); add(sfx,t,x*np.minimum(1,tt/0.004)*np.exp(-tt/0.12)*g); click(t-0.02,0.25)
    crack(t+0.05,t+0.9,0.03,60)
def clank(t,g=0.2): knock(t,g); tink(t+0.005,g*0.35,1900); tink(t+0.02,g*0.2,2700)
def crowd(a,b,g,swells=()):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,5)-lp(x,40)
    am=0.55+0.15*np.sin(2*np.pi*0.4*tt)
    for s_,d_ in swells: am=am+0.9*np.exp(-((tt-(s_-a))/d_)**2)
    add(sfx,a,x*am*np.minimum(1,tt/0.25)*np.minimum(1,(n/sr-tt)/0.3)*g)
def whistle(t,d=0.55,g=0.05):
    n=int(d*sr); tt=np.arange(n)/sr; f=2900+180*np.sign(np.sin(2*np.pi*28*tt)); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,tt/0.01)*np.minimum(1,(d-tt)/0.04)*g)
def brass(t,ch,d,g):
    for m_ in ch:
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); x=np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sin(2*np.pi*f*tt)*0.5; x=lp(x,4)
        add(mus,t,x*np.minimum(1,tt/0.02)*np.minimum(1,(d-tt)/0.05)*(0.8+0.2*np.exp(-tt*6))*g/len(ch))
def sportsTheme(a,b,g=1.0,bpm=138):
    beat=60/bpm; t=a; i=0; prog=[[60,64,67],[60,64,67],[65,69,72],[67,71,74]]
    while t<b-0.05:
        ch=prog[(i//8)%4]
        if i%2==0: kick(t,0.6*g,95)
        if i%4==2: snareN(t,0.12*g)
        hat(t+beat/2,0.05*g)
        if i%8 in (0,3,6): brass(t,[c+12 for c in ch],beat*(0.9 if i%8!=6 else 1.6),0.09*g)
        add(mus,t,note(ch[0]-12,beat*0.8,0.2*g,0.7))
        t+=beat; i+=1
def sadTrombone(t,g=0.06):
    for i,(m_,d) in enumerate([(55,0.32),(54,0.32),(53,0.32),(52,0.9)]):
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12)*(1+0.012*np.sin(2*np.pi*(6 if i==3 else 0)*tt)); x=lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),6)
        add(sfx,t+i*0.34,x*np.minimum(1,tt/0.03)*np.minimum(1,(d-tt)/0.06)*g)
def crickets(a,b,g=0.012):
    t=a
    while t<b:
        for k in range(3): n=int(0.025*sr); tt=np.arange(n)/sr; add(sfx,t+k*0.05,np.sin(2*np.pi*4300*tt)*env(n,0.002,0.008)*g)
        t+=0.9+0.3*rng.random()
# ---------------- music per scene ----------------
lofiHeart(0.0,n30+0.2,1.0,thin=lambda t:sm_((t-(n30-0.4))/0.8),det=lambda t:sm_((t-n20e)/1.5))
ecg(0.3,FZ-0.05,0.018); ecg(h20-0.3,FZ-0.05,0.02,1250)
thumps(n20,FZ-0.05,0.05,0.32)
lowdrone(n31-0.2,FZ-0.05,0.05,44)
sting(FZ-0.03,0.5)
keys(pause+0.25,rwS,1.2)
warm(rwE+0.05,CUT-0.05,0.95,84)
pad(CUT,PU-0.05,[57,60,64,69],0.07); crickets(CUT+0.1,CUT+0.9)
for m_,o_ in [(72,0),(76,0.25),(79,0.5)]: glock(CUT+0.6+o_,m_,0.05)
sportsTheme(PU+0.15,tip-0.15,0.72)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
# ---------------- hook / bad path ----------------
clockWhirr(0.0,0.01,0.0)
for i in range(6): tick(0.4+i*1.0,0.035)
pssht(OPEN,0.14)
swoosh(CHEER,0.3,0.04); pop(FLEX+0.15,0.1)
whoosh(DR0,0.35,0.04)
for i in range(4): gulp(DR0+0.45+i*0.42,0.16)
clank(SLAM,0.24)
pop(n31-0.2,0.1)
for i in range(6): rustle(n30+i*0.45,0.15,0.02)
# ---------------- pause ----------------
whoosh(a1-0.4,0.4,0.05)
for i in range(5): tink(a1-0.1+i*0.16,0.05,2300+i*120)
thunk(a1+1.0,0.1); ding(a1+1.05,0.08)
whoosh(b1-0.2,0.35,0.05); pop(b1+0.05,0.1)
for i in range(3): pop(b1+0.65+i*0.33,0.09)
pop(b1+1.6,0.12)
whoosh(c1-0.2,0.35,0.05); pop(c1+0.15,0.08)
pop(d1-0.05,0.1); stampS(e1-0.18,0.28)
scratch(e1+0.55,0.06); ding(e1+0.9,0.1)
tape(rwS,1.0,0.12)
# ---------------- right move ----------------
scrape(n40+1.7,0.6,0.05); clank(n40+1.6,0.08)
click(w0+0.1,0.15)
for i in range(3): gulp(w0+0.65+i*0.33,0.12)
for i in range(3): tink(al0-0.05+i*0.12,0.04,1800)
chargeUp(al0+0.35,0.08)
click(CUT,0.3)
clockWhirr(CUT+0.5,PU-CUT-0.9,0.022)
birds(PU-0.8,PU,0.35)
for i in range(3): beep(PU-0.5+i*0.16,0.05)
# ---------------- punchline ----------------
whoosh(PU,0.3,0.06); whistle(PU+0.05,0.5,0.05)
crowd(PU,tip-0.1,0.05,swells=((m21+0.3,0.6),))
sadTrombone(m22e+0.05,0.05)
for tt_ in [tip+0.05,p32,p32+(PE('m3.2')-p32)*0.58]: pop(tt_,0.12)
