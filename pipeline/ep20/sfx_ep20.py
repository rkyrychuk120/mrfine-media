
# ===== ep20: gas smell + light switch. Music per scene: creepy-comic 'tiptoe' pizzicato in the dark flat + clock ticks + gas hiss swells (hook)
# -> CLICK, music drops out: slow-mo macro (deep slow heartbeat, metal scrape, spark zap + crackle, rising gas whoosh)
# -> FWOOM in the gap after 'gas' + music cut -> ear ringing + heartbeat (freeze) -> sting -> thinking keys (pause: switch clicks + zaps, match strike)
# -> rewind sweep -> purposeful light groove (right move: whoosh hand pull-back, footsteps, door creak) -> night crickets outside, phone ring tones
# -> brightness gag: slider 'fwip' + rising zip + overexposed 'TING' + cat purr-meow -> calm tip pad + keys -> end chime
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
n10=P('n1.0'); n11=P('n1.1'); n12=P('n1.2'); h10=P('h1.0'); h11=P('h1.1'); h11e=PE('h1.1')
n20=P('n2.0'); n21=P('n2.1'); n22=P('n2.2'); n22e=PE('n2.2'); n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2')
CL=h11e+0.12; BM=n22e+0.06; FZ=n32+0.42
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
v1=P('m1.1'); oo=P('m1.2'); gr=P('m1.3'); mt=P('m1.4'); rw=P('m1.5')
a0=P('n4.0'); a1=P('n4.1'); a1e=PE('n4.1'); hh0=P('h2.0'); hh1=P('h2.1'); hh2=P('h2.2'); hh2e=PE('h2.2'); ff0=P('f1.0'); ff1=P('f1.1')
WALK0=hh2e+0.05; DOORT=C['n5']['start']-0.02
o0=C['n5']['start']; ob1=P('n5.1'); ob2=P('n5.2'); m2=C['m2']['start']; m20=P('m2.0'); m21=P('m2.1'); m21e=PE('m2.1'); LOT=m21+(m21e-m21)*0.52
tip=C['m3']['start']; end=C['m4']['start']-0.2
def creak(t,d=0.5,g=0.08,f0=140):
    n=int(d*sr); tt=np.arange(n)/sr; f=f0+30*np.sin(2*np.pi*2*tt)
    x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*(0.5+0.5*np.sin(2*np.pi*37*tt)); x=lp(x,6); add(sfx,t,x*np.sin(np.pi*tt/d)*g)
def gashiss(a,b,g=0.03):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,2)
    sw=0.25+0.75*np.clip(np.sin(2*np.pi*tt/2.6),0,1)**2
    add(sfx,a,x*sw*np.minimum(1,tt/0.4)*np.minimum(1,((b-a)-tt)/0.3)*g)
def zap(t,g=0.18,d=0.25):
    n=int(d*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*(120+80*rng.random())*tt))*rng.standard_normal(n)*0.6+np.sin(2*np.pi*2400*tt)*0.3
    add(sfx,t,x*np.exp(-tt/(d*0.35))*g)
def rise(t,d,g,f0=200,f1=1400):
    n=int(d*sr); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)
    add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.25+lp(rng.standard_normal(n),6)*0.8)*(tt/d)**2*g)
def ringing(a,d,g=0.025):
    n=int(d*sr); tt=np.arange(n)/sr; add(sfx,a,np.sin(2*np.pi*3900*tt)*np.minimum(1,tt/0.05)*np.exp(-tt/(d*0.5))*g)
def crickets(a,b,g=0.05):
    t=a
    while t<b:
        for k in range(3):
            n=int(0.03*sr); tt=np.arange(n)/sr; add(sfx,t+k*0.05,np.sin(2*np.pi*4300*tt)*np.sin(np.pi*tt/0.03)*g)
        t+=0.45+rng.random()*0.35
def ringtone(t,g=0.05):
    for o in (0,0.5):
        n=int(0.4*sr); tt=np.arange(n)/sr; add(sfx,t+o,(np.sin(2*np.pi*440*tt)+np.sin(2*np.pi*480*tt))*0.5*np.minimum(1,tt/0.01)*np.minimum(1,(0.4-tt)/0.01)*g)
def meow(t,g=0.08):
    n=int(0.5*sr); tt=np.arange(n)/sr; f=500+300*np.sin(np.pi*tt/0.5)
    x=np.sin(2*np.pi*np.cumsum(f)/sr)+0.4*np.sin(4*np.pi*np.cumsum(f)/sr); add(sfx,t,x*np.sin(np.pi*tt/0.5)**1.5*g)
def ting(t,g=0.14):
    for m_,o in [(96,0),(100,0.03)]: add(sfx,t+o,note(m_,1.0,g,0.4))
