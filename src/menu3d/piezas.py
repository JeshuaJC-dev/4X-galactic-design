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
Mesh.lathe=lambda s,prof,m,n=32,M=None,mats=None:_l(s,prof if not LOD or len(prof)>4 else [prof[0],prof[2]],m,(16 if prof[0][0]>.3 else 7) if LOD else n,M,mats)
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
def pl(m,P,u0,u1,v0,v1,h0,h1):   # caja sin biseles ni base, para lo pequeño y repetido
    m.quad(P,u0,u1,v0,v1,h1,'casco')
    for q,d in(([(u0,v0,h0),(u1,v0,h0),(u1,v0,h1),(u0,v0,h1)],(0,-1,0)),([(u0,v1,h0),(u1,v1,h0),(u1,v1,h1),(u0,v1,h1)],(0,1,0)),([(u0,v0,h0),(u0,v1,h0),(u0,v1,h1),(u0,v0,h1)],(-1,0,0)),([(u1,v0,h0),(u1,v1,h0),(u1,v1,h1),(u1,v0,h1)],(1,0,0))):cara(m,q,d)
def cara(m,q,d):   # polígono orientado hacia d
    q=[V(p) for p in q];n=(q[1]-q[0]).cross(q[2]-q[0]);m.face(q if n.dot(V(d))>0 else q[::-1],'casco')
def arco(m,x0,x1,y0,y1,h0,h1,b=.03,n=8):   # hueco profundo acabado en medio punto, abierto en una placa a la altura h1
    if LOD:n=4
    a0,a1=x0+b,x1-b;R=(a1-a0)/2;cx=(a0+a1)/2;ys=y1-b-R;A=[(a0,y0)]+[(cx-R*math.cos(math.pi*i/n),ys+R*math.sin(math.pi*i/n)) for i in range(n+1)]+[(a1,y0)]
    cara(m,[(x0,y0,h1),(a0,y0,h1),(a0,ys,h1),(x0,ys,h1)],(0,0,1));cara(m,[(a1,y0,h1),(x1,y0,h1),(x1,ys,h1),(a1,ys,h1)],(0,0,1))
    for (xa,ya),(xb,yb) in zip(A[1:-2],A[2:-1]):cara(m,[(xa,ya,h1),(xb,yb,h1),(xb,y1,h1),(xa,y1,h1)],(0,0,1))
    cara(m,[(x0,ys,h1),(a0,ys,h1),(a0,y1,h1),(x0,y1,h1)],(0,0,1));cara(m,[(a1,ys,h1),(x1,ys,h1),(x1,y1,h1),(a1,y1,h1)],(0,0,1))
    for (xa,ya),(xb,yb) in zip(A[:-1],A[1:]):cara(m,[(xa,ya,h0),(xb,yb,h0),(xb,yb,h1),(xa,ya,h1)],(cx-(xa+xb)/2,min(ys,(y0+ys)/2)-(ya+yb)/2 if ya>=ys-1e-6 and yb>=ys-1e-6 else 0,0))
    m.quad(F,a0,a1,y0,ys+R,h0,'casco')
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
# batería de depósitos esbeltos, con pasarela y colectores
r=R(22);m=Mesh(PRE+'6');base(m,r,.34);tapa(m,r,.34,4,.16,.01,.06)
for i in range(4):
    for j in range(3):
        if r.random()<.12:continue
        x,y=-.36+i*.24,-.31+j*.31;q=r.uniform(.070,.098);z=r.uniform(.66,.98);M=Matrix.Translation(V((x,y,0)));m.lathe([(q*1.12,.32),(q*1.12,.37),(q,.385),(q,z-.05),(q*.72,z-.012),(0,z)] if not LOD else [(q,.32),(q*.95,z),(0,z)],'casco',12,M)
        if not LOD:
            for k in range(2):zz=.46+k*(z-.54)*.6;m.lathe([(q,zz),(q+.012,zz+.004),(q+.012,zz+.018),(q,zz+.022)],'casco',12,M)
for j in range(2):y=-.155+j*.31;pl(m,F,-.47,.47,y-.022,y+.022,.60,.622);m.tube((-.48,y,.50),(.48,y,.50),.020,'casco',6);m.tube((-.48,y+.045,.44),(.48,y+.045,.44),.012,'casco',5)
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
# galerías: siete plantas con columnas, forjados y torres de escaleras; dan la medida del resto
r=R(27);m=Mesh(PRE+'10');base(m,r,.40);n=7;H=.94/n;tx=r.choice((-.30,.24))
for f in range(n):
    y=-.47+f*H;d=.70+r.choice((0,0,.06,.14,-.08));x=-.47;pl(m,F,-.48,.48,y,y+.020,.38,d+.03)
    c=0
    while x<.45:
        w=r.choice((.085,.105,.13));e=min(x+w,.47)
        if not(tx-.07<x+w/2<tx+.07):
            if r.random()<.42 and (not LOD or f%2):pl(m,F,x+.012,e-.006,y+.018,y+H*r.choice((.55,1,1)),.38,d-r.uniform(.03,.16))
            if not LOD or w>.1:pl(m,F,x-.016,x+.016,y+.018,y+H+.002,.38,d-.012)
        x+=w
    if r.random()<.5:a=r.uniform(-.42,.2);pl(m,F,a,a+r.uniform(.12,.24),y+.0,y+H*.42,.6,d+r.uniform(.07,.12))
