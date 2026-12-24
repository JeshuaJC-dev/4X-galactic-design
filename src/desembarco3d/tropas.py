# Modelos del desembarco: tropas, vehículos, objetivos, edificios y piedras. Frente en +X, arriba +Z, suelo en 0.
# blender -b --factory-startup -P tropas.py -- salida.glb   (lo llama construir.sh modelo)
import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','batalla3d','taller.py'),encoding='utf-8').read())
from mathutils import noise
for n in('cas','cas2','tela','goma','luz','roca','hoja','hormigon','hormigon2'):mat(n,(.5,.5,.5),.2,.6,(1,1,1) if n=='luz' else None)
ao_dist=lambda n:.12 if n[:2]=='so' else .25 if n[:2]=='le' else .9 if n[:3]=='co_' else .5 if n[:2] in('ta','ar') else 1.
S=dict(h='cas',h2='cas2',p='blue',w='win',g='luz');E_=dict(h='hormigon',h2='hormigon2',p='blue',w='win',g='luz')
RZ=lambda a:Matrix.Rotation(a,4,'Z');RX=lambda a:Matrix.Rotation(a,4,'X');RY=lambda a:Matrix.Rotation(a,4,'Y');TR=lambda x,y=0,z=0:Matrix.Translation((x,y,z))
I=lambda u,v,h:V((u,v,h))
# caja orientada por una matriz, con paneles en las cuatro caras y la azotea
def edif(m,r,x0,x1,y0,y1,z0,z1,T=E_,size=.8,k=.7,pw=.5,pg=.2):
    c=V(((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));A,B,C,D=[V((x,y,z0)) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))];u=V((0,0,z1-z0))
    for a,b in((A,B),(B,C),(C,D),(D,A)):
        F=facet(a,b,b+u,a+u,(a+b+u)/2-c)
        if F:m.quad(F[0],0,F[1],0,F[2],0,'dark');panel(m,F,r,T,size,pg,pw,k)
    F=facet(A+u,B+u,C+u,D+u,V((0,0,1)));m.quad(F[0],0,F[1],0,F[2],0,'dark');panel(m,F,r,T,size,.5,0,k)
