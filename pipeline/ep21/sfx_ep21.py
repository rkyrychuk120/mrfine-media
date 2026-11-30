# ===== ep21: brakes fail -> yank the handbrake. Music per scene:
# tense driving pulse + city traffic + engine (hook) -> pedal 'thunk' to the floor: sting + music drop -> heartbeat + panic drums (h1)
# -> ratchet YANK + clunk -> long tyre screech, chaos drums -> DRONE CAM whoosh + rotor buzz -> freeze: record stop + silence + sting
# -> thinking keys (pause: ratchet, lock clank, slide scrape, steering squeak) -> rewind sweep
# -> steady 'in control' drive groove (right move: pump thunks + hiss, gear clunks, hazard tick-tock, handbrake clicks, engine winds down, stop settle + relief chord)
# -> comic punchline: boing + sparkle twinkles on the PANIC button, wrong-buzzer + stamp -> calm tip pad + keys -> end chime
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
n10=P('n1.0'); n11=P('n1.1'); n12=P('n1.2'); h10=P('h1.0'); h11=P('h1.1'); h12=P('h1.2'); n20=P('n2.0'); n21=P('n2.1'); n22=P('n2.2')
n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2')
YANK=n21+0.05; LOCK=n22+0.25; DRONE=n30-0.06; FZ=n32+0.32
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
v1=P('m1.1'); lk=P('m1.2'); sl=P('m1.3'); st=P('m1.4'); rw=P('m1.5')
N4=C['n4']['start']; a1=P('n4.1'); hh0=P('h2.0'); hh2=P('h2.2'); hh2e=PE('h2.2'); z0=P('n5.0'); z1=P('n5.1'); z2=P('n5.2'); z3=P('n5.3'); z4e=PE('n5.4')
M2=C['m2']['start']; m20=P('m2.0'); m20e=PE('m2.0'); m21=P('m2.1'); m21e=PE('m2.1')
tip=C['m3']['start']; end=C['m4']['start']-0.2
def traffic(a,b,g=0.03):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),60)*6
    x*=0.7+0.3*np.sin(2*np.pi*0.23*tt)+0.15*np.sin(2*np.pi*0.61*tt); add(sfx,a,x*np.minimum(1,tt/0.3)*np.minimum(1,((b-a)-tt)/0.3)*g)
def ratchet(t,d,g=0.12,rate=38):
    k=0
    while k*(1/rate)<d:
        n=int(0.012*sr); add(sfx,t+k/rate,rng.standard_normal(n)*env(n,0.0005,0.004)*g*(0.7+0.3*rng.random())); k+=1
def thunk(t,g=0.3):
    n=int(0.22*sr); tt=np.arange(n)/sr; f=np.linspace(160,55,n); add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)+0.3*lp(rng.standard_normal(n),4))*env(n,0.002,0.06)*g)
def hiss(t,d,g=0.03):
    n=int(d*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,3); add(sfx,t,x*np.sin(np.pi*tt/d)*g)
def rotor(a,b,g=0.03):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*190*tt))*(0.5+0.5*np.sin(2*np.pi*31*tt))
    add(sfx,a,lp(x,12)*np.minimum(1,tt/0.2)*np.minimum(1,((b-a)-tt)/0.2)*g)
def boing(t,g=0.12):
    n=int(0.5*sr); tt=np.arange(n)/sr; f=220+180*np.sin(2*np.pi*7*tt)*np.exp(-tt/0.2)+tt*240; add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-tt/0.22)*g)
def buzzer(t,d=0.45,g=0.09):
    n=int(d*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*110*tt))+0.6*np.sign(np.sin(2*np.pi*116*tt)); add(sfx,t,lp(x,6)*np.minimum(1,tt/0.01)*np.minimum(1,(d-tt)/0.04)*g)
def twinkle(t,g=0.05):
    for i,m_ in enumerate([96,100,103]): add(mus,t+i*0.05,note(m_,0.4,g,0.3))
def squeak(t,g=0.05):
    n=int(0.18*sr); tt=np.arange(n)/sr; f=1400+500*np.sin(np.pi*tt/0.18); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*tt/0.18)*g)
