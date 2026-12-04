import json,subprocess,numpy as np,wave,sys
sys.path.insert(0,'.')
SEGS=json.load(open('segs_out.json'))
def segs(n): return SEGS[n]
P={
'n1':["This e-bike is charging right next to the only door out."],
'h1':["Cheap charger...","Full by morning."],
'n2':["Three a.m.","The battery gets hotter...","and hotter."],
'n3':["Then it hisses.","Smoke fills the hall.","Right between him and the door."],
'h2':["Huh?","What's that smell?"],
'm1':["Hi, my name is Mr Fine... and I just paused you.","With the wrong charger, an e-bike battery can catch fire.","That's why safety experts say: never charge it while you sleep.","Smoke doesn't knock.","Let's rewind."],
'n4':["Same bike.","He charges it in the evening, while he's awake.","With its own charger.","Full? Unplug."],
'h3':["One hundred percent.","Unplugged.","Good night!"],
'm2':["Last time, the bike got to a hundred percent...","and so did the smoke."],
'm3':["Charge only when you're awake, with its own charger.","Smoke? Get out,","close the door, call the firefighters."],
'm4':["Charging can wait.","Your life can't."]}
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
            score=(max(ls)-min(ls))+k*12-sum(15 for p in parts[:-1] if p[-1][-1] in '.,:!?')+sum(12 for p in parts for w in p[:-1] if w[-1] in '.?!')
            if best is None or score<best[0]: best=(score,parts)
        if best: return best[1]
    return [words]
SPK={'n':'nar','m':'fine','h':'hero','f':'friend'}
order=[('n1',0.1),('h1',0.5),('n2',0.95),('n3',0.4),('h2',0.65),('m1',1.05),('n4',0.75),('h3',0.5),('m2',0.55),('m3',0.5),('m4',0.45)]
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
total=t+0.6
json.dump({'ph':PH,'clips':clips,'caps':caps,'total':round(total,2)},open('timeline.json','w'),indent=0)
# mix
inputs=[];flt=[]
for i,c in enumerate(clips):
    inputs+=['-i',f'audio/{c["name"]}.wav']; flt.append(f'[{i}:a]aresample=48000,adelay={int(c["start"]*1000)}|{int(c["start"]*1000)}[a{i}]')
mix=''.join(f'[a{i}]' for i in range(len(clips)))+f'amix=inputs={len(clips)}:normalize=0,apad,atrim=0:{total}[v]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',';'.join(flt)+';'+mix,'-map','[v]','-ac','1','-ar','48000','voice.wav'],check=True)
for c in clips: print(c['name'],c['start'],round(c['start']+c['dur'],2))
print('total',total,'caps',len(caps))
