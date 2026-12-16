# ===== ep36: ladder. Sound experiment: BALANCE STRING - a bowed string whose pitch follows the balance dot (the closer to the red line, the higher);
# it snaps when the dot crosses. Music: original toy-shop Christmas waltz (glock + pizzicato) in the hook, ticking tension while he leans,
# creaks + slow drums for the tipping ladder, thinking keys, tiny belt march, warm groove, house-lights glock run, delivery-app bossa jingle.
def hat(t,g):
    n=int(0.03*sr); x=rng.standard_normal(n); x=x-lp(x,2); add(mus,t,x*env(n,0.0005,0.01)*g)
def strings(a,b,ch,g):
    n=int((b-a)*sr); tt=np.arange(n)/sr; x=0
    for m_ in ch:
        for det in (-0.004,0,0.004): x=x+np.sin(2*np.pi*440*2**((m_-69)/12)*(1+det)*tt+det*900)
    add(mus,a,x/len(ch)/3*np.minimum(1,tt/0.4)*np.minimum(1,(n/sr-tt)/0.5)*g)
def kv(t,K):
    if t<=K[0][0]: return K[0][1]
    for (a,va),(b,vb) in zip(K,K[1:]):
        if t<=b:
            k=(t-a)/max(1e-6,b-a); k=4*k**3 if k<.5 else 1-(-2*k+2)**3/2; return va+(vb-va)*k
    return K[-1][1]
