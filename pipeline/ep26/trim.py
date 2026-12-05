# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.08
PH={
'n1':[(0.0,1.91),(2.38,3.26),(4.39,5.72)],
'h1':[(0.0,0.78),(1.11,2.19),(2.43,3.15)],
'n2':[(0.0,1.32),(1.32,2.75),(2.97,3.51)],
'n3':[(2.44,3.62),(4.4,5.81)],
'h2':[(0.0,2.64)],
'm1':[(0.0,3.19),(3.69,4.86),(7.82,10.79),(11.47,13.56),(14.27,14.83)],
'n4':[(0.0,0.79),(1.14,3.12),(3.67,4.88)],
'f1':[(0.0,1.1),(1.43,2.28)],
'm2':[(0.0,2.57),(2.77,4.64)],
'm3':[(0.0,2.45),(2.7,4.05),(4.47,4.95),(5.25,7.85)],
'm4':[(0.0,1.26),(1.47,2.56)]}
CAP={'n1':0.55,'h1':0.4,'n2':0.5,'n3':0.5,'h2':0.5,'m1':0.55,'n4':0.45,'f1':0.35,'m2':0.5,'m3':0.45,'m4':0.4}
DROP={'n3':[(0.0,1.85)],'m1':[(5.2,7.2)],'n4':[(5.2,6.8)]}
SPLIT={'n2':[(1.32,0.3)]}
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
