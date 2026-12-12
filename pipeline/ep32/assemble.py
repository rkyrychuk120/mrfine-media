import json,subprocess,numpy as np,wave,sys
sys.path.insert(0,'.')
SEGS=json.load(open('segs_out.json'))
def segs(n): return SEGS[n]
P={
'n1':["The hotel fire alarm.","And smoke under your door."],
'h1':["Probably just a test...","Let me take a look!"],
'n2':["You grab the handle...","and throw the door wide open."],
'h2':["The elevator! I'll take the elevator!"],
'n3':["Ten seconds later,","the smoke is inside...","and you can't see the exit."],
'm1':["Hi, my name is Mr Fine... and I just paused you.","A closed door holds back fire and smoke.","You opened it...","and basically said: come in!"],
'n4':["This time, touch the door first...","with the back of your hand."],
'h4':["Ow! It's hot!","The door stays closed."],
'n5':["Wet towels in the gaps.","Call the firefighters.","Then wave from the window."],
'm2':["Employee of the month:","the door.","It just stood there...","and saved your life."],
'm3':["Touch the door with the back of your hand.","Cool? Stay low and take the stairs, never the elevator.","Hot?","Keep it closed and call for help."],
'm4':["Curiosity can wait.","Your life can't."]}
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
order=[('n1',0.12),('h1',0.3),('n2',0.3),('h2',0.6),('n3',0.3),('m1',1.25),('n4',1.45),('h4',0.3),('n5',0.35),('m2',0.85),('m3',0.6),('m4',0.45)]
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
        for L in lines:
            ws=[];
            for w in L:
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
