# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.12
PH={
'n1':[(1.29,2.62),(3.28,5.15)],
'h1':[(0.0,2.01),(3.08,4.25)],
'n2':[(0.0,1.45),(1.74,3.54)],
'h2':[(2.1,4.04)],
'n3':[(0.0,0.93),(1.25,2.19),(2.62,3.79)],
'm1':[(0.0,2.79),(3.08,5.86),(5.9,6.64),(6.68,8.29)],
'n4':[(0.0,1.82),(1.82,3.11)],
'h4':[(0.0,2.1),(3.7,5.08)],
'n5':[(0.0,1.54),(1.75,2.98),(3.26,4.32)],
'm2':[(0.0,1.17),(1.5,1.95),(2.4,3.38),(3.76,4.85)],
'm3':[(1.05,3.08),(3.38,7.03),(7.42,7.88),(8.44,10.05)],
'm4':[(0.0,1.27),(1.65,2.84)]}
CAP={'n1':0.55,'h1':0.6,'n2':0.45,'h2':0.5,'n3':0.45,'h4':0.55,'m1':0.5,'n4':0.4,'n5':0.4,'h5':0.4,'m2':0.5,'m3':0.45,'m4':0.5}
GAPX={}
DROP={'n1':[(-0.1,1.0)],'h2':[(-0.1,2.0)],'h4':[(2.4,3.5)],'m3':[(-0.1,1.0)]}
SPLIT={'h2':[(2.0,0.0)],'m3':[(1.0,0.0)],'m1':[(5.88,0.32),(6.66,0.22)],'n4':[(1.82,0.18)]}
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
    s=[(a,b) for a,b in s if not any(x<=a and b<=y for x,y in DROP.get(n,[]))]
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