# ---------------- MUSIC
pulse(0.0,n12+0.05,124,132,0.5,45)
sting(n12+0.35,0.5)
heartbeat(n12+0.6,YANK-0.1,0.2)
drums(h10-0.1,YANK-0.05,140,176,0.4)
drums(YANK+0.3,FZ-0.05,176,210,0.45)
for i in range(5): add(mus,LOCK+i*0.55,note(33+i,0.6,0.16,0.6))
sting(FZ-0.03,0.7)
keys(pause+0.25,rwS,1.05)
groove(rwE+0.15,z4e+0.15,0.7,112)
pad(z4e+0.05,M2-0.05,[60,64,67,72],0.1)
for m_,a_ in [(72,0),(76,0.09),(79,0.18)]: pluck(z4e+0.05+a_,m_,0.14,0.8)
bounce(M2+0.05,tip-0.1)
pad(tip,end,[57,60,64,67],0.14); keys(tip+0.1,end,0.55); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(M2,tip,0.55); seg(FZ+0.9,pause,0.0); seg(YANK-0.05,YANK+0.3,0.0); seg(n12+0.05,n12+0.35,0.15)
k=int(0.06*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# ---------------- SFX
traffic(0.0,FZ,0.035); engine(0.0,YANK,0.05,52)
horn(2.6,0.25,0.03)
for i in range(4): beep(0.15+i*0.28,0.04)     # crossing signal near the light
whoosh(0.68,0.55,0.14)                          # whip pan
pop(0.25,0.1)
# pedal: press, sinks, hits the floor
click(n11+0.1,0.18); n_=int(0.5*sr); tt=np.arange(n_)/sr; add(sfx,n11+0.15,lp(rng.standard_normal(n_),20)*np.sin(np.pi*tt/0.5)*0.05)
thunk(n12+0.45,0.45); boom(n12+0.45,0.15); pop(n12+0.55,0.12)
pop(h10-0.05,0.1)
# yank + lock + screech
ratchet(YANK-0.02,0.16,0.16,44); thunk(YANK+0.15,0.35); clank(YANK+0.16,0.2)
screech(LOCK-0.05,FZ-0.05,0.07)
pop(LOCK,0.12); pop(LOCK+0.25,0.1)
whoosh(DRONE-0.1,0.4,0.16); rotor(DRONE,FZ,0.025)
whoosh(n31,0.7,0.12); pop(n31,0.14)
pop(n32,0.16)
n_=int(0.35*sr); tt=np.arange(n_)/sr; f=np.linspace(300,30,n_); add(sfx,FZ,np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-tt/0.2)*0.25)
n_=int(0.05*sr); add(sfx,pause,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.6)
# pause diagram
whoosh(v1-0.4,0.6,0.14); pop(v1,0.12)
ratchet(v1+0.3,0.3,0.1,40)
clank(lk,0.22); pop(lk+0.05,0.12)
whoosh(sl-0.2,0.5,0.1); pop(sl-0.05,0.12)
for i in range(3): scrape(sl+0.2+i*(1/0.45),1.4,0.05)
pop(st,0.12)
for i in range(4): squeak(st+0.05+i*0.16,0.04)
pop(rw-0.2); click(rw,0.2); ding(rw+0.3,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+np.convolve(rng.standard_normal(n_),np.ones(8)/8,'same')*0.05)*np.sin(np.pi*tt/1.0))
# right move
traffic(N4,M2,0.03)
n_=int((z4e-N4)*sr); tt=np.arange(n_)/sr; f0=np.interp(tt,[0,(hh0-N4),(z1-N4),(z4e-N4)],[54,50,42,30])
add(sfx,N4,(np.sin(2*np.pi*np.cumsum(f0)/sr)*0.6+lp(rng.standard_normal(n_),200)*3)*np.minimum(1,tt/0.2)*np.minimum(1,(n_/sr-tt)/0.4)*0.05)
pop(N4+0.1,0.1)
t_=a1-0.05
while t_<hh2-0.15: thunk(t_+0.21,0.18); hiss(t_+0.25,0.15,0.02); t_+=0.42
pop(a1+0.05,0.12)
clank(hh2+0.05,0.18); clank(hh2+0.35,0.16); thunk(hh2+0.4,0.14)
pop(hh2,0.12)
t_=z0+0.3
while t_<M2-0.1: click(t_,0.07); t_+=1/1.6*0.5
pop(z0-0.1,0.12)
for s0 in [z1+0.5,z1+1.2,z2,z2+0.4]: ratchet(s0,0.1,0.11,50)
pop(z1-0.05,0.12)
n_=int(0.6*sr); tt=np.arange(n_)/sr; add(sfx,z4e-0.1,lp(rng.standard_normal(n_),30)*np.exp(-tt/0.2)*0.12)  # settle
ding(z4e+0.1,0.1); pop(z4e,0.12)
# punchline
n_=int(0.05*sr); add(sfx,M2,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.4)
boing(m20+0.55,0.14); twinkle(m20+0.9,0.05); twinkle(m20+1.4,0.04)
buzzer(m20e-0.4,0.45,0.08); pop(m20e-0.4,0.14)
whoosh(m21+0.2,0.4,0.08); pop(m21+0.5,0.12); pop(m21+0.7,0.1)
for k2 in ['m3.1','m3.2','m3.3','m3.4']: blip(P(k2))
pop(tip,0.12)
