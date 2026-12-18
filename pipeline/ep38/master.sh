# +2 dB, oversampled limiter (true peak about -1 dB)
ffmpeg -v error -y -i mix.wav -af "lowpass=f=15500,volume=2.2dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=false,aresample=48000" -c:a pcm_s16le mix_m.wav
