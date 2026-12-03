from pptx import Presentation
from pptx.util import Inches as I, Pt
from pptx.dml.color import RGBColor as C
from pptx.enum.shapes import MSO_SHAPE as SH
from pptx.enum.text import PP_ALIGN as A, MSO_ANCHOR as M
from pptx.oxml.ns import qn
from lxml import etree
NAVY=C(0x14,0x2B,0x4A); TEAL=C(0x0E,0x7C,0x86); ORANGE=C(0xD9,0x7A,0x0B); RED=C(0xC0,0x39,0x2B); GREEN=C(0x2E,0x8B,0x57)
GREY=C(0x3A,0x40,0x4A); MID=C(0x6B,0x72,0x7C); LIGHT=C(0xF4,0xF6,0xF8); LINE=C(0xD5,0xDA,0xE0); WHITE=C(255,255,255)
TINT={NAVY:C(0xE8,0xED,0xF4),ORANGE:C(0xFD,0xF1,0xE3),TEAL:C(0xE3,0xF3,0xF4)}
SOFT={NAVY:C(0xB9,0xC6,0xD8),ORANGE:C(0xFF,0xE2,0xC0),TEAL:C(0xC4,0xE8,0xEA)}
DARK={NAVY:C(0x0D,0x1E,0x35),ORANGE:C(0xA8,0x5A,0x05),TEAL:C(0x09,0x5A,0x62)}
F='Segoe UI'
prs=Presentation(); prs.slide_width=I(13.333); prs.slide_height=I(7.5)
FOOT='Comité Mixto de Seguridad y Salud en el Trabajo   |   Seguimiento Mensual de Prevención'
TOTAL=11

def shadow(sh,a='18000'):
    sp=sh._element.spPr; eff=etree.SubElement(sp,qn('a:effectLst'))
    o=etree.SubElement(eff,qn('a:outerShdw'),blurRad='88900',dist='25400',dir='5400000',algn='t',rotWithShape='0')
    c=etree.SubElement(o,qn('a:srgbClr'),val='000000'); etree.SubElement(c,qn('a:alpha'),val=a)
def box(s,shape,x,y,w,h,fill,line=None,lw=1):
    b=s.shapes.add_shape(shape,x,y,w,h); b.fill.solid(); b.fill.fore_color.rgb=fill
    if line is None: b.line.fill.background()
    else: b.line.color.rgb=line; b.line.width=Pt(lw)
    b.text_frame.margin_left=b.text_frame.margin_right=0
    return b
def para(tf,first,t,size,color,bold=False,align=A.LEFT,after=0,before=0,italic=False):
    p=tf.paragraphs[0] if first else tf.add_paragraph(); p.alignment=align; p.space_after=Pt(after); p.space_before=Pt(before)
    r=p.add_run(); r.text=t; r.font.size=Pt(size); r.font.bold=bold; r.font.italic=italic; r.font.color.rgb=color; r.font.name=F; return p
def tb(s,x,y,w,h,anchor=M.TOP):
    t=s.shapes.add_textbox(x,y,w,h); tf=t.text_frame; tf.word_wrap=True; tf.vertical_anchor=anchor
    tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0; return tf
def text(s,x,y,w,h,t,size,color,bold=False,align=A.LEFT,anchor=M.TOP):
    tf=tb(s,x,y,w,h,anchor); para(tf,True,t,size,color,bold,align); return tf
def bullets(s,x,y,w,h,items,size,color,mark='▸',mcol=None,after=5):
    tf=tb(s,x,y,w,h)
    for i,it in enumerate(items):
        p=tf.paragraphs[0] if i==0 else tf.add_paragraph(); p.space_after=Pt(after)
        r=p.add_run(); r.text=mark+'  '; r.font.size=Pt(size); r.font.bold=True; r.font.color.rgb=mcol or color; r.font.name=F
        r=p.add_run(); r.text=it; r.font.size=Pt(size); r.font.color.rgb=color; r.font.name=F
    return tf
def badge(s,x,y,w,h,t,fill,size,shape=SH.RECTANGLE,col=WHITE):
    b=box(s,shape,x,y,w,h,fill); tf=b.text_frame; tf.vertical_anchor=M.MIDDLE; tf.margin_top=tf.margin_bottom=0
    para(tf,True,t,size,col,True,A.CENTER); return b
