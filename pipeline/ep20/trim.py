# Cap internal pauses (Shorts pacing) and map phrase times; then tempo 1.05
import wave,numpy as np,subprocess,os,json
import os; os.environ.setdefault("AUD","audio_raw")
from segs import segs
TEMPO=1.08
# phrase intervals in ORIGINAL clip time; splits = extra silence inserted at a time (s)
PH={
'n1':[(0.0,1.09),(1.5,2.29),(2.97,4.87)],
'h1':[(0.0,1.26),(1.87,2.76)],
'n2':[(0.0,2.5),(2.8,4.33),(4.86,5.87)],
'n3':[(0.0,0.8),(1.04,2.08),(2.63,3.19)],
'm1':[(0.0,0.35),(1.14,3.27),(3.64,4.87),(6.43,7.87),(8.42,9.82),(10.46,11.04)],
'n4':[(0.0,1.15),(1.91,4.37)],
'h2':[(0.0,0.25),(0.46,1.67),(2.18,2.99)],
'f1':[(0.0,0.42),(0.88,2.7)],
'n5':[(0.0,1.64),(1.93,3.34),(3.62,4.53)],
'm2':[(0.0,1.16),(2.04,3.93)],
'm3':[(0.0,1.22),(1.28,2.37),(2.61,4.9),(4.9,6.8),(6.8,9.22)],
'm4':[(0.0,0.96),(1.43,2.68)]}
CAP={'n1':0.32,'h1':0.3,'n2':0.3,'n3':0.3,'m1':0.26,'n4':0.32,'h2':0.3,'f1':0.22,'n5':0.28,'m2':0.42,'m3':0.24,'m4':0.4}
DROP={'m1':[(5.3,6.1)]}
SPLIT={'m3':[(1.25,0.12),(4.9,0.2),(6.8,0.16)]}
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
