import json,subprocess,numpy as np,wave,sys
sys.path.insert(0,'.')
SEGS=json.load(open('segs_out.json'))
def segs(n): return SEGS[n][0],SEGS[n][1]
WORDS={n:v[2] for n,v in SEGS.items()}
WI={}
P={
'n1':["This magnet is always on.","Your keys just found out."],
'k1':["Any metal on you?","Keys? A belt?"],
'h1':["Nope.","Just my keys."],
'n2':["One more step...","and the keys go first."],
'n3':["Second step.","Now your belt wants to go too."],
'h2':["Wait, why is my belt pulling me?!"],
'm1':["Hi, my name is Mr Fine...","and I just paused you."],
'm5':["A tiny hairpin can fly into this magnet at sixty-five kilometres an hour."],
'm6':["Your keys are a little bigger."],
'h3':["Oh!","Keys and belt.","Locker first!"],
'n4':["Keys in the locker.","Belt in the locker.","Now the magnet gets only you."],
'm2':["The doctor wanted to look inside you.","Your keys wanted to go first."],
'm3':["An MRI magnet is always on.","Put all metal in the locker.","Metal inside your body?","Tell the staff before you go in."],
'm4':["Your keys can wait.","Your life can't."]}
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
order=[('n1',0.12),('k1',0.4),('h1',0.3),('n2',0.45),('n3',0.55),('h2',0.3),('m1',1.65),('m5',0.45),('m6',0.45),('h3',1.5),('n4',0.45),('m2',1.1),('m3',1.0),('m4',0.5)]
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
