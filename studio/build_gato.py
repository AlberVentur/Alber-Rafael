"""Builds the cat -> gato.blend (modelled big, shown at scale .38)"""
import os
HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'build_otto.py')).read().split('# ================================================= HEAD')[0]
src=src.replace("collection('Otto')","collection('Gato')").replace('OttoRig','GatoRig').replace("'otto_","'gato_").replace("rig['line']=.0095","rig['line']=.031").replace("EXP=['happy',","EXP=['sneeze','happy',").replace('smooth(d,.13,.16)','smooth(d,.00,.03)')
__file__=os.path.join(HERE,'build_otto.py'); exec(src)
SK=(.62,.60,.85); HC=Vector((0,-.10,.98)); R=.36
M.update(fur=toon('fur','#8fa3b8',SK,streak=.5),dark=toon('dark','#5d6f8a',SK,streak=.3),belly=toon('belly','#f5efe6',SK,streak=0),ear=toon('ear','#f0a6a6',SK,streak=0))
for k,h in dict(g_iris='#e9b23a',g_str='#5d6f8a',g_wh='#ffffff',g_nose='#e57f86',g_bell='#ffc545').items(): M[k]=toon('g_'+k,h,flat=True)
def head_pt(x,y,off=0): r=R+off; return HC+Vector((1.13*r*sin(x)*cos(y),-r*.95*cos(x)*cos(y),.90*r*sin(y)))
def part(n,c,r,m,b='chest',rot=None,zmin=None): V,F=ell(c,r,rot,24,zmin); return skin(fix(mesh('Gato_'+n,V,F,M[m],col)),b)
part('head',HC,(1.13*R,.95*R,.90*R),'fur','head')
part('body',(0,.10,.44),(.31,.33,.44),'fur',zmin=.01); part('chestfur',(0,-.10,.46),(.19,.16,.30),'belly')
for s,S in((1,'L'),(-1,'R')):
    part('haunch.'+S,(s*.23,.10,.19),(.15,.24,.19),'fur',zmin=.01); part('paw.'+S,(s*.105,-.26,.055),(.085,.115,.06),'belly',zmin=.01); part('hpaw.'+S,(s*.27,-.10,.045),(.08,.13,.05),'belly',zmin=.01)
    V,F,UV=tube_geo(tube_fn(capsule_path((s*.105,-.16,.42),(s*.105,-.24,.10),.075,.07),(0,-1,0)),20,20); skin(fix(mesh('Gato_leg.'+S,V,F,M['fur'],col,UV)),'chest')
    b=HC+Vector((s*.24,.02,.21)); t=HC+Vector((s*.34,.0,.50))
    for nm,o,w,m in(('ear',0,.125,'fur'),('earin',-.045,.075,'ear')):
        p=[(*(b.lerp(t,k*(1 if nm=='ear' else .80))+Vector((0,o,0))),w*(1-k)**.8+.004) for k in(0,.25,.5,.75,1)]
        V,F,UV=tube_geo(tube_fn(p,(0,-1,0),.45,1.1),20,20); skin(fix(mesh(f'Gato_{nm}.'+S,V,F,M[m],col,UV)),'head',nm=='ear')