m.block(F,tx-.065,tx+.065,-.49,.49,.38,.93,'casco',.012)
for f in range(0 if LOD else n*2):y=-.47+f*H/2;pl(m,F,tx-.045,tx+.045,y+.01,y+.036,.92,.945)
fin(m,'galerías')
# contrafuertes escalonados con nichos
r=R(28);m=Mesh(PRE+'11');base(m,r,.40);n=5
for i in range(n):
    x=-.44+.88*i/(n-1)
    for y0,y1,h,w in((-.49,-.10,.96,.042),(-.12,.20,.82,.036),(.18,.49,.68,.030)):
        m.block(F,x-w,x+w,y0,y1,.38,h,'casco',.012);pl(m,F,x-w*.4,x+w*.4,y0+.03,y1-.05,h-.01,h+.022)
    if i<n-1:
        for k in range(0,6,2 if LOD else 1):
            y=-.46+k*.16;pl(m,F,x+.04,x+.18,y,y+.024,.38,.60-.02*k)
            if r.random()<.55:pl(m,F,x+.055,x+.165,y+.04,y+.13,.38,.44+r.uniform(0,.10))
pl(m,F,-.49,.49,.455,.49,.38,.74);pl(m,F,-.49,.49,-.49,-.455,.38,.99);fin(m,'contrafuertes')
# arcada: tres naves profundas con conductos al fondo
r=R(29);m=Mesh(PRE+'12');base(m,r,.20);n=3
for i in range(n):
    x0=-.48+.96*i/n;x1=x0+.96/n;arco(m,x0,x1,-.48,.30,.22,.78,.045)
    for k in range(3):m.tube((x0+.09+k*.07,-.47,.30),(x0+.09+k*.07,.20,.30),.018,'casco',6,cap=False)
    pl(m,F,x0+.05,x1-.05,-.26,-.235,.22,.70);pl(m,F,x0+.05,x1-.05,-.02,.005,.22,.62)
pl(m,F,-.48,.48,.298,.48,.18,.86)
for q,d in(([(-.48,-.48,.18),(-.48,.30,.18),(-.48,.30,.78),(-.48,-.48,.78)],(-1,0,0)),([(.48,-.48,.18),(.48,.30,.18),(.48,.30,.78),(.48,-.48,.78)],(1,0,0))):cara(m,q,d)
for i in range(0 if LOD else 12):x=-.45+i*.0818;pl(m,F,x-.02,x+.02,.32,.46,.85,.90)
for i in range(4):x=-.48+.96*i/3;x=max(-.455,min(.455,x));m.block(F,x-.030,x+.030,-.485,.33,.6,.90,'casco',.01)
fin(m,'arcada')
# compuerta redonda con iris y pernos
r=R(31);m=Mesh(PRE+'13');base(m,r,.44);tapa(m,r,.44,4,.16,.01,.05,p=.8)
m.lathe([(.465,.42),(.465,.60),(.44,.64),(.385,.64),(.36,.60),(.36,.52),(.0,.50)] if not LOD else [(.465,.42),(.455,.63),(.36,.62),(.34,.52),(0,.50)],'casco',28)
for i in range(8):
    a=i*math.pi/4;c,k=math.cos(a),math.sin(a);P=lambda u,v,h,c=c,k=k:V((c*u-k*v,k*u+c*v,h));m.block(P,.06,.355,-.052,.052,.50,.575+.012*(i%2),'casco',.012);pl(m,P,.37,.45,-.03,.03,.62,.70)
for i in range(24):
    if LOD:break
    a=(i+.5)*math.pi/12;c,k=math.cos(a),math.sin(a);P=lambda u,v,h,c=c,k=k:V((c*u-k*v,k*u+c*v,h));pl(m,P,.40,.425,-.012,.012,.63,.665)
m.lathe([(.10,.50),(.10,.62),(.07,.66),(0,.66)],'casco',14);fin(m,'compuerta')
# peine: filo dentado de los anillos; se recorta contra la luz del fondo
r=R(32);m=Mesh(PRE+'14');m.block(F,-.5,.5,-.5,.5,-.3,.34,'casco',.02)
for i in range(5):x=-.4+i*.2;m.block(F,x-.055,x+.055,-.44,.44,.32,.98 if i%2 else .74,'casco',.02);pl(m,F,x-.03,x+.03,-.3,.3,.9 if i%2 else .7,1.02 if i%2 else .78)
fin(m,'peine')
# garra: mordaza que sujeta las esquinas de los anillos (ocupa el largo Y)
r=R(33);m=Mesh(PRE+'15');m.block(F,-.40,.40,-.50,.50,-.5,.42,'casco',.03);m.block(F,-.28,.28,-.46,.30,.40,.66,'casco',.03);m.block(F,-.50,.50,-.20,.06,-.2,.56,'casco',.03)
for q in(-.36,.36):
    m.tube((q,-.42,.52),(q,.10,.52),.07,'casco',10);m.tube((q,.08,.52),(q,.40,.44),.045,'casco',10);m.block(F,q-.10,q+.10,.34,.50,.2,.62,'casco',.02)
for k in range(4):y=-.40+k*.16;pl(m,F,-.22,.22,y,y+.07,.65,.74)
m.block(F,-.14,.14,.18,.5,.40,.92,'casco',.03);m.block(F,-.09,.09,.36,.5,.9,1.0,'casco',.02);fin(m,'garra')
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