# ---------------- MUSIC
sneaky(0.0,CL-0.05,0.85,112)
heartbeat(CL+0.25,BM-0.1,0.16)
for i in range(4): add(mus,CL+0.3+i*1.3,note(33,1.4,0.18,0.4))
heartbeat(BM+0.9,FZ,0.2)
sting(FZ-0.05,0.65)
keys(pause+0.25,rwS,1.05)
groove(rwE+0.15,DOORT,0.6,100)
groove(DOORT+0.05,m21-0.05,0.75,100)
pad(tip,end,[57,60,64,67],0.14); keys(tip+0.1,end,0.55); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(FZ+0.9,pause,0.0); seg(BM-0.05,BM+0.7,0.0); seg(LOT,m21e+0.3,0.3)
k=int(0.08*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# punchline sting after the gag
for m_,a_ in [(72,0),(76,0.1),(79,0.2),(84,0.3)]: pluck(m21e+0.25+a_,m_,0.13,0.6)
# ---------------- SFX
gashiss(0.0,CL,0.035); gashiss(a0-0.2,DOORT,0.03)
for i in range(int(CL)): tick(i+0.5,0.05)
pop(0.05,0.1); pop(0.3,0.12)
sniff(n10+0.1,0.16); sniff(a0+0.15,0.14)
pop(n11-0.1,0.12); ding(n11+0.2,0.05)
pop(n12,0.1)
# the click
click(CL,0.45); zap(CL+0.01,0.06,0.08)
whoosh(CL+0.1,0.6,0.12); rise(CL+0.1,0.5,0.05,1200,300)
creak(n20+0.6,1.4,0.05,90)
n_=int(0.5*sr); tt=np.arange(n_)/sr; add(sfx,n21-0.05,np.sin(2*np.pi*3000*tt)*np.exp(-tt/0.05)*0.08)  # metal touch 'tink'
zap(n21,0.2,0.35); crackle(n21,n22e,0.05,40)
rise(n22,n22e-n22+0.06,0.22,150,900)
whoomph(BM,0.9); boom(BM,0.5); ringing(BM+0.4,3.0,0.02)
pop(BM+0.12,0.14)
pop(n32,0.16)
n_=int(0.35*sr); tt=np.arange(n_)/sr; f=np.linspace(300,30,n_); add(sfx,FZ,np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-tt/0.2)*0.25)
n_=int(0.05*sr); add(sfx,pause,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.6)
# pause diagram: switch clicks + tiny zaps
whoosh(v1-0.4,0.6,0.14); pop(v1,0.12)
t_=v1+0.1
while t_<oo-0.1: click(t_,0.15); zap(t_+0.01,0.04,0.06); t_+=1/1.1*0.5
pop(oo,0.12); pop(oo+0.25,0.12)
t_=oo+0.2
while t_<gr-0.2: click(t_,0.12); zap(t_+0.01,0.035,0.06); t_+=1/0.9*0.5
whoosh(gr-0.2,0.5,0.1); pop(gr-0.05,0.12); zap(gr+0.6,0.06,0.1)
n_=int(0.35*sr); tt=np.arange(n_)/sr; add(sfx,mt+0.05,lp(rng.standard_normal(n_),3)*np.exp(-tt/0.08)*0.14); sizzle(mt+0.12,mt+1.2,0.025)
beep(mt+0.6,0.06); beep(mt+0.74,0.06)
pop(rw-0.2); click(rw,0.2); ding(rw+0.3,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+np.convolve(rng.standard_normal(n_),np.ones(8)/8,'same')*0.05)*np.sin(np.pi*tt/1.0))
# right move inside
pop(a0+0.05,0.12)
whoosh(a1+(a1e-a1)*0.55,0.35,0.12); pop(a1+(a1e-a1)*0.5,0.14)
pop(hh2,0.12)
for i in range(30):
    ts=WALK0+i*0.24
    if ts<ff0+0.3 or (ff1+0.7<ts<DOORT): step(ts,0.12)
pop(ff1,0.12)
for i in range(6): step(ff1+0.7+0.1+i*0.22,0.1,90)
creak(DOORT-0.35,0.5,0.06,260)
# outside
crickets(o0,tip-0.1,0.035)
for i in range(14):
    ts=o0+0.1+i*0.24
    if ts<ob1-0.1: step(ts,0.1,60)
pop(o0+0.4,0.12)
pop(ob1,0.12); ringtone(ob1+0.2,0.035); beep(ob2,0.05)
# brightness gag
pop(m20,0.12); whoosh(m20+0.3,0.4,0.05)
rise(LOT-0.05,0.35,0.14,400,2600); ting(LOT+0.25,0.14); meow(LOT+0.55,0.06)
pop(LOT+0.35,0.12)
for k2 in ['m3.0','m3.2','m3.3','m3.4']: blip(P(k2))
