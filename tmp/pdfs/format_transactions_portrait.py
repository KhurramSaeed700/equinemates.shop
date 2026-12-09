import csv, math
from decimal import Decimal
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.enums import TA_RIGHT
from pathlib import Path
src=Path('/run/media/ks-hp/New Volume/Libraries/Downloads/Transactions for time period 10_1_2026 - 10_31_2026.csv')
out=Path('output/pdf/Equinemates-Transactions-October-2026-Portrait.pdf')
with src.open(encoding='utf-8-sig',newline='') as f: rows=list(csv.reader(f))
headers, records=rows[0],rows[1:]
assert all(len(r)==9 for r in records)
totals=[sum((Decimal(r[i]) for r in records),Decimal(0)) for i in range(4,9)]
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
pdfmetrics.registerFont(TTFont('ReportSans','/usr/share/fonts/TTF/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('ReportSans-Bold','/usr/share/fonts/TTF/DejaVuSans-Bold.ttf'))
ink=colors.HexColor('#243c32'); gray=colors.HexColor('#5a635f')
style=ParagraphStyle('cell',fontName='ReportSans',fontSize=8.3,leading=10.5,textColor=colors.HexColor('#202722'))
head=ParagraphStyle('head',parent=style,fontName='ReportSans-Bold',textColor=colors.white,fontSize=8,leading=10)
title=ParagraphStyle('title',parent=style,fontName='ReportSans-Bold',fontSize=21,leading=26,textColor=ink)
sub=ParagraphStyle('sub',parent=style,fontSize=10,leading=14,textColor=gray)
num=ParagraphStyle('num',parent=style,alignment=TA_RIGHT)
P=lambda text,sty=style: Paragraph(escape(str(text)),sty)
width,height=A4
widths=[width-48-260,55,55,52,46,52]
assert abs(sum(widths)-(width-48))<.01
story=[]
chunks=[records[i:i+11] for i in range(0,len(records),11)]
for n,chunk in enumerate(chunks):
 if n: story.append(PageBreak())
 story += [P('Equinemates | Transaction report',title),P('October 1-31, 2026  •  All amounts in USD'.replace('•','|'),sub),Spacer(1,8),P(f'Transactions {n*11+1}-{n*11+len(chunk)} of {len(records)} | Original CSV order',sub),Spacer(1,12)]
 labels=['Transaction details','Product charges','Promo rebates','Amazon fees','Other','Total (USD)']
 data=[[P(s,head) for s in labels]]
 for r in chunk:
  detail = '<b>'+escape(r[0])+' | '+escape(r[1])+'</b><br/>Order ID: '+escape(r[2])+'<br/>'+escape(r[3])
  data.append([Paragraph(detail,style)]+[P(f'{Decimal(v):,.2f}',num) for v in r[4:]])
 if n==len(chunks)-1:
  data.append([P('PERIOD TOTAL',ParagraphStyle('total',parent=style,fontName='ReportSans-Bold'))]+[P(f'{v:,.2f}',num) for v in totals])
 table=Table(data,colWidths=widths,repeatRows=1,hAlign='LEFT')
 commands=[('BACKGROUND',(0,0),(-1,0),ink),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,colors.HexColor('#f1f4f1')]),('LINEBELOW',(0,0),(-1,0),.5,ink)]
 if n==len(chunks)-1: commands += [('BACKGROUND',(0,-1),(-1,-1),colors.HexColor('#dfe8e1')),('LINEABOVE',(0,-1),(-1,-1),.8,ink)]
 table.setStyle(TableStyle(commands));story.append(table)
 if n==len(chunks)-1: story += [Spacer(1,12),P('Product descriptions are shown as supplied; some are already shortened in the source CSV.',sub)]
def footer(canvas,doc):
 canvas.saveState();canvas.setStrokeColor(colors.HexColor('#ced6d0'));canvas.line(24,29,width-24,29);canvas.setFont('ReportSans',8);canvas.setFillColor(gray);canvas.drawString(24,17,'Equinemates | October 2026 | USD');canvas.drawRightString(width-24,17,f'Page {doc.page} of {len(chunks)}');canvas.restoreState()
SimpleDocTemplate(str(out),pagesize=A4,leftMargin=24,rightMargin=24,topMargin=24,bottomMargin=40,title='Equinemates Transactions | October 2026',author='Equinemates').build(story,onFirstPage=footer,onLaterPages=footer)
import pdfplumber
with pdfplumber.open(out) as pdf:
 assert len(pdf.pages)==len(chunks), len(pdf.pages)
 assert all(p.width < p.height for p in pdf.pages)
 text='\n'.join(p.extract_text() or '' for p in pdf.pages)
 for r in records: assert r[2] in text,r[2]
 print('Verified:',len(records),'transactions;',len(pdf.pages),'pages; totals:',[str(x) for x in totals])
print(out.resolve())
