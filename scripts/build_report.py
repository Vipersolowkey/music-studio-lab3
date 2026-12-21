from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]
out=root/'output/pdf/Studio07-HW1-HW3.pdf'
out.parent.mkdir(parents=True,exist_ok=True)
pdfmetrics.registerFont(TTFont('Arial',r'C:\Windows\Fonts\arial.ttf'))
pdfmetrics.registerFont(TTFont('ArialBold',r'C:\Windows\Fonts\arialbd.ttf'))
w,h=landscape(A4)
c=canvas.Canvas(str(out),pagesize=(w,h));c.setTitle('Studio 07 - HW1 HW2 HW3')
def header(title,sub):
 c.setFillColor(HexColor('#121820'));c.rect(0,h-66,w,66,fill=1,stroke=0)
 c.setFont('ArialBold',18);c.setFillColor(HexColor('#f7f8f5'));c.drawString(34,h-33,title)
 c.setFont('Arial',9);c.setFillColor(HexColor('#c0c9be'));c.drawString(35,h-50,sub)
def shot(name,caption,top,maxheight):
 path=root/'docs/screenshots'/name
 c.setFillColor(HexColor('#28302e'));c.setFont('ArialBold',10);c.drawString(35,top,caption)
 im=Image.open(path);iw,ih=im.size;scale=min((w-70)/iw,maxheight/ih);width,height=iw*scale,ih*scale
 c.drawImage(ImageReader(str(path)),35,top-10-height,width,height,mask='auto');return top-10-height
def footer(n):
 c.setFillColor(HexColor('#66716c'));c.setFont('Arial',8);c.drawString(35,18,'STUDIO 07  /  LAB 2');c.drawRightString(w-35,18,str(n))
header('STUDIO 07', 'HW1 Drum Kit  /  HW2 Piano  /  HW3 Airdrop Arena')
c.setFillColor(HexColor('#28302e'));c.setFont('ArialBold',10);c.drawString(35,h-90,'LIÊN KẾT')
links=[('GitHub','https://github.com/Vipersolowkey/music-studio-lab2'),('Đoạn chat','https://chatgpt.com/s/cx_6b293f9ba2d08191a5a409210ff989d4')]
for idx,(label,url) in enumerate(links):
 y=h-111-22*idx;c.setFillColor(HexColor('#303b35'));c.setFont('ArialBold',10);c.drawString(35,y,label+':');c.setFillColor(HexColor('#145b83'));c.setFont('Arial',10);c.drawString(108,y,url);c.linkURL(url,(108,y-3,108+pdfmetrics.stringWidth(url,'Arial',10),y+11),relative=0)
shot('01-drum-kit.png','01  /  DRUM KIT',h-171,295);footer(1);c.showPage()
header('PIANO 88 PHÍM', 'Ảnh chụp giao diện website')
shot('02-piano.png','02  /  PIANO & SEQUENCER',h-89,330)
footer(2);c.showPage()
header('AIRDROP ARENA', 'Ảnh chụp giao diện website - dữ liệu mô phỏng')
shot('03-arena.png','03  /  AIRDROP ARENA',h-89,125)
shot('04-airdrops.png','04  /  VÉ & HÒM QUÀ',h-243,285)
footer(3);c.showPage()
header('BẢNG XẾP HẠNG', 'Ảnh chụp giao diện website - dữ liệu mô phỏng')
shot('05-leaderboard.png','05  /  LEADERBOARD & KILL-FEED',h-89,330)
footer(4);c.save();print(out)
