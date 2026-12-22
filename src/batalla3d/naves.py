# Naves comunes de las batallas 3D (humanos, Kessari, civiles, monstruos y crisis). Las demás especies están en especies.py.
# blender -b --factory-startup -P naves.py -- salida.glb   (lo llama construir.sh modelo)
import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'taller.py'),encoding='utf-8').read())
# ---- Defensores: cuña larga y torre
r=R(3);m=Mesh('a_bb');t='a_bb'
loft(m,[sec(-6.4,1.35,.85,.75),sec(-5,1.75,1.05,.95),sec(-1.2,1.9,1.1,1.0),sec(2.6,1.35,.85,.8),sec(5.6,.75,.5,.5),sec(7.4,.3,.24,.26,e=.06)],r,A,1.0)
loft(m,[sec(-5.4,.8,.5,.1,z=1.02,e=.1),sec(-4.6,.95,.62,.1,z=1.05),sec(-1.6,.85,.55,.1,z=1.05),sec(.4,.4,.2,.1,z=1.0,e=.05)],r,A,.7,.9,.3,.4)
loft(m,[sec(-4.9,.42,.62,.1,z=1.6),sec(-3.3,.5,.75,.1,z=1.6),sec(-2.7,.4,.3,.1,z=1.6)],r,A,.45,.75,.1,.7)
P_=lambda u,v,h:V((-3.9+u,v,2.3+h));m.block(P_,-.35,.45,-.75,.75,0,.22,'hull',.06);m.quad(lambda u,v,h:V((-3.45+h,u,2.35+v)),-.66,.66,.02,.1,.005,'win')
for y in(-.5,.5):ant(m,(-4.0,y,2.5),.8,A)
for f in(False,True):
    loft(m,[sec(-5.6,.42,.42,.42,y=2.35),sec(-4.6,.55,.55,.55,y=2.45),sec(-1.4,.5,.5,.5,y=2.35),sec(.2,.2,.2,.2,y=2.05)],r,A,.7,.9,flip=f)
    y=-1 if f else 1;engine(m,t,-5.6,y*2.35,0,.36,A)
    for x in(-3.6,-2.0):turret(m,t,(x,y*2.4,.55),.8,A)
    turret(m,t,(.6,y*.85,.98),.9,A);turret(m,t,(-.8,y*1.0,-.98),.9,A,-1)
for x,s in((1.4,1.25),(3.0,1.05)):turret(m,t,(x,0,1.02 if x<2 else .8),s,A,nb=3)
for y,z in((-.72,.3),(.72,.3),(-.45,-.38),(.45,-.38)):engine(m,t,-6.4,y,z,.4 if z>0 else .32,A)
m.block(lambda u,v,h:V((u,-(h-.06),v)),-4.5,-1.2,-2.0,-.9,0,.12,'hull2',.05);m.ball((-1.2,0,-1.9),.06,'cyan',8,6);m.build(ang=30)
r=R(8);m=Mesh('a_cr');t='a_cr'
loft(m,[sec(-3.6,.85,.55,.5),sec(-2.6,1.05,.65,.6),sec(.4,.95,.6,.55),sec(2.6,.5,.38,.35),sec(4.4,.16,.14,.14,e=.04)],r,A,.75,.85)
loft(m,[sec(-3.0,.45,.45,.1,z=.6),sec(-1.4,.5,.5,.1,z=.62),sec(-.4,.25,.15,.1,z=.6)],r,A,.45,.7,.15,.6)
for f in(False,True):
    y=-1 if f else 1;loft(m,[sec(-3.4,.25,.24,.24,y=1.5),sec(-2.6,.3,.3,.3,y=1.55),sec(-.8,.22,.22,.22,y=1.4),sec(-.1,.08,.08,.08,y=1.2,e=.03)],r,A,.5,.7,flip=f);engine(m,t,-3.4,y*1.5,0,.24,A,.8);turret(m,t,(-1.7,y*1.52,.3),.6,A);turret(m,t,(-.4,y*.5,-.55),.6,A,-1);engine(m,t,-3.6,y*.42,.05,.33,A,.9)
