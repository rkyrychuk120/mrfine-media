# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.08
PH={
'n1':[(0.0,1.48),(1.92,2.8)],
'h1':[(0.0,0.46),(2.33,2.86)],
'n2':[(0.0,2.21),(2.44,3.29),(3.7,5.47)],
'n3':[(0.0,3.79),(4.37,6.19)],
'm1':[(0.05,3.1),(3.5,7.3),(7.5,9.6),(9.9,11.7),(11.8,12.62),(13.11,13.76)],
'n4':[(0.05,1.8),(1.81,4.71)],
'h2':[(0.0,0.46),(0.9,1.5),(1.94,2.29)],
'm2':[(0.0,3.44),(3.93,4.43)],
'm3':[(0.0,2.04),(4.76,6.42),(6.93,8.83)],
'm4':[(0.0,1.23),(1.72,2.78)]}
CAP={'n1':0.55,'h1':0.45,'n2':0.5,'n3':0.6,'m1':0.6,'n4':0.5,'h2':0.4,'m2':0.7,'m3':0.5,'m4':0.5}
GAPX={'m1':{9.93:0.15,13.11:0.2},'n1':{1.92:0.1},'n3':{4.37:0.1},'m2':{3.93:0.15}}
DROP={'h1':[(1.0,1.8)],'m3':[(2.4,4.35)]}
SPLIT={'n4':[(1.80,0.3)]}
SEG={}
for n,ph in PH.items():
    w=wave.open(f'audio_raw/{n}.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)
    s,d=segs(n); s=[(a,b) for a,b in s if b-a>0.05 and not any(x<=a and b<=y for x,y in DROP.get(n,[]))]
    # split segments at SPLIT points
    for (p,_) in SPLIT.get(n,[]):
        s2=[]
        for a,b in s:
            if a<p<b: s2+= [(a,p),(p,b)]
            else: s2.append((a,b))
        s=s2
    extra={p:g for p,g in SPLIT.get(n,[])}
    out=[np.zeros(int(0.03*sr),np.int16)];pos=0.03;M=[]  # map pieces (orig_a,orig_b,new_a)
    prev=None
    for i,(a,b) in enumerate(s):
        a0=max(0,a-0.04) if a not in extra else a; b0=min(d,b+0.06) if b not in extra else b
        if prev is not None:
            gap=a-prev; keep=(max(0,min(CAP[n],gap)-0.1) if a not in extra else extra[a])+GAPX.get(n,{}).get(a,0)
            z=int(keep*sr); out.append(np.zeros(z,np.int16)); pos+=z/sr
            if prev_b0>a0: a0=prev_b0
        seg=x[int(a0*sr):int(b0*sr)]; out.append(seg); M.append((a0,b0,pos)); pos+=len(seg)/sr
        prev=b; prev_b0=b0
    out.append(np.zeros(int(0.05*sr),np.int16))
    def mp(t,st=False):
        for a0,b0,p in M:
            if (t<b0 if st else t<=b0): return p+max(0,t-a0)
        a0,b0,p=M[-1]; return p+(b0-a0)
    y=np.concatenate(out); wo=wave.open(f'audio/{n}_t.wav','wb');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes(y.tobytes());wo.close()
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'audio/{n}_t.wav','-af',f'atempo={TEMPO}',f'audio/{n}.wav'],check=True); os.remove(f'audio/{n}_t.wav')
    ss=[(round(mp(a,True)/TEMPO,3),round(mp(b)/TEMPO,3)) for a,b in ph]
    SEG[n]=[ss,round(len(y)/sr/TEMPO,3)]
    print(n,round(d,2),'->',SEG[n][1],ss)
json.dump(SEG,open('segs_out.json','w'))
