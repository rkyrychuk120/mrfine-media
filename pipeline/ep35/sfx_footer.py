
w=wave.open('voice.wav'); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
v=np.pad(v,(0,max(0,N-len(v))))[:N]
e=np.convolve(np.abs(v),np.ones(int(0.15*sr))/(0.15*sr),'same'); duck=1-0.55*np.clip(e/0.05,0,1)
sduck=1-0.6*np.clip(e/0.05,0,1)
out=v+mus*0.45*duck+sfx*0.75*sduck
pk=np.percentile(np.abs(out),99.9); out=out*min(1.0,0.8/pk); out=np.tanh(out*1.1)/np.tanh(1.1)*0.95
wo=wave.open('mix.wav','wb'); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(sr); wo.writeframes((out*32767).astype(np.int16).tobytes()); wo.close()
print('ok',D)
if __name__=='__main__':
    import sys
    W=int(2*sr)
    for i in range(0,N,W):
        r=lambda x: 20*np.log10(np.sqrt((x[i:i+W]**2).mean())+1e-9)
        print(f'{i/sr:5.1f} voice {r(v):6.1f} mus {r(mus*0.45*duck):6.1f} sfx {r(sfx*0.75*sduck):6.1f}')
