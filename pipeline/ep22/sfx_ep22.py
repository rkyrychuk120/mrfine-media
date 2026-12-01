# ===== ep22: two tiny magnets. Music per scene:
# quirky bedroom 'TikTok' groove + funky pluck melody (hook, filming) -> metallic TINK on the magnet click -> laugh
# -> GULP: record scratch, music cut, gulp + slide-down whoosh -> uneasy low pulse + heartbeat (n2/h2), poll pings
# -> X-RAY: scanner sweep + sci-fi hum, 'blub' squishes as the magnets travel, rising wobble tone as the pull grows -> CLICK: metal clank + boom + sting
# -> 4 HOURS LATER: clock whirr, belly gurgles, sad detuned music box -> freeze: sting + silence
# -> pause: thinking keys + field hum, squeeze creak, warning beeps -> rewind sweep
# -> right move: light groove, tink tink into the tin, CLACK lid, sad-trombone 'wah wah' on 'Boring!', ding on 'beats surgery'
# -> punchline: romantic music box + heart pops + match chime, record scratch + comic minor plod on 'your gut was in the way' -> calm tip pad -> end chime
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def tink(t,g=0.12):
    n=int(0.5*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*2350*tt)+0.6*np.sin(2*np.pi*3710*tt)+0.3*np.sin(2*np.pi*5600*tt))*env(n,0.0008,0.07)*g)
def scratch(t,g=0.2):
    n=int(0.35*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); f=900+700*np.sin(2*np.pi*5*tt)
    add(sfx,t,(x-lp(x,3))*0.5*np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/0.35)*g)
def xhum(a,b,g=0.04):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sin(2*np.pi*110*tt)+0.5*np.sin(2*np.pi*220.7*tt)+0.25*np.sin(2*np.pi*331*tt)
    add(mus,a,x*(0.7+0.3*np.sin(2*np.pi*0.8*tt))*np.minimum(1,tt/0.3)*np.minimum(1,(n/sr-tt)/0.3)*g)
def squish(t,g=0.08):
    n=int(0.14*sr); tt=np.arange(n)/sr; f=np.linspace(180,420,n); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/0.14)*g)
def wobble(a,b,g=0.05):
    n=int((b-a)*sr); tt=np.arange(n)/sr; k=tt/(b-a); f=200+500*k**1.6; x=np.sin(2*np.pi*np.cumsum(f*(1+0.04*np.sin(2*np.pi*(6+14*k)*tt)))/sr)
    add(sfx,a,x*(0.3+0.7*k)*np.minimum(1,(n/sr-tt)/0.05)*g)
def wah(t,g=0.12):
    for i,(m_,d) in enumerate([(58,0.28),(57,0.28),(56,0.6)]):
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12)*(1-0.03*np.sin(2*np.pi*5*tt)*(i==2)); x=np.sign(np.sin(2*np.pi*np.cumsum(np.full(n,f))/sr))
        add(mus,t+sum([0.28,0.28,0.6][:i]),lp(x,14)*np.minimum(1,tt/0.03)*np.minimum(1,(d-tt)/0.06)*g)
def whirr(a,b,g=0.05):
    t=a
    while t<b: tick(t,g*1.6); t+=0.045
def creak(t,d,g=0.05):
    n=int(d*sr); tt=np.arange(n)/sr; f=140+30*np.sin(2*np.pi*3*tt); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*(0.5+0.5*np.sin(2*np.pi*23*tt)); add(sfx,t,lp(x,10)*np.sin(np.pi*tt/d)*g)
def heartpop(t,g=0.08):
    n=int(0.1*sr); f=np.linspace(700,1500,n); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.002,0.04)*g)
