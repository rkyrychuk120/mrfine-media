def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def tink(t,g=0.12,f=2350):
    n=int(0.5*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*f*tt)+0.6*np.sin(2*np.pi*f*1.58*tt)+0.3*np.sin(2*np.pi*f*2.38*tt))*env(n,0.0008,0.07)*g)
def roll(a,b,g):
    t=a
    while t<b:
        k=(t-a)/max(1e-6,b-a); n=int(0.12*sr); tt=np.arange(n)/sr
        add(mus,t,np.sin(2*np.pi*(70+10*rng.random())*tt)*env(n,0.002,0.06)*g*(0.3+0.7*k)); t+=0.055
def swell(a,d,g):
    n=int(d*sr); x=rng.standard_normal(n); x=x-lp(x,3); tt=np.arange(n)/sr; add(sfx,a,x*(tt/d)**2.5*g)
def thud(t,g):
    n=int(0.35*sr); tt=np.arange(n)/sr; f=np.linspace(120,50,n); add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)+lp(rng.standard_normal(n),6)*0.6)*env(n,0.001,0.07)*g)
def knock(t,g=0.2):
    n=int(0.09*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*190*tt)+0.6*np.sin(2*np.pi*420*tt)+lp(rng.standard_normal(n),8)*1.5)*env(n,0.0005,0.025)*g)
def buzz(t,g=0.12):
    n=int(0.45*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*110*tt))*0.6+np.sign(np.sin(2*np.pi*116*tt))*0.4; add(sfx,t,lp(x,6)*np.minimum(1,(0.45-tt)/0.05)*g)
def slide(t,d,f0,f1,g,buf=None):
    n=int(d*sr); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)*(1+0.01*np.sin(2*np.pi*6*tt)); add(sfx if buf is None else buf,t,(np.sin(2*np.pi*np.cumsum(f)/sr)+0.2*np.sin(4*np.pi*np.cumsum(f)/sr))*np.minimum(1,tt/0.03)*np.minimum(1,(d-tt)/0.08)*g)
def snore(t,g=0.05):
    n=int(0.7*sr); tt=np.arange(n)/sr; f=80+20*np.sin(np.pi*tt/0.7); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.4+lp(rng.standard_normal(n),12)*1.4; add(sfx,t,lp(x,10)*np.sin(np.pi*tt/0.7)**2*g)
def tape(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=np.linspace(2400,300,n); add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.6+lp(rng.standard_normal(n),4)*0.5)*np.sin(np.pi*tt/d)*g)
def step(t,g=0.06):
    n=int(0.07*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*95*tt)+lp(rng.standard_normal(n),10)*1.2)*env(n,0.001,0.02)*g)
def plugin(t,g=0.25):  # plastic plug click
    for o,f in [(0,2100),(0.035,1500)]:
        n=int(0.03*sr); tt=np.arange(n)/sr; add(sfx,t+o,(np.sin(2*np.pi*f*tt)+rng.standard_normal(n)*0.5)*env(n,0.0005,0.006)*g)
