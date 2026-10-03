from pathlib import Path
from PIL import Image
import subprocess,json,hashlib,os
import imageio_ffmpeg
root=Path(__file__).resolve().parents[1];src=Path(os.environ.get('BRAND_FRAMES_DIR',str(root/'assets/generated/brand-frames')));dst=root/'public/media/brand-v3'
for folder in ['sequence','sequence-mobile']:(dst/folder).mkdir(parents=True,exist_ok=True)
for i in range(1,201):
 im=Image.open(src/f'{i:04d}.png').convert('RGBA');bg=Image.new('RGBA',im.size,'#070a10');bg.alpha_composite(im);bg=bg.convert('RGB');bg.save(dst/'sequence'/f'{i:04d}.webp',quality=84,method=6)
 if i%2==1 or i==200:
  bg.resize((640,534),Image.Resampling.LANCZOS).save(dst/'sequence-mobile'/f'{i:04d}.webp',quality=80,method=6)
 if i in [1,200]:bg.save(dst/('origin.webp' if i==1 else 'poster.webp'),quality=90,method=6)
for part in ['body','iris']:
 im=Image.open(src/f'final-{part}.png').convert('RGBA');im.save(dst/f'final-{part}.webp',quality=90,method=6)
ff=imageio_ffmpeg.get_ffmpeg_exe();subprocess.run([ff,'-y','-framerate','10','-i',str(dst/'sequence/%04d.webp'),'-vf','minterpolate=fps=30:mi_mode=blend,format=yuv420p','-c:v','libx264','-crf','22','-preset','medium','-movflags','+faststart','-an',str(dst/'assembly.mp4')],check=True)
manifest={'frames':200,'mobileFrames':101,'desktop':[960,800],'mobile':[640,534],'source':'assets/source/masters/city-tech-brand-assembly.blend','master':'assets/source/masters/city-tech-master.blend','gate':'docs/production/ASSETS.md','date':'2026-09-29'}
(dst/'manifest.json').write_text(json.dumps(manifest,indent=2));print(json.dumps(manifest))