def hexa(m,R_,z0,z1,ma,top=None,ch=.06):m.lathe([(R_,z0),(R_,z1-ch),(R_-ch,z1),(0,z1)],ma,6,RZ(math.pi/6),{1:'cas2',2:top or ma})
# ---- soldado: cuerpo y una pierna con el eje en la cadera (la escena la mueve)
m=Mesh('so_c')
miembro(m,[(0,0,.47),(.0,0,.53),(.01,0,.60)],[.085,.09,.078],'tela',14,4,1.25)
miembro(m,[(.0,0,.57),(.015,0,.66),(.02,0,.75),(.0,0,.82),(0,0,.845)],[.082,.108,.122,.09,.04],'cas',16,5,1.35)
m.block(lambda u,v,h:V((.10+h,u,.64+v)),-.075,.075,0,.13,0,.045,'cas',.02);m.block(lambda u,v,h:V((.145+h,u,.70+v)),-.035,.035,0,.035,0,.008,'luz',.003)
m.block(lambda u,v,h:V((-.10-h,u,.60+v)),-.085,.085,0,.22,0,.10,'cas2',.025);m.block(lambda u,v,h:V((-.20-h,u,.64+v)),-.05,.05,0,.10,0,.03,'cas',.01);m.tube((-.15,.07,.80),(-.17,.07,1.04),.006,'dark',5)
for i in range(4):a=i*math.pi/2+.5;m.block(lambda u,v,h,a=a:RZ(a)@V((.085+h,u,.49+v)),-.03,.03,0,.05,0,.03,'cas2',.008)
for y in(-1,1):m.ball((0,y*.148,.775),(.066,.058,.066),'blue',12,8)
miembro(m,[(0,-.15,.76),(.045,-.19,.66),(.10,-.15,.615),(.155,-.075,.655)],[.042,.044,.038,.034],'tela',10,4);miembro(m,[(0,.15,.76),(.10,.155,.665),(.20,.09,.655),(.295,-.02,.675)],[.042,.044,.036,.032],'tela',10,4)
m.ball((.165,-.066,.655),.036,'goma',8,6);m.ball((.30,-.03,.67),.036,'goma',8,6)
P=lambda u,v,h:V((u,-.055+v,.69+h));m.block(P,.02,.34,-.022,.022,-.02,.045,'dark',.01);m.block(P,.34,.44,-.015,.015,-.005,.03,'cas2',.008);m.tube(P(.44,0,.013),P(.56,0,.013),.010,'dark',7);m.tube(P(.53,0,.013),P(.565,0,.013),.017,'dark',7);m.block(P,.14,.19,-.016,.016,-.09,-.02,'cas2',.006);m.block(P,.12,.24,-.012,.012,.05,.082,'dark',.006);m.block(P,-.07,.02,-.018,.018,-.035,.03,'cas2',.01)
m.ball((.012,0,.875),(.045,.045,.05),'goma',10,6);m.ball((.012,0,.935),(.088,.078,.082),'cas',18,11);m.ball((.052,0,.928),(.058,.062,.032),'visor',14,8);m.block(lambda u,v,h:V((.075+h,u,.885+v)),-.035,.035,0,.03,-.02,.022,'cas2',.01)
for y in(-1,1):m.ball((.005,y*.078,.93),(.028,.014,.03),'cas2',8,6)
m.block(lambda u,v,h:V((-.06+u,v,1.0+h)),0,.12,-.012,.012,0,.022,'blue',.006)
m.build(ang=50)
m=Mesh('so_p')
miembro(m,[(0,0,0),(.022,0,-.12),(.018,0,-.23)],[.062,.066,.047],'tela',12,5);miembro(m,[(.018,0,-.23),(-.012,0,-.33),(-.012,0,-.44)],[.048,.052,.036],'tela',12,5)
m.ball((.052,0,-.225),(.026,.042,.045),'cas',10,7);miembro(m,[(.02,0,-.27),(.006,0,-.34),(.0,0,-.42)],[.052,.054,.042],'cas',10,4);m.block(lambda u,v,h:V((u,v,-.5+h)),-.06,.115,-.042,.042,0,.075,'goma',.025);m.block(lambda u,v,h:V((-.02+u,.05+h,-.15+v)),0,.06,0,.09,0,.022,'cas2',.008)
m.build(ang=50)
# ---- blindado: casco bajo en cuña sobre orugas y torre aparte (gira sobre el origen)
r=R(31);m=Mesh('ta_c')
loft(m,[(-1.05,0,.52,.44,.05,.13,.16,.34,.38),(-.86,0,.52,.52,.08,.17,.2,.42,.42),(.45,0,.50,.52,.08,.15,.2,.42,.42),(.98,0,.44,.40,.05,.05,.12,.30,.30)],r,S,.36,.42,.4,.04)
for y in(-1,1):
    q=[(-1.0,.42),(-1.14,.30),(-.98,.06),(-.78,0),(.72,0),(.95,.10),(1.06,.32),(.92,.46)];L=len(q);n=[]
    for i in range(L):
        a,b=V((q[i][0],0,q[i][1])),V((q[(i+1)%L][0],0,q[(i+1)%L][1]));d=(b-a);k=max(1,round(d.length/.095));w=d.normalized();o=w.cross(V((0,1,0)));o=-o if o.dot((a+b)/2-V((0,0,.25)))<0 else o
        for j in range(k):
            f=a+d*(j+.5)/k;m.block(lambda u,v,h,f=f,w=w,o=o:f+w*u+V((0,y*.60+v,0))+o*h,-.036,.036,-.15,.15,-.025,.03,'goma',.012)
    for x in(-.78,-.45,-.12,.21,.54,.80):m.lathe([(0,-.12),(.15,-.12),(.17,-.09),(.17,.09),(.15,.12),(.07,.12),(.06,.15),(0,.15)],'cas2',14,TR(x,y*.60,.19 if x<.8 else .26)@RX(-y*math.pi/2))
    m.block(lambda u,v,h:V((u,y*.60+v,.46+h)),-1.06,.98,-.185,.185,0,.055,'cas',.025,5);m.block(lambda u,v,h:V((u,y*(.775+h),.24+v)),-.92,.84,0,.23,0,.035,'cas',.018,5,.02);m.block(lambda u,v,h:V((u,y*(.80+h),.30+v)),-.3,.16,0,.11,0,.012,'blue',.006)
    m.block(lambda u,v,h:V((.96+h,y*.30+u,.42+v)),-.06,.06,0,.05,-.03,.03,'luz',.01);m.block(lambda u,v,h:V((-1.08-h,y*.24+u,.42+v)),-.10,.10,0,.10,-.02,.04,'dark',.012)
