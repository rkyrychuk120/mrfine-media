# ===== ep23: walk on black ice. Music per scene:
# bright winter 'morning walk' pizzicato + glockenspiel (hook, big steps; tempo up on 'Let's go') + ice-click footsteps + glint shimmer on 'black ice'
# -> SLIP: long shoe squeak, music cut, slow-mo down-whoosh, slow heartbeat + low timpani roll, hat pop, pigeon flaps, lock clicks -> FREEZE sting + silence
# -> pause: thinking keys, whooshes for the slip loop, wobble on 'balance', lock clicks + wrong buzzer -> rewind sweep
# -> right move: comic penguin 'waddle march' (oom-pah tuba + clarinet), pat-pat steps, checklist ticks, POP + squawk, 'excuse me' squawk
# -> punchline: drumroll + fanfare as the penguin bar rises, 5 tiny step blips, sad slide whistle + boing -> calm tip pad -> end chime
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
def morning(a,b,g=1.0,bpm=118):  # pizzicato bass + glock melody + shaker
    beat=60/bpm; t=a; i=0; bass=[48,55,52,55,53,60,55,59]; mel=[76,79,81,79,76,74,72,74,76,79,84,81,79,76,74,79]
    while t<b:
        add(mus,t,note(bass[(i//2)%8]-12,beat*0.5,0.16*g,0.7))
        if i%2==0: kick(t,0.3*g,100)
        n=int(0.03*sr); add(mus,t+beat/2,rng.standard_normal(n)*env(n,0.001,0.01)*0.07*g)
        if i%2==0 or i%8==3: glock(t,mel[(i//1)%16],0.075*g)
        t+=beat/2; i+=1
def waddle(a,b,g=1.0,bpm=100):  # oom-pah tuba + clarinet-ish melody
    beat=60/bpm; t=a; i=0; bass=[43,50,43,50,41,48,43,50]; mel=[67,69,71,72,71,69,67,None,67,69,71,74,72,71,69,None]
    while t<b:
        m=bass[i%8]; n=int(beat*0.45*sr); tt=np.arange(n)/sr; f=440*2**((m-69)/12); x=np.sign(np.sin(2*np.pi*f*tt)); add(mus,t,lp(x,24)*env(n,0.01,0.12)*0.16*g)
        if i%2==1: pluck(t,[59,62,65][(i//2)%3],0.06*g,0.2)
        mm=mel[i%16]
        if mm: n=int(beat*0.9*sr); tt=np.arange(n)/sr; f=440*2**((mm-69)/12); x=np.sin(2*np.pi*f*tt)+0.45*np.sin(2*np.pi*3*f*tt)+0.2*np.sin(2*np.pi*5*f*tt); add(mus,t,x*np.minimum(1,tt/0.03)*np.minimum(1,(beat*0.9-tt)/0.05)*0.05*g)
        t+=beat; i+=1
def fanfare(t,g=0.14):
    for m_,o,d in [(67,0,0.18),(72,0.18,0.18),(76,0.36,0.18),(79,0.54,0.7)]:
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); x=sum(np.sin(2*np.pi*f*h*tt)/h for h in range(1,6)); add(mus,t+o,x*np.minimum(1,tt/0.02)*np.minimum(1,(d-tt)/0.05)*g)
def drumroll(a,b,g=0.08):
    t=a
    while t<b: n=int(0.03*sr); k=(t-a)/max(1e-6,b-a); add(sfx,t,rng.standard_normal(n)*env(n,0.001,0.012)*g*(0.4+0.6*k)); t+=0.04
n10=P('n1.0'); n11=P('n1.1'); n20=P('n2.0'); n21=P('n2.1'); h10=P('h1.0'); h11=P('h1.1')
n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2'); n33=P('n3.3'); n33e=PE('n3.3')
SL=n31+0.05; FZ=n33e+0.3
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); rw=P('m1.4')
G0=C['n4']['start']-0.05; n40=P('n4.0'); n41=P('n4.1'); n42=P('n4.2'); n43=P('n4.3'); n44=P('n4.4'); h20=P('h2.0')
M2=C['m2']['start']; m20=P('m2.0'); m21=P('m2.1'); m22=P('m2.2'); m22e=PE('m2.2'); PU=m21-0.1
tip=C['m3']['start']; end=C['m4']['start']-0.2
# ---------------- MUSIC
morning(0.0,h10,1.0,118); morning(h10,SL-0.08,1.1,128)
for i,m_ in enumerate([84,88,91,96]): glock(n11+0.02+i*0.06,m_,0.06)
heartbeat(SL+0.3,FZ-0.1,0.14)
roll(n32,FZ-0.05,0.12)
sting(FZ-0.03,0.55)
keys(pause+0.25,rwS,1.3)
waddle(rwE+0.1,PU-0.1,1.0,100)
fanfare(m21+1.55,0.12); waddle(PU+0.1,m22e-0.25,0.7,100)
pad(m22e+0.3,tip-0.1,[57,60,64],0.06)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(FZ+0.9,pause,0.0); seg(h20-0.05,m20,0.55)
k=int(0.06*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# ---------------- SFX
pop(0.05,0.1)
# footsteps (bad path: big fast steps on ice)
V=105; k=0
while True:
    ts=((0.25+0.5*k)-0.15)*112/V
    if ts>=SL: break
    if ts>0: icestep(ts,0.12)
    k+=1
# glint shimmer on 'black ice'
for i in range(5): tink(n11+0.05+i*0.07,0.05,2600+i*300)
pop(n20,0.1); pop(n21,0.1)
for i in range(4): blip(h10+0.05+i*0.25)
pop(h10+0.05,0.08)
# slip
squeak(SL-0.05,0.55,0.07); scratch(SL-0.06,0.12)
downwhoosh(SL+0.05,1.6,0.16)
pop(SL+0.15,0.14); whoosh(SL+0.2,0.8,0.05)
flaps(SL+0.2,SL+1.4,0.05)
pop(n32,0.1)
click(n33+0.9,0.22); click(n33+1.0,0.22); pop(n33+1.1,0.12)
n_=int(0.05*sr); add(sfx,FZ,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.5)
pop(FZ+0.3,0.14)
# pause diagram
whoosh(a1-0.4,0.6,0.12); pop(a1,0.12)
t_=a1-0.6+1.8*np.ceil((a1+0.2-(a1-0.6))/1.8)
cyc0=a1-0.6
for j in range(6):
    ts=cyc0+j*1.8
    if a1<=ts+0.05<b1: whoosh(ts,0.9,0.07); squeak(ts+0.05,0.25,0.03)
pop(b1,0.12); wobble(b1+0.1,c1-0.1,0.035)
pop(c1,0.12); click(c1+0.4,0.22); click(c1+0.5,0.22); buzz(c1+0.6,0.1)
whoosh(c1+0.9,0.9,0.08)
pop(rw-0.25); click(rw,0.2); ding(rw+0.35,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+lp(rng.standard_normal(n_),8)*0.05)*np.sin(np.pi*tt/1.0))
# right move: small pat-pat steps
k=0
while True:
    ts=G0+(0.25+0.5*k)*44/52
    if ts>=PU: break
    pat(ts,0.07,380+40*(k%2)); k+=1
for ts in [n41+0.05,n41+0.8,n42+0.05,n43+0.05]: blip(ts); tink(ts+0.05,0.04,1800)
# penguin pops out of the snow
whoosh(n44-0.15,0.4,0.1); pop(n44,0.2); squawk(n44+0.2,0.14)
k=0
while True:
    ts=n44+0.6+(0.25+0.5*k)*30/52
    if ts>=PU: break
    pat(ts,0.045,640); k+=1
squawk(h20+0.4,0.11,0.25)
ding(m20+0.1,0.1); pop(m20+0.1,0.1)
# punchline chart
n_=int(0.05*sr); add(sfx,PU,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.4)
pop(PU+0.05,0.1)
drumroll(m21+0.15,m21+1.55,0.07); boom(m21+1.55,0.08); pop(m21+1.2,0.1)
for i in range(5): blip(m22+0.1+i*0.24)
slide(m22e-0.2,0.7,900,260,0.07); boing(m22e+0.5,0.12)
for k2 in ['m3.0','m3.1','m3.2','m3.3']: blip(P(k2))
pop(tip,0.12)
