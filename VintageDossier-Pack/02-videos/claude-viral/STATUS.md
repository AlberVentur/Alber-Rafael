# STATUS claude-viral
- Current stage: Script delivered, waiting for approval + voiceover. Viewer language: Spanish.
- Request: 40 s explainer "cómo hacer videos virales con Claude", voiceover on top, cuts of viewer's face talking (face audio muted).
- Face footage: in/cara_01.mov (28.4 s, 1004x576, 30 fps, landscape).
- B-roll idea: clips from 99-exports/primeros-gigantes.mp4 + animated cards of each step.
- Format: VERTICAL 1080x1920. New ending (subscribe + comment). Voice text: script_voz.txt. Waiting for voiceover.
- BUILT: 99-exports/claude-viral.mp4 (1080x1920, 40.85 s, -15.8 LUFS). Waiting for revisions.
- Code: engine/src/videos/claude-viral/ClaudeViral.tsx + claude-viral.json (aligned words); face_track.py (Haar face-tracked vertical crop + enhance); mix.py.
- Face src segments: 0.2 s (intro), 9.0 s (paso 4), 19.0 s (CTA). No music (viewer may add).