m.build()
m=Mesh('ta_t');r=R(8);m.lathe([(.36,-.03),(.38,.04),(.30,.06)],'cas2',22)
loft(m,[(-.56,0,.16,.26,.05,.07,.07,.2,.2),(-.30,0,.17,.40,.07,.12,.1,.30,.32),(.20,0,.16,.36,.07,.12,.1,.25,.3),(.46,0,.14,.18,.05,.05,.07,.12,.14)],r,S,.28,.34,.4,.0)
m.tube((.40,0,.15),(.62,0,.155),.075,'cas2',14);m.tube((.6,0,.155),(1.42,0,.165),.040,'dark',12);m.tube((.95,0,.16),(1.12,0,.162),.056,'cas2',12);m.tube((1.36,0,.165),(1.52,0,.166),.062,'cas2',12)
m.lathe([(.11,0),(.11,.05),(.08,.07),(0,.07)],'cas2',14,TR(-.12,.15,.28));m.lathe([(.07,0),(.07,.09),(0,.09)],'visor',12,TR(.12,-.16,.27));m.tube((-.1,.15,.38),(.22,.15,.40),.014,'dark',6)
for y in(-1,1):m.block(lambda u,v,h:V((u,y*(.40+h),.12+v)),-.26,.04,0,.10,-.04,.06,'blue',.015)
ant(m,(-.44,-.16,.22),.42,S);mark('g','ta_t',(1.55,0,.166));m.build()
# ---- artillería: plataforma de cuatro patas y cañón largo aparte
r=R(12);m=Mesh('ar_c');loft(m,[(-.62,0,.50,.26,.06,.10,.12,.2,.2),(-.4,0,.5,.38,.07,.12,.14,.3,.3),(.4,0,.5,.38,.07,.12,.14,.3,.3),(.62,0,.5,.26,.06,.08,.12,.2,.2)],r,S,.3,.38,.4,.04);m.lathe([(.32,.58),(.34,.66),(.26,.70),(0,.70)],'cas2',20)
for x in(-1,1):
    for y in(-1,1):
        a,b,c=V((x*.42,y*.32,.52)),V((x*.80,y*.62,.70)),V((x*1.0,y*.82,.04));m.tube(a,b,.075,'cas2',10,.06);m.ball(b,.085,'cas',12,8);m.tube(b,c,.065,'cas',10,.045);m.tube(b.lerp(c,.3),b.lerp(c,.62),.082,'blue',10,.075);m.lathe([(.17,0),(.17,.03),(.08,.08),(0,.08)],'cas2',12,TR(c.x,c.y,0));m.tube(a+V((0,0,-.12)),b.lerp(c,.35),.025,'dark',6)
