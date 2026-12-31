The Sound Zipper in ABC Garden (Vesta). Dec 31. Run after src110:
  python3 src111/patch111.py index.html index.html
Skill: blending three sounds into a word (little path). Three steps, saved as `bln` in the learning notebook.
Files: game111.js (the game), gfx111.js (the zipper and 19 new pictures), clips.json (20 letter sounds and 26 words said slowly), sounds111.py (makes clips.json again; needs libttspico-utils, ffmpeg, numpy, scipy, praat-parselmouth).
The sounds were made with SVOX Pico (free, Apache license) from exact sound codes, because a phone's own voice reads "c" as "see". They only play when the player has turned sound on.