for x in(.4,1.7):turret(m,t,(x,0,.6 if x<1 else .48),.8,A)
ant(m,(-2.4,0,1.1),.6,A);m.build(ang=30)
r=R(12);m=Mesh('a_fr');t='a_fr'
loft(m,[sec(-1.8,.4,.3,.28),sec(-1.1,.5,.36,.32),sec(.5,.38,.28,.25),sec(2.1,.09,.08,.08,e=.03)],r,A,.55,.7)
for y in(-1,1):
    P=lambda u,v,h,y=y:V((-1.5+u-v*.45,y*(.45+v) ,(h-.03)*y));m.block(P,0,1.1,0,.75,0,.06,'hull',.02,top='blue');engine(m,t,-1.8,y*.2,.02,.17,A,.55)
turret(m,t,(.1,0,.3),.5,A);turret(m,t,(-.3,0,-.29),.45,A,-1);loft(m,[sec(-1.4,.2,.22,.05,z=.33),sec(-.5,.16,.14,.05,z=.33)],r,A,.35,.55,.1,.8);m.build(ang=30)
m=Mesh('a_ft');S=A;r=R(1);loft(m,[sec(-.35,.09,.08,.07,e=.02),sec(.0,.1,.1,.07,e=.02),sec(.5,.02,.02,.02,e=.01)],r,S,2,.3,0,0)
for y in(-1,1):m.block(lambda u,v,h,y=y:V((-.32+u-v*.35,y*(.08+v),(h-.01)*y)),0,.36,0,.34,0,.025,'hull',.008,top='blue')
m.quad(lambda u,v,h:V((-.36-h,-u,v)),-.06,.06,-.04,.05,0,'cyan');m.build()
# ---- Invasores: garras adelantadas y aletas
r=R(21);m=Mesh('b_bb');t='b_bb'
loft(m,[sec(-6,1.0,.8,.7,e=.3),sec(-4.6,1.5,1.15,.9,e=.35),sec(-1.6,1.55,1.2,.9,e=.3),sec(.6,1.0,.7,.6,e=.2),sec(1.8,.45,.35,.35)],r,B,1.0)
loft(m,[sec(-5.2,.55,.7,.1,z=1.05),sec(-3.2,.7,.9,.1,z=1.15),sec(-1.6,.3,.3,.1,z=1.1)],r,B,.6,.85,.2,.5)
for f in(False,True):
    y=-1 if f else 1
    loft(m,[sec(-4.6,.35,.4,.4,y=1.6),sec(-3.0,.62,.6,.6,y=2.3),sec(-.2,.66,.62,.62,y=2.75),sec(3.0,.5,.5,.5,y=2.55),sec(5.6,.3,.34,.34,y=1.9),sec(7.4,.07,.1,.1,y=1.15,e=.04)],r,B,.8,.95,flip=f)
    fin(m,-3.0,-.2,.5,1.7,1.5,B,.14,y*2.75,1,-y*.45);fin(m,-2.6,-.4,-.5,1.3,1.2,B,.12,y*2.75,-1,y*.35)
    engine(m,t,-4.8,y*1.75,0,.34,B);engine(m,t,-6,y*.5,.25,.42,B);engine(m,t,-6,y*.42,-.42,.26,B,.8)
    for x in(.6,2.4):turret(m,t,(x,y*2.7,.62 if x<1 else .52),.85,B)
    turret(m,t,(-1.0,y*2.6,-.62),.85,B,-1);turret(m,t,(-1.0,y*.75,1.05),.95,B)
    m.tube((1.2,y*.4,0),(2.6,y*1.9,0),.12,'dark',8);m.tube((-.6,y*1.4,.2),(-.4,y*2.3,.2),.2,'hullb2',8)