m.build()
m=Mesh('ar_t');r=R(77);loft(m,[(-.42,0,0,.18,.06,.1,.1,.14,.14),(-.2,0,0,.24,.08,.14,.12,.18,.18),(.28,0,0,.2,.07,.1,.1,.14,.14)],r,S,.24,.3,.4,0)
for y in(-1,1):m.block(lambda u,v,h:V((u,y*(.24+h),-.16+v)),-.18,.14,0,.26,-.03,.05,'cas2',.02);m.tube((-.3,y*.10,.13),(.62,y*.10,.09),.026,'cas2',8)
m.tube((.2,0,0),(1.75,0,0),.062,'dark',14,.05);m.tube((.26,0,0),(.75,0,0),.092,'cas',14,.08);m.tube((1.62,0,0),(1.86,0,0),.082,'cas2',14)
for i in range(3):m.tube((.86+i*.13,0,0),(.92+i*.13,0,0),.072,'luz' if i==1 else 'cas2',14)
mark('g','ar_t',(1.88,0,0));m.build()
# ---- titán: torso, muslo, pierna y brazo aparte (la escena los mueve desde la cadera, la rodilla y el hombro)
r=R(207);m=Mesh('co_c')
loft(m,[(-.95,0,2.98,.62,.18,.50,.46,.46,.40),(-.62,0,3.0,.98,.26,.86,.78,.76,.56),(.30,0,3.0,1.0,.28,.88,.80,.78,.52),(.78,0,2.94,.72,.2,.56,.52,.52,.36)],r,S,.42,.44,.45,.10)
loft(m,[(-.5,0,2.05,.46,.12,.24,.26,.36,.3),(-.3,0,2.05,.6,.16,.34,.36,.48,.4),(.3,0,2.05,.6,.16,.34,.36,.48,.4),(.52,0,2.05,.44,.12,.22,.24,.34,.28)],r,S,.32,.36,.4,.0)
m.lathe([(.40,2.2),(.46,2.3),(.42,2.45),(.5,2.55)],'dark',18)
loft(m,[(.30,0,4.02,.24,.07,.16,.16,.18,.2),(.44,0,4.02,.30,.09,.22,.18,.22,.24),(.74,0,3.98,.26,.08,.17,.16,.18,.2),(.88,0,3.95,.16,.05,.08,.10,.10,.12)],r,S,.2,.24,.4,0)
m.block(lambda u,v,h:V((.86+h,u,3.97+v)),-.17,.17,-.02,.035,-.05,.03,'luz',.01)
for y in(-1,1):
    m.ball((0,y*1.06,3.42),(.40,.34,.42),'cas2',18,12);loft(m,[(-.52,y*1.12,3.62,.30,.1,.24,.2,.2,.24),(-.3,y*1.16,3.66,.42,.14,.34,.26,.28,.34),(.3,y*1.16,3.66,.42,.14,.34,.26,.28,.34),(.52,y*1.12,3.6,.3,.1,.22,.18,.2,.24)],r,S,.3,.32,.4,.0)
    m.block(lambda u,v,h:V((u,y*(1.58+h),3.5+v)),-.26,.26,0,.24,-.04,.03,'blue',.02)
    m.block(lambda u,v,h:V((-.55+u,y*.52+v,3.86+h)),0,.7,-.19,.19,0,.34,'cas',.06);m.tube((.12,y*.52,4.04),(1.24,y*.52,4.04),.075,'dark',14,.065);m.tube((.15,y*.52,4.04),(.55,y*.52,4.04),.115,'cas2',14,.10);m.tube((1.12,y*.52,4.04),(1.3,y*.52,4.04),.10,'cas2',14);mark('g','co_c',(1.34,y*.52,4.04))
    m.lathe([(.20,0),(.26,.1),(.26,.55),(.16,.66),(0,.66)],'cas2',16,TR(-.98,y*.38,3.2)@RY(-.35),{3:'dark'});m.tube((-1.0,y*.38,3.3),(-1.02,y*.38,3.36),.27,'luz',16)
    for k in range(3):m.block(lambda u,v,h,k=k:V((.74+h,y*.30+u,2.72+k*.17+v)),-.13,.13,0,.07,0,.03,'dark',.01)
m.block(lambda u,v,h:V((.80+h,u,3.24+v)),-.20,.20,-.13,.13,-.04,.05,'cas2',.03);m.ball((.86,0,3.24),(.05,.11,.11),'luz',14,9);ant(m,(-.7,-.55,3.9),.6,S);m.build()
def tramo(nom,L,a,b,cod,pie=False):
    r=R(len(nom)*31+int(L*100));m=Mesh(nom);m.lathe([(0,-cod),(a*.9,-cod),(a,-cod+.05),(a,cod-.05),(a*.9,cod),(0,cod)],'cas2',18,RX(math.pi/2));m.tube((0,0,0),(0,0,-L),b*.62,'dark',14)
    edif(m,r,-b,b*1.05,-b*.92,b*.92,-L*.92,-L*.20,T=S,size=.34,k=.36,pw=0,pg=.3);m.block(lambda u,v,h:V((b*1.0+h,u,-L*.62+v)),-b*.5,b*.5,0,L*.26,0,.05,'blue',.015)
    for y in(-1,1):m.tube((-b*.7,y*b*.8,-L*.1),(-b*.8,y*b*.8,-L*.85),.05,'cas2',8)
    if pie:
        m.block(lambda u,v,h:V((u,v,-L-.02+h)),-.42,.62,-.36,.36,-.10,.16,'cas',.07)
        for q in(-1,0,1):m.block(lambda u,v,h:V((.56+u,q*.24+v,-L-.02+h)),0,.24,-.10,.10,-.10,.09,'cas2',.04)
        m.block(lambda u,v,h:V((-.38-u,v,-L-.02+h)),0,.2,-.2,.2,-.10,.10,'cas2',.04)
    return m
