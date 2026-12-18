# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=float(os.environ.get("TEMPO","1.12"))
PH={
'n1':[(0.0,1.83),(2.4,3.67)],
'k1':[(0.0,0.98),(1.42,3.14)],
'h1':[(0.0,0.25),(0.8,1.41)],
'n2':[(0.0,0.97),(1.41,2.99)],
'n3':[(0.0,0.98),(2.33,4.06)],
'h2':[(0.18,1.94)],
'm1':[(0.0,1.84),(2.31,3.46)],
'm5':[(0.0,4.66)],
'm6':[(0.0,1.38)],
'h3':[(0.0,0.44),(0.65,1.75),(2.05,3.1)],
'n4':[(0.0,1.21),(2.05,3.12),(3.82,5.83)],
'm2':[(0.0,1.82),(3.06,5.19)],
'm3':[(0.0,2.31),(2.89,4.51),(5.17,6.73),(7.11,8.44)],
'm4':[(0.0,1.39),(1.99,3.08)]}
CAP={'n1':0.5,'k1':0.38,'h1':0.45,'n2':0.5,'n3':0.6,'h2':0.3,'m1':0.5,'m5':0.4,'m6':0.4,'h3':0.4,'n4':0.55,'m2':0.7,'m3':0.5,'m4':0.6}
GAPX={'h1':{0.82:0.25}}
DROP={}
SPLIT={'h3':[(1.9,0.3)]}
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