n10,n11,n12,n13=P('n1.0'),P('n1.1'),P('n1.2'),P('n1.3'); n12e,n13e=PE('n1.2'),PE('n1.3'); h10,h11,h11e=P('h1.0'),P('h1.1'),PE('h1.1')
n20,n20e,n21,n21e,n22,n22e=P('n2.0'),PE('n2.0'),P('n2.1'),PE('n2.1'),P('n2.2'),PE('n2.2'); h20,h20e,h21=P('h2.0'),PE('h2.0'),P('h2.1')
n30,n30e,n31,n31e=P('n3.0'),PE('n3.0'),P('n3.1'),PE('n3.1'); SLIP=h20e+0.3; FZ=n31e+0.4; CROSS=n22+0.42
pause=C['m1']['start']-0.15; a1,d1,e1=P('m1.1'),P('m1.2'),PE('m1.2'); rwE=C['h3']['start']-0.05; rwS=rwE-1.0
h30,h30e=P('h3.0'),PE('h3.0'); SKIP=h30e+0.1; SHOW=h30e+1.35; f0,f0e=P('f3.0'),PE('f3.0'); CLICK=f0e+0.55
m=[P(f'm2.{i}') for i in range(5)]; m4e=PE('m2.4'); PU=m[0]-0.25; tip=C['m3']['start']; p1,p2,p3=P('m3.1'),P('m3.2'),P('m3.3'); end=C['m4']['start']-0.2
TH=[[0,13],[1.2,16],[n12+0.1,14],[n12e,26],[n13+0.35,26.5],[h10-0.1,9],[h11,10],[h11+0.8,16],[n20+1.3,17],[n20e,21],[n21-0.05,21],[n21e-0.1,26],[n22-0.05,26],[n22e,34]]
def waltz(a,b,g=1.0,bpm=168,det=0):  # toy-shop waltz (original)
    beat=60/bpm; mel=[76,79,84, 83,79,None, 81,77,74, 79,None,None, 72,76,79, 81,79,77, 76,74,71, 72,None,None]; bs=[48,43,50,43,48,53,43,48]; t=a; i=0
    while t<b-0.05:
        if i%3==0: pluck(t,bs[(i//3)%8],0.22*g,0.4)
        else: pluck(t,bs[(i//3)%8]+[0,12,16][i%3],0.09*g,0.2)
        q=mel[i%24]
        if q: glock(t,q+det,0.055*g)
        if i%6==3: hat(t,0.02*g)
        t+=beat; i+=1
def balString(a,b,g0,g1):  # pitch = balance
    n=int((b-a)*sr); tt=np.arange(n)/sr; st=tt[::240]; th=np.interp(tt,st,[kv(a+q,TH) for q in st])
    f=196*2**((th-9)/13); vib=1+0.006*np.sin(2*np.pi*6*tt); ph_=2*np.pi*np.cumsum(f*vib)/sr
    x=np.sin(ph_)+0.5*np.sin(2*ph_)+0.33*np.sin(3*ph_)+0.2*np.sin(4*ph_)+0.04*lp(rng.standard_normal(n),3)
    tr=0.75+0.25*np.sin(2*np.pi*9*tt); add(mus,a,x*tr*np.linspace(g0,g1,n)*np.minimum(1,tt/0.25)*np.minimum(1,(n/sr-tt)/0.06))
def stringSnap(t): snap(t,0.16); slide(t,0.3,900,160,0.09); pluck(t,88,0.12,0.3)
def ladderClank(t,g=0.06): clank(t,g); knock(t+0.02,g*0.8)
# ---- music
waltz(0.0,n12-0.05,1.0); waltz(n13e+0.25,n20+0.9,1.0)
balString(n12-0.1,n13+0.35,0.02,0.06); slide(n13+0.35,0.5,420,190,0.04)
balString(n20e-0.9,CROSS,0.02,0.085)
t_=n20+1.0
while t_<CROSS: tick(t_,0.05); t_+=0.5-0.28*(t_-n20)/(CROSS-n20)
heartbeat(n21-0.3,CROSS,0.28)
stringSnap(CROSS); sting(CROSS,0.28)
for i,q in enumerate([72,76,79,84]): glock(h20+i*0.06,q,0.06)          # 'Got it!' tiny victory
groan(SLIP,0.8,0.10); creak(SLIP+0.05,0.5,0.06); lowdrone(SLIP,FZ-0.05,0.07,49)
drums(n30-0.1,FZ-0.05,92,132,0.3); pulse(n30-0.1,FZ-0.05,92,132,0.35,45)
creak(n30+0.7,0.6,0.05); groan(n31-0.4,0.8,0.10); sting(FZ-0.03,0.5)
keys(pause+0.25,d1-0.1,1.1)
b_=d1
for i,q in enumerate([60,None,64,None,67,64,65,62,60,None,67,None,72]):   # belt march
    if q: pluck(b_+i*0.16,q,0.17,0.2); pluck(b_+i*0.16,q-24,0.15,0.2)
    if b_+i*0.16>rwS-0.3: break
warm(rwE+0.05,CLICK,0.95,100)
run=[72,76,79,84,88,91,96]
for i,q in enumerate(run): glock(CLICK+0.1+i*0.08,q,0.085); mbox(CLICK+0.1+i*0.08,q-12,0.08)
strings(CLICK+0.1,PU,[60,64,67,72],0.11)
for i in range(4): bells(CLICK+0.5+i*0.36,0.05)
bossa(PU+0.05,tip-0.1,1.0)
pad(tip,end,[57,60,64,67],0.12); keys(tip+0.1,end,0.5); pad(end+0.2,D,[60,64,67,72],0.08)
for q,o in [(72,0),(76,0.08),(79,0.16),(84,0.24)]: pluck(end+0.4+o,q,0.16,1.2)
# ---- sfx
wind(0.0,FZ,0.04); wind(rwE,PU,0.03)
pop(0.12,0.07); pop(n11-0.1,0.08); pop(n12+0.25,0.09); creak(n12+0.5,0.45,0.04); swoosh(n13+0.35,0.4,0.05); ladderClank(n13+0.75,0.04)
pop(h10+0.2,0.07); rustle(h11,0.5,0.05); pop(h11+0.1,0.06)
pop(n20+1.75,0.07); rustle(n20e-0.4,0.4,0.05); creak(n21,0.5,0.05); pop(n21+0.1,0.07); creak(n22,0.5,0.06); swoosh(n22,0.3,0.05)
click(h20+0.02,0.16); pop(h20+0.05,0.1)
for i in range(4): zing(h20+0.08+i*0.1,0.02)
ladderClank(SLIP+0.3,0.09); pop(SLIP+0.25,0.08); ladderClank(SLIP+0.8,0.05)
pop(n30+0.1,0.09); ladderClank(n30e-0.3,0.05); pop(n31+0.15,0.09); thud(FZ,0.14)
whoosh(a1-0.4,0.4,0.05); pop(a1-0.2,0.1); pop(a1+0.35,0.1); ding(a1+1.0,0.07); pop(a1+1.1,0.08)
for i in range(6): tick(d1+i*0.16,0.07)
pop(d1-0.05,0.09); doorbell(d1+0.95); scratch(e1+0.5,0.06); ding(e1+0.65,0.1)
tape(rwS,1.0,0.12)
nst=8; dur=(SHOW-0.35)-(h30+0.15)
for i in range(nst):
    q=h30+0.15+(i+0.9)*dur/nst
    if q<SKIP+0.3: step(q,0.07); tink(q+0.02,0.018,1500)
pop(h30+0.5,0.08); whoosh(SKIP+0.1,0.4,0.05); chime2(SKIP+0.5,0.07); whoosh(SHOW-0.1,0.3,0.04)
ladderClank(SHOW+0.1,0.05); pop(f0+0.2,0.08); rustle(f0e,0.4,0.04)
click(CLICK,0.18); pop(CLICK+0.04,0.1); tada(CLICK+0.25,0.05); pop(CLICK+0.75,0.09)
for i in range(6): sparkle(CLICK+0.3+i*0.2,0.03)
whoosh(PU,0.4,0.06); notifPing(PU+0.45,0.1)
pop(m[1]+0.25,0.09); slide(m[1]+0.55,0.7,900,200,0.05); whump(m[1]+1.25,0.16)
pop(m[2],0.1); pop(m[3],0.1); kaching(m[3]+0.15,0.08)
slide(m[4]+0.15,0.7,900,200,0.05); whump(m[4]+0.85,0.16); pop(m[4]+0.5,0.08); stampS(m4e-0.32,0.2); pop(m4e,0.1); wah(m4e+0.25,0.06)
for q in [p1,p2,p3]: pop(q,0.12)
pop(next((w[1] for c in tl['caps'] for w in c['words'] if w[0]=='move' and w[1]>=tip),p1+0.7),0.12)