tramo('co_m',.95,.33,.30,.30).build();tramo('co_s',.93,.27,.33,.27,True).build()
m=tramo('co_a',.80,.27,.24,.24);m.build()
m=tramo('co_b',.86,.25,.31,.25);m.block(lambda u,v,h:V((u,v,-1.36+h)),-.30,.34,-.28,.28,0,.44,'cas',.08)
for q in range(4):m.block(lambda u,v,h:V((.30+h,-.21+q*.14+u,-1.30+v)),-.055,.055,0,.30,-.02,.10,'cas2',.03)
m.lathe([(.36,0),(.40,.05),(.36,.10)],'luz',18,TR(0,0,-.90));m.build()
# ---- viltrumitas: los mismos guerreros de las batallas
for n,c in(('traje',(.9,.92,.95)),('gris',(.2,.22,.26)),('piel',(.7,.45,.33)),('pelo',(.04,.03,.03))):mat(n,c,.1,.4)
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','batalla3d','legendarias.py'),encoding='utf-8').read();exec(q[q.index('# ---- Guerrero'):q.index('# ---- Estrella de cristal')])
# ---- nave de desembarco: panza plana, cuatro motores que empujan hacia abajo y rampa
r=R(5);m=Mesh('na_v')
loft(m,[(-2.5,0,1.35,.75,.2,.35,.45,.6,.55),(-1.9,0,1.3,1.0,.3,.55,.65,.7,.8),(.9,0,1.3,1.0,.3,.55,.65,.7,.8),(1.8,0,1.2,.8,.25,.42,.5,.5,.62),(2.7,0,1.05,.42,.14,.16,.24,.22,.3)],r,S,.7,.7,.35,.08)
m.block(lambda u,v,h:V((1.62+u*.9,v,1.50+h-u*.28)),0,.75,-.34,.34,0,.10,'visor',.05)
for x in(-1.55,1.05):
    for y in(-1,1):
        M=TR(x,y*1.55,1.35);m.lathe([(.30,-.42),(.40,-.36),(.46,-.05),(.46,.25),(.36,.44),(.24,.44),(.2,.3),(0,.3)],'cas',22,M,{5:'dark',6:'dark'});m.lathe([(.30,-.42),(.22,-.30),(0,-.30)],'dark',18,M,{1:'luz'});m.lathe([(.475,-.02),(.475,.08)],'blue',22,M);m.block(lambda u,v,h:V((x+u,y*(.85+v),1.28+h)),-.18,.18,0,.4,0,.18,'cas2',.03);mark('e','na_v',(x,y*1.55,.92),.36)
for x in(-1.7,1.2):
    for y in(-1,1):m.tube((x,y*.62,.8),(x*1.06,y*.95,.06),.06,'cas2',8);m.lathe([(.2,0),(.2,.04),(.1,.1),(0,.1)],'cas2',12,TR(x*1.06,y*.95,0))
m.block(lambda u,v,h:V((-2.45-u,v,.92-u*.78+h)),0,1.12,-.5,.5,-.05,.03,'cas2',.03,5);fin(m,-2.5,-1.4,1.8,.75,.35,S,.10);m.build()
# ---- objetivos: plataforma hexagonal; lo alto queda detrás (+Y) para dejar sitio a quien la ocupa
def base(m):
    hexa(m,1.72,0,.14,'hormigon','hormigon2',.05)
    for i in range(6):a=i*math.pi/3+math.pi/6;p=V((1.52*math.cos(a),1.52*math.sin(a),0));m.lathe([(.12,.1),(.12,.24),(.07,.28),(0,.28)],'cas2',10,TR(*p),{1:'luz'})