fin(m,-5.4,-2.4,1.7,1.6,1.6,B,.18);fin(m,-4.8,-1.6,-.85,1.4,1.0,B,.16,0,-1)
m.lathe([(.5,1.7),(.62,1.8),(.62,2.0),(.45,2.1),(.4,1.9),(0,1.85)],'hullb2',20,Matrix.Rotation(math.pi/2,4,'Y'),{4:'redl'});m.ball((2.35,0,0),.3,'redl',16,10);mark('g',t,(2.7,0,0),3);m.build(ang=30)
r=R(27);m=Mesh('b_cr');t='b_cr'
loft(m,[sec(-3.2,.55,.5,.45,e=.18),sec(-2.2,.85,.7,.55,e=.2),sec(-.2,.75,.55,.5,e=.16),sec(1.4,.3,.25,.25)],r,B,.7,.85)
for f in(False,True):
    y=-1 if f else 1
    loft(m,[sec(-1.9,.22,.25,.25,y=.95),sec(-.4,.36,.34,.34,y=1.45),sec(1.8,.28,.28,.28,y=1.4),sec(4.0,.05,.07,.07,y=.75,e=.03)],r,B,.6,.8,flip=f)
    fin(m,-1.2,.4,.25,1.05,1.0,B,.09,y*1.45,1,-y*.6);engine(m,t,-3.2,y*.28,.05,.27,B,.85);turret(m,t,(.6,y*1.45,.34),.6,B);turret(m,t,(-.6,y*.4,-.52),.6,B,-1);m.tube((.2,y*.5,0),(.3,y*1.2,0),.1,'dark',7)
fin(m,-2.9,-1.2,.6,1.1,1.0,B,.11);turret(m,t,(-.2,0,.58),.75,B);m.ball((1.5,0,0),.2,'redl',14,9);m.build(ang=30)
r=R(33);m=Mesh('b_fr');t='b_fr'
loft(m,[sec(-1.6,.28,.26,.22),sec(-.9,.42,.36,.28),sec(.4,.26,.2,.2),sec(1.0,.08,.08,.08,e=.03)],r,B,.5,.7)
for f in(False,True):
    y=-1 if f else 1;loft(m,[sec(-1.2,.12,.12,.12,y=.4,e=.05),sec(.0,.17,.15,.15,y=.72,e=.05),sec(1.9,.03,.04,.04,y=.35,e=.02)],r,B,.45,.6,flip=f);engine(m,t,-1.6,y*.15,0,.15,B,.5);fin(m,-.9,.1,.1,.6,.6,B,.05,y*.72,1,-y*.7)
turret(m,t,(-.1,0,.28),.45,B);turret(m,t,(-.4,0,-.27),.4,B,-1);m.build(ang=30)
m=Mesh('b_ft');loft(m,[sec(-.3,.07,.08,.06,e=.02),sec(.0,.09,.1,.07,e=.02),sec(.22,.03,.03,.03,e=.01)],r,B,2,.3,0,0)
for y in(-1,1):
    m.block(lambda u,v,h,y=y:V((-.25+u+v*.55,y*(.07+v*.75),(h-.012)*y)),0,.26,0,.4,0,.028,'hullb',.008,top='red')
m.quad(lambda u,v,h:V((-.31-h,-u,v)),-.05,.05,-.04,.05,0,'redl');m.build()

# ---- Destructores: casco esbelto con cañón de proa
r=R(41);m=Mesh('a_de');t='a_de'
loft(m,[sec(-4.6,.95,.62,.55),sec(-3.3,1.2,.76,.68),sec(-.4,1.0,.66,.6),sec(2.6,.62,.46,.42),sec(4.4,.42,.34,.32)],r,A,.85,.9)
loft(m,[sec(-3.9,.5,.5,.1,z=.68),sec(-2.1,.6,.62,.1,z=.72),sec(-.8,.3,.2,.1,z=.68)],r,A,.5,.75,.15,.6)
for y in(-.24,.24):m.tube((3.6,y,0),(6.3,y,0),.13,'hull2',10);m.tube((5.9,y,0),(6.4,y,0),.18,'hull',10);m.tube((6.38,y,0),(6.42,y,0),.1,'cyan',10)
m.block(lambda u,v,h:V((u,v,h)),4.2,5.5,-.42,.42,-.16,.16,'hull2',.05);mark('g',t,(6.4,0,0),2)
for f in(False,True):
    y=-1 if f else 1;loft(m,[sec(-4.2,.28,.3,.3,y=1.75),sec(-3.0,.36,.38,.38,y=1.8),sec(-1.0,.26,.28,.28,y=1.6),sec(.2,.06,.07,.07,y=1.3,e=.03)],r,A,.55,.75,flip=f)
    engine(m,t,-4.2,y*1.75,0,.27,A,.85);engine(m,t,-4.6,y*.5,.02,.38,A);turret(m,t,(-2.2,y*1.75,.38),.68,A);turret(m,t,(-.6,y*.55,-.6),.68,A,-1)
