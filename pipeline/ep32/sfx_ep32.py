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
def scratch(t,g=0.12):
    n=int(0.35*sr); tt=np.arange(n)/sr; f=900*(1-np.sin(np.pi*tt/0.35)*0.7); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.3+rng.standard_normal(n)*0.4; add(sfx,t,lp(x,3)*np.sin(np.pi*tt/0.35)*g)
def tada(t,g=0.1):
    for m_,o,d in [(72,0,0.12),(76,0.12,0.12),(79,0.24,0.6)]:
        n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(mus,t+o,(np.sin(2*np.pi*f*tt)+0.4*np.sin(4*np.pi*f*tt)+0.3*np.sign(np.sin(2*np.pi*f*tt)))*np.minimum(1,tt/0.01)*np.minimum(1,(d-tt)/0.05)*g)
    for k_ in range(3): bells(t+0.24+k_*0.08,0.05)
def bells(t,g=0.05):  # sleigh-bell shake
    for k_ in range(6):
        n=int(0.06*sr); tt=np.arange(n)/sr; x=rng.standard_normal(n); x=x-lp(x,2); f=5200+rng.random()*1800
        add(mus,t+k_*0.012,(x*0.5+np.sin(2*np.pi*f*tt))*env(n,0.0005,0.02)*g*(0.6+0.4*rng.random()))
# ===== ep28: dog on a frozen lake. Music per scene:
# hook: cold wind gusts + sparse winter glockenspiel over a low uneasy pulse; dog barks + duck quacks; ice crack 'zing' on 'cracking'
# bad path: hero's shout, crunchy run, pulse speeds up with pizzicato; ice groans; cracks on 'feel the difference'
# twist (dog runs back): comic bouncy pizzicato + quick paws + hop thud + shake; 'Now YOU...': music drops to low drone + heartbeat; barks; CRACK + boom -> FREEZE sting + silence
# pause: thinking keys + diagram whooshes, buzzer on X, ding on checks, creak/crack on the slab, phone pings -> rewind tape
# right move: warm winter folk + glock, happy paws, treat crunch, lead click, happy woof; punchline: chiptune fighting-game loop, VS hit, HP drain blips, K.O. hit + fanfare + wah; tip calm keys; end chime
def zing(t,g=0.12,f0=2600,f1=380,d=0.35):  # the 'pew' of ice cracking
    n=int(d*sr); tt=np.arange(n)/sr; f=f0*(f1/f0)**(tt/d); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.0008,d*0.3)*g)
def icecrack(t,g=0.2,big=False):
    for k_ in range(6 if big else 3):
        n=int(0.02*sr); x=rng.standard_normal(n); add(sfx,t+k_*0.025+rng.random()*0.015,(x-lp(x,2))*env(n,0.0003,0.005)*g*(0.6+0.4*rng.random()))
    zing(t+0.01,g*0.55,2800 if not big else 2200,420 if not big else 160,0.45 if big else 0.3)
    if big: boom(t,g*1.2); thud(t+0.02,g*0.8)
def groan(t,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=70+25*np.sin(2*np.pi*0.9*tt); x=np.sin(2*np.pi*np.cumsum(f)/sr)+0.5*np.sign(np.sin(2*np.pi*np.cumsum(f)*2.01/sr))*0.3
    add(sfx,t,lp(x,6)*np.sin(np.pi*tt/d)**1.5*g)
def bark(t,g=0.22,pitch=1.0):
    n=int(0.2*sr); tt=np.arange(n)/sr; f=np.linspace(520,300,n)*pitch
    x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.35+np.sin(2*np.pi*np.cumsum(f)/sr)*0.5+lp(rng.standard_normal(n),5)*1.2
    x=lp(x,7)-lp(x,60); add(sfx,t,x*np.minimum(1,tt/0.008)*np.exp(-tt/0.065)*g*2.2)
def quack(t,g=0.08):
    n=int(0.22*sr); tt=np.arange(n)/sr; f=np.linspace(560,440,n); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*(1+0.5*np.sin(2*np.pi*38*tt))
    x=lp(x,4)-lp(x,40); add(sfx,t,x*np.sin(np.pi*tt/0.22)**0.7*g)
def snowstep(t,g=0.07):
    n=int(0.09*sr); x=rng.standard_normal(n); x=lp(x,3)-lp(x,25); add(sfx,t,x*env(n,0.004,0.03)*g*2)
def icestep(t,g=0.06):
    n=int(0.05*sr); tt=np.arange(n)/sr; add(sfx,t,(np.sin(2*np.pi*1400*tt)*0.3+lp(rng.standard_normal(n),3))*env(n,0.001,0.012)*g)
def pawpat(a,b,g=0.05,d=0.11):
    t=a
    while t<b: icestep(t,g); t+=d*(0.85+0.3*rng.random())
def square(t,m_,d,g):
    n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_-69)/12); add(mus,t,lp(np.sign(np.sin(2*np.pi*f*tt)),3)*np.minimum(1,tt/0.005)*np.minimum(1,(d-tt)/0.02)*g)