r=R(41);m=Mesh('ob_man');base(m)
edif(m,r,-.95,.95,.62,1.5,.1,1.5,size=.5,k=.42);edif(m,r,-.55,.55,.78,1.42,1.5,2.7,size=.45,k=.4);edif(m,r,-.32,.32,.86,1.34,2.7,3.7,size=.4,k=.36);m.lathe([(.5,3.62),(.62,3.72),(.62,3.92),(.5,4.02),(0,4.02)],'cas',12,TR(0,1.1),{1:'win'})
for y in(-1,1):edif(m,r,y*1.12-.2,y*1.12+.2,.25,1.0,.1,1.9,size=.4,k=.36);m.tube((y*1.12,.62,1.9),(y*1.12,.62,2.5),.03,'dark',6);m.ball((y*1.12,.62,2.52),.05,'luz',8,6)
m.tube((0,1.1,4.0),(0,1.1,5.2),.035,'cas2',8,.015);m.lathe([(.05,0),(.34,.12),(.40,.24)],'cas2',18,TR(.28,1.1,4.05)@RY(.8));m.ball((0,1.1,5.22),.06,'luz',8,6);m.build()
r=R(42);m=Mesh('ob_esc');base(m);m.lathe([(.62,.1),(.70,.3),(.50,.55),(.42,1.1),(.52,1.3),(.30,1.42),(0,1.42)],'cas',20,TR(0,.95),{2:'cas2',3:'cas2',5:'luz'})
for i in range(3):
    a=math.pi/2+(i-1)*2.1;d=V((math.cos(a),math.sin(a),0));pts=[V((0,.95,0))+d*k+V((0,0,z)) for k,z in((.62,.2),(.95,1.0),(.92,2.0),(.45,2.75))];flesh(m,curva(pts,5),[.13-.05*j/15 for j in range(16)],'cas',10,.8);m.ball(pts[-1],.10,'luz',10,7)
    m.tube(V((0,.95,.3))+d*.55,V((0,.95,.95))+d*.93,.04,'dark',7)
m.build();m=Mesh('ob_nuc');m.ball((0,0,0),.30,'luz',20,12)
for k in range(2):m.torus(.52+k*.13,.035,'cas',RX(.6+k*1.3)@RY(k*.7),40,7)
m.build()
r=R(43);m=Mesh('ob_bat');base(m);m.lathe([(.78,.1),(.86,.35),(.74,.62),(.74,.75),(.6,.82),(0,.82)],'hormigon',18,TR(0,.72),{1:'blue',4:'cas2'})
for y in(-1,1):edif(m,r,y*1.15-.22,y*1.15+.22,.1,.8,.1,.75,size=.4,k=.34)
m.build();m=Mesh('ob_bac');loft(m,[(-.75,0,.45,.3,.1,.2,.25,.22,.24),(-.45,0,.45,.52,.14,.3,.35,.4,.42),(.35,0,.45,.45,.14,.26,.3,.34,.36),(.62,0,.45,.3,.1,.14,.2,.2,.24)],r,S,.36,.44,.4,.03);m.lathe([(.5,-.02),(.52,.08),(.4,.14)],'cas2',20)
for y in(-1,1):m.tube((.4,y*.2,.48),(2.3,y*.2,.48),.085,'dark',12,.07);m.tube((.5,y*.2,.48),(1.15,y*.2,.48),.13,'cas',12,.11);m.tube((2.12,y*.2,.48),(2.4,y*.2,.48),.115,'cas2',12);mark('g','ob_bac',(2.42,y*.2,.48));m.block(lambda u,v,h:V((1.2+u,y*.2+v,.58+h)),0,.5,-.02,.02,0,.03,'luz',.008)
m.build()
# ---- edificios (0-5), ruinas (0-1), muros, piedras, cristal y árbol
for i,(w,d,h) in enumerate(((.62,.6,1.9),(.8,.55,1.3),(.5,.5,2.7),(.75,.75,3.6),(.6,.7,4.8),(.9,.8,2.3))):
    r=R(60+i);m=Mesh(f'ed_{i}');edif(m,r,-w,w,-d,d,0,h*.62,size=.6,k=.5);edif(m,r,-w*.72,w*.72,-d*.72,d*.72,h*.62,h,size=.5,k=.46)
    if i%2:edif(m,r,w*.6,w*1.25,-d*.5,d*.5,0,h*.4,size=.5,k=.42)
    if h>2.5:ant(m,(0,0,h),h*.2,E_)
    else:m.lathe([(.16,h),(.16,h+.16),(.1,h+.2),(0,h+.2)],'cas2',12,TR(w*.3,0))
    m.build()
