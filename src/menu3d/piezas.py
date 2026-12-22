# Piezas de la megaestructura. blender -b --factory-startup -P src/piezas.py -- piezas.glb
# Cada módulo ocupa 1×1 en planta y crece hacia +Z hasta 1: la escena los estira, gira y repite miles de veces.
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'taller.py'),encoding='utf-8').read())
def auto(fn):
    def g(s,P,u0,u1,v0,v1,*a,**k):
        n=len(s.f);fn(s,P,u0,u1,v0,v1,*a,**k);u,v=(u0+u1)/2,(v0+v1)/2;o=P(u,v,0);e=1e-3
        if (P(u+e,v,0)-o).cross(P(u,v+e,0)-o).dot(P(u,v,e)-o)<0:
            for i in range(n,len(s.f)):s.f[i]=s.f[i][::-1];s.uv[i]=s.uv[i][::-1] if s.uv[i] else None
    return g
LOD=0;PRE='k_';_b,_t,_l=Mesh.block,Mesh.tube,Mesh.lathe
def ligero(s,P,u0,u1,v0,v1,h0,h1,m,*a,**k):   # sin biseles ni base: para lo lejano y equipos modestos
    if not LOD:return _b(s,P,u0,u1,v0,v1,h0,h1,m,*a,**k)
    if min(u1-u0,v1-v0)<.03:return
    s.face([P(u0,v0,h1),P(u1,v0,h1),P(u1,v1,h1),P(u0,v1,h1)],m);s.face([P(u0,v0,h0),P(u1,v0,h0),P(u1,v0,h1),P(u0,v0,h1)],m);s.face([P(u0,v1,h1),P(u1,v1,h1),P(u1,v1,h0),P(u0,v1,h0)],m);s.face([P(u0,v1,h0),P(u0,v0,h0),P(u0,v0,h1),P(u0,v1,h1)],m);s.face([P(u1,v0,h0),P(u1,v1,h0),P(u1,v1,h1),P(u1,v0,h1)],m)
Mesh.block=ligero
Mesh.tube=lambda s,a,b,r,m,n=10,r2=None,cap=True:_t(s,a,b,r,m,min(n,3 if r<.012 else 4) if LOD else n,r2,cap and not LOD)
Mesh.lathe=lambda s,prof,m,n=32,M=None,mats=None:_l(s,prof if not LOD or len(prof)>4 else [prof[0],prof[2]],m,8 if LOD else n,M,mats)
Mesh.block=auto(Mesh.block);Mesh.quad=auto(Mesh.quad)
mat('casco',(.30,.32,.34),.4,.6);mat('luz',(.02,.02,.02),.1,.3,(1,.8,.5))
ao_dist=lambda n:.42
F=lambda u,v,h:V((u,v,h))
def lado(ax,s):   # cara lateral del módulo: u a lo ancho, v en altura, h hacia fuera
    return (lambda u,v,h:V((s*(.5+h),u,v))) if ax==0 else (lambda u,v,h:V((u,s*(.5+h),v)))
def parte(x0,x1,y0,y1,d,r,mn=.16,bias=.5):
    w,h=x1-x0,y1-y0
    if d==0 or max(w,h)<mn*1.6 or (d<3 and r.random()<.16):return [(x0,x1,y0,y1)]
    f=r.uniform(.3,.7)
    if w>h*(1.25 if r.random()<bias else .8):c=x0+w*f;return parte(x0,c,y0,y1,d-1,r,mn,bias)+parte(c,x1,y0,y1,d-1,r,mn,bias)
    c=y0+h*f;return parte(x0,x1,y0,c,d-1,r,mn,bias)+parte(x0,x1,c,y1,d-1,r,mn,bias)
def base(m,r,h=.55,g=.0):
    m.block(F,-.5+g,.5-g,-.5+g,.5-g,-.6,h,'casco',.012)
    for ax in(0,1):
        for s in(-1,1):
            P=lado(ax,s)
            for a,b,c,d in parte(-.46,.46,-.4,h-.04,3,r,.2):
                if r.random()<.62:m.block(P,a+.012,b-.012,c+.012,d-.012,-.02,r.choice((.012,.02,.035,.05)),'casco',.008)
def tapa(m,r,h,d,mn,lo,hi,gap=.008,p=.86):
    for a,b,c,e in parte(-.48,.48,-.48,.48,d,r,mn):
        if r.random()>p:continue
        z=h+r.uniform(lo,hi);m.block(F,a+gap,b-gap,c+gap,e-gap,h-.02,z,'casco',.01)
        if min(b-a,e-c)>.17 and r.random()<.6:
            q=r.uniform(.03,.05);m.block(F,a+q,b-q,c+q,e-q,z-.01,z+r.uniform(.015,.06),'casco',.008)