def new(bg=LIGHT):
    s=prs.slides.add_slide(prs.slide_layouts[6]); f=s.background.fill; f.solid(); f.fore_color.rgb=bg; return s
def footer(s,n,dark=False,x0=0.55):
    c=C(0xB9,0xC6,0xD8) if dark else MID
    text(s,I(x0),I(7.1),I(10),I(0.28),FOOT,10,c); text(s,I(11.8),I(7.1),I(1),I(0.28),f'{n} / {TOTAL}',10,c,align=A.RIGHT)
def notes(s,t): s.notes_slide.notes_text_frame.text=t
def header(s,kicker,title,sub,col=TEAL):
    box(s,SH.RECTANGLE,I(0.55),I(0.45),I(0.08),I(1.05),col)
    text(s,I(0.8),I(0.42),I(9),I(0.3),kicker,11,col,True)
    text(s,I(0.8),I(0.68),I(11.5),I(0.6),title,30,NAVY,True)
    text(s,I(0.8),I(1.25),I(11.5),I(0.35),sub,14,GREY)

S=[
 dict(n='01',t='Contexto del Mes',c=NAVY,intro='Entender por qué el cierre de mes exige mayor atención a la fatiga.',
  why=['La carga se concentra en pocos días.','Hay menos personal disponible.','La prisa aumenta los actos inseguros.'],
  pts=[('Picos por cierres, inventarios y alta demanda','El volumen de trabajo se concentra en los últimos días del mes y las jornadas tienden a extenderse.',['Calendarizar con anticipación las actividades de cierre.','Distribuir tareas desde la semana previa.']),
       ('Cobertura de vacaciones y permisos del equipo','Con menos personal disponible, quienes permanecen absorben la carga adicional.',['Planear relevos y suplencias antes del cierre.','Evitar que una sola persona cubra dos puestos.']),
       ('Detectar áreas con mayor presión operativa','No todas las áreas viven igual el cierre: identificar dónde se acumula la carga permite actuar primero ahí.',['Revisar horas extra y volumen por área.','Escuchar a supervisores y jefes de turno.'])],
  note='Abrir explicando por qué este mes es distinto: más volumen, menos personal y presión por cumplir. Pedir a los asistentes que identifiquen qué áreas sienten mayor presión en este cierre.'),
 dict(n='02',t='Riesgos Físicos Asociados',c=ORANGE,intro='Factores del puesto que desgastan el cuerpo cuando la carga aumenta.',
  why=['El cuerpo acumula esfuerzo sin recuperarse.','La fatiga reduce fuerza y coordinación.','Aumentan lesiones y accidentes.'],
  pts=[('Manipulación manual o repetitiva de cargas','Levantar, empujar, jalar o repetir movimientos sin pausas incrementa el esfuerzo acumulado en espalda, hombros y muñecas.',['Usar ayudas mecánicas (diablos, patines, carros).','Aplicar técnica correcta y pedir apoyo en cargas pesadas.']),
       ('Posturas estáticas o prolongadas sin rotación','Permanecer de pie o sentado en la misma posición por horas genera tensión muscular, dolor y mala circulación.',['Alternar posturas y tareas cada 1–2 horas.','Ajustar sillas, mesas y pantallas a la persona.']),
       ('Fatiga muscular y mayor riesgo de lesiones','El cansancio físico reduce la capacidad de reacción y eleva la probabilidad de golpes, caídas y sobreesfuerzos.',['Respetar pausas y tiempos de descanso.','Reportar dolor o molestias desde el inicio.'])],
  note='Relacionar cada riesgo con tareas reales del área: almacén, inventario, captura de datos. Preguntar quién ha sentido molestias en los últimos cierres.'),
 dict(n='03',t='Riesgos Mentales y Atención',c=ORANGE,intro='Factores que afectan la concentración, el ánimo y la toma de decisiones.',
  why=['La mente cansada comete más errores.','El estrés sostenido afecta la salud.','Un descuido puede causar un accidente.'],
  pts=[('Presión por plazos y múltiples prioridades','Atender varias urgencias a la vez aumenta el estrés y la sensación de no alcanzar a cumplir.',['Definir una prioridad clara por día o por turno.','Evitar cambios de instrucciones de último momento.']),
       ('Saturación cognitiva, monotonía o falta de sueño','El descanso insuficiente y las tareas repetitivas agotan la capacidad de atención y concentración.',['Respetar el descanso entre jornadas.','Alternar tareas monótonas con otras actividades.']),
       ('Disminución de alerta y aumento de error humano','Con la atención reducida crecen los errores, las omisiones y los actos inseguros.',['Aplicar doble verificación en tareas críticas.','Detener la tarea si la persona no está en condiciones.'])],
  note='Enfatizar que la fatiga mental no se ve, pero se nota en los errores. Normalizar que pedir una pausa es una medida de seguridad, no falta de compromiso.'),
 dict(n='04',t='Señales Tempranas a Detectar',c=TEAL,intro='Indicadores que permiten intervenir antes de que ocurra un incidente.',
  why=['Actuar a tiempo previene accidentes.','Todos pueden observar y reportar.','La señal temprana cuesta menos que la lesión.'],
  pts=[('Caída en ritmo, olvidos o retrabajos frecuentes','Cambios en el desempeño habitual suelen ser la primera señal visible de fatiga.',['Comparar con el ritmo normal de la persona.','Conversar en privado, sin juzgar.']),
       ('Irritabilidad, somnolencia y fatiga visual','Cambios de ánimo, bostezos frecuentes, ojos rojos o cansados indican necesidad de descanso.',['Ofrecer una pausa o cambio de actividad.','Aplicar la regla 20-20-20 en pantallas.']),
       ('Acumulación de horas extras o tareas críticas','Quien concentra jornadas largas o actividades de alto riesgo está más expuesto a fatigarse.',['Revisar semanalmente el registro de horas extra.','Repartir las tareas críticas entre varias personas.'])],
  note='Regla 20-20-20: cada 20 minutos mirar a 20 pies (unos 6 metros) durante 20 segundos. Pedir que cada supervisor identifique a quién vigilar esta semana.'),
 dict(n='05',t='Medidas de Control Inmediato',c=TEAL,intro='Acciones prácticas para reducir la carga durante el cierre.',
  why=['Se aplican desde hoy.','No requieren inversión mayor.','Reducen riesgo físico y mental.'],
  pts=[('Priorizar tareas críticas y redistribuir cargas','Definir qué es urgente y repartir el trabajo de forma equilibrada dentro del equipo.',['Lista diaria de prioridades por área.','Apoyo entre áreas con menor carga.']),
       ('Rotación de puestos y relevos ante ausencias','Alternar actividades y asegurar suplentes evita jornadas excesivas y posturas prolongadas.',['Esquema de rotación por turno.','Relevos definidos para cada ausencia.']),
       ('Pausas activas programadas e hidratación','Pausas breves con estiramientos y acceso constante a agua ayudan a recuperar energía y atención.',['5–10 minutos de pausa activa cada 2 horas.','Agua disponible en cada área de trabajo.'])],
  note='Acordar en la reunión quién coordina las pausas activas y cómo se hará la rotación en cada área durante el cierre.'),
 dict(n='06',t='Canal de Reporte y Seguimiento',c=NAVY,intro='Cómo se reporta la sobrecarga y cómo se le da seguimiento.',
  why=['Lo que no se reporta no se corrige.','El seguimiento asegura resultados.','Genera confianza en el equipo.'],
  pts=[('Reporte oportuno de sobrecarga sin represalias','Cualquier colaborador puede informar fatiga o exceso de trabajo con confianza y sin consecuencias negativas.',['Reportar al supervisor o al Comité Mixto.','Usar el formato o buzón establecido.']),
       ('Asignación de responsables y fechas límite','Cada acción acordada tiene un responsable y una fecha de cumplimiento clara.',['Registrar acuerdos en la minuta.','Dar seguimiento semanal a pendientes.']),
       ('Revisión de avances en el próximo comité','El Comité Mixto verifica resultados y ajusta las medidas cuando sea necesario.',['Presentar indicadores de horas extra e incidentes.','Cerrar o reprogramar acciones pendientes.'])],
  note='Explicar claramente el canal de reporte disponible en la empresa y reforzar que no habrá represalias. Cerrar con los responsables de cada acción.'),
]