V,F,UV=tube_geo(tube_fn([(.10,.38,.08,.055),(.34,.42,.10,.06),(.52,.30,.20,.06),(.56,.22,.40,.06),(.47,.20,.55,.055),(.50,.20,.64,.045),(.525,.20,.685,.006)],(0,0,1)),40,20); skin(fix(mesh('Gato_tail',V,F,M['dark'],col,UV)),'hips')
EY=dict(calm=(.115,.135,0),happy=(.115,.135,0),surprised=(.14,.165,0),scared=(.13,.155,0),sleepy=(.115,.13,.6),sneeze=(.12,.10,.97),blink=(.115,.135,.97)); g=lambda e:EY.get(e,EY['calm'])
CX,CY=.40,.10
for s,S in((1,'L'),(-1,'R')):
    el=lambda e,k,ox=0,oy=0,ax=1,g0=0:[(s*CX+((g(e)[0]*k+g0)*ax*cos(2*pi*i/40)+ox*g(e)[0]),CY+(g(e)[1]*k+g0)*sin(2*pi*i/40)+oy*g(e)[1]) for i in range(40)]
    for n,mt,k,ox,oy,ax,g0,o in(('line','ink',1,0,0,1,.022,.002),('iris','g_iris',1,0,0,1,0,.004),('pup','pupil',.84,0,0,.72,0,.006),('gl','g_wh',.27,-.22,.38,1,0,.008),('gl2','g_wh',.13,.25,-.38,1,0,.008)):
        keyed(f'face_{n}.'+S,lambda e,k=k,ox=ox,oy=oy,ax=ax,g0=g0:patch(el(e,k,ox,oy,ax,g0),head_pt,o),M[mt])
    def cl(e,line):
        rx,ry,l=g(e); rx+=.028;ry+=.028; E=[(x,math.sqrt(max(0,1-x*x))) for x in[-cos(pi*i/24) for i in range(25)]]
        ed=lambda x,m:max(-m,min(m,1-2*l+(.9*(1-x*x) if l>.9 else 0)))
        if line: q=.0002 if l==0 else 1; return stroke([(s*CX+rx*.95*x*q,CY+(ry*(-.1+.35*(1-x*x)) if l>.9 else ry*ed(x,m))*q) for x,m in E],.026 if l else .0002,head_pt,.012 if l else -.03)
        V=[];F=[];UV=[]
        for x,m in E:
            for k in range(6): yy=m+((-m if l>.9 else ed(x,m))-m)*k/5*(1 if l else 0); V.append(head_pt(s*CX+rx*x,CY+ry*yy,.010 if l else -.03)); UV.append((.25,0))
        for i in range(24):
            for k in range(5): a=i*6+k; F.append((a,a+1,a+7,a+6))
        return V,F,UV
    keyed('face_lid.'+S,lambda e:cl(e,False),M['fur']); keyed('face_lidl.'+S,lambda e:cl(e,True),M['ink'])
    for i,y in enumerate((-.10,-.19,-.28)):
        a=head_pt(s*.52,y,.0); L=Vector((s*.27,-.06,.05-.06*i)); V,F,UV=tube_geo(tube_fn([(*(a+L*t+Vector((0,0,-.03*t*t))),.0085*(1-t*.8)) for t in(0,.33,.66,1)],(0,0,1)),12,8); skin(mesh(f'Gato_whisk{i}.'+S,V,F,M['ink'],col,UV),'head',False)
part('muzL',head_pt(.10,-.24,-.055),(.10,.085,.075),'belly','head'); part('muzR',head_pt(-.10,-.24,-.055),(.10,.085,.075),'belly','head')
part('nose',head_pt(0,-.12,.035),(.042,.03,.030),'g_nose','head')
def mth(e,k): 
    a=(.075,.095) if e=='sneeze' else (.045,.05) if e in('surprised','scared') else (.0004,.0004); q=0 if a[0]<.001 else .014*(1-k)
    return [((a[0]+q)*cos(2*pi*i/30),-.43+(a[1]+q)*sin(2*pi*i/30)) for i in range(30)]
for n,mt,k,o in(('ml','ink',0,.035),('m','mouth',1,.038)): keyed('face_'+n,lambda e,k=k,o=o:patch(mth(e,k),head_pt,o if e in('sneeze','surprised','scared') else -.03),M[mt])
for i,x in enumerate((-.13,0,.13)): V,F,UV=stroke([(x,.62),(x*.95,.74),(x*.85,.86),(x*.7,.96)],.030,head_pt,.004,taper=.8); skin(mesh(f'Gato_st{i}',V,F,M['g_str'],col,UV),'head',False)
V,F=ell((0,0,0),(1,1,1),None,16); 
torusV=[];F=[]
for i in range(40):
    for j in range(12): a=2*pi*i/40;b=2*pi*j/12; torusV.append(Vector(((.225+.035*cos(b))*sin(a),-.02-(.215+.035*cos(b))*cos(a),.715+.035*sin(b)))); F.append((i*12+j,((i+1)%40)*12+j,((i+1)%40)*12+(j+1)%12,i*12+(j+1)%12))
skin(fix(mesh('Gato_collar',torusV,F,M['slip'],col)),'chest'); part('bell',(0,-.275,.665),(.05,.05,.05),'g_bell')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE,'gato.blend'),compress=True); print('GATO OK')