def chip(a,b,g=1.0,bpm=150):  # fighting-game chiptune loop (original)
    beat=60/bpm/2; prog=[[57,60,64],[53,57,60],[55,59,62],[52,56,59]]; t=a; i=0
    while t<b-0.05:
        ch=prog[(i//8)%4]; square(t,ch[i%3]+12,beat*0.8,0.05*g)
        if i%2==0: square(t,ch[0]-12,beat*1.6,0.06*g)
        if i%4==0: kick(t,0.4*g,100)
        if i%4==2: n=int(0.03*sr); add(mus,t,rng.standard_normal(n)*env(n,0.001,0.01)*0.1*g)
        t+=beat; i+=1
def hit(t,g=0.25):
    boom(t,g); n=int(0.12*sr); x=rng.standard_normal(n); add(sfx,t,(x-lp(x,3))*env(n,0.001,0.03)*g)
def drain(a,b,g=0.06):
    t=a; m_=84
    while t<b: square(t,m_,0.05,g); t+=0.06; m_-=1
def chime2(t,g=0.12):
    for m_,o in [(76,0),(83,0.1)]: add(sfx,t+o,note(m_,0.6,g,0.6))
def winterglock(a,b,g=1.0,bpm=84):  # sparse cold glockenspiel motif
    mel=[81,None,76,None,79,None,None,74,76,None,72,None,None,None,74,None]; beat=60/bpm/2; t=a; i=0
    while t<b-0.05:
        m_=mel[i%16]
        if m_: glock(t,m_,0.06*g)
        t+=beat; i+=1
def folkw(a,b,g=1.0): warm(a,b,g,100)
def disco(a,b,g=1.0,bpm=118):  # four-on-the-floor germ party: kick, offbeat hat, octave bass, stabs
    beat=60/bpm; t=a; i=0; prog=[[57,60,64],[55,59,62],[53,57,60],[55,59,62]]
    while t<b-0.02:
        ch=prog[(i//8)%4]; kick(t,0.55*g,95)
        n=int(0.025*sr); add(mus,t+beat/2,(rng.standard_normal(n)-lp(rng.standard_normal(n),2))*env(n,0.001,0.01)*0.09*g)
        add(mus,t,note(ch[0]-24,beat*0.4,0.2*g,1.4)); add(mus,t+beat/2,note(ch[0]-12,beat*0.4,0.17*g,1.4))
        if i%2==1: add(mus,t+beat*0.5,sum(note(m_,beat*0.3,0.05*g,1.8) for m_ in ch))
        t+=beat; i+=1
def bossa(a,b,g=1.0,bpm=126):  # lounge 'hotel lobby' groove
    beat=60/bpm; t=a; i=0; prog=[[62,65,69,72],[67,71,74,77],[60,64,67,71],[57,61,64,67]]
    while t<b-0.02:
        ch=prog[(i//8)%4]; st=i%8
        if st in (0,3,4,7): add(mus,t,note(ch[0]-24,beat*0.9,0.18*g,0.6))
        if st in (1,3,6): add(mus,t,sum(note(m_,beat*0.5,0.035*g,0.5) for m_ in ch[1:]))
        n=int(0.012*sr); add(mus,t,rng.standard_normal(n)*env(n,0.0005,0.004)*(0.05 if st%2 else 0.03)*g)
        if st in (2,5): n=int(0.02*sr); tt=np.arange(n)/sr; add(mus,t,np.sin(2*np.pi*1700*tt)*env(n,0.0005,0.006)*0.05*g)
        t+=beat/2; i+=1
def airpop(t,g=0.03,f=1800):
    n=int(0.05*sr); tt=np.arange(n)/sr; fr=np.linspace(f,f*1.6,n); add(sfx,t,np.sin(2*np.pi*np.cumsum(fr)/sr)*env(n,0.001,0.015)*g)
def chatter(t,d,g=0.04):  # tiny squeaky germ voices
    tt=t
    while tt<t+d:
        n=int(0.06*sr); x=np.arange(n)/sr; f0=900+rng.random()*900; fr=f0*(1+0.3*np.sin(2*np.pi*12*x)); add(sfx,tt,np.sin(2*np.pi*np.cumsum(fr)/sr)*np.sin(np.pi*x/0.06)*g); tt+=0.07+rng.random()*0.09
def plopS(t,g=0.15):
    n=int(0.12*sr); tt=np.arange(n)/sr; f=np.linspace(380,900,n); add(sfx,t,np.sin(2*np.pi*np.cumsum(f)/sr)*env(n,0.002,0.04)*g)
def pour(a,b,g=0.05):
    n=int((b-a)*sr); x=rng.standard_normal(n); x=lp(x,3)-lp(x,30); tt=np.arange(n)/sr; am=0.7+0.3*np.sin(2*np.pi*9*tt)*np.sin(2*np.pi*2.3*tt)
    add(sfx,a,x*am*np.minimum(1,tt/0.08)*np.minimum(1,(n/sr-tt)/0.1)*g*3)
def capClick(t,g=0.2):
    for o in (0,0.05):
        n=int(0.02*sr); tt=np.arange(n)/sr; add(sfx,t+o,(np.sin(2*np.pi*2800*tt)+rng.standard_normal(n)*0.6)*env(n,0.0005,0.004)*g)
def starTink(t,i,g=0.07): tink(t,g,1800*2**(i*2/12))
def yawnSwell(t,g=0.04): slide(t,0.9,300,180,g)
# ================= ep30 extras =================
def vib(t,m_,d,g,det=0.0):  # vibraphone-like tone with tremolo
    n=int(d*sr); tt=np.arange(n)/sr; f=440*2**((m_+det-69)/12)
    x=(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*f*4*tt)*np.exp(-tt/0.08))*(1+0.25*np.sin(2*np.pi*5.5*tt))
    add(mus,t,x*env(n,0.004,d*0.45)*g)
def muzak(a,b,g=1.0,bpm=100,det=None,slow=None):  # original elevator lounge loop
    prog=[[60,64,67,71],[62,65,69,72],[64,67,71,74],[57,60,64,67]]; t=a; i=0
    mel=[71,72,74,72,71,67,69,71,72,71,69,67,64,67,69,67]
    while t<b-0.05:
        dt=det(t) if det else 0.0; sl=slow(t) if slow else 1.0; beat=60/bpm*sl
        ch=prog[(i//8)%4]; st=i%8
        if st in (0,3,6): 
            for m_ in ch[1:]: vib(t,m_,beat*1.2,0.03*g,dt)
        if st%2==0: vib(t,mel[(i//2)%16]+12,beat*0.9,0.05*g,dt)
        if st in (0,5): add(mus,t,note(ch[0]-12+dt,beat*0.9,0.12*g,0.4))
        n=int(0.03*sr); add(mus,t,lp(rng.standard_normal(n),2)*env(n,0.002,0.01)*0.025*g)
        t+=beat/2; i+=1
def bell(a,d,g=0.06):  # alarm bell: fast hammer on a metal bell
    n=int(d*sr); tt=np.arange(n)/sr; x=np.sin(2*np.pi*1150*tt)+0.6*np.sin(2*np.pi*2830*tt)+0.3*np.sin(2*np.pi*4100*tt)
    am=0.55+0.45*np.sign(np.sin(2*np.pi*22*tt)); add(sfx,a,x*am*np.minimum(1,(d-tt)/0.15)*g)
def rattle(a,b,g=0.05,rate=9):  # door panels rattling in their track
    t=a
    while t<b: knock(t,g*(0.6+0.4*rng.random())); t+=1/rate*(0.7+0.6*rng.random())
def metalSlide(t,d,g):  # door panels forced along the track
    n=int(d*sr); tt=np.arange(n)/sr; f=180+80*np.sin(2*np.pi*3*tt)
    x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.3+lp(rng.standard_normal(n),3)*0.8
    add(sfx,t,lp(x,4)*np.sin(np.pi*tt/d)**0.5*g)
def clunk(t,g=0.3):  # heavy machine clunk + echo in the shaft
    for k,dl in enumerate([0,0.18,0.36]):
        thud(t+dl,g*(0.6**k)); clank(t+dl+0.01,g*0.5*(0.5**k))
def tik(t,g=0.08):  # pebble bouncing far below, with echo
    for k in range(4): tink(t+k*0.16,g*(0.5**k),1900-k*120)
def draft(a,d,g):  # cold air from the shaft
    n=int(d*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),18); add(sfx,a,x*np.sin(np.pi*tt/d)**1.5*g*(1+0.4*np.sin(2*np.pi*0.7*tt)))
def stopHum(t,g=0.05):  # elevator motor winding down
    slide(t,0.9,180,40,g)
def icom(t,g=0.04):  # intercom crackle + beep
    n=int(0.35*sr); add(sfx,t,lp(rng.standard_normal(n),2)*env(n,0.01,0.12)*g); beep(t+0.32,0.05)

# ===== ep31: a shot to warm up in the snow. Music per scene:
# hook: cold wind gusts + sparse winter glock over a soft low drone, teeth chatter, LED beep
# the shot: gulp + warm 'whoosh up', then an ironic fake-summer steel-drum loop (shades sparkle, unzip, steps)
# 20 min later: the summer loop freezes (detunes + slows) into wind, low drone, slow heartbeat, slow snow steps, teeth chatter -> freeze sting
# pause: thinking keys, pops, window-open gust; rewind tape; right move: warm folk + glock, clink, zip up, hat pop, pour + slurp, bus engine + brakes + doors
# punchline: car dashboard warning chimes, needle slide down, switch click, sticker slap, wah; tip calm keys; end chime
def steel(t,m_,g=0.1,det=0.0):  # steel-drum-like tone (inharmonic partials, fast decay)
    n=int(0.5*sr); tt=np.arange(n)/sr; f=440*2**((m_+det-69)/12)
    x=np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*2.0*tt)+0.25*np.sin(2*np.pi*f*2.97*tt)+0.15*np.sin(2*np.pi*f*4.1*tt)
    add(mus,t,x*env(n,0.003,0.16)*g)
def shaker(t,g=0.03):
    n=int(0.05*sr); x=rng.standard_normal(n); add(mus,t,(x-lp(x,2))*env(n,0.004,0.015)*g)
def tropic(a,b,g=1.0,bpm=112,det=None,slow=None):  # original fake-summer calypso loop
    mel=[76,None,79,76,None,74,72,None,74,76,None,72,69,None,72,None]; prog=[[60,64,67],[65,69,72],[67,71,74],[60,64,67]]
    beat=60/bpm/2; t=a; i=0
    while t<b-0.03:
        d=det(t) if det else 0.0; sl=slow(t) if slow else 1.0
        ch=prog[(i//8)%4]; m_=mel[i%16]
        if m_: steel(t,m_,0.09*g,d)
        if i%4==0: add(mus,t,note(ch[0]-24+d,beat*1.6,0.2*g,0.5))
        if i%4==2: add(mus,t,note(ch[2]-24+d,beat*1.2,0.13*g,0.5))
        if i%2==1: steel(t,ch[(i//2)%3]+d,0.035*g,0)
        shaker(t,0.025*g); t+=beat*sl; i+=1
def chatterT(a,b,g=0.05):  # teeth chattering
    t=a
    while t<b: knock(t,g*(0.6+0.4*rng.random())); tink(t+0.004,g*0.3,3000+500*rng.random()); t+=0.045+0.02*rng.random()
def warmUp(t,g=0.05): slide(t,0.7,220,900,g); swell(t,0.5,g*0.6)
def sparkle(t,g=0.05):
    for i,m_ in enumerate([84,88,91,96]): glock(t+i*0.06,m_,g)
def zipup(t,d,g):
    n=int(d*sr); tt_=np.arange(n)/sr; f=np.linspace(140,280,n); add(sfx,t,np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.3*np.sin(np.pi*tt_/d)*g)
def clink(t,g=0.06): tink(t,g,3100); tink(t+0.05,g*0.5,2600)
def slurp(t,g=0.05):
    n=int(0.4*sr); tt=np.arange(n)/sr; x=lp(rng.standard_normal(n),3)*(0.6+0.4*np.sin(2*np.pi*30*tt)); add(sfx,t,x*np.sin(np.pi*tt/0.4)*g)
def dash(t,g=0.06):  # car warning chime
    for o_ in (0,0.32,0.64):
        n=int(0.25*sr); tt=np.arange(n)/sr; add(sfx,t+o_,(np.sin(2*np.pi*1320*tt)+0.4*np.sin(2*np.pi*2640*tt))*env(n,0.002,0.08)*g)
def slap(t,g=0.15):
    n=int(0.08*sr); add(sfx,t,lp(rng.standard_normal(n),2)*env(n,0.001,0.02)*g); thud(t,g*0.4)
def brakes(t,g=0.05): hissOut(t,0.8,g)
# ===== ep32: open the door in a hotel fire. Music per scene (experiment: the fire alarm's own 3-beep rhythm drives the music):
# hook: real hotel fire alarm (3 beeps + pause) + an ironic sleepy lounge loop ('probably just a test'), low uneasy pulse locked to the alarm rhythm
# door: hot-handle sizzle, latch click, creak, big WHOOSH + roar + crackle; music turns into alarm-rhythm tension drums that speed up; coughs; heartbeat in the smoke -> freeze sting
# pause: thinking keys, pops; rewind tape; right move: calm determined plucks, muffled alarm behind the door, knock, sizzle, towel slap + drips, phone dial beeps, distant siren
# punchline: lobby bossa, fanfare + ta-da, medal tink, sparkles, rubber stamp; tip calm keys; end chime
def alarmT3(a,b,g=0.05,f=2950,muff=False):  # temporal-three fire alarm: 0.5 s on, 0.5 off x3, 1.5 s off
    t=a
    while t<b:
        for k in range(3):
            if t+k>=b: break
            n=int(0.5*sr); tt=np.arange(n)/sr; x=np.sign(np.sin(2*np.pi*f*tt))*0.6+np.sin(2*np.pi*f*tt)*0.4
            if muff: x=lp(lp(x,12),12)*2.2
            add(sfx,t+k*1.0,x*np.minimum(1,tt/0.01)*np.minimum(1,(0.5-tt)/0.01)*g)
        t+=4.0
def alarmPulse(a,b,g=1.0,root=40,speed=1.0):  # bass + kick locked to the T3 rhythm (3 hits, rest)
    t=a; i=0
    while t<b:
        for k in range(3):
            tk=t+k*1.0/speed
            if tk>=b: break
            kick(tk,0.6*g,70); add(mus,tk,note(root+[0,0,1][k],0.45/speed,0.22*g,1.0)); add(mus,tk+0.5/speed,note(root+12,0.2,0.06*g,1.4))
        t+=4.0/speed; i+=1
def tension(a,b,bpm0,bpm1,g=1.0):  # alarm-like square stabs over driving pulse
    t=a; i=0
    while t<b:
        k=(t-a)/max(1e-6,b-a); beat=60/(bpm0+(bpm1-bpm0)*k)
        kick(t,0.7*g,85) if i%2==0 else None
        add(mus,t,note(40+[0,0,1,0][i%4],beat*0.45,0.2*g,1.4))
        if i%4==3: square(t,76,beat*0.35,0.025*g); square(t+beat*0.5,77,beat*0.3,0.02*g)
        n=int(0.02*sr); add(mus,t+beat/2,rng.standard_normal(n)*env(n,0.001,0.006)*0.1*g)
        t+=beat; i+=1
def latch(t,g=0.25): click(t,g); tink(t+0.03,g*0.2,1800)
def handleSizzle(t,g=0.04): sizzle(t,t+0.5,g)
def towelSlap(t,g=0.12):
    n=int(0.1*sr); add(sfx,t,lp(rng.standard_normal(n),3)*env(n,0.002,0.03)*g); thud(t,g*0.5)
def drips(a,b,g=0.04):
    t=a
    while t<b: tink(t,g,1500+600*rng.random()); t+=0.18+0.15*rng.random()
def dial(t,n_=4,g=0.04):
    for i in range(n_):
        m=int(0.08*sr); tt=np.arange(m)/sr; f1,f2=[(697,1209),(770,1336),(852,1477),(941,1336)][i%4]
        add(sfx,t+i*0.13,(np.sin(2*np.pi*f1*tt)+np.sin(2*np.pi*f2*tt))*0.5*env(m,0.002,0.05)*g)
def siren(a,b,g=0.03):  # distant two-tone siren
    n=int((b-a)*sr); tt=np.arange(n)/sr; f=np.where((tt%1.2)<0.6,700,950); x=np.sin(2*np.pi*np.cumsum(f)/sr); x=lp(x,6)
    w=np.minimum(1,tt/1.2)*np.minimum(1,(n/sr-tt)/0.3); add(sfx,a,x*w*g)
def stampS(t,g=0.25): thud(t,g); knock(t+0.01,g*0.5)
# ================= cues =================
n10=P('n1.0'); n11=P('n1.1'); h10=P('h1.0'); h10e=PE('h1.0'); h11=P('h1.1'); n20=P('n2.0'); n21=P('n2.1'); n21e=PE('n2.1'); h20=P('h2.0'); h20e=PE('h2.0')
n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2'); n32e=PE('n3.2')
WALK0=h10e+0.1; WALK1=h11+0.55; GRAB=n20+0.45; OPEN0=n21+0.75; FZ=n32e+0.6
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); e1=PE('m1.3')
G0=C['n4']['start']; t1=P('n4.1'); h0=P('h4.0'); h1=P('h4.1'); w0=P('n5.0'); w0e=PE('n5.0'); c0=P('n5.1'); v0=P('n5.2')
m20=P('m2.0'); m21=P('m2.1'); m22=P('m2.2'); m23=P('m2.3'); m23e=PE('m2.3'); PU=m20-0.25
tip=C['m3']['start']; end=C['m4']['start']-0.2
# --- music per scene ---
alarmT3(0.0,OPEN0,0.045)
muzak(0.1,OPEN0-0.1,0.55,96)
alarmPulse(0.0,OPEN0,0.6,38)
lowdrone(OPEN0,FZ-0.05,0.04,41)
tension(OPEN0+0.3,FZ-0.05,108,150,0.62)
alarmT3(OPEN0,FZ,0.035)
heartbeat(n31-0.3,FZ-0.1,0.1)
sting(FZ-0.03,0.5)
keys(pause+0.25,rwS,1.2)
alarmT3(rwE,PU-0.2,0.035,muff=True)
warm(rwE+0.05,PU-0.1,1.0,96)
pulse(w0-0.2,PU-0.15,96,104,0.35,45)
bossa(PU+0.25,tip-0.1,0.9,120)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
# --- hook ---
for i in range(3): step(WALK0+0.1+i*0.42,0.05)
handleSizzle(GRAB+0.05,0.035); latch(OPEN0-0.15,0.22); creak(OPEN0-0.05,0.5,0.05)
whoomph(OPEN0+0.05,0.35); whoosh(OPEN0,0.7,0.09)
roarF(OPEN0+0.1,FZ,0.05,1.2); crackle(OPEN0+0.1,FZ,0.08,24)
cough(OPEN0+0.75,0.35); cough(h20e+0.1,0.3); cough(n31+0.05,0.32); cough(n32e+0.05,0.35)
pop(n30-0.05,0.12)
# --- pause ---
whoosh(a1-0.4,0.4,0.05); pop(a1+0.15,0.1); pop(a1+0.95,0.1); thunk(a1+1.3,0.08)
whoosh(b1-0.2,0.35,0.05); creak(b1+0.1,0.5,0.04); pop(c1+0.2,0.1)
scratch(e1+0.55,0.06); ding(e1+0.9,0.1)
tape(rwS,1.0,0.12)
# --- right move ---
for i in range(3): step(G0+0.15+i*0.4,0.05)
knock(t1+0.25,0.25); handleSizzle(t1+0.3,0.04); whoosh(h0+0.1,0.25,0.04)
pop(h1+0.2,0.1)
for i in range(2): step(w0-0.1+i*0.35,0.05)
rustle(w0+0.25,0.3,0.04); towelSlap(w0+0.95+0.7*(w0e+0.2-w0-0.95),0.14); drips(w0e,c0+0.8,0.03)
dial(c0-0.1,4,0.035)
for i in range(4): step(c0+0.55+i*0.38,0.045)
siren(c0+0.5,PU,0.035)
rustle(v0+0.25,0.8,0.035)
# --- punchline ---
whoosh(PU,0.3,0.06); fanfare(m20+0.05,0.09); tada(P('m2.1')-0.05,0.08)
tink(m21+0.25,0.06,2600); for_=[sparkle(m21+0.3,0.04)]
stampS(m23+0.02,0.3); wah(m23e+0.25,0.04)
for tt_ in [tip+0.05,P('m3.1'),P('m3.2')]: pop(tt_,0.12)