def tubo(m,p,r,n=8):
    for a,b in zip(p,p[1:]):m.tube(a,b,r,'casco',n,cap=True)
N=0
def fin(m,nm):m.build();print('pieza',nm)
R=lambda s:random.Random(s)
#<kit>
# bloques de distinta densidad
for i,(h,d,mn,lo,hi) in enumerate([(.62,3,.26,.03,.30),(.55,5,.13,.02,.36),(.70,4,.18,.02,.22),(.50,5,.12,.04,.46)]):
    r=R(10+i);m=Mesh(PRE+str(i));base(m,r,h);tapa(m,r,h,d,mn,lo,hi);fin(m,'bloque')
# canales largos
r=R(20);m=Mesh(PRE+'4');base(m,r,.5);x=-.48
while x<.44:
    w=r.uniform(.05,.15);w=min(w,.48-x);z=r.uniform(.56,.95);y=-.48
    while y<.40:
        l=min(r.uniform(.2,.7),.48-y);m.block(F,x+.006,x+w-.006,y+.006,y+l-.006,.48,z+r.uniform(-.05,.05),'casco',.01);y+=l
    x+=w
fin(m,'canales')
# conductos
r=R(21);m=Mesh(PRE+'5');base(m,r,.46);tapa(m,r,.46,3,.24,.01,.10)
for j in range(7):
    x=-.42+j*.14;q=r.uniform(.022,.052);z=.60+r.uniform(0,.16);y0,y1=r.uniform(-.48,-.2),r.uniform(.1,.48);tubo(m,[(x,y0,.45),(x,y0,z),(x,y1,z),(x,y1,.45)],q);
    for k in range(4):y=y0+(y1-y0)*(k+.5)/4;m.block(F,x-q*1.35,x+q*1.35,y-.018,y+.018,.45,z+q*1.3,'casco',.006)
fin(m,'conductos')
# depósitos
r=R(22);m=Mesh(PRE+'6');base(m,r,.42);tapa(m,r,.42,3,.22,.01,.06)
for x,y,q,z in((-.24,-.22,.20,.92),(.24,-.24,.17,.76),(.22,.22,.22,.84),(-.24,.26,.15,.98)):
    M=Matrix.Translation(V((x,y,0)));m.lathe([(q,.40),(q,z-.08),(q*.82,z-.02),(q*.5,z),(0,z)],'casco',18,M)
    for k in range(4):zz=.48+k*(z-.56)/4;m.lathe([(q,zz),(q+.018,zz+.006),(q+.018,zz+.026),(q,zz+.032)],'casco',18,M)
fin(m,'depósitos')
# torre escalonada con aletas
r=R(23);m=Mesh(PRE+'7');base(m,r,.18);b=.44;z=.18
for k in range(5):
    h=.10+.10*r.random();m.block(F,-b,b,-b*.86,b*.86,z-.02,z+h,'casco',.012)
    for s in(-1,1):
        for j in range(6):x=-b*.82+b*1.64*j/5;m.block(F,x-.012,x+.012,min(s*b*.86,s*b*.99),max(s*b*.86,s*b*.99),z+.01,z+h-.01,'casco',.004)
    z+=h;b*=r.uniform(.70,.90)
m.tube((0,0,z-.02),(0,0,1.0),.014,'casco',6);m.tube((.08,.05,z-.02),(.08,.05,.93),.008,'casco',5);fin(m,'torre')
# costillas
r=R(24);m=Mesh(PRE+'8');base(m,r,.44)
for j in range(9):
    x=-.44+j*.11;m.block(F,x-.02,x+.02,-.47,.47,.43,.72+.24*math.sin(j*.9+.4)**2,'casco',.008)
for y in(-.3,0,.3):m.block(F,-.47,.47,y-.03,y+.03,.43,.62,'casco',.008)
fin(m,'costillas')
# celosía: armazón a medio construir
r=R(25);m=Mesh(PRE+'9');n=3;q=.011
for i in range(n+1):
    for j in range(n+1):
        x,y=-.47+.94*i/n,-.47+.94*j/n;top=r.uniform(.55,1.0) if r.random()<.8 else .3;m.tube((x,y,-.5),(x,y,top),q,'casco',5)
        for k in range(5):
            z=-.3+k*.25
            if z<top:
                if i<n:m.tube((x,y,z),(x+.94/n,y,z),q*.7,'casco',4,cap=False)
                if j<n:m.tube((x,y,z),(x,y+.94/n,z),q*.7,'casco',4,cap=False)
                if i<n and r.random()<.4:m.tube((x,y,z),(x+.94/n,y,min(top,z+.25)),q*.5,'casco',4,cap=False)
                if i<n and j<n and r.random()<.30:m.block(F,x+.01,x+.30,y+.01,y+.30,z-.01,z+.02,'casco',.004)