for i in range(2):
    r=R(80+i);m=Mesh(f'ru_{i}')
    for a,L in((0,1.1),(math.pi/2,.8)):
        x=-L
        while x<L:
            w=r.uniform(.14,.26);h=max(.12,r.uniform(.25,1.15)*(1-.5*abs(x)/L));m.block(lambda u,v,q,a=a:RZ(a)@V((u,-.55+v,q)),x,x+w*.98,-.07,.07,0,h,r.choice(['hormigon','hormigon','hormigon2']),.02)
            if r.random()<.3:m.tube(RZ(a)@V((x+w/2,-.55,h)),RZ(a)@V((x+w/2+r.uniform(-.1,.1),-.5,h+r.uniform(.1,.3))),.012,'dark',5)
            x+=w
    for _ in range(12):p=V((r.uniform(-.8,.8),r.uniform(-.7,.6),.03));s=r.uniform(.05,.14);M=TR(*p)@Matrix.Rotation(r.uniform(0,3),4,V((r.random(),r.random(),1)));m.block(lambda u,v,q:M@V((u,v,q)),-s,s,-s*.7,s*.7,-s*.4,s*.5,'hormigon2',.015)
    m.build()
m=Mesh('mu_r')
for i in range(3):
    x=(i-1)*.62;P=lambda u,v,h:V((x+u,v*(1-h*.55),h));m.block(P,-.29,.29,-.2,.2,0,.42,'hormigon',.04);m.block(lambda u,v,h:V((x+u,-.17-h+v*0,.12+v)),-.2,.2,0,.07,0,.03,'blue',.008)
m.build()
def piedra(nom,sd,s,ma='roca'):
    m=Mesh(nom);bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=4,radius=1);o=V((sd*7.3,sd*3.1,sd))
    for v in bm.verts:
        d=v.co.normalized();c=noise.voronoi(d*1.3+o)[0];k=.62+.55*(c[1]-c[0])+.16*noise.noise(d*3.2+o)+.06*noise.noise(d*8+o);v.co=V((d.x*k*s[0],d.y*k*s[1],max(-.12,d.z*k*s[2])))
    for f in bm.faces:m.face([v.co.copy() for v in f.verts],ma)
    bm.free();m.build(ang=38)
piedra('ro_0',1,(.8,.65,.75));piedra('ro_1',2,(.6,.8,1.1));piedra('ro_2',3,(1.0,.7,.5));piedra('ro_3',5,(.55,.55,1.7))
r=R(90);m=Mesh('cr_i')
for i in range(8):
    a=r.uniform(0,6.28);t=r.uniform(.05,.5);h=r.uniform(.5,1.5)*(1.2-t);shard(m,(math.cos(a)*t*.7,math.sin(a)*t*.7,-.1),(math.cos(a)*t*1.7,math.sin(a)*t*1.7,h),.09+h*.09,'roca',.6,6,a)
m.build(ang=20)
for i in range(2):
    r=R(95+i);m=Mesh(f'ar_b{i}');H=1.7+i*.5;miembro(m,[(0,0,-.05),(.03,.02,H*.5),(0,0,H*.95)],[.085,.06,.015],'tela',9,5)
    for k in range(7):
        z=H*(.24+.11*k);w=(.62-.075*k)*(1+.1*r.random());n=13
        for j in range(n):
            a=j/n*6.283+k*.7;w2=w*r.uniform(.8,1.12);d=V((math.cos(a),math.sin(a),0));e=V((-d.y,d.x,0));t=V((0,0,z+.24));p=d*w2+V((0,0,z-.16*w2-.05));q=d*w2*.55+V((0,0,z+.09));m.face([t,q-e*.13,p,q+e*.13],'hoja');m.face([t,q+e*.13,p,q-e*.13],'hoja')
    m.build(ang=70)
export()
