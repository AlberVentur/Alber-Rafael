from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.oxml.ns import qn
from lxml import etree

NAVY=RGBColor(0x14,0x2B,0x4A); TEAL=RGBColor(0x0E,0x7C,0x86); ORANGE=RGBColor(0xD9,0x7A,0x0B)
GREY=RGBColor(0x3A,0x40,0x4A); LIGHT=RGBColor(0xF4,0xF6,0xF8); LINE=RGBColor(0xD5,0xDA,0xE0); WHITE=RGBColor(255,255,255)
FONT='Segoe UI'

prs=Presentation(); prs.slide_width=Inches(13.333); prs.slide_height=Inches(7.5)
s=prs.slides.add_slide(prs.slide_layouts[6])
bg=s.background.fill; bg.solid(); bg.fore_color.rgb=LIGHT

def shadow(shape):
    sp=shape._element.spPr
    eff=etree.SubElement(sp,qn('a:effectLst'))
    sh=etree.SubElement(eff,qn('a:outerShdw'),blurRad='76200',dist='25400',dir='5400000',algn='t',rotWithShape='0')
    c=etree.SubElement(sh,qn('a:srgbClr'),val='000000'); etree.SubElement(c,qn('a:alpha'),val='22000')

def text(x,y,w,h,t,size,color,bold=False,align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.TOP):
    tb=s.shapes.add_textbox(x,y,w,h); tf=tb.text_frame; tf.word_wrap=True; tf.vertical_anchor=anchor
    tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0
    p=tf.paragraphs[0]; p.alignment=align; r=p.add_run(); r.text=t
    r.font.size=Pt(size); r.font.bold=bold; r.font.color.rgb=color; r.font.name=FONT
    return tb

# header tag
tag=s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE,Inches(0.55),Inches(0.35),Inches(3.4),Inches(0.4))
tag.fill.solid(); tag.fill.fore_color.rgb=RGBColor(0xE3,0xF3,0xF4); tag.line.color.rgb=TEAL; tag.line.width=Pt(1.25)
tf=tag.text_frame; tf.margin_top=tf.margin_bottom=0; p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER
r=p.add_run(); r.text='MINUTA DE SEGURIDAD E HIGIENE'; r.font.size=Pt(11); r.font.bold=True; r.font.color.rgb=TEAL; r.font.name=FONT
text(Inches(0.55),Inches(0.88),Inches(12),Inches(0.7),'Gestión de Fatiga y Carga Laboral',34,NAVY,True)
text(Inches(0.55),Inches(1.55),Inches(12),Inches(0.4),'Puntos clave de evaluación, señales de alerta y medidas preventivas para cierre de mes',15,GREY)

cards=[
 ('01','Contexto del Mes',NAVY,['Picos por cierres, inventarios y alta demanda.','Cobertura de vacaciones y permisos del equipo.','Detectar áreas con mayor presión operativa.']),
 ('02','Riesgos Físicos Asociados',ORANGE,['Manipulación manual o repetitiva de cargas.','Posturas estáticas o prolongadas sin rotación.','Fatiga muscular y mayor riesgo de lesiones.']),
 ('03','Riesgos Mentales y Atención',ORANGE,['Presión por plazos y múltiples prioridades.','Saturación cognitiva, monotonía o falta de sueño.','Disminución de alerta y aumento de error humano.']),
 ('04','Señales Tempranas a Detectar',TEAL,['Caída en ritmo, olvidos o retrabajos frecuentes.','Irritabilidad, somnolencia y fatiga visual.','Acumulación de horas extras o tareas críticas.']),
 ('05','Medidas de Control Inmediato',TEAL,['Priorizar tareas críticas y redistribuir cargas.','Rotación de puestos y relevos ante ausencias.','Pausas activas programadas e hidratación.']),
 ('06','Canal de Reporte y Seguimiento',NAVY,['Reporte oportuno de sobrecarga sin represalias.','Asignación de responsables y fechas límite.','Revisión de avances en el próximo comité.']),
]
CW,CH=Inches(3.95),Inches(2.38); X0,Y0=Inches(0.55),Inches(2.12); GX,GY=Inches(0.27),Inches(0.22)
for i,(num,title,col,items) in enumerate(cards):
    x=X0+(CW+GX)*(i%3); y=Y0+(CH+GY)*(i//3)
    c=s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE,x,y,CW,CH); c.adjustments[0]=0.1
    c.fill.solid(); c.fill.fore_color.rgb=WHITE; c.line.color.rgb=LINE; c.line.width=Pt(1); shadow(c)
    bar=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,x+Inches(0.2),y+Inches(0.22),Inches(0.07),Inches(0.4)); bar.fill.solid(); bar.fill.fore_color.rgb=col; bar.line.fill.background()
    b=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,x+Inches(0.27),y+Inches(0.22),Inches(0.42),Inches(0.4)); b.fill.solid(); b.fill.fore_color.rgb=col; b.line.fill.background()
    tf=b.text_frame; tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0; tf.vertical_anchor=MSO_ANCHOR.MIDDLE
    p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER; r=p.add_run(); r.text=num; r.font.size=Pt(13); r.font.bold=True; r.font.color.rgb=WHITE; r.font.name=FONT
    text(x+Inches(0.85),y+Inches(0.2),CW-Inches(1.0),Inches(0.45),title,14,NAVY,True,anchor=MSO_ANCHOR.MIDDLE)
    ln=s.shapes.add_connector(1,x+Inches(0.2),y+Inches(0.8),x+CW-Inches(0.2),y+Inches(0.8)); ln.line.color.rgb=LINE; ln.line.width=Pt(1.5)
    tb=s.shapes.add_textbox(x+Inches(0.22),y+Inches(0.95),CW-Inches(0.44),CH-Inches(1.05)); tf=tb.text_frame; tf.word_wrap=True
    tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0
    for j,it in enumerate(items):
        p=tf.paragraphs[0] if j==0 else tf.add_paragraph(); p.space_after=Pt(4)
        r1=p.add_run(); r1.text='▪  '; r1.font.size=Pt(11); r1.font.color.rgb=col; r1.font.bold=True; r1.font.name=FONT
        r2=p.add_run(); r2.text=it; r2.font.size=Pt(11); r2.font.color.rgb=GREY; r2.font.name=FONT
text(Inches(0.55),Inches(7.12),Inches(12),Inches(0.3),'Comité Mixto de Seguridad y Salud en el Trabajo   |   Seguimiento Mensual de Prevención',10,GREY)
out='/home/user/Alber-Rafael/presentaciones/gestion_fatiga_carga_laboral.pptx'
prs.save(out); print(out)