# 1 PORTADA
s=new(NAVY)
box(s,SH.RECTANGLE,I(8.9),0,I(4.433),I(7.5),C(0x1C,0x38,0x5E))
for i,(sec) in enumerate(S):
    y=I(0.95)+I(0.95)*i
    badge(s,I(9.4),y,I(0.6),I(0.55),sec['n'],sec['c'] if sec['c']!=NAVY else TEAL,15)
    text(s,I(10.2),y,I(2.9),I(0.55),sec['t'],14,WHITE,True,anchor=M.MIDDLE)
b=box(s,SH.ROUNDED_RECTANGLE,I(0.8),I(1.6),I(3.7),I(0.42),NAVY,C(0x4F,0xC3,0xCB),1.25)
para(b.text_frame,True,'MINUTA DE SEGURIDAD E HIGIENE',12,C(0x4F,0xC3,0xCB),True,A.CENTER)
tf=tb(s,I(0.8),I(2.3),I(7.8),I(2.2)); para(tf,True,'Gestión de Fatiga',48,WHITE,True); para(tf,False,'y Carga Laboral',48,C(0x4F,0xC3,0xCB),True)
box(s,SH.RECTANGLE,I(0.8),I(4.15),I(1.3),I(0.08),ORANGE)
text(s,I(0.8),I(4.45),I(7.6),I(0.9),'Puntos clave de evaluación, señales de alerta y medidas preventivas para cierre de mes',18,C(0xD5,0xDE,0xEA))
text(s,I(0.8),I(5.7),I(7.6),I(0.35),'Comité Mixto de Seguridad y Salud en el Trabajo',13,WHITE,True)
text(s,I(0.8),I(6.05),I(7.6),I(0.35),'Seguimiento Mensual de Prevención',13,C(0xB9,0xC6,0xD8))
notes(s,'Presentación de la minuta mensual sobre gestión de fatiga y carga laboral para el periodo de cierre de mes.')

