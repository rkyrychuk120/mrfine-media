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
# ===== ep25: e-bike charging overnight. Music per scene:
# hook + plug-in: quirky minor pizzicato + plug click + 'charging' beep-boop
# -> 'Cheap charger... Full by morning': pizzicato continues, footsteps to the bedroom, light switch click
# -> night: ironic music-box lullaby; clock whirr on 'Three a.m.'; the lullaby detunes and slows while the battery heats (+ rising hum, tiny crackles)
# -> 'Then it hisses': lullaby cuts, hiss + crackle, low tense drone + heartbeat, smoke whooshes, smoke alarm beeps
# -> 'Huh? What's that smell?': sniff, alarm, FREEZE sting + silence
# -> pause: thinking keys; plug click + sizzle/flame crackle, snore, knock knock + wrong buzzer -> rewind sweep
# -> right move: cozy evening plucks, page turns, checklist ticks, 100% chime, unplug pop
# -> punchline: phone ping (bright) then a low 'bwomp' ping + smoke whoosh + sad slide -> calm tip -> end chime
K={}
n10=P('n1.0'); h10=P('h1.0'); h11=P('h1.1'); h11e=PE('h1.1'); n20=P('n2.0'); n21=P('n2.1'); n22=P('n2.2'); n30=P('n3.0'); n31=P('n3.1'); n32=P('n3.2')
h20=P('h2.0'); h21=P('h2.1'); h21e=PE('h2.1')
PLUG=0.55; WALK0=h11+0.05; WALK1=h11+2.0; OFF=h11e+0.62; SPL0=n21-0.2; HISS=n30+0.25; FZ=h21e+0.32
pause=C['m1']['start']-0.15; rwE=C['n4']['start']-0.05; rwS=rwE-1.0
a1=P('m1.1'); b1=P('m1.2'); c1=P('m1.3'); rw=P('m1.4')
G0=C['n4']['start']-0.05; n41=P('n4.1'); n42=P('n4.2'); n43=P('n4.3'); n43e=PE('n4.3'); UP=n43+0.45; UNPLUG=n43e+0.05
h30=P('h3.0'); h31=P('h3.1'); h32=P('h3.2')
m20=P('m2.0'); m21=P('m2.1'); m21e=PE('m2.1'); PU=m20-0.1
tip=C['m3']['start']; end=C['m4']['start']-0.2
# ---------------- MUSIC
sneaky(0.0,OFF-0.05,1.0,104)
det=lambda t: -1.2*max(0,min(1,(t-SPL0)/(HISS-SPL0)))**1.5
slow=lambda t: 1+0.35*max(0,min(1,(t-SPL0)/(HISS-SPL0)))
lullaby(OFF+0.25,n30-0.02,104,0.9,det,slow)
lowdrone(n30+0.1,FZ-0.05,0.045); heartbeat(n31,FZ-0.1,0.14); roll(n32,FZ-0.05,0.07)
sting(FZ-0.03,0.55)
keys(pause+0.25,rwS,1.3)
warm(rwE+0.05,PU-0.1,1.0,92)
for i,m_ in enumerate([72,76,79,84,79,76,79,84]): pluck(PU+0.2+i*0.3,m_,0.06,0.4)
for i,m_ in enumerate([67,63,60]): pluck(m21+0.55+i*0.28,m_,0.07,0.6)
pad(m21e+0.3,tip-0.1,[57,60,63],0.05)
pad(tip,end,[57,60,64,67],0.13); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for m_,a_ in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+a_,m_,0.16,1.2)
lvl=np.ones(N)
def seg(a,b,v): lvl[int(a*sr):int(b*sr)]=v
seg(rwS,rwE,0.2); seg(FZ+0.9,pause,0.0)
k=int(0.06*sr); lvl=np.convolve(lvl,np.ones(k)/k,mode='same'); mus*=lvl
# ---------------- SFX
plugin(PLUG,0.3); chargeUp(PLUG+0.25,0.09)
crinkle_t=h10+0.1
for i in range(int((WALK1-WALK0)/0.32)): step(WALK0+0.1+i*0.32,0.07)
plugin(OFF,0.22)  # light switch
whoosh(OFF,0.4,0.04)
for ts in [OFF+0.6,OFF+2.0]:
    if ts<n21: snore(ts,0.06)
clockWhirr(n20-0.3,0.9,0.05); tink(n20+0.6,0.06,1800)
heatHum(SPL0+0.3,HISS,0.035); crack(n22,HISS,0.05,8)
for ts in [n21+0.5,n21+1.3,n22+0.1]: snore(ts,0.04)
whoosh(SPL0,0.4,0.06); whoosh(C['n3']['start']-0.15,0.35,0.05)
# hiss + smoke
hissing(HISS-0.05,HISS+1.6,0.05); hissing(n31,FZ,0.02); crack(HISS,FZ,0.08,22)
swell(n31-0.4,0.6,0.05); whoosh(n31+0.1,1.4,0.06); whoosh(n32,1.2,0.05)
alarmBeeps(n32+0.5,FZ,0.026)
whoosh(h20-0.4,0.3,0.06); sniff(h21+0.1,0.18)
n_=int(0.05*sr); add(sfx,FZ,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.5)
pop(FZ+0.25,0.14)
# pause
pop(pause+0.9,0.12)
whoosh(a1-0.4,0.6,0.12); pop(a1+0.1,0.1); plugin(a1+0.45,0.2); pop(a1+0.6,0.1)
heatHum(a1+0.9,a1+2.2,0.03); crack(a1+2.1,b1-0.2,0.06,18); pop(a1+1.6,0.1); pop(a1+1.9,0.1)
pop(b1,0.12); snore(b1+0.2,0.05); thud(b1+0.7,0.12); ding(b1+1.2,0.1)
pop(c1,0.12); whoosh(c1+0.1,0.9,0.05); knock(c1+0.25,0.22); knock(c1+0.42,0.22); buzz(c1+0.6,0.08)
pop(rw-0.25); click(rw,0.2); ding(rw+0.35,0.12)
n_=int(1.0*sr); tt=np.arange(n_)/sr; f=np.linspace(1800,300,n_)
add(sfx,rwS,(np.sin(2*np.pi*np.cumsum(f)/sr)*0.08+lp(rng.standard_normal(n_),8)*0.05)*np.sin(np.pi*tt/1.0))
# right move
for ts in [G0+1.0,n41+1.4,n42+0.6]: rustle(ts,0.25,0.05)
tink(PE('n4.1')-0.4,0.07); tink(n42+0.4,0.07)
fullChime(n43,0.1)
for i in range(3): step(UP+0.1+i*0.18,0.06)
pop(UNPLUG,0.16); plugin(UNPLUG-0.02,0.2); tink(UNPLUG+0.05,0.07)
pop(h30,0.08); pop(h31,0.08)
for i in range(4): step(h32+0.35+i*0.3,0.05)
# punchline
n_=int(0.05*sr); add(sfx,PU,rng.standard_normal(n_)*env(n_,0.001,0.01)*0.3)
notifPing(m20+0.2,0.13)
notifPing(m21+0.05,0.14,True); whoosh(m21,1.2,0.07); slide(m21+0.5,0.8,520,260,0.05); notifPing(m21+0.75,0.08)
for k2 in ['m3.0','m3.1','m3.2']: blip(P(k2))
blip(P('m3.0')+1.55); blip(P('m3.2')+0.85)
pop(tip,0.12)