for x,s in((.3,.95),(1.8,.8)):turret(m,t,(x,0,.66 if x<1 else .52),s,A)
ant(m,(-3.2,0,1.3),.7,A);m.build(ang=30)
r=R(44);m=Mesh('b_de');t='b_de'
loft(m,[sec(-4.4,.75,.62,.5,e=.22),sec(-3.0,1.1,.9,.7,e=.25),sec(-.4,1.0,.72,.6,e=.2),sec(1.6,.45,.35,.33,e=.14),sec(3.0,.14,.16,.16,e=.06)],r,B,.85,.9)
for f in(False,True):
    y=-1 if f else 1
    loft(m,[sec(-2.8,.28,.32,.32,y=1.2),sec(-1.0,.46,.44,.44,y=1.8),sec(1.6,.38,.38,.38,y=1.95),sec(3.8,.22,.24,.24,y=1.55),sec(5.6,.05,.07,.07,y=.8,e=.03)],r,B,.7,.85,flip=f)
    fin(m,-2.0,.1,.32,1.35,1.3,B,.11,y*1.85,1,-y*.5);fin(m,-1.7,0,-.32,.9,.9,B,.1,y*1.85,-1,y*.4)
    engine(m,t,-4.4,y*.38,.05,.33,B,.9);turret(m,t,(.9,y*1.92,.42),.7,B);turret(m,t,(2.5,y*1.8,.34),.55,B);turret(m,t,(-.8,y*.5,-.62),.7,B,-1);m.tube((.2,y*.7,0),(.4,y*1.6,0),.11,'dark',7)
fin(m,-4.0,-1.8,.85,1.4,1.3,B,.14);turret(m,t,(-.4,0,.74),.85,B);m.ball((2.0,0,.1),.24,'redl',14,9);m.build(ang=30)
# ---- Naves civiles y de tropas: bodegas a los lados de una quilla
r=R(52);m=Mesh('n_tr');t='n_tr'
loft(m,[sec(-3.4,.5,.45,.4),sec(-2.6,.62,.55,.5),sec(-1.9,.4,.36,.34)],r,A,.6,.7);loft(m,[sec(1.6,.42,.38,.36),sec(2.3,.55,.5,.42),sec(3.3,.24,.2,.24,e=.06)],r,A,.5,.65,.2,.6)
m.truss((-2.0,0,0),(1.8,0,0),.5,'hull2',.5,.05,6,.03)
for i in range(4):
    for y in(-1,1):
        P=lambda u,v,h,i=i,y=y:V((-1.75+i*.86+u,y*(.3+h),v*y));m.block(P,0,.76,-.42,.42,0,.72,'hull' if (i+(y>0))%2 else 'hull2',.05,2);m.block(P,.12,.64,-.3,.3,.7,.76,'blue' if i==1 else 'dark',.02)
for y in(-.3,.3):engine(m,t,-3.4,y,0,.26,A,.7)
turret(m,t,(2.0,0,.44),.4,A);m.build(ang=30)
# ---- Estación o base: anillo, torre y muelles armados
r=R(61);m=Mesh('n_st');t='n_st'
m.lathe([(0,-3.6),(.3,-3.5),(.5,-2.4),(1.1,-1.9),(1.5,-1.0),(1.5,-.5),(1.2,-.35),(1.2,.35),(1.5,.5),(1.5,1.2),(1.0,1.9),(.7,2.6),(.35,2.8),(.1,3.9),(0,3.9)],'hull',28,None,{1:'hull2',3:'hull2',6:'dark',7:'win',8:'dark',10:'hull2'})
for i in range(12):
    a=i*math.pi/6;M=Matrix.Rotation(a,4,'Z');P=lambda u,v,h,M=M:M@V((4.3+h,u,v))
    m.block(P,-1.04,1.04,-.5,.5,-.5,.25,'hull' if i%3 else 'hull2',.1);m.block(P,-.7,.7,-.26,.26,.2,.34,'blue' if i%3==0 else 'dark',.03)
    for k in range(-3,4):
        if r.random()<.7:m.quad(P,k*.24-.07,k*.24+.07,.32,.4,.256,'win')
    if i%3==0:m.truss(M@V((1.3,0,0)),M@V((3.9,0,0)),.44,'hull2',.45,.05,6,.03);turret(m,t,M@V((4.3,0,.5)),.95,A,1,a);turret(m,t,M@V((4.3,0,-.5)),.95,A,-1,-a)