# 2 OBJETIVO Y AGENDA
s=new()
header(s,'INTRODUCCIÓN','Objetivo de la sesión','Por qué hablamos de fatiga en el cierre de mes')
c=box(s,SH.ROUNDED_RECTANGLE,I(0.55),I(1.95),I(5.6),I(4.85),WHITE,LINE); c.adjustments[0]=0.05; shadow(c)
box(s,SH.RECTANGLE,I(0.55),I(1.95),I(5.6),I(0.12),TEAL)
text(s,I(0.9),I(2.3),I(5),I(0.4),'Objetivo',18,TEAL,True)
text(s,I(0.9),I(2.8),I(4.95),I(1.6),'Prevenir accidentes, lesiones y errores derivados de la fatiga durante los periodos de mayor carga laboral, mediante la detección oportuna de señales y la aplicación de medidas de control.',14,GREY)
text(s,I(0.9),I(4.45),I(5),I(0.4),'Resultados esperados',15,NAVY,True)
bullets(s,I(0.9),I(4.9),I(4.95),I(1.8),['Identificar áreas y puestos en riesgo.','Acordar medidas de control inmediatas.','Definir responsables y fechas de seguimiento.'],13,GREY,'✓',GREEN,6)
text(s,I(6.6),I(1.95),I(6),I(0.4),'Agenda',18,NAVY,True)
for i,sec in enumerate(S):
    y=I(2.45)+I(0.72)*i
    r=box(s,SH.ROUNDED_RECTANGLE,I(6.6),y,I(6.2),I(0.6),WHITE,LINE); r.adjustments[0]=0.2
    badge(s,I(6.6),y,I(0.7),I(0.6),sec['n'],sec['c'],14)
    text(s,I(7.5),y,I(3.4),I(0.6),sec['t'],14,NAVY,True,anchor=M.MIDDLE)
    text(s,I(10.6),y,I(2.1),I(0.6),f'Diapositiva {i+3}',11,MID,align=A.RIGHT,anchor=M.MIDDLE)
footer(s,2); notes(s,'Presentar el objetivo y recorrer la agenda. Mencionar que al final se llenará el plan de acción con responsables y fechas.')

