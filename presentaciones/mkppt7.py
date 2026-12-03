from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.oxml.ns import qn
from lxml import etree
NAVY=RGBColor(0x14,0x2B,0x4A); TEAL=RGBColor(0x0E,0x7C,0x86); ORANGE=RGBColor(0xD9,0x7A,0x0B)
GREY=RGBColor(0x3A,0x40,0x4A); MID=RGBColor(0x6B,0x72,0x7C); LIGHT=RGBColor(0xF4,0xF6,0xF8); LINE=RGBColor(0xD5,0xDA,0xE0); WHITE=RGBColor(255,255,255)
FONT='Segoe UI'; I=Inches
prs=Presentation(); prs.slide_width=I(13.333); prs.slide_height=I(7.5)
FOOT='Comité Mixto de Seguridad y Salud en el Trabajo   |   Seguimiento Mensual de Prevención'

def shadow(shape):
    sp=shape._element.spPr; eff=etree.SubElement(sp,qn('a:effectLst'))
    sh=etree.SubElement(eff,qn('a:outerShdw'),blurRad='76200',dist='25400',dir='5400000',algn='t',rotWithShape='0')
    c=etree.SubElement(sh,qn('a:srgbClr'),val='000000'); etree.SubElement(c,qn('a:alpha'),val='20000')
def box(s,shape,x,y,w,h,fill,line=None):
    b=s.shapes.add_shape(shape,x,y,w,h); b.fill.solid(); b.fill.fore_color.rgb=fill
    if line: b.line.color.rgb=line; b.line.width=Pt(1)
    else: b.line.fill.background()
    return b
def text(s,x,y,w,h,t,size,color,bold=False,align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.TOP):
    tb=s.shapes.add_textbox(x,y,w,h); tf=tb.text_frame; tf.word_wrap=True; tf.vertical_anchor=anchor
    tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0
    p=tf.paragraphs[0]; p.alignment=align; r=p.add_run(); r.text=t; r.font.size=Pt(size); r.font.bold=bold; r.font.color.rgb=color; r.font.name=FONT
    return tf
def tag(s,x,y,w,t,col):
    b=box(s,MSO_SHAPE.ROUNDED_RECTANGLE,x,y,w,I(0.4),RGBColor(0xE3,0xF3,0xF4),col); b.line.width=Pt(1.25)
    tf=b.text_frame; tf.margin_top=tf.margin_bottom=0; p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER
    r=p.add_run(); r.text=t; r.font.size=Pt(11); r.font.bold=True; r.font.color.rgb=col; r.font.name=FONT
def new():
    s=prs.slides.add_slide(prs.slide_layouts[6]); f=s.background.fill; f.solid(); f.fore_color.rgb=LIGHT; return s
def footer(s,n):
    text(s,I(0.55),I(7.08),I(10),I(0.3),FOOT,10,MID)
    text(s,I(11.8),I(7.08),I(1),I(0.3),f'{n} / 7',10,MID,align=PP_ALIGN.RIGHT)

