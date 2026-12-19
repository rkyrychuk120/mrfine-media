# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=float(os.environ.get("TEMPO","1.12"))
PH={
'h1':[(0.0,1.01),(1.37,3.19)],
'n1':[(0.0,2.1)],
'h2':[(0.0,2.72),(2.96,5.29)],
'n2':[(1.98,5.15)],
'n3':[(1.67,5.22)],
'h3':[(0.85,4.1)],
'm1':[(0.0,1.75),(2.17,3.42)],
'm5':[(0.0,1.82),(2.14,3.84),(4.03,5.15)],
'm6':[(0.0,1.32),(2.01,2.98)],
'h4':[(0.0,0.31),(0.52,3.15)],
'n4':[(0.0,2.08),(2.74,5.56)],
'm2':[(0.0,2.26),(2.53,3.62)],
'm3':[(0.0,1.71),(1.93,3.47),(3.84,6.03),(6.06,7.32)],
'm4':[(0.0,1.27),(1.49,2.55)]}
CAP={'h1':0.4,'n1':0.4,'h2':0.4,'n2':0.6,'n3':0.55,'h3':0.45,'m1':0.5,'m5':0.4,'m6':0.5,'h4':0.4,'n4':0.45,'m2':0.45,'m3':0.45,'m4':0.5}
GAPX={}
DROP={'n2':[(0,1.5)],'n3':[(0,1.5)],'h3':[(0.54,0.87)]}
SPLIT={'h3':[(0.55,0.15),(0.86,0.0)]}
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
    WJ=json.load(open('words.json')); ww=[(round(mp(a/1000,True)/TEMPO,3),round(mp(b/1000)/TEMPO,3)) for a,b in WJ.get(n,[])]
    SEG[n]=[ss,round(len(y)/sr/TEMPO,3),ww]
    print(n,round(d,2),'->',SEG[n][1],ss)
json.dump(SEG,open('segs_out.json','w'))