for a in(.5,2.6,4.7):M=Matrix.Rotation(a,4,'Z');m.tube(M@V((1.4,0,1)),M@V((2.6,0,1.5)),.07,'dark',6);m.ball(M@V((2.6,0,1.5)),.1,'cyan',8,6)
m.build(ang=30)
# ---- Esfera acorazada
r=R(66);m=Mesh('n_or');t='n_or'
pr=[];q={}
for i in range(25):
    a=-math.pi/2+math.pi*i/24;k=1-.04*(i%4==0 and 0<i<24);pr.append((max(0,2.6*math.cos(a)*k),2.6*math.sin(a)*k));q[i]='hull2' if i%8>5 else 'hull'
q[11]=q[12]='dark';m.lathe(pr,'hull',48,None,q)
for i in range(70):
    d=V((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized()
    if abs(d.z)<.15:continue
    M=Matrix.Translation(d*2.52)@d.to_track_quat('Z','Y').to_matrix().to_4x4();w,h=r.uniform(.15,.42),r.uniform(.1,.3);m.block(lambda u,v,k,M=M:M@V((u,v,k)),-w,w,-h,h,0,r.uniform(.1,.22),r.choice(['hull','hull2','dark']),.03)
for i in range(26):
    a=i*2*math.pi/26;M=Matrix.Rotation(a,4,'Z');m.quad(lambda u,v,h,M=M:M@V((2.6,u,v)),-.09,.09,-.05,.05,0,'win')
M=Matrix.Rotation(math.pi/2-.5,4,'Y');m.lathe([(1.05,2.3),(1.1,2.62),(.95,2.66),(.5,2.35),(.2,2.25),(0,2.25)],'hull2',28,M,{3:'dark',4:'cyan'});mark('g',t,M@V((0,0,2.8)),3)
for i in range(6):a=i*1.05;mark('g',t,(2.4*math.cos(a),2.4*math.sin(a),.9*(-1)**i))
m.build(ang=30)
# ---- Leviatán: cuerpo vivo, aletas y tentáculos
mat('skin',(.10,.045,.13),.05,.42);mat('skin2',(.045,.02,.07),.05,.5);mat('bio',(.05,.01,.05),.1,.3,(.85,.36,1))
r=R(77);m=Mesh('m_le');t='m_le'
N=34;pts=[(-5+10.5*i/N,0,.35*math.sin(i*.28)) for i in range(N+1)];rad=[max(.12,1.75*math.sin(min(1,(i/N)*1.02+.03)*math.pi*.93)**.75) for i in range(N+1)]
flesh(m,pts,rad,'skin',22,.72,.06,'skin2')
for i in range(3,N-3,2):
    for y in(-1,1):p=V(pts[i]);k=rad[i];m.ball(p+V((0,y*k*.93,.18*k)),.10+.05*(i%4==1),'bio',7,5)
    p=V(pts[i]);k=rad[i];m.tube(p+V((0,0,k*.68)),p+V((-.55,0,k*.68+.5+.35*math.sin(i*.6)**2)),.13,'skin2',6,.01)
for y in(-1,1):
    for x0,l,w in((1.6,3.6,1.5),(-1.6,2.4,1.0)):
        # membrana con borde de salida ondulado entre varillas
        F0=V((x0+.8*w,y*1.05,0));T=V((x0-.75*l,y*(1.1+l),.7));B0=V((x0-w,y*.95,0));tr=[T,V((x0-.72*l,y*(1.0+l*.66),.42)),V((x0-.98*l,y*(1.0+l*.52),.30)),V((x0-.62*l,y*(1.0+l*.32),.16)),V((x0-.74*l-.2*w,y*(1.0+l*.16),.06)),B0]
        for h,o in((.05,1),(-.05,-1)):
            for i in range(5):
                f=[q+V((0,0,h)) for q in(F0,tr[i],tr[i+1])];m.face(f if (y>0)==(o>0) else f[::-1],'skin2')
        m.tube(F0,T,.17,'skin',8,.02)
        for q in(tr[2],tr[4]):m.tube(F0,q,.08,'skin',6,.02);m.ball(q,.06,'bio',6,5)
        m.ball(T,.10,'bio',7,5)
for i in range(9):
    a=i*.698;L=r.uniform(3.2,5.4);p0=V((-4.7,math.cos(a)*.42,math.sin(a)*.3));ph=r.uniform(0,6);T_=[p0+V((-L*k/12,math.cos(a)*(.16*k)+math.sin(ph+k*.6)*.05*k,math.sin(a)*(.13*k)+math.cos(ph+k*.5)*.05*k)) for k in range(13)];flesh(m,T_,[.17*(1-k/13)+.015 for k in range(13)],'skin2' if i%2 else 'skin',7,1);m.ball(T_[-1],.07,'bio',6,5)
for a in range(8):
    c,s=math.cos(a*.785),math.sin(a*.785);m.tube((5.2,c*.5,s*.36+.1),(6.7,c*.22,s*.16+.1),.13,'skin2',7,.015)
m.ball((5.35,0,.1),(.25,.4,.3),'bio',14,9);mark('g',t,(6.2,0,.1),3)
for y in(-1,1):m.ball((4.3,y*.95,.42),.16,'bio',10,7);mark('g',t,(4.4,y,.4))
m.build(ang=50)
# ---- Crisis: fragmentos oscuros y núcleo violeta
mat('void',(.035,.03,.05),.85,.28);mat('void2',(.10,.085,.14),.7,.4);mat('vio',(.05,.01,.03),.1,.3,(1,.16,.36))
r=R(88);m=Mesh('c_va');t='c_va'
shard(m,(-3.6,0,0),(5.2,0,0),1.0,'void',.36,6);shard(m,(-3.0,0,.35),(2.4,0,.8),.42,'void2',.4,5)
for y in(-1,1):
    shard(m,(-3.4,y*1.0,-.1),(3.9,y*2.3,-.25),.5,'void',.4,5,.3);shard(m,(-3.8,y*.7,.5),(.8,y*1.9,1.5),.32,'void2',.4,5);shard(m,(-3.0,y*.8,-.5),(1.6,y*1.4,-1.5),.34,'void',.4,5)
    m.tube((-2.2,y*.62,0),(2.2,y*.72,0),.05,'vio',6);mark('g',t,(3.9,y*2.3,-.25));m.tube((-1.2,y*.6,0),(-.8,y*1.5,-.1),.07,'vio',6)
    mark('e',t,(-3.6,y*.8,0),.4)
m.ball((.6,0,.62),(.55,.3,.22),'vio',14,9);mark('g',t,(5.2,0,0),2);mark('g',t,(.6,0,.8));m.build(ang=20)
r=R(93);m=Mesh('c_nx');t='c_nx'
m.ball((0,0,0),1.7,'vio',30,18)
for i in range(46):
    z=1-2*(i+.5)/46;a=i*2.39996;q=math.sqrt(1-z*z);d=V((q*math.cos(a),q*math.sin(a),z));L=r.uniform(3.2,4.6)*(1.75 if i%9==0 else 1);shard(m,d*1.45,d*L,r.uniform(.42,.75),'void' if i%3 else 'void2',.42,5,i);
    if i%9==0:mark('g',t,d*L,2)
for R1,rot in((6.2,(.35,.2)),(7.6,(-.5,.45))):
    M=Matrix.Rotation(rot[0],4,'X')@Matrix.Rotation(rot[1],4,'Y')
    for i in range(22):
        a=i*2*math.pi/22;p=lambda b,rr,z=0:M@V((rr*math.cos(b),rr*math.sin(b),z));shard(m,p(a-.16,R1),p(a+.15,R1),.42 if i%3 else .62,'void' if i%2 else 'void2',.5,5)
        if i%2==0:m.ball(p(a+.143,R1+.02),.09,'vio',7,5)
m.build(ang=20)
export()