# 3-8 SECCIONES
for k,sec in enumerate(S):
    s=new(); col=sec['c']
    p=box(s,SH.RECTANGLE,0,0,I(4.25),I(7.5),col)
    box(s,SH.RECTANGLE,0,0,I(4.25),I(0.12),DARK[col])
    text(s,I(0.55),I(0.45),I(3.4),I(0.3),'MINUTA DE SEGURIDAD E HIGIENE',10,SOFT[col],True)
    text(s,I(0.55),I(0.85),I(3.4),I(1.1),sec['n'],66,WHITE,True)
    text(s,I(0.55),I(2.0),I(3.4),I(1.3),sec['t'],24,WHITE,True)
    box(s,SH.RECTANGLE,I(0.55),I(3.45),I(0.9),I(0.06),WHITE)
    text(s,I(0.55),I(3.65),I(3.3),I(0.9),sec['intro'],13,WHITE)
    w=box(s,SH.ROUNDED_RECTANGLE,I(0.55),I(4.75),I(3.2),I(2.15),DARK[col]); w.adjustments[0]=0.08
    text(s,I(0.8),I(4.95),I(2.8),I(0.35),'¿POR QUÉ IMPORTA?',12,SOFT[col],True)
    bullets(s,I(0.8),I(5.38),I(2.8),I(1.5),sec['why'],12,WHITE,'•',SOFT[col],5)
    # progress
    for j,sj in enumerate(S):
        box(s,SH.RECTANGLE,I(9.35)+I(0.55)*j,I(0.5),I(0.45),I(0.08),sj['c'] if j==k else LINE)
    text(s,I(4.75),I(0.42),I(4.4),I(0.3),f'SECCIÓN {sec["n"]} DE 06',11,col,True)
    for j,(h,d,acts) in enumerate(sec['pts']):
        y=I(0.95)+I(2.0)*j
        c=box(s,SH.ROUNDED_RECTANGLE,I(4.75),y,I(8.05),I(1.82),WHITE,LINE); c.adjustments[0]=0.07; shadow(c)
        badge(s,I(5.0),y+I(0.25),I(0.55),I(0.55),str(j+1),col,16,SH.OVAL)
        text(s,I(5.75),y+I(0.22),I(3.75),I(0.6),h,15,NAVY,True,anchor=M.MIDDLE)
        text(s,I(5.75),y+I(0.85),I(3.75),I(0.9),d,11.5,GREY)
        a=box(s,SH.ROUNDED_RECTANGLE,I(9.7),y+I(0.18),I(2.9),I(1.46),TINT[col]); a.adjustments[0]=0.08
        text(s,I(9.9),y+I(0.3),I(2.6),I(0.3),'ACCIONES CLAVE',10,col,True)
        bullets(s,I(9.9),y+I(0.62),I(2.6),I(1.0),acts,10.5,GREY,'▸',col,3)
    footer(s,k+3,x0=4.75); notes(s,sec['note'])

