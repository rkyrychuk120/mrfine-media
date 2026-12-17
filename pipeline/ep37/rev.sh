rm -rf rev; mkdir rev; ffmpeg -v error -i out_1080.mp4 -vf "fps=1:start_time=0.5,crop=1080:980:0:440,scale=540:-1" rev/f_%02d.png
rm -f rev_*.png; python3 revsheet.py