def chargeUp(t,g=0.1):  # 'charging started' beep-boop up
    for m_,o in [(76,0),(83,0.11)]: n=int(0.14*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(sfx,t+o,np.sin(2*np.pi*f*tt)*env(n,0.004,0.06)*g)
def fullChime(t,g=0.12):
    for m_,o in [(79,0),(84,0.12),(88,0.24)]: n=int(0.5*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(sfx,t+o,(np.sin(2*np.pi*f*tt)+0.2*np.sin(4*np.pi*f*tt))*env(n,0.003,0.15)*g)
def notifPing(t,g=0.14,low=False):
    seq=[(74,0),(69,0.13)] if low else [(81,0),(88,0.1)]
    for m_,o in seq: n=int(0.4*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(sfx,t+o,(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.01*tt))*env(n,0.002,0.12)*g)
def hissing(a,b,g):  # battery venting: hiss with bursts
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,2); am=(0.6+0.4*np.abs(np.sin(2*np.pi*1.7*tt)))*(0.7+0.3*rng.random())
    add(sfx,a,x*am*np.minimum(1,tt/0.08)*np.minimum(1,(n/sr-tt)/0.3)*g)
def crack(a,b,g,dens=14):
    t=a
    while t<b:
        n=int(0.012*sr); x=rng.standard_normal(n); add(sfx,t,(x-lp(x,2))*env(n,0.0003,0.003)*g*(0.4+0.6*rng.random())); t+=rng.exponential(1/dens)
def alarmBeeps(a,b,g=0.05):  # smoke alarm: 3 beeps, pause
    t=a
    while t<b:
        for k in range(3):
            if t+k*0.55<b: n=int(0.38*sr); tt=np.arange(n)/sr; add(sfx,t+k*0.55,np.sign(np.sin(2*np.pi*3150*tt))*0.5*np.minimum(1,tt/0.005)*np.minimum(1,(0.38-tt)/0.005)*g)
        t+=2.2
def heatHum(a,b,g):  # electrical hum that rises in pitch (heat) - short, swelling, not constant
    n=int((b-a)*sr); tt=np.arange(n)/sr; f=100+60*(tt/(b-a)); x=np.sin(2*np.pi*np.cumsum(f)/sr)+0.4*np.sin(4*np.pi*np.cumsum(f)/sr)
    add(sfx,a,x*(tt/(b-a))**1.5*np.minimum(1,(n/sr-tt)/0.2)*g)
def clockWhirr(t,d,g):
    tt=t; k=0
    while tt<t+d: n=int(0.02*sr); x=np.arange(n)/sr; add(sfx,tt,np.sin(2*np.pi*2600*x)*env(n,0.0005,0.004)*g); tt+=0.05-0.035*min(1,(tt-t)/d*2)*(1 if (tt-t)<d*0.7 else 0.3)
def sneaky(a,b,g=1.0,bpm=104):  # light quirky pizzicato (minor)
    beat=60/bpm; t=a; i=0; line=[57,None,60,None,64,63,None,60,57,None,55,None,57,60,62,None]
    while t<b-0.05:
        m_=line[i%len(line)]
        if m_: pluck(t,m_,0.11*g,0.28)
        if i%4==0: add(mus,t,note(45,beat*0.9,0.12*g,0.4))
        if i%4==2: n=int(0.02*sr); add(mus,t,rng.standard_normal(n)*env(n,0.001,0.006)*0.05*g)
        t+=beat/2; i+=1
def warm(a,b,g=1.0,bpm=92):  # cozy evening: soft guitar-ish plucks + bass + brush
    prog=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]]; beat=60/bpm; t=a; i=0
    while t<b-0.05:
        ch=prog[(i//8)%4]; st=i%8
        pluck(t,ch[[0,2,1,3,2,1,3,2][st]]+12,0.085*g,0.5)
        if st in (0,4): add(mus,t,note(ch[0]-12,beat*1.6,0.14*g,0.5))
        if st in (2,6): n=int(0.05*sr); add(mus,t,lp(rng.standard_normal(n),3)*env(n,0.004,0.02)*0.05*g)
        t+=beat/2; i+=1
def lowdrone(a,b,g,f=49):  # tense low swell (fades in/out, not constant)
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*1.5*tt*(1+0.002*np.sin(2*np.pi*0.3*tt)))
    add(mus,a,x*np.minimum(1,tt/1.2)*np.minimum(1,(n/sr-tt)/0.3)*g)
def accord(t,ch,d,g):  # accordion-like reedy chord
    n=int(d*sr); tt=np.arange(n)/sr; x=0
    for m_ in ch:
        f=440*2**((m_-69)/12); x=x+np.sign(np.sin(2*np.pi*f*tt))*0.35+np.sin(2*np.pi*f*1.003*tt)*0.5
    x=lp(x/len(ch),5)*np.minimum(1,tt/0.03)*np.minimum(1,(d-tt)/0.06)*(1+0.08*np.sin(2*np.pi*5.5*tt)); add(mus,t,x*g)
def glock(t,m_,g=0.08):
    n=int(0.9*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(mus,t,(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.76*tt))*env(n,0.001,0.25)*g)
def alpine(a,b,g=1.0,bpm=150):  # 3/4 oom-pah-pah
    prog=[[60,64,67],[60,64,67],[55,59,62],[55,59,62],[53,57,60],[55,59,62],[60,64,67],[55,59,62]]; mel=[76,79,76,72,74,77,74,71,72,76,79,84,83,79,77,74]
    beat=60/bpm; t=a; i=0
    while t<b-0.05:
        bar=i//3; ch=prog[bar%8]; st=i%3
        if st==0: add(mus,t,note(ch[0]-12,beat*0.8,0.22*g,0.6))
        else: accord(t,ch,beat*0.55,0.05*g)
        if st==0 or (st==2 and bar%2==1): glock(t,mel[(bar*2+(st>0))%16],0.07*g)
        t+=beat; i+=1
def swoosh(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,3)-lp(x,30); add(sfx,t,x*np.sin(np.pi*tt/d)**1.5*g)
def creak(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=180+60*np.sin(2*np.pi*1.3*tt); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*(0.5+0.5*np.sin(2*np.pi*31*tt)); add(sfx,t,lp(x,8)*np.sin(np.pi*tt/d)*g)
def snowcrack(t,g):
    for k_ in range(5):
        n=int(0.03*sr); x=rng.standard_normal(n); add(sfx,t+k_*0.06+rng.random()*0.03,(x-lp(x,2))*env(n,0.0005,0.008)*g*(0.6+0.4*rng.random()))
def whump(t,g):
    n=int(0.6*sr); tt=np.arange(n)/sr; f=np.linspace(90,38,n); x=np.sin(2*np.pi*np.cumsum(f)/sr)+lp(rng.standard_normal(n),20)*1.5
    add(sfx,t,x*env(n,0.004,0.16)*g)
def fanfare(t,g=0.1):
    for m_,o,d in [(67,0,0.15),(72,0.15,0.15),(76,0.3,0.15),(79,0.45,0.6)]:
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); x=np.sign(np.sin(2*np.pi*f*tt))*0.4+np.sin(2*np.pi*f*tt)
        add(mus,t+o,lp(x,4)*np.minimum(1,tt/0.02)*np.minimum(1,(d-tt)/0.04)*g)
def wah(t,g=0.08):
    for k_,(f0,f1) in enumerate([(392,370),(370,349),(349,330),(330,262)]):
        d=0.32 if k_<3 else 0.8; n=int(d*sr); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)*(1+0.012*np.sin(2*np.pi*6*tt)); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.5+np.sin(2*np.pi*np.cumsum(f)/sr)
        add(sfx,t+k_*0.33,lp(x,10)*np.minimum(1,tt/0.03)*np.minimum(1,(d-tt)/0.06)*g)