# 9 RESUMEN
s=new()
header(s,'RESUMEN','Vista general de los 6 puntos','Lo esencial de cada sección en una sola vista')
for i,sec in enumerate(S):
    x=I(0.55)+I(4.2)*(i%3); y=I(1.95)+I(2.5)*(i//3); col=sec['c']
    c=box(s,SH.ROUNDED_RECTANGLE,x,y,I(3.95),I(2.3),WHITE,LINE); c.adjustments[0]=0.08; shadow(c)
    badge(s,x+I(0.25),y+I(0.22),I(0.5),I(0.42),sec['n'],col,13)
    text(s,x+I(0.9),y+I(0.2),I(2.9),I(0.46),sec['t'],14,NAVY,True,anchor=M.MIDDLE)
    ln=s.shapes.add_connector(1,x+I(0.25),y+I(0.8),x+I(3.7),y+I(0.8)); ln.line.color.rgb=LINE; ln.line.width=Pt(1.25)
    bullets(s,x+I(0.25),y+I(0.92),I(3.45),I(1.35),[p[0]+'.' for p in sec['pts']],11,GREY,'▪',col,4)
footer(s,9); notes(s,'Usar esta diapositiva como repaso rápido antes de pasar a la autoevaluación.')

# 10 CHECKLIST
s=new()
header(s,'AUTOEVALUACIÓN','Checklist rápido por área','Marcar Sí / No para identificar dónde actuar primero',GREEN)
qs=[('Contexto','¿El área tiene identificado su pico de carga del cierre?'),('Contexto','¿Están cubiertas las vacaciones y permisos con relevos?'),
    ('Físico','¿Se usan ayudas mecánicas para mover cargas?'),('Físico','¿Hay rotación para evitar posturas prolongadas?'),
    ('Mental','¿Las prioridades del día están claras para todos?'),('Señales','¿Se revisan las horas extra de cada persona?'),
    ('Control','¿Se realizan pausas activas e hidratación?'),('Reporte','¿El personal conoce el canal de reporte sin represalias?')]
rows=len(qs)+1; t=s.shapes.add_table(rows,4,I(0.55),I(1.95),I(12.25),I(4.9)).table
for j,wd in enumerate([1.7,8.15,1.2,1.2]): t.columns[j].width=I(wd)
hdr=['Tema','Pregunta de verificación','Sí','No']
for j,h in enumerate(hdr):
    cl=t.cell(0,j); cl.fill.solid(); cl.fill.fore_color.rgb=NAVY; cl.text_frame.paragraphs[0].text=''
    para(cl.text_frame,True,h,13,WHITE,True,A.CENTER if j>1 else A.LEFT); cl.vertical_anchor=M.MIDDLE
for i,(tema,q) in enumerate(qs):
    for j,v in enumerate([tema,q,'☐','☐']):
        cl=t.cell(i+1,j); cl.fill.solid(); cl.fill.fore_color.rgb=WHITE if i%2==0 else C(0xEE,0xF2,0xF6)
        cl.text_frame.paragraphs[0].text=''; para(cl.text_frame,True,v,16 if j>1 else 12.5,TEAL if j==0 else GREY,j==0,A.CENTER if j>1 else A.LEFT); cl.vertical_anchor=M.MIDDLE
        cl.margin_left=I(0.15)
footer(s,10); notes(s,'Completar el checklist con cada responsable de área. Cada "No" se convierte en una acción del plan de la siguiente diapositiva.')

# 11 PLAN DE ACCIÓN
s=new()
header(s,'SEGUIMIENTO','Plan de acción y compromisos','Acuerdos para revisar en el próximo Comité Mixto',ORANGE)
acts=[('Redistribuir cargas en áreas con mayor presión','Jefe de área'),('Programar pausas activas cada 2 horas','Comité Mixto'),
      ('Definir esquema de rotación y relevos','Supervisores'),('Revisar registro semanal de horas extra','Recursos Humanos'),
      ('Difundir el canal de reporte sin represalias','Comité Mixto')]
t=s.shapes.add_table(len(acts)+1,5,I(0.55),I(1.95),I(12.25),I(3.9)).table
for j,wd in enumerate([0.6,5.35,2.3,1.9,2.1]): t.columns[j].width=I(wd)
for j,h in enumerate(['#','Acción','Responsable','Fecha límite','Estatus']):
    cl=t.cell(0,j); cl.fill.solid(); cl.fill.fore_color.rgb=NAVY; cl.text_frame.paragraphs[0].text=''; para(cl.text_frame,True,h,13,WHITE,True,A.CENTER if j!=1 else A.LEFT); cl.vertical_anchor=M.MIDDLE
for i,(a,r) in enumerate(acts):
    for j,v in enumerate([str(i+1),a,r,'__ / __ / ____','☐ Pendiente']):
        cl=t.cell(i+1,j); cl.fill.solid(); cl.fill.fore_color.rgb=WHITE if i%2==0 else C(0xEE,0xF2,0xF6); cl.text_frame.paragraphs[0].text=''
        para(cl.text_frame,True,v,12.5,ORANGE if j==0 else GREY,j==0,A.LEFT if j==1 else A.CENTER); cl.vertical_anchor=M.MIDDLE; cl.margin_left=I(0.12)
c=box(s,SH.ROUNDED_RECTANGLE,I(0.55),I(6.05),I(12.25),I(0.85),NAVY); c.adjustments[0]=0.2
tf=c.text_frame; tf.vertical_anchor=M.MIDDLE; tf.margin_left=I(0.35)
p=para(tf,True,'Recuerda:  ',15,C(0x4F,0xC3,0xCB),True); r=p.add_run(); r.text='reportar la fatiga a tiempo es una medida de seguridad. La salud del equipo es primero.'; r.font.size=Pt(15); r.font.color.rgb=WHITE; r.font.name=F
footer(s,11); notes(s,'Llenar responsables y fechas durante la reunión. Estas acciones se revisarán en el próximo Comité Mixto.')

out='/home/user/Alber-Rafael/presentaciones/gestion_fatiga_carga_laboral_detallada.pptx'
prs.save(out); print(out)
