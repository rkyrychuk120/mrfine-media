import json,subprocess,numpy as np,wave,sys
sys.path.insert(0,'.')
SEGS=json.load(open('segs_out.json'))
def segs(n): return SEGS[n][0],SEGS[n][1]
WORDS={n:v[2] for n,v in SEGS.items()}
WI={}
P={
'n1':["Three a.m. Exam at nine.","And this is can number five."],
'h1':["Five cans, no sleep... I'm unstoppable!"],
'n2':["You drink it fast. Your heart starts to race."],
'n3':["Your hands shake.","The words jump on the page."],
'h2':["Why is my heart so loud?"],
'm1':["Hi, my name is Mr Fine... and I just paused you.","Five of these cans: about 1,200 milligrams of caffeine.","That's three times the safe amount for a whole day.","Your heart wanted a break.","You gave it a second job."],
'n4':["This time, can number five stays closed."],
'h3':["Okay. Water...","alarm at seven...","bed."],
'm2':["Tonight,","your heart ran a marathon...","and you never left your chair."],
'm3':["Most adults should stop at 400 milligrams a day.","Read the label.","Fast heartbeat, shaking, or chest pain? Stop, and get medical help."],
'm4':["That energy drink can wait.","Your life can't."]}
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
SPK={'n':'nar','m':'fine','h':'hero'}
order=[('n1',0.12),('h1',0.3),('n2',0.25),('n3',0.25),('h2',0.35),('m1',1.15),('n4',1.35),('h3',0.3),('m2',1.3),('m3',0.6),('m4',0.45)]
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
total=t+0.55
json.dump({'ph':PH,'clips':clips,'caps':caps,'total':round(total,2)},open('timeline.json','w'),indent=0)
# mix
inputs=[];flt=[]
for i,c in enumerate(clips):
    inputs+=['-i',f'audio/{c["name"]}.wav']; flt.append(f'[{i}:a]aresample=48000,adelay={int(c["start"]*1000)}|{int(c["start"]*1000)}[a{i}]')
mix=''.join(f'[a{i}]' for i in range(len(clips)))+f'amix=inputs={len(clips)}:normalize=0,apad,atrim=0:{total}[v]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',';'.join(flt)+';'+mix,'-map','[v]','-ac','1','-ar','48000','voice.wav'],check=True)
for c in clips: print(c['name'],c['start'],round(c['start']+c['dur'],2))
print('total',total,'caps',len(caps))
