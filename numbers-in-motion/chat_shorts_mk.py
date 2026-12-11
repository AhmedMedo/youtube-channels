import json, wave, os, subprocess, sys, re
from PIL import Image, ImageDraw, ImageFont
FD="/tmp/w/fonts/Inter Desktop"
def F(n,s): return ImageFont.truetype(f"{FD}/Inter-{n}.otf", s)
MASTER="/tmp/w/youtube-channels/numbers-in-motion/out/chat_voiced2.mp4"
CL="/tmp/w/clips_t"
SCRIPT = os.environ.get('CHAT_SCRIPT', 'chat_voice_script.json')
WIFE = os.environ.get('CHAT_WIFE', 'chat_voice_wife_beat.json')
S={b['id']:b for b in json.load(open(SCRIPT))}
for b in json.load(open(WIFE)): S[b['id']]=b
import io, contextlib
sys.path.insert(0,'/tmp/w/youtube-channels/numbers-in-motion'); os.chdir('/tmp/w/youtube-channels/numbers-in-motion')
os.environ['CHAT_CLIPS']=CL
import chatvid2 as c
V=c.Chat2().voice
NAVY=(22,34,96); YEL=(255,214,64); RED=(226,84,84); CREAM=(250,244,225)
W,H=1080,1920
SHORTS={
 "s1_denmark": dict(a=46.8,b=83.0,hook=["SMALLER THAN YOUR","NEIGHBOURS? OUT."],card=(1040,160,1885,475)),
 "s2_wife": dict(a=253.8,b=287.0,card2=["FAMILY CHAT","EVEN ADMINS","HAVE A BOSS"],hook=["THE ADMIN'S WIFE","TEXTS HIM MID-GAME"],card=(1040,160,1885,475)),
 "s3_sweden": dict(a=462.8,b=503.6,hook=["193 COUNTRIES.","ONE SURVIVOR."],card=(1040,160,1885,475)),
}
def dur(i):
    w=wave.open(f"{CL}/{i}.wav"); return w.getnframes()/w.getframerate()
def wrap(d,t,f,mw):
    out=[];cur=""
    for w in t.split():
        x=(cur+" "+w).strip()
        if d.textlength(x,font=f)<=mw: cur=x
        else: out.append(cur);cur=w
    if cur: out.append(cur)
    return out
def caps(a,b):
    items=[]
    for t0,i in V:
        bb=S.get(i)
        if not bb or not bb.get('text'): continue
        d=dur(i)
        if t0+d<a or t0>b: continue
        sents=re.split(r'(?<=[.!?])\s+',bb['text'].strip())
        # merge into chunks <= 70 chars
        ch=[];cur=""
        for s in sents:
            if cur and len(cur)+len(s)>70: ch.append(cur);cur=s
            else: cur=(cur+" "+s).strip()
        if cur: ch.append(cur)
        tot=sum(len(x) for x in ch);t=t0
        for x in ch:
            dd=d*len(x)/tot; items.append((max(t,a)-a,min(t+dd,b)-a,bb['who'],x)); t+=dd
    return items
def cap_png(who,text,path):
    im=Image.new("RGBA",(W,330),(0,0,0,0));d=ImageDraw.Draw(im)
    f=F("ExtraBold",58);nf=F("Black",40)
    lines=wrap(d,text,f,900)[:3]
    lh=72;h=len(lines)*lh+70+30
    y0=330-h-10
    d.rounded_rectangle([60,y0,W-60,330-10],radius=36,fill=(15,20,60,225))
    col=YEL if who!="Admin" else (140,200,255)
    d.text((100,y0+20),who.upper(),font=nf,fill=col)
    for k,l in enumerate(lines): d.text((100,y0+70+k*lh),l,font=f,fill=(255,255,255))
    im.save(path)
def card_png(lines,path):
    im=Image.new("RGBA",(949,354),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle([2,2,946,350],radius=34,fill=CREAM+(255,),outline=NAVY,width=6)
    d.rounded_rectangle([34,34,300,84],radius=24,fill=YEL+(255,),outline=NAVY,width=3)
    d.text((54,40),lines[0],font=F("ExtraBold",32),fill=NAVY)
    d.text((34,120),lines[1],font=F("Black",64),fill=NAVY)
    d.text((34,205),lines[2],font=F("Black",64),fill=RED)
    im.save(path)
def hook_png(lines,path):
    im=Image.new("RGBA",(W,360),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle([40,10,W-40,350],radius=40,fill=NAVY+(255,),outline=YEL,width=8)
    sz=120
    while max(d.textlength(l,font=F('Black',sz)) for l in lines)>930: sz-=4
    f=F('Black',sz)
    for k,l in enumerate(lines):
        tw=d.textlength(l,font=f); col=YEL if k==0 else (255,255,255)
        d.text(((W-tw)/2,50+k*(sz+20)),l,font=f,fill=col)
    im.save(path)
def build(name,cfg):
    a,b=cfg['a'],cfg['b'];D=b-a;wd=f"/tmp/w/gshorts/{name}";os.makedirs(wd,exist_ok=True)
    hook_png(cfg['hook'],f"{wd}/hook.png")
    cs=caps(a,b);inputs=["-ss",f"{a}","-t",f"{D}","-i",MASTER]
    # background
    bg=Image.new("RGB",(W,H),CREAM);dd=ImageDraw.Draw(bg)
    dd.rectangle([0,0,W,60],fill=NAVY);dd.rectangle([0,H-60,W,H],fill=NAVY)
    bg.save(f"{wd}/bg.png")
    cp=f"{wd}/card.png"
    if cfg.get('card2'): card_png(cfg['card2'],cp)
    else: Image.new("RGBA",(2,2),(0,0,0,0)).save(cp)
    inputs+=["-i",f"{wd}/bg.png","-i",f"{wd}/hook.png","-i",cp]
    fc=["[0:v]split=2[m1][m2]",
        "[m1]crop=977:890:38:160,scale=960:-1[chat]",
        f"[m2]crop={cfg['card'][2]-cfg['card'][0]}:{cfg['card'][3]-cfg['card'][1]}:{cfg['card'][0]}:{cfg['card'][1]},scale=949:-1[card]",
        "[1:v][card]overlay=65:110[t1]","[t1][chat]overlay=60:490[t2x]","[t2x][3:v]overlay=65:110[t2]",
        "[t2][2:v]overlay=0:100:enable='between(t,0,2.6)'[t3]"]
    last="t3";n=4
    for k,(s,e,who,txt) in enumerate(cs):
        p=f"{wd}/cap{k}.png";cap_png(who,txt,p);inputs+=["-i",p]
        fc.append(f"[{last}][{n}:v]overlay=0:1340:enable='between(t,{s:.2f},{e:.2f})'[o{k}]");last=f"o{k}";n+=1
    fc.append(f"[{last}]fade=t=in:d=0.15,fade=t=out:st={D-0.5:.2f}:d=0.5,format=yuv420p[v]")
    fc.append(f"[0:a]afade=t=in:d=0.1,afade=t=out:st={D-0.6:.2f}:d=0.6[aa]")
    out=f"/tmp/w/gshorts/{name}.mp4"
    cmd=["ffmpeg","-y","-loglevel","error"]+inputs+["-filter_complex",";".join(fc),"-map","[v]","-map","[aa]","-r","30","-c:v","libx264","-crf","20","-preset","medium","-c:a","aac","-b:a","160k","-movflags","+faststart",out]
    subprocess.run(cmd,check=True);print(out,round(D,1),len(cs))
for k,v in SHORTS.items():
    if len(sys.argv)<2 or k.startswith(sys.argv[1]): build(k,v)
