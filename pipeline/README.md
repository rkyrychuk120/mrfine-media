## 📉 OWNER RULES (15 Dec 2026) — views dropped, changes
5. **Topic filter (strict).** Only ideas where the danger is physical, visible and scary in the FIRST second (ice, fire, electricity, water, traffic, heights, animals, body-horror like contact lenses / taped mouth). NO low-stakes everyday topics (energy drinks before an exam got 168 views vs ~1k average). Best performers so far: contact lenses, mouth tape, car on train tracks, dog on frozen lake.
6. **Hook in 1 s:** the red question banner + the danger object on screen from frame 1; Mr Fine intro line comes AFTER the danger is shown, max 2 s.
7. **Weekly long video (Sundays):** in addition to the daily Short, build an 8–9 min 16:9 themed compilation of 9 past episodes with `pipeline/compilation.sh` (no new rendering), make a 1280x720 thumbnail (big 2–3 word red title box + one colourful scene frame), and send the owner mp4 + thumbnail + title + description with chapters + tags for manual upload. Don't reuse an episode in two compilations. Used so far: comp #1 "winter" = ep23, ep10, ep28, ep31, ep26, ep11, ep18, ep27, ep17.

## ⚠️ OWNER RULES (2 Dec 2026) — check before every render
1. **Mr Fine intro line is MANDATORY.** The first time Mr Fine appears and pauses the scene, his FIRST spoken line must be exactly: "Hi, my name is Mr Fine... and I just paused you." (Puck voice, mouth moving, ~2 s). NOT just "Pause." Then the fact.
2. Humans have full hair on the whole head (no bald domes with a thin band).
3. Slower pacing: hold key shots 1.5–2.5 s, short pauses after the danger beat and punchlines.
4. 2–3 dark-humour beats per video (Mr Fine's dry comments, ironic timer label, deadpan caption), ad-safe.

# Mr Fine production pipeline (rebuilt 7 Nov 2026)

Per episode folder (see ep2/):
1. Voice: Speko audio_synthesize, google-tts `gemini-3.8-flash-lite-tts`, voice Puck, NO instructions field (closest match to the Ep1 reference voice; instructions made it sound different).
   Mr Fine IS the narrator: his mouth moves on every narrator line while he is on screen.
   Kid = `Zephyr` (instructed as 11-year-old boy), Mom = `Kore`. One clip per beat -> audio/*.wav.
2. `assemble.py`: phrase list per clip (must match silence segments from segs.py), places clips on a timeline,
   writes timeline.json (karaoke captions + speaker) and voice.wav. Then build timeline.js (envelopes for lip-sync).
3. `sfx.py`: synthesized music bed + SFX, ducked under voice -> mix.wav.
4. `scene.html`: SVG renderer, render(t). Layout: 1080x1920, red banner y474-646, 16:9 panel at y652, captions y1352.
   Mr Fine always on the LEFT (TikTok buttons cover the right).
5. `render.py video A B out.mp4` (playwright + Chrome, JPEG q92 -> x264 crf16, BT.709 tagged). Two halves in parallel.
6. Concat, add mix.wav, then upscale to 1440x2560 crf14 BT.709 for upload (YouTube gives higher quality to >1080p uploads).