fin(m,'celosía')
# losa lisa enmarcada para los símbolos
r=R(26);m=Mesh('losa' if not LOD else 'losal');m.block(F,-.5,.5,-.5,.5,-.6,.42,'casco',.012);m.block(F,-.47,.47,-.47,.47,.41,.46,'casco',.02)
for a,b,c,d in((-.5,.5,.44,.5),(-.5,.5,-.5,-.44),(-.5,-.44,-.43,.43),(.44,.5,-.43,.43)):m.block(F,a+.004,b-.004,c+.004,d-.004,.40,.56,'casco',.014)
for x in(-.47,.47):
    for y in(-.47,.47):m.block(F,x-.045,x+.045,y-.045,y+.045,.40,.66,'casco',.014)
fin(m,'losa')
#</kit>
if not LOD:
    LOD=1;PRE='l_';exec(open(os.path.abspath(__file__),encoding='utf-8').read().split('#<kit>\n')[1].split('#</kit>')[0]);LOD=0;PRE='k_'
# viga de celosía a lo largo de Y, para puentes y brazos
m=Mesh('viga');m.truss((0,-.5,0),(0,.5,0),.09,'casco',step=.0625,r=.009,n=5,rb=.005)
for i in range(9):y=-.5+i*.125;m.block(F,-.055,.055,y-.008,y+.008,-.055,.055,'casco',.004)
m.build()
# obrero: seis patas, cuerpo, brazo con soplete
r=R(30);m=Mesh('obrero');m.block(F,-.30,.30,-.5,.5,.30,.52,'casco',.04);m.block(F,-.20,.20,-.36,.30,.50,.66,'casco',.03);m.block(F,-.12,.12,.2,.46,.5,.74,'casco',.03)
for s in(-1,1):
    for y in(-.40,0,.40):
        q=[(s*.28,y,.42),(s*.56,y*1.15,.70),(s*.82,y*1.35,.0)]
        for a,b,w in zip(q,q[1:],(.05,.035)):m.tube(a,b,w,'casco',7,w*.6)
        m.ball(q[1],.06,'casco',8,6);m.block(F,q[2][0]-.07,q[2][0]+.07,q[2][1]-.07,q[2][1]+.07,-.02,.03,'casco',.01)
for x in(-.16,.16):m.ball((x,.47,.62),.035,'luz',8,6)
m.block(F,-.24,-.16,-.505,-.49,.36,.42,'luz',.002);m.block(F,.16,.24,-.505,-.49,.36,.42,'luz',.002);m.build()
m=Mesh('brazo');q=[(0,0,0),(0,.34,.42),(0,.92,.30),(0,1.12,-.06)]
for a,b,w in zip(q,q[1:],(.05,.04,.022)):m.tube(a,b,w,'casco',7,w*.7)
for p in q[1:3]:m.ball(p,.062,'casco',8,6)
m.build()
# nave exploradora (mira a +Y): cabina, anillo de sensores, foco y dos motores
ao_dist=lambda n:.3
m=Mesh('nave');M=Matrix.Rotation(-math.pi/2,4,'X')
m.lathe([(0,-.62),(.07,-.62),(.13,-.52),(.15,-.30),(.15,.10),(.12,.34),(.07,.56),(.025,.66),(0,.67)],'hull',20,M);m.lathe([(.152,-.10),(.175,-.08),(.175,.02),(.152,.04)],'hull2',20,M);m.torus(.30,.018,'hull2',Matrix.Translation(V((0,-.12,0)))@Matrix.Rotation(math.pi/2,4,'X'),36,8)
for i in range(3):a=i*2.0944+1.5708;m.tube((.14*math.cos(a),-.12,.14*math.sin(a)),(.30*math.cos(a),-.12,.30*math.sin(a)),.014,'hull2',6)
for s in(-1,1):
    m.block(lambda u,v,h,s=s:V((s*(.13+u),-.50+v-u*.35,h)),0,.34,0,.24,-.012,.012,'hull',.008);m.tube((s*.44,-.72,0),(s*.44,-.28,0),.055,'hull2',12,.045);m.tube((s*.44,-.725,0),(s*.44,-.74,0),.044,'cyan',12);m.ball((s*.44,-.27,0),.045,'hull',10,6)
m.block(F,-.055,.055,.22,.42,.07,.128,'visor',.02);m.block(F,-.012,.012,-.52,-.30,.12,.30,'orange',.006);m.tube((0,.30,-.10),(0,.40,-.15),.04,'hull2',10);m.ball((0,.41,-.155),.03,'win',10,6)
for x in(-.09,.09):
    for k in range(5):m.quad(lambda u,v,h,x=x:V((x+u,v,.132)),-.012,.012,-.32+k*.09,-.29+k*.09,0,'win')
m.build()
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_yup=True,export_apply=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_texcoords=False,export_lights=False,export_cameras=False)
