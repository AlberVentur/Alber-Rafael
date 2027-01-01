"""Free narration that imitates a voice sample (Qwen3-TTS, Apache-2.0, runs on CPU).
setup: uv venv -p 3.12 tts; uv pip install torch==2.8.0+cpu torchaudio==2.8.0+cpu qwen-tts   (model: Qwen/Qwen3-TTS-12Hz-1.7B-Base -> MODEL folder)
use:   python voz.py MODEL sample_24k.wav "exact words of the sample" "text to narrate" out.wav [seed]
Only for the owner's own voice, or one they have permission to use. Do not commit voice samples."""
import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
model,ref,said,text,out=sys.argv[1:6]; torch.manual_seed(int(sys.argv[6]) if len(sys.argv)>6 else 1)
m=Qwen3TTSModel.from_pretrained(model,device_map='cpu',dtype=torch.float32)
w,sr=m.generate_voice_clone(text=text,language='Spanish',voice_clone_prompt=m.create_voice_clone_prompt(ref_audio=ref,ref_text=said)); sf.write(out,w[0],sr)
