# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.07
PH={
'n1':[(0.0,3.09)],
'h1':[(0.0,1.16),(4.45,5.61)],
'n2':[(1.54,2.07),(2.4,3.81),(4.39,5.15)],
'n3':[(0.0,1.2),(1.47,2.95),(2.95,4.56)],
'h2':[(0.0,0.47),(1.14,2.42)],
'm1':[(0.0,3.71),(4.16,7.0),(7.41,10.34),(10.95,11.82),(12.22,12.75)],
'n4':[(0.0,0.53),(0.85,3.09),(3.83,4.92),(5.26,6.32)],
'h3':[(0.0,1.8),(1.8,2.45),(3.24,3.61)],
'm2':[(0.0,2.7),(2.96,4.43)],
'm3':[(0.0,2.87),(3.25,4.6),(4.71,6.81)],
'm4':[(0.0,0.87),(1.22,2.28)]}
CAP={'n1':0.5,'h1':0.55,'n2':0.6,'n3':0.5,'h2':0.6,'m1':0.5,'n4':0.5,'h3':0.45,'m2':0.55,'m3':0.45,'m4':0.45}
DROP={'n2':[(0.0,1.2)],'h1':[(1.4,4.2)],'h3':[(2.6,2.8)]}
SPLIT={'n3':[(2.95,0.3)],'h3':[(1.8,0.3)]}
SEG={}
for n,ph in PH.items():
    w=wave.open(f'audio_raw/{n}.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)
    s,d=segs(n); s=[(a,b) for a,b in s if b-a>0.08 and not any(x<=a and b<=y for x,y in DROP.get(n,[]))]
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
            gap=a-prev; keep=max(0,min(CAP[n],gap)-0.1) if a not in extra else extra[a]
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