def scanhum(a,b,g):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sin(2*np.pi*640*tt+3*np.sin(2*np.pi*4*tt))*0.5+np.sin(2*np.pi*1280*tt)*0.2; add(sfx,a,x*np.minimum(1,tt/0.1)*np.minimum(1,(n/sr-tt)/0.2)*g)
def wind(a,b,g):  # gusts (not constant)
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),40); am=0.3+0.7*np.clip(np.sin(2*np.pi*0.18*tt+1)*0.5+0.5,0,1)**2
    add(sfx,a,x*am*np.minimum(1,tt/1.0)*np.minimum(1,(n/sr-tt)/1.0)*g)
def squish(t,g=0.12):
    n=int(0.25*sr); tt=np.arange(n)/sr; f=np.linspace(300,140,n); add(sfx,t,(np.sin(2*np.pi*np.cumsum(f)/sr)+lp(rng.standard_normal(n),6)*0.6)*np.sin(np.pi*tt/0.25)*g)
def lowpiano(t,m_,g=0.2):
    n=int(2.2*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(mus,t,(np.sin(2*np.pi*f*tt)+0.5*np.sin(4*np.pi*f*tt)+0.2*np.sin(6*np.pi*f*tt))*env(n,0.003,0.7)*g)
# ===== ep27: dry Christmas tree. Music per scene:
# hook: ironic cosy Christmas glockenspiel + sleigh bells, with a low uneasy pulse under it; needle crunch per line, heater hum swell, twinkle on 'lights'
# h1: hurried pizzicato, quick steps, key jingle, door open/close + street noise burst
# time skip: tape glitch + clock whirr + camera beep; n2: quiet flat (clock ticks), detuned slow music box; X-ray hum; electric buzz + crackles on the wire;
#   glow: low swell + heartbeat; flame: soft whoosh + crackle; cat hiss -> FREEZE sting + silence
# pause: thinking keys, pops, fire crackle on the forest fire, wrong buzzer on the cat card -> rewind tape
# right move: warm cosy plucks + bells, water pour, heater scrape, plug pop + click, door; punchline: ad jingle + ta-da, record scratch on the flip, smoke whoosh + sad trombone
def bells(t,g=0.05):  # sleigh-bell shake
    for k_ in range(6):
        n=int(0.06*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,2); f=5200+rng.random()*1800
        add(mus,t+k_*0.012,(x*0.5+np.sin(2*np.pi*f*tt))*env(n,0.0005,0.02)*g*(0.6+0.4*rng.random()))
XMAS=[(79,1),(79,1),(81,1),(79,1),(76,2),(None,1),(74,1),(76,1),(77,1),(76,1),(72,2),(None,2),(72,1),(74,1),(76,1),(79,1),(81,2),(79,1),(77,1),(76,1),(74,1),(72,3),(None,1)]
def xmas(a,b,g=1.0,bpm=112,det=0.0):  # original festive glockenspiel tune + bass + bells on beats
    beat=60/bpm/2; t=a; i=0; bass=[48,43,45,41]
    while t<b-0.05:
        m_,d=XMAS[i%len(XMAS)]
        if m_: glock(t,m_+det,0.075*g)
        t+=beat*d; i+=1
    t=a; j=0
    while t<b-0.05:
        add(mus,t,note(bass[(j//2)%4],60/bpm*0.9,0.12*g,0.5)); bells(t+60/bpm/2,0.035*g); t+=60/bpm; j+=1
def needlecrunch(t,g=0.1):
    for k_ in range(4):
        n=int(0.025*sr); x=rng.standard_normal(n); add(sfx,t+k_*0.035+rng.random()*0.02,(x-lp(x,3))*env(n,0.0005,0.006)*g*(0.5+0.5*rng.random()))
def jingleKeys(t,g=0.06):
    for k_ in range(5):
        n=int(0.05*sr); tt=np.arange(n)/sr; f=3800+rng.random()*2500; add(sfx,t+k_*0.03+rng.random()*0.02,np.sin(2*np.pi*f*tt)*env(n,0.0005,0.02)*g)
def doorOpen(t,g=0.12): creak(t,0.4,0.02); knock(t,0.06)
def doorClose(t,g=0.25): thud(t,g); knock(t+0.02,0.1)
def street(t,d,g): swoosh(t,d,g)
def camBeep(t,g=0.06):
    for o,m_ in [(0,88),(0.12,93)]: n=int(0.09*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(sfx,t+o,np.sign(np.sin(2*np.pi*f*tt))*0.4*np.minimum(1,(0.09-tt)/0.01)*g)
def ticks(a,b,g=0.035):
    t=a
    while t<b: tick(t,g); t+=1.0
def xhum(a,b,g):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sin(2*np.pi*520*tt+2*np.sin(2*np.pi*3*tt))*0.5+np.sin(2*np.pi*1040*tt)*0.15; add(sfx,a,x*np.minimum(1,tt/0.15)*np.minimum(1,(n/sr-tt)/0.25)*g)
def ebuzz(a,b,g):  # electrical buzz that grows
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*120*tt))*0.4+np.sin(2*np.pi*240*tt)*0.4; add(sfx,a,lp(x,4)*(tt/(b-a))**1.3*np.minimum(1,(n/sr-tt)/0.15)*g)
def hiss(t,d=0.7,g=0.12):  # cat hiss
    n=int(d*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,3); add(sfx,t,x*np.minimum(1,tt/0.02)*np.exp(-tt/(d*0.6))*g)
def purr(t,d,g=0.05):
    n=int(d*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),30)*(0.5+0.5*np.sign(np.sin(2*np.pi*24*tt))); add(sfx,t,x*np.sin(np.pi*tt/d)*g*3)
def pour(a,b,g=0.06):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,2)-lp(x,12); am=0.7+0.3*np.sin(2*np.pi*13*tt+np.sin(2*np.pi*3*tt)*3)
    add(sfx,a,x*am*np.minimum(1,tt/0.1)*np.minimum(1,(n/sr-tt)/0.15)*g)
    t=a
    while t<b: n2=int(0.04*sr); t2=np.arange(n2)/sr; f=600+rng.random()*900; add(sfx,t,np.sin(2*np.pi*f*t2*(1+t2*8))*env(n2,0.001,0.012)*g*0.8); t+=0.06+rng.random()*0.06
def scrapeF(a,b,g=0.05):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,3)-lp(x,20); am=0.6+0.4*np.abs(np.sin(2*np.pi*7*tt)); add(sfx,a,x*am*np.minimum(1,tt/0.05)*np.minimum(1,(n/sr-tt)/0.1)*g)
def scratch(t,g=0.12):
    n=int(0.35*sr); tt=np.arange(n)/sr; f=900*(1-np.sin(np.pi*tt/0.35)*0.7); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.3+rng.standard_normal(n)*0.4; add(sfx,t,lp(x,3)*np.sin(np.pi*tt/0.35)*g)
def tada(t,g=0.1):
    for m_,o,d in [(72,0,0.12),(76,0.12,0.12),(79,0.24,0.6)]:
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(mus,t+o,(np.sin(2*np.pi*f*tt)+0.4*np.sin(4*np.pi*f*tt)+0.3*np.sign(np.sin(2*np.pi*f*tt)))*np.minimum(1,tt/0.01)*np.minimum(1,(d-tt)/0.05)*g)
    for k_ in range(3): bells(t+0.24+k_*0.08,0.05)
def flameW(t,g=0.1):
    n=int(0.6*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=lp(x,6); add(sfx,t,x*(tt/0.6)*np.exp(-tt/0.4)*g*2)
def cosy(a,b,g=1.0): warm(a,b,g,96)
n10=P('n1.0'); n11=P('n1.1'); n12=P('n1.2'); h10=P('h1.0'); h11=P('h1.1'); h11e=PE('h1.1')
n20=P('n2.0'); n21=P('n2.1'); n22=P('n2.2'); n22e=PE('n2.2')
CAM=C['n2']['start']-0.35; EXIT=h11e+0.05; FLAME=n22e-0.25; WIDE=n22e+0.05; FZ=n22e+0.6
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); c1e=PE('m1.3'); rw=P('m1.4')
G0=C['n4']['start']-0.05; n40=P('n4.0'); n41=P('n4.1'); n42=P('n4.2'); n42e=PE('n4.2'); h20=P('h2.0'); c10=P('c1.0'); c10e=PE('c1.0')
m20=P('m2.0'); m21=P('m2.1'); m21e=PE('m2.1'); PU=m20-0.25; FLIP=m21+0.75
tip=C['m3']['start']; end=C['m4']['start']-0.2
# ---------------- MUSIC
xmas(0.0,h10-0.45,1.0,112); pulse(0.0,h10-0.4,92,100,0.28,40)
lowpiano(n12-0.05,40,0.12)
sneaky(h10-0.4,EXIT+0.5,1.1,140)
lullaby(CAM+0.6,n21,92,0.55,det=-0.3,slow=None) if False else None
for i,m_ in enumerate([76,74,72,74,76,76,76,74,74]):
    tt_=CAM+0.7+i*0.42*(1+i*0.03)
    if tt_<n21+0.4: mbox(tt_,m_,0.12,detune=-0.15*i)
lowdrone(n21,FZ-0.05,0.07,44); heartbeat(n22,FZ-0.1,0.12)
sting(FZ-0.03,0.55)
keys(pause+0.25,rwS,1.3)
cosy(rwE+0.05,PU-0.1,1.3)
for ts in np.arange(rwE+0.4,PU-0.3,60/96*4): bells(ts,0.035)
tada(m20+0.1,0.09)
xmas(m20+0.7,FLIP-0.05,0.8,128)
wah(FLIP+0.55,0.06)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(FZ+0.9,pause,0.0); seg(CAM,CAM+0.4,0.0)
k=int(0.05*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# ---------------- SFX
needlecrunch(0.05,0.2); needlecrunch(0.9,0.16); needlecrunch(1.8,0.14); needlecrunch(2.9,0.1)
heatHum(n11-0.1,n11+1.4,0.025); whoosh(n11+0.05,0.4,0.04)
for i in range(4): tink(n12+0.1+i*0.12,0.05,2300+i*260)
pop(0.2,0.08); pop(n11+0.05,0.08); pop(n12+0.05,0.08)
# hero rush
for i in range(9): step(h10-0.55+i*0.2,0.06)
jingleKeys(h10-0.3,0.05); jingleKeys(h11+0.1,0.04)
purr(h11+0.3,0.9,0.04)
doorOpen(EXIT-0.15); swoosh(EXIT,0.6,0.05); doorClose(EXIT+0.85,0.22)
# time skip
tape(CAM-0.05,0.35,0.07); clockWhirr(CAM,0.4,0.05); camBeep(CAM+0.25,0.05)
ticks(CAM+0.6,n21,0.03)
needlecrunch(n20+0.2,0.09); needlecrunch(n20+1.0,0.08); xhum(n20+0.1,n21-0.1,0.02)
# wire
whoosh(n21-0.05,0.45,0.06); ebuzz(n21+0.3,n22+0.4,0.03); crack(n21+0.9,FLAME+0.6,0.1,10)
swell(n22+0.2,0.9,0.03)
flameW(FLAME,0.12); crackle(FLAME,FZ,0.06,26)
hiss(WIDE+0.05,0.7,0.1)
n_=int(0.05*sr); add(sfx,FZ,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.5)
pop(FZ+0.25,0.14)
# pause
for ts in [pause+0.15,pause+0.45,pause+0.75]: step(ts,0.05)
pop(pause+0.9,0.12)
whoosh(a1-0.4,0.6,0.12); pop(a1+0.1,0.1); pop(a1+0.3,0.08); pop(a1+0.5,0.1)
flameW(a1+1.4,0.1); crackle(a1+1.4,b1-0.1,0.04,20); pop(a1+2.4,0.1)
pop(b1,0.12); flameW(b1+0.1,0.14); crackle(b1+0.1,c1-0.1,0.06,30); pop(b1+0.35,0.09)
pop(c1,0.12)
for i,o in enumerate([0.2,0.7,1.1,1.5]): pop(c1+o,0.08)
buzz(c1+1.5,0.07)
pop(rw-0.25); click(rw,0.2); ding(rw+0.35,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+lp(rng.standard_normal(n_),8)*0.05)*np.sin(np.pi*tt/1.0))
# right move
pour(n40+0.2,n41-0.4,0.05)
for i in range(7): tink(n40+0.1+i*0.2,0.04,2000+i*120)
for i in range(3): step(n41+i*0.2,0.05)
scrapeF(n41+0.6,n42-0.3,0.05); tink(n42-0.35,0.06)
for i in range(5): step(n42-0.1+i*0.2,0.05)
plugin(n42e-0.25,0.25); click(n42e-0.2,0.15); tink(n42e-0.1,0.06)
purr(h20-0.4,1.0,0.03)
doorOpen(c10e); doorClose(c10e+1.0,0.2)
# punchline
n_=int(0.05*sr); add(sfx,PU,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.3)
whoosh(PU,0.4,0.06)
scratch(FLIP-0.05,0.12); whoosh(FLIP+0.05,0.5,0.08); flameW(FLIP+0.2,0.08); cough(FLIP+0.9,0.0) if False else None
thud(FLIP+0.45,0.18)
for k2 in ['m3.0','m3.1','m3.2','m3.3']: blip(P(k2))
pop(tip,0.12)
