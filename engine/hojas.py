"""Hojas de contacto por toma: python3 engine/hojas.py <lab.ts> <carpeta> <ancho> "<tomas separadas por coma o vacío>" "<fracciones 0-1>" [columnas]  → <carpeta>/hoja0.jpg…"""
import subprocess,sys,re,os,glob
lab,out,W=sys.argv[1],sys.argv[2],sys.argv[3]; sel=sys.argv[4].split(",") if len(sys.argv)>4 and sys.argv[4] else None; fr=[float(x) for x in (sys.argv[5] if len(sys.argv)>5 else ".5").split(",")]
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")+"/"; cmd=["python3",R+"engine/titeres_render.py",R+lab,out,"200","--gl","--ancho",W,"--fotos"]
r=subprocess.run(cmd+["0.5"],capture_output=True,text=True).stdout; print("\n".join(l for l in r.split("\n") if "ERR" in l)); L=[x for x in re.search(r"LOG (.*\|.*)",r).group(1).split(" | ")]; T=[]
for x in L: n,ab=x.split(" "); a,b=map(float,ab.split("-")); T.append((n,a,b))
T0=[(n,a,b,0) for n,a,b in T]; T=[(n,a,b,k) for n,a,b in T for k in fr if not sel or n in sel]; ZZ=max(b for _,_,b,_ in T0)-1.05; ts=[f"{a+(min(b,ZZ)-a)*k:.3f}" for n,a,b,k in T]
for f in glob.glob(out+"/f*.jpg"): os.remove(f)
r=subprocess.run(cmd+[",".join(ts)],capture_output=True,text=True).stdout; print("\n".join(l for l in r.split("\n") if "ERR" in l or "LOG E" in l or "rror" in l)[:1500])
from PIL import Image,ImageDraw
F=sorted(glob.glob(out+"/f*.jpg"),key=lambda f:int(re.sub(r"\D","",os.path.basename(f)))); print(len(F),"cuadros"); c=int(sys.argv[6]) if len(sys.argv)>6 else 8; w=(170 if c>=14 else 250 if c>=8 else 2000//c); h=int(w*16/9)
for p in range(0,len(F),c*3):
    G=F[p:p+c*3]; im=Image.new("RGB",(w*c,h*((len(G)+c-1)//c))); d=ImageDraw.Draw(im)
    for i,f in enumerate(G): im.paste(Image.open(f).resize((w,h)),((i%c)*w,(i//c)*h)); d.rectangle([(i%c)*w,(i//c)*h,(i%c)*w+34,(i//c)*h+13],fill="black"); d.text(((i%c)*w+3,(i//c)*h+1),T[p+i][0],fill="yellow")
    im.save(f"{out}/hoja{p//(c*3)}.jpg",quality=88)
