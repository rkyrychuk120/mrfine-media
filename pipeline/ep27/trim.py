# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.08
TEMPO=1.08
PH={
'n1':[(0.0,2.25),(2.72,4.06),(5.04,6.4)],
'h1':[(0.0,0.54),(0.79,1.83)],
'n2':[(0.0,2.64),(3.48,4.81),(5.58,7.69)],
'm1':[(0.0,3.76),(4.57,8.21),(8.6,9.37),(10.36,12.45),(13.39,14.13)],
'n4':[(1.13,3.03),(3.73,5.18),(5.94,8.12)],
'h2':[(0.0,1.05)],
'c1':[(0.0,0.6)],
'm2':[(0.0,1.87),(2.4,4.52)],
'm3':[(0.0,2.01),(2.54,4.39),(5.02,6.81),(7.47,9.85)],
'm4':[(0.0,1.35),(1.8,2.66)]}
CAP={'n1':0.5,'h1':0.3,'n2':0.55,'m1':0.6,'n4':0.45,'h2':0.3,'c1':0.3,'m2':0.6,'m3':0.45,'m4':0.4}
GAPX={'m1':{8.6:0.2,10.36:0.1},'n1':{5.04:0.05},'m2':{3.59:0.1}}
DROP={'n4':[(0.0,0.75)]}
SPLIT={}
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
