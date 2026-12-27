"""Tira de cuadros de un video ya hecho: python3 engine/tira.py <video> <carpeta> <cuadros por segundo> <desde> <hasta> [columnas]  → <carpeta>/tira0.jpg…"""
import subprocess,sys,glob,os
from PIL import Image,ImageDraw
v,out,fps,a,b=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]); c=int(sys.argv[6]) if len(sys.argv)>6 else 12; w=2000//c; h=int(w*16/9)//2*2; os.makedirs(out,exist_ok=True); [os.remove(f) for f in glob.glob(out+"/*")]
subprocess.run(["ffmpeg","-v","error","-ss",str(a),"-t",str(b-a),"-i",v,"-vf",f"fps={fps},scale={w}:{h}","-q:v","3",out+"/q%04d.jpg"],check=True)
F=sorted(glob.glob(out+"/q*.jpg")); n=c*max(1,1480//h)
for p in range(0,len(F),n):
    G=F[p:p+n]; im=Image.new("RGB",(w*c,h*((len(G)+c-1)//c))); d=ImageDraw.Draw(im)
    for i,f in enumerate(G): im.paste(Image.open(f),((i%c)*w,(i//c)*h)); d.rectangle([(i%c)*w,(i//c)*h,(i%c)*w+36,(i//c)*h+12],fill="black"); d.text(((i%c)*w+2,(i//c)*h),f"{a+(p+i)/fps:.1f}",fill="yellow")
    im.save(f"{out}/tira{p//n}.jpg",quality=86)
print(len(F),sorted(glob.glob(out+"/tira*")))
