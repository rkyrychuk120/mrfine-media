# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.08
# phrase intervals in ORIGINAL clip time; splits = extra silence inserted at a time (s)
PH={
'n1':[(0.0,0.74),(1.36,2.16),(2.99,4.43)],
'h1':[(0.0,1.07),(2.01,2.92),(4.04,4.79)],
'n2':[(0.0,0.88),(1.1,1.7),(2.28,3.35)],
'n3':[(0.0,1.01),(1.36,2.4),(2.9,3.7)],
'm1':[(0.0,0.76),(0.92,2.42),(2.42,3.8),(4.28,5.6),(5.6,6.29),(7.12,7.61)],
'n4':[(0.0,0.8),(1.09,2.07),(2.41,2.9)],
'h2':[(0.0,0.55),(0.74,1.26),(2.0,2.49)],
'n5':[(0.0,1.05),(1.47,3.44),(3.67,4.44),(5.53,6.8),(7.38,8.26)],
'm2':[(0.0,2.27),(2.52,3.66)],
'm3':[(0.0,0.71),(1.14,2.2),(2.3,3.41),(3.76,5.2),(5.59,8.46)],
'm4':[(0.0,1.06),(1.52,2.46)]}
CAP={'n1':0.36,'h1':0.34,'n2':0.3,'n3':0.36,'m1':0.3,'n4':0.3,'h2':0.3,'n5':0.34,'m2':0.36,'m3':0.3,'m4':0.42}
DROP={}
SPLIT={'m1':[(2.42,0.08)],'m3':[(2.25,0.14)]}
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