def funk(a,b,g=1.0,bpm=112):  # quirky bedroom groove: kick, clap-ish noise, pluck bass + melody
    beat=60/bpm; t=a; i=0; bass=[45,45,48,50,45,45,52,50]; mel=[69,72,74,72,76,74,72,69,67,69,72,69,74,72,69,67]
    while t<b:
        if i%2==0: kick(t,0.55*g,95)
        if i%4==2: n=int(0.1*sr); add(mus,t,lp(rng.standard_normal(n),3)*env(n,0.002,0.03)*0.22*g)
        add(mus,t+beat/4,note(bass[(i//1)%8],beat*0.45,0.11*g,0.6))
        if i%2==1 or i%8==0: pluck(t,mel[(i//1)%16],0.075*g,0.28)
        t+=beat/2; i+=1
def romance(a,b,g=1.0):
    seq=[72,76,79,84,79,76,77,81,84,81,79,76]; t=a; i=0; bt=60/92/2
    while t<b: mbox(t,seq[i%12],0.11*g); t+=bt; i+=1
def plod(a,b,g=1.0):
    seq=[(45,0.42),(44,0.42),(43,0.42),(40,0.8)]; t=a; i=0
    while t<b: m_,d=seq[i%4]; add(mus,t,note(m_,d*1.1,0.2*g,1.4)); add(mus,t,note(m_+12,d,0.06*g,0.5)); t+=d; i+=1
n10=P('n1.0'); n11=P('n1.1'); n12=P('n1.2'); f10=P('f1.0'); h10=P('h1.0'); h10e=PE('h1.0'); n20=P('n2.0'); n21=P('n2.1'); h20=P('h2.0'); h21=P('h2.1')
n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2'); n33=P('n3.3'); n33e=PE('n3.3')
GULP=h10e+0.18; XR0=n30+0.45; XR1=n33-0.1; FZ=n33e+0.3
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); sq=P('m1.2'); ho=P('m1.3'); rw=P('m1.4')
n40=P('n4.0'); n40e=PE('n4.0'); f20=P('f2.0'); h30=P('h3.0'); h30e=PE('h3.0')
M2=C['m2']['start']; m20=P('m2.0'); m21=P('m2.1'); m22=P('m2.2'); m23=P('m2.3'); m23e=PE('m2.3')
tip=C['m3']['start']; end=C['m4']['start']-0.2
# ---------------- MUSIC
funk(0.0,GULP-0.05,1.0,112)
pulse(n20-0.1,XR0-0.1,92,104,0.4,40)
heartbeat(n21,XR0-0.2,0.16)
xhum(XR0-0.2,n32,0.05)
for i,m_ in enumerate([57,60,64,67,64,60]): add(mus,XR0+0.1+i*0.42,note(m_+12,0.6,0.07,0.4))
sting(n32-0.02,0.8)
for i,m_ in enumerate([69,68,67,66,64]): mbox(XR1+0.35+i*0.38,m_,0.12,detune=-0.35)
sting(FZ-0.03,0.6)
keys(pause+0.25,rwS,1.35); xhum(a1,sq+0.3,0.025)
groove(rwE+0.15,f20-0.05,0.7,108)
wah(f20+0.1,0.11)
pad(h30,M2-0.05,[60,64,67,72],0.08)
romance(M2+0.05,m23-0.05,1.9)
plod(m23+0.2,tip-0.15,1.0)
pad(tip,end,[57,60,64,67],0.14); keys(tip+0.1,end,0.55); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(FZ+0.9,pause,0.0); seg(GULP-0.05,n20-0.1,0.0)
k=int(0.06*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# ---------------- SFX
pop(0.05,0.12)
tink(0.08,0.12); tink(n11+0.25,0.16); tink(n11+0.31,0.09)
whoosh(f10-0.1,0.7,0.1)
for k2 in range(3): shutter(f10+0.9+k2*0.9,0.12)
beep(f10+0.3,0.03)
# gulp
scratch(GULP-0.12,0.22); gulp(GULP,0.5); gulp(GULP+0.14,0.35)
n_=int(0.8*sr); tt=np.arange(n_)/sr; f=np.linspace(700,160,n_); add(sfx,GULP+0.15,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/0.8)*0.06)
boom(GULP+0.05,0.12)
pop(n21,0.12)
for i in range(4): blip(h20+0.05+i*0.25)
# x-ray
whoosh(n30,0.5,0.14); n_=int(0.6*sr); tt=np.arange(n_)/sr; add(sfx,n30+0.05,np.sin(2*np.pi*np.cumsum(np.linspace(300,1400,n_))/sr)*np.sin(np.pi*tt/0.6)*0.05)
beep(XR0,0.04); beep(XR0+0.12,0.03)
t_=XR0+0.2
while t_<n31+1.4: squish(t_,0.07); t_+=0.33+rng.random()*0.12
wobble(n31+1.0,n32,0.06)
clank(n32,0.4); boom(n32,0.22); tink(n32+0.02,0.14)
# 4 hours later
whoosh(XR1-0.1,0.4,0.12); whirr(XR1,XR1+0.9,0.05); pop(XR1+0.05,0.12)
gurgle(XR1+0.5,FZ,0.08)
n_=int(0.6*sr); tt=np.arange(n_)/sr; add(sfx,XR1+0.9,np.sin(2*np.pi*np.cumsum(np.linspace(90,60,n_))/sr)*np.sin(np.pi*tt/0.6)*0.12)  # belly groan
pop(n33e+0.95,0.14)
n_=int(0.05*sr); add(sfx,pause,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.6)
# pause diagram
whoosh(a1-0.4,0.6,0.12); pop(a1,0.12)
wobble(a1+0.9,a1+2.4,0.04); clank(a1+2.4,0.18)
pop(sq,0.12); creak(sq+0.1,1.2,0.05)
for i in range(6): tick(sq+0.2+i*0.3,0.1)
pop(ho,0.12)
for i in range(3): beep(ho+0.2+i*0.32,0.035)
pop(rw-0.2); click(rw,0.2); ding(rw+0.3,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+lp(rng.standard_normal(n_),8)*0.05)*np.sin(np.pi*tt/1.0))
# right move
pop(n40+0.2,0.1)
tink(n40+1.0,0.08)
tink(n40+1.86,0.12); tink(n40+1.95,0.1)
clank(n40+2.33,0.14); click(n40+2.33,0.25)
pop(n40+1.2,0.1)
pop(f20,0.12)
ding(h30+0.6,0.1); pop(h30+0.6,0.12)
# punchline
n_=int(0.05*sr); add(sfx,M2,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.4)
pop(m20+0.05,0.1)
for i in range(4): heartpop(m22+0.12+i*0.11,0.07)
for m_,a_ in [(84,0),(88,0.07),(91,0.14),(96,0.21)]: pluck(m22+0.15+a_,m_,0.12,0.8)
scratch(m23-0.05,0.24); creak(m23+0.25,0.8,0.05)
for k2 in ['m3.0','m3.1','m3.2','m3.3']: blip(P(k2))
pop(tip,0.12)
