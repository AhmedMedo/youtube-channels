import json, wave, os, subprocess, sys, re
from PIL import Image, ImageDraw, ImageFont
FD="/tmp/w/fonts/Inter Desktop"
def F(n,s): return ImageFont.truetype(f"{FD}/Inter-{n}.otf", s)
HERE=os.path.dirname(os.path.abspath(__file__))
MASTER=os.path.join(HERE,"out/wc_voiced.mp4")
CL=os.environ.get("CHAT_CLIPS","/tmp/w/clips")
S={b['id']:b for b in json.load(open(os.path.join(HERE,'data/chat_wc/script.json')))}
for b in json.load(open(os.path.join(HERE,'data/chat_wc/wife.json'))): S[b['id']]=b
sys.path.insert(0,HERE); os.chdir(HERE)
os.environ['CHAT_CLIPS']=CL
import cv2wc as c
V=c.Chat2().voice
def dur(i):
    with wave.open(f"{CL}/{i}.wav") as w:
        return w.getnframes()/w.getframerate()
NAVY=(22,34,96); YEL=(255,214,64); RED=(226,84,84); CREAM=(250,244,225)
W,H=1080,1920
SHORTS={
 "s1_count": dict(f="r1_a2", l="r1_c3", hook=["79 OF 193 COUNTRIES","HAVE EVER PLAYED"],card=(1040,160,1885,475),card2=["RULE 1","NEVER PLAYED","= OUT"]),
 "s2_italy": dict(f="r8_a1", l="r8_c2", hook=["ITALY MISSED","THE WORLD CUP"],card=(1040,160,1885,475),card2=["RULE 8","MISSED 2026","= OUT"]),
 "s3_winner": dict(f="r14_a1", l="r14_c4", cy=658, m1="scale=1080:-1", hook=["ONE COUNTRY","SURVIVES"],card=(1040,160,1885,475),card2=["RULE 14","ONE COUNTRY","STANDS"]),
}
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
            if cur and len(cur)+len(s)>44: ch.append(cur);cur=s
            else: cur=(cur+" "+s).strip()
        if cur: ch.append(cur)
        tot=sum(len(x) for x in ch);t=t0
        for x in ch:
            dd=d*len(x)/tot; items.append((max(t,a)-a,min(t+dd,b)-a,bb['who'],x)); t+=dd
    return items
def cap_png(who,text,path):
    im=Image.new("RGBA",(W,400),(0,0,0,0));d=ImageDraw.Draw(im)
    f=F("ExtraBold",62);nf=F("Black",42)
    lines=wrap(d,text,f,910)[:2]
    lh=78;h=len(lines)*lh+66+26
    y0=400-h-10
    d.rounded_rectangle([50,y0,W-50,390],radius=36,fill=(15,20,60,235))
    col=YEL if who!="Admin" else (140,200,255)
    d.text((100,y0+20),who.upper(),font=nf,fill=col)
    for k,l in enumerate(lines): d.text((100,y0+66+k*lh),l,font=f,fill=(255,255,255))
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
def tstart(i):
    for t0,k in V:
        if k==i: return t0
    raise SystemExit("missing "+i)
def banner_png(path):
    im=Image.new("RGBA",(W,380),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle([30,4,W-30,374],radius=44,fill=(226,74,74,255),outline=(255,255,255,255),width=8)
    f1=F("Black",86);f2=F("ExtraBold",54)
    for l,ff,yy in (("FULL GAME",f1,46),("ON THE CHANNEL",f1,156),("LINK BELOW",f2,276)):
        tw=d.textlength(l,font=ff)
        d.text(((W-tw)/2,yy),l,font=ff,fill=(255,255,255))
    im.save(path)

def build(name,cfg):
    a=max(0.0,tstart(cfg['f'])-0.5); b=tstart(cfg['l'])+dur(cfg['l'])+0.8; D=b-a;wd=f"/tmp/w/gshorts/{name}";os.makedirs(wd,exist_ok=True)
    hook_png(cfg['hook'],f"{wd}/hook.png")
    banner_png(f"{wd}/banner.png")
    cs=caps(a,b);inputs=["-ss",f"{a}","-t",f"{D}","-i",MASTER]
    # background
    bg=Image.new("RGB",(W,H),CREAM);dd=ImageDraw.Draw(bg)
    dd.rectangle([0,0,W,80],fill=NAVY);dd.rectangle([0,H-40,W,H],fill=NAVY)
    bg.save(f"{wd}/bg.png")
    cp=f"{wd}/card.png"
    if cfg.get('card2'): card_png(cfg['card2'],cp)
    else: Image.new("RGBA",(2,2),(0,0,0,0)).save(cp)
    inputs+=["-i",f"{wd}/bg.png","-i",f"{wd}/hook.png","-i",cp,"-i",f"{wd}/banner.png"]
    fc=["[0:v]split=2[m1][m2]",
        f"[m1]{cfg.get('m1','crop=994:890:38:160,scale=1080:-1')}[chat]",
        f"[m2]crop={cfg['card'][2]-cfg['card'][0]}:{cfg['card'][3]-cfg['card'][1]}:{cfg['card'][0]}:{cfg['card'][1]},scale=1000:-1[card]",
        f"[1:v][card]overlay=40:80:enable='between(t,2.6,{D-5.0:.2f})'[t1]",f"[t1][chat]overlay=0:{cfg.get('cy',470)}[t2x]","[t2x][3:v]overlay=40:80[t2]",
        "[t2][2:v]overlay=0:100:enable='between(t,0,2.6)'[t2b]",
        f"[t2b][4:v]overlay=0:88:enable='gte(t,{D-5.0:.2f})'[t3]"]
    last="t3";n=5
    for k,(s,e,who,txt) in enumerate(cs):
        p=f"{wd}/cap{k}.png";cap_png(who,txt,p);inputs+=["-i",p]
        fc.append(f"[{last}][{n}:v]overlay=0:1480:enable='between(t,{s:.2f},{e:.2f})'[o{k}]");last=f"o{k}";n+=1
    fc.append(f"[{last}]fade=t=in:d=0.15,fade=t=out:st={D-0.5:.2f}:d=0.5,format=yuv420p[v]")
    fc.append(f"[0:a]afade=t=in:d=0.1,afade=t=out:st={D-0.6:.2f}:d=0.6[aa]")
    out=f"/tmp/w/gshorts/{name}{os.environ.get('SUF','_v2')}.mp4"
    cmd=["ffmpeg","-y","-loglevel","error"]+inputs+["-filter_complex",";".join(fc),"-map","[v]","-map","[aa]","-r","30","-c:v","libx264","-b:v",os.environ.get("VB","6M"),"-maxrate","8M","-bufsize","12M","-preset","medium","-c:a","aac","-b:a","160k","-movflags","+faststart",out]
    subprocess.run(cmd,check=True);print(out,round(D,1),len(cs))
for k,v in SHORTS.items():
    if len(sys.argv)<2 or k.startswith(sys.argv[1]): build(k,v)