S=[
 ('01','Contexto del Mes',NAVY,'Entender por qué este periodo exige mayor atención a la fatiga.',
  [('Picos por cierres, inventarios y alta demanda','El volumen de trabajo se concentra en pocos días y aumentan las jornadas extendidas.'),
   ('Cobertura de vacaciones y permisos del equipo','Menos personal disponible significa más carga para quienes permanecen en sus puestos.'),
   ('Detectar áreas con mayor presión operativa','Identificar qué áreas y turnos concentran la carga para actuar primero ahí.')]),
 ('02','Riesgos Físicos Asociados',ORANGE,'Factores del puesto que desgastan el cuerpo cuando la carga sube.',
  [('Manipulación manual o repetitiva de cargas','Levantar, empujar o repetir movimientos sin pausas incrementa el esfuerzo acumulado.'),
   ('Posturas estáticas o prolongadas sin rotación','Permanecer de pie o sentado en la misma posición por horas genera tensión y dolor.'),
   ('Fatiga muscular y mayor riesgo de lesiones','El cansancio reduce fuerza y coordinación, lo que eleva la probabilidad de accidentes.')]),
 ('03','Riesgos Mentales y Atención',ORANGE,'Factores que afectan la concentración y la toma de decisiones.',
  [('Presión por plazos y múltiples prioridades','Atender varias urgencias a la vez aumenta el estrés y la sensación de sobrecarga.'),
   ('Saturación cognitiva, monotonía o falta de sueño','El descanso insuficiente y las tareas repetitivas agotan la capacidad de atención.'),
   ('Disminución de alerta y aumento de error humano','Con la atención reducida crecen los errores, omisiones y actos inseguros.')]),
 ('04','Señales Tempranas a Detectar',TEAL,'Indicadores que permiten intervenir antes de que ocurra un incidente.',
  [('Caída en ritmo, olvidos o retrabajos frecuentes','Cambios en el desempeño habitual suelen ser la primera señal de fatiga.'),
   ('Irritabilidad, somnolencia y fatiga visual','Cambios de ánimo, bostezos frecuentes y ojos cansados indican necesidad de descanso.'),
   ('Acumulación de horas extras o tareas críticas','Revisar quién concentra jornadas largas o actividades de alto riesgo.')]),
 ('05','Medidas de Control Inmediato',TEAL,'Acciones prácticas para reducir la carga durante el cierre.',
  [('Priorizar tareas críticas y redistribuir cargas','Definir qué es urgente y repartir el trabajo de forma equilibrada en el equipo.'),
   ('Rotación de puestos y relevos ante ausencias','Alternar actividades y asegurar suplentes para evitar jornadas excesivas.'),
   ('Pausas activas programadas e hidratación','Establecer pausas breves con estiramientos y acceso constante a agua.')]),
 ('06','Canal de Reporte y Seguimiento',NAVY,'Cómo se reporta la sobrecarga y cómo se da seguimiento.',
  [('Reporte oportuno de sobrecarga sin represalias','Cualquier colaborador puede informar fatiga o exceso de trabajo con confianza.'),
   ('Asignación de responsables y fechas límite','Cada acción acordada tiene un responsable y una fecha de cumplimiento.'),
   ('Revisión de avances en el próximo comité','El Comité Mixto verifica resultados y ajusta las medidas cuando sea necesario.')]),
]
# ---- cover
s=new()
box(s,MSO_SHAPE.RECTANGLE,0,0,I(0.35),I(7.5),NAVY)
tag(s,I(0.9),I(1.5),I(3.4),'MINUTA DE SEGURIDAD E HIGIENE',TEAL)
text(s,I(0.9),I(2.15),I(11),I(1.4),'Gestión de Fatiga y Carga Laboral',44,NAVY,True)
text(s,I(0.9),I(3.15),I(11),I(0.6),'Puntos clave de evaluación, señales de alerta y medidas preventivas para cierre de mes',18,GREY)
box(s,MSO_SHAPE.RECTANGLE,I(0.9),I(3.95),I(1.2),I(0.07),ORANGE)
for i,(n,t,c,_,_) in enumerate(S):
    x=I(0.9)+I(2.0)*i; y=I(4.6)
    b=box(s,MSO_SHAPE.RECTANGLE,x,y,I(0.5),I(0.45),c); tf=b.text_frame; tf.vertical_anchor=MSO_ANCHOR.MIDDLE
    p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER; r=p.add_run(); r.text=n; r.font.size=Pt(13); r.font.bold=True; r.font.color.rgb=WHITE; r.font.name=FONT
    text(s,x,y+I(0.55),I(1.85),I(0.8),t,12,NAVY,True)
footer(s,1)
# ---- sections
for k,(n,t,c,intro,items) in enumerate(S):
    s=new()
    tag(s,I(0.55),I(0.35),I(3.4),'MINUTA DE SEGURIDAD E HIGIENE',TEAL)
    b=box(s,MSO_SHAPE.RECTANGLE,I(0.55),I(0.95),I(0.85),I(0.8),c); tf=b.text_frame; tf.vertical_anchor=MSO_ANCHOR.MIDDLE
    p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER; r=p.add_run(); r.text=n; r.font.size=Pt(26); r.font.bold=True; r.font.color.rgb=WHITE; r.font.name=FONT
    text(s,I(1.65),I(0.92),I(11),I(0.6),t,32,NAVY,True)
    text(s,I(1.65),I(1.5),I(11),I(0.4),intro,15,GREY)
    # progress dots
    for j,(_,_,cj,_,_) in enumerate(S):
        d=box(s,MSO_SHAPE.RECTANGLE,I(9.6)+I(0.55)*j,I(0.5),I(0.45),I(0.08),cj if j==k else LINE)
    CW,CH=I(3.95),I(4.5); y=I(2.3)
    for j,(head,desc) in enumerate(items):
        x=I(0.55)+(CW+I(0.27))*j
        card=box(s,MSO_SHAPE.ROUNDED_RECTANGLE,x,y,CW,CH,WHITE,LINE); card.adjustments[0]=0.06; shadow(card)
        box(s,MSO_SHAPE.RECTANGLE,x+I(0.3),y+I(0.35),I(0.6),I(0.08),c)
        text(s,x+I(0.3),y+I(0.55),I(1.5),I(0.7),f'{j+1:02d}',30,c,True)
        text(s,x+I(0.3),y+I(1.35),CW-I(0.6),I(1.1),head,18,NAVY,True)
        ln=s.shapes.add_connector(1,x+I(0.3),y+I(2.55),x+CW-I(0.3),y+I(2.55)); ln.line.color.rgb=LINE; ln.line.width=Pt(1.25)
        text(s,x+I(0.3),y+I(2.75),CW-I(0.6),I(1.5),desc,14,GREY)
    footer(s,k+2)
out='/home/user/Alber-Rafael/presentaciones/gestion_fatiga_carga_laboral_desglosada.pptx'
prs.save(out); print(out)
