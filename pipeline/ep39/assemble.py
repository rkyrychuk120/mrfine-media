import json,subprocess,numpy as np,wave,sys
sys.path.insert(0,'.')
SEGS=json.load(open('segs_out.json'))
def segs(n): return SEGS[n][0],SEGS[n][1]
WORDS={n:v[2] for n,v in SEGS.items()}
WI={}
P={
'h1':["Outlet too far?","Extension cord. Easy!"],
'n1':["Easy for you. Not for the cord."],
'h2':["Cord under the rug, so nobody trips.","Heater on max!"],
'n2':["The cord is hot. The rug keeps the heat in."],
'n3':["The plug is soft... and something smells."],
'h3':["Why does it smell like burnt toast?"],
'm1':["Hi, my name is Mr Fine...","and I just paused you."],
'm5':["A heater needs a lot of power.","More than a thin cord can handle.","So the cord gets hot."],
'm6':["And the rug on top?","That's a lid."],
'h4':["Okay.","No extension cord. Straight into the wall."],
'n4':["Wall outlet. Far from the bed.","Warm the room... then turn it off before you sleep."],
'm2':["That cord was made for a desk lamp.","Now it's in therapy."],
'm3':["Heaters go straight into the wall.","Never into an extension cord.","Keep it one metre from beds and curtains.","And turn it off when you sleep."],
'm4':["Warm toes can wait.","Your life can't."]}
import itertools
def split_lines(words,MAX=30):
    n=len(words); full=' '.join(words)
    if len(full)<=MAX: return [words]
    best=None
    for k in (2,3,4):
        for cuts in itertools.combinations(range(1,n),k-1):
            parts=[words[a:b] for a,b in zip((0,)+cuts,cuts+(n,))]
            ls=[len(' '.join(p)) for p in parts]
            if max(ls)>MAX+5: continue
            score=(max(ls)-min(ls))+k*12-sum(15 for p in parts[:-1] if p[-1][-1] in '.,:!?')+sum(12 for p in parts for w in p[:-1] if w[-1] in '.?!')+sum(20 for p in parts[:-1] if p[-1].lower() in ('the','a','an','to','of','or','and','in'))
            if best is None or score<best[0]: best=(score,parts)
    return best[1] if best else [words]
SPK={'n':'nar','m':'fine','h':'hero','f':'friend','k':'staff'}
order=[('h1',0.1),('n1',0.25),('h2',0.35),('n2',0.8),('n3',0.8),('h3',0.5),('m1',1.2),('m5',0.4),('m6',0.4),('h4',1.15),('n4',0.35),('m2',0.85),('m3',0.7),('m4',0.5)]
t=0;clips=[];caps=[];PH={}
for n,gap in order:
    s,d=segs(n); t+=gap
    sp=SPK[n[0]]
    assert len(s)==len(P[n]),(n,len(s),len(P[n]))
    for k,((a,b),txt) in enumerate(zip(s,P[n])):
        PH[f'{n}.{k}']=[round(t+a,3),round(t+b,3)]
        if txt is None: continue
        # split into display lines <=32 chars
        words=txt.split(); lines=split_lines(words)
        tot=sum(len(w)+1 for w in words); x=t+a; dur=b-a
        wt=WORDS.get(n,[]); k0=WI.get(n,0)
        useW=len(wt)>=k0+len(words) and sum(len(p[2]) if False else 0 for p in [])==0 and len(wt)==sum(len(q.split()) for q in P[n] if q)
        for L in lines:
            ws=[];
            for w in L:
                if useW:
                    wa,wb=wt[WI.get(n,0)]; WI[n]=WI.get(n,0)+1; ws.append([w,round(t+wa,3),round(t+wb,3)])
                else:
                    wd=dur*(len(w)+1)/tot; ws.append([w,round(x,3),round(x+wd,3)]); x+=wd
            caps.append({'spk':sp,'start':ws[0][1],'end':ws[-1][2],'words':ws})
    clips.append({'name':n,'start':round(t,3),'dur':d,'spk':sp}); t+=d
total=t+0.6
json.dump({'ph':PH,'clips':clips,'caps':caps,'total':round(total,2)},open('timeline.json','w'),indent=0)
# mix (every clip levelled to the same active loudness)
def gain(n):
    w=wave.open(f'audio/{n}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; h=480; e=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)); a=e[e>e.max()*0.12]; return min(2.4,0.135/np.sqrt((a**2).mean()))
inputs=[];flt=[]
for i,c in enumerate(clips):
    inputs+=['-i',f'audio/{c["name"]}.wav']; flt.append(f'[{i}:a]aresample=48000,volume={gain(c["name"]):.3f},alimiter=limit=0.95,adelay={int(c["start"]*1000)}|{int(c["start"]*1000)}[a{i}]')
mix=''.join(f'[a{i}]' for i in range(len(clips)))+f'amix=inputs={len(clips)}:normalize=0,apad,atrim=0:{total}[v]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',';'.join(flt)+';'+mix,'-map','[v]','-ac','1','-ar','48000','voice.wav'],check=True)
for c in clips: print(c['name'],c['start'],round(c['start']+c['dur'],2))
print('total',total,'caps',len(caps))
