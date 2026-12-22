# Flotas propias de cada especie: fragata (fr), crucero (cr), destructor (de), acorazado (bb) y caza (ft).
# blender -b --factory-startup -P especies.py -- clave salida.glb   (lo llama construir.sh especies)
import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'taller.py'),encoding='utf-8').read())
from mathutils import noise
SP=sys.argv[-2];CL=['fr','cr','de','bb'];LEN=dict(fr=4.2,cr=8.4,de=11.2,bb=14.2)
c_,s_=math.cos,math.sin;RX=lambda a:Matrix.Rotation(a,4,'X');RY=lambda a:Matrix.Rotation(a,4,'Y');RZ=lambda a:Matrix.Rotation(a,4,'Z');TR=lambda x,y=0,z=0:Matrix.Translation((x,y,z));AX=RY(math.pi/2)
for n in('piel','piel2','luz','ala','cas','cas2'):mat(n,(.5,.5,.5),.3,.5,(1,1,1) if n=='luz' else None)
C=dict(h='cas',h2='cas2',p='blue',w='win',g='cyan')
def gun(m,t,p,s=1.,r=.09,ma='luz'):m.ball(p,r,ma,8,6);mark('g',t,p,s)
def jet(m,t,p,r,ma='cas2'):  # tobera orgánica
    x,y,z=p;m.lathe([(r*.9,0),(r*1.12,.35*r),(r*1.0,1.1*r),(r*.8,1.1*r),(r*.6,.5*r),(0,.4*r)],ma,14,TR(x,y,z)@RY(-math.pi/2),{4:'luz'});mark('e',t,(x-1.1*r,y,z),r)
def sheet(m,ps,ma,d=.025):  # lámina con dos caras
    ps=[V(p) for p in ps];n=(ps[1]-ps[0]).cross(ps[-1]-ps[0]);n=n.normalized()*d if n.length>1e-6 else V((0,0,d));m.face([p+n for p in ps],ma);m.face([p-n for p in ps][::-1],ma)
def curve(a,b,c,n):a,b,c=V(a),V(b),V(c);return [a.lerp(b,i/n).lerp(b.lerp(c,i/n),i/n) for i in range(n+1)]
taper=lambda r0,r1,n,p=1.:[r0+(r1-r0)*(i/n)**p for i in range(n+1)]

def oface(m,q,c,ma):  # cara orientada hacia fuera de c
    n=(q[1]-q[0]).cross(q[2]-q[0]);n=n if n.length>1e-9 else (q[2]-q[0]).cross(q[3]-q[0]);m.face(q if n.dot(sum(q,V())/len(q)-V(c))>0 else q[::-1],ma)
def plates(m,x0,x1,y,z,w,n,ma,mb,sq=.72,arch=0,pw=.8):  # abdomen de placas que se solapan como tejas
    for i in range(n):
        f0,f1=i/n,(i+1)/n;rad=lambda f:w*(.16+.84*math.sin(math.pi*(.10+.80*f))**pw);zz=lambda f:z+arch*math.sin(math.pi*f)
        a,b=x0+(x1-x0)*f0,x0+(x1-x0)*f1;d=(b-a);P=[(a-d*.05,0,0),(a+d*.02,0,0),(a+d*.55,0,0),(b+d*.02,0,0),(b+d*.03,0,0)];Z=[zz(f0),zz(f0),zz((f0+f1)/2),zz(f1),zz(f1)]
        flesh(m,[(p[0],y,q) for p,q in zip(P,Z)],[rad(f0)*.80,rad(f0)*1.10,rad((f0+f1)/2)*1.05,rad(f1)*.92,rad(f1)*.70],ma if i%3 else mb,24,sq)
        yield (a+d*.1,rad(f0)*1.08,zz(f0))
def vey(k,L,m,t,r):  # insectos: abdomen acorazado, tórax, mandíbulas y patas
    u=L/10;sg={'fr':6,'cr':8,'de':10,'bb':10}[k]
    for y in((-1,1) if k=='bb' else (0,)):
        for i,(x,q,z) in enumerate(plates(m,-4.9*u,.6*u,y*1.35*u,.1*u,{'fr':.85,'cr':1.2,'de':.95,'bb':1.2}[k]*u,sg,'piel','piel2',.74,.25*u)):
            for sy in(-1,1):
                m.ball((x+.2*u,y*1.35*u+sy*q*.93,z+q*.10),(.12*u,.05*u,.05*u),'luz',8,5)
                if k!='fr':m.tube((x+.1*u,y*1.35*u+sy*q*.72,z+q*.45),(x-.75*u,y*1.35*u+sy*q*1.2,z+q*.75),.09*u,'piel2',6,.01)
            if i%2==0:m.tube((x+.2*u,y*1.35*u,z+q*.68),(x-.55*u,y*1.35*u,z+q*.68+.5*u),.12*u,'piel2',6,.01)
        for sy in(-1,1):jet(m,t,(-4.75*u,y*1.35*u+sy*.3*u,.1*u),.27*u,'piel2')
    m.ball((.8*u,0,.1*u),(1.45*u,1.05*u,.8*u),'piel',28,16)
    for i in range(4):f=i/3;m.ball(((1.75-.62*i)*u,0,(.34+.10*i-.02*i*i)*u),(.62*u,(.62+.16*i)*u,.52*u),'piel2' if i%2 else 'piel',22,12)
    m.ball((2.75*u,0,.0),(.95*u,.74*u,.46*u),'piel2',22,12);m.ball((2.7*u,0,.2*u),(.75*u,.5*u,.4*u),'piel',18,10)
    for sy in(-1,1):
        for i in range(3):m.ball(((3.15-.28*i)*u,sy*(.42+.12*i)*u,(.2+.05*i)*u),(.17-.035*i)*u,'luz',12,8)
        W=curve((3.1*u,sy*.5*u,-.1*u),(4.4*u,sy*1.6*u,-.15*u),(5.2*u,sy*.2*u,-.15*u),14);flesh(m,W,taper(.27*u,.03*u,14),'piel',9,.6);gun(m,t,W[-1],1,.05*u)
        for j in(6,8,10):p=W[j];m.tube(p,p+V((.12*u,-sy*.32*u,0)),.07*u,'piel2',5,.01)
        for i in range({'fr':2,'cr':3,'de':3,'bb':4}[k]):  # patas articuladas y plegadas
            x=1.7*u-i*.8*u;l=1-.08*i;A=V((x,sy*.85*u,-.1*u));B=A+V((-.5*u,sy*1.7*u*l,1.15*u*l));D=B+V((-1.7*u,sy*.7*u*l,-1.5*u*l));E=D+V((-1.0*u,-sy*.25*u,-.35*u));flesh(m,curve(A,(A+B)/2+V((0,0,.25*u)),B,5),[.15*u,.20*u,.22*u,.20*u,.16*u,.11*u],'piel',8,.7);m.ball(B,.15*u,'piel2',9,6);flesh(m,curve(B,(B+D)/2+V((.2*u,0,.2*u)),D,5),[.13*u,.16*u,.14*u,.11*u,.08*u,.06*u],'piel2',7,.7);m.tube(D,E,.06*u,'piel',6,.01)
        A=curve((3.3*u,sy*.25*u,.3*u),(4.7*u,sy*.6*u,1.2*u),(5.0*u,sy*1.5*u,1.5*u),9);flesh(m,A,taper(.05*u,.012*u,9),'piel2',6)
        if k in('cr','bb'):m.ball((0,0,0),(2.35*u,.95*u,.42*u),'piel',26,14,TR(-1.55*u,sy*(1.0 if k=='cr' else 1.75)*u,(.95 if k=='cr' else 1.05)*u)@RZ(sy*-.20)@RX(sy*-.30))
        if k in('fr','bb'):  # alas membranosas
            for q,(a0,l) in enumerate(((.62,4.6),(.95,3.7))):
                o=V((.4*u-.5*q*u,sy*.5*u,(.75+.1*q)*u));D=V((-c_(a0),sy*s_(a0),.12));N_=V((-s_(a0),-sy*c_(a0),0));e=[.05,.45,.62,.66,.55,.3];top=[o+D*l*u*i/5+N_*(-.12)*u*e[i]*2 for i in range(6)];bot=[o+D*l*u*i/5+N_*1.25*u*e[i] for i in range(6)]
                for i in range(5):sheet(m,[top[i],top[i+1],bot[i+1],bot[i]],'ala',.012)
                m.tube(top[0],top[5],.06*u,'piel2',6,.02*u);[m.tube(top[i],bot[min(5,i+1)],.025*u,'piel2',4) for i in range(1,5)]
        gun(m,t,(1.2*u,sy*1.0*u,.4*u),1,.08*u);gun(m,t,(-1.6*u,sy*(2.4 if k=='bb' else 1.0)*u,.5*u),1,.08*u)
    if k=='de':  # cola de escorpión: cañón de proa
        W=curve((-3.6*u,0,.5*u),(-1.0*u,0,4.6*u),(4.3*u,0,1.5*u),20)
        for i in range(0,20,2):q=(.52-.017*i)*u;flesh(m,W[i:i+3],[q*.8,q*1.12,q*.72],'piel' if i%4 else 'piel2',14,.9)
        flesh(m,curve(W[-1],W[-1]+V((.7*u,0,-.1*u)),W[-1]+V((1.0*u,0,-.65*u)),6),taper(.26*u,.03*u,6),'piel2',9);m.ball(W[-1],.2*u,'luz',12,8);mark('g',t,W[-1]+V((1.0*u,0,-.6*u)),2)
    if k=='bb':
        for i in range(7):a=(i-3)*.36;m.tube((1.3*u,s_(a)*.8*u,.65*u*c_(a)),(.2*u,s_(a)*2.0*u,(.4+1.75*c_(a))*u),.13*u,'piel2',7,.01)

def sol(k,L,m,t,r):  # mercaderes: galeones dorados con velas y anillos
    u=L/10;big=k=='bb';w=1.0 if k!='de' else .8
    loft(m,[sec(-4.6*u,.75*u*w,.55*u,.5*u),sec(-3.6*u,1.15*u*w,.75*u,.8*u),sec(-.6*u,1.3*u*w,.7*u,.95*u),sec(2.2*u,.85*u*w,.5*u,.65*u),sec(4.0*u,.35*u*w,.3*u,.3*u),sec(4.7*u,.12*u,.12*u,.12*u,e=.03)],r,C,.9,.8+.02*L,.25,.35)
    loft(m,[sec(-4.3*u,.6*u,.75*u,.1,z=.6*u),sec(-3.0*u,.7*u,.85*u,.1,z=.6*u),sec(-2.3*u,.45*u,.3*u,.1,z=.6*u)],r,C,.5,.7,.1,.8)
    m.lathe([(.5*u,0),(.48*u,.15*u),(.32*u,.34*u),(0,.45*u)],'luz',18,TR(-1.2*u,0,.68*u));m.torus(.52*u,.07*u,'cas',TR(-1.2*u,0,.7*u),24,8)
    for x,R1 in{'fr':[(-.4,1.9)],'cr':[(-.2,2.3)],'de':[(3.1,1.35),(-1.4,1.9)],'bb':[(1.2,2.1),(-2.2,2.7)]}[k]:
        M=TR(x*u,0,0)@AX;m.torus(R1*u,.13*u,'cas',M,56,10);m.torus((R1+.22)*u,.05*u,'cas2',M,56,6)
        for i in range(6):a=i*math.pi/3+.5;p=M@V((c_(a)*R1*u,s_(a)*R1*u,0));m.tube((x*u,p.y*.3,p.z*.3),p,.06*u,'cas2',6);m.ball(p,.17*u,'luz' if i%2 else 'cas',10,7)
        for i in(0,2,3,5):a=i*math.pi/3+.5;p=M@V((c_(a)*R1*u,s_(a)*R1*u,0));mark('g',t,p+V((.2*u,0,0)))
    for y in(-1,1):
        for i in range({'fr':1,'cr':2,'de':2,'bb':3}[k]):  # velas
            x=(-1.2-i*1.25)*u;l=(3.1-.35*i)*u
            for j in range(5):
                f0,f1=j/5+.02,(j+1)/5-.02;q=lambda f,b:V((x-f*l*.55-b*.95*u*(1-f*.55),y*(.95*u*w+f*l),(.25+.5*f*f)*u+.1*u*b));sheet(m,[q(f0,0),q(f1,0),q(f1,1),q(f0,1)],'solar' if j%2 else 'ala',.02)
            m.tube((x,y*.9*u*w,.25*u),(x-l*.55,y*(.95*u*w+l),.75*u),.06*u,'cas',7,.03*u);m.ball((x-l*.55,y*(.95*u*w+l),.75*u),.1*u,'luz',8,6)
        for i in range({'fr':1,'cr':3,'de':2,'bb':5}[k]):m.ball(((1.4-i*1.0)*u,y*.95*u*w,-.62*u),.42*u,'cas2' if i%2 else 'cas',16,10)
        engine(m,t,-4.6*u,y*.42*u,0,.33*u,C,.8);gun(m,t,(2.4*u,y*.75*u,.35*u),1,.08*u)
    if k=='de':m.tube((3.9*u,0,0),(5.3*u,0,0),.2*u,'cas2',12);m.torus(.24*u,.07*u,'cas',TR(5.25*u)@AX,20,8);m.ball((5.25*u,0,0),.15*u,'luz',10,7);mark('g',t,(5.4*u,0,0),2)
    for x in((.6,2.0) if k!='fr' else (.9,)):turret(m,t,(x*u,0,.62*u),.5+.045*L,C)

def prism(m,a,b,w,ma,n=6,tw=0,q0=.16,q1=.62,fl=.75):  # cristal tallado: base corta, cuerpo largo y punta
    a,b=V(a),V(b);d=b-a;K_=d.to_track_quat('Z','Y');ring=lambda q,k:[a+d*q+K_@V((w*k*(1+.10*((i*3)%n)/n)*c_(6.28318*i/n+tw),w*k*fl*s_(6.28318*i/n+tw),(.05*((i*5)%n)/n-.02)*d.length*(k<1))) for i in range(n)];A,B_,D_=ring(q0,1),ring(q1,.86),ring(q1+.14,.52);c=a+d*.5
    for i in range(n):
        j=(i+1)%n;m.face([a,A[j],A[i]],ma)
        for X_,Y_ in((A,B_),(B_,D_)):m.face([X_[i],X_[j],Y_[j],Y_[i]],ma)
        m.face([D_[i],D_[j],b],ma)
def lum(k,L,m,t,r):  # cristal: prismas tallados que crecen en racimos, con luz por dentro
    u=L/10;W=(1.0 if k!='bb' else 1.2)*u;prism(m,(-3.4*u,0,0),(5.4*u,0,0),W,'piel',6,.26);prism(m,(-3.0*u,0,.1*u),(3.4*u,0,.1*u),W*.45,'luz',6)
    for y in(-1,1):
        prism(m,(-3.6*u,y*.55*u,.25*u),(3.5*u,y*1.25*u,.35*u),W*.52,'piel2',6,.5);prism(m,(-3.2*u,y*.6*u,-.35*u),(2.6*u,y*1.0*u,-.65*u),W*.45,'piel',5,.2)
        l={'fr':2.7,'cr':3.4,'de':2.7,'bb':4.0}[k];prism(m,(-4.0*u,y*.8*u,0),((1.6 if k!='bb' else 2.4)*u,y*l*u,-.1*u),W*.46,'piel',6,.4);prism(m,(-3.7*u,y*.9*u,.05*u),(-.2*u,y*(l*.98+.25)*u,.25*u),W*.26,'piel2',5);mark('g',t,((1.6 if k!='bb' else 2.4)*u,y*l*u,-.1*u))
        if k in('cr','bb'):prism(m,(-3.8*u,y*.7*u,.3*u),(-.4*u,y*2.3*u,2.0*u),W*.34,'piel2',5,.3);prism(m,(-3.6*u,y*.6*u,-.3*u),(-.2*u,y*2.0*u,-1.7*u),W*.30,'piel',5,.3);mark('g',t,(-.4*u,y*2.3*u,2.0*u))
        m.torus(.36*u,.08*u,'cas2',TR(-3.35*u,y*.8*u,0)@AX,18,7);m.ball((-3.5*u,y*.8*u,0),.27*u,'luz',12,8);mark('e',t,(-3.7*u,y*.8*u,0),.32*u)
    for i in range({'fr':7,'cr':12,'de':12,'bb':20}[k]):  # racimos pequeños sobre el casco
        a=i*2.4;x=(-2.9+4.6*((i*7)%11)/11)*u;d=V((.75,c_(a)*1.0,s_(a)*.9));p=V((x,c_(a)*W*.55,s_(a)*W*.42));l=(.8+.9*((i*5)%7)/7)*u;prism(m,p,p+d*l,(.10+.07*(i%3))*u,'luz' if i%4==0 else 'piel2' if i%2 else 'piel',5,i)
    for x in((-2.0,) if k=='fr' else (-2.3,-.9)):m.torus(1.12*W,.09*u,'cas2',TR(x*u,0,0)@AX@Matrix.Scale(.8,4,(1,0,0)),36,8)
    if k=='bb':
        for i in range(12):a=(i+.5)*math.pi/6;R1=3.1*u;prism(m,(-2.6*u,c_(a)*R1,s_(a)*R1),((.6 if i%2 else -.4)*u,c_(a)*R1*1.06,s_(a)*R1*1.06),.26*u,'piel' if i%2 else 'piel2',5,a);mark('g',t,(.6*u,c_(a)*R1,s_(a)*R1)) if i%3==0 else None
        m.torus(3.05*u,.06*u,'luz',TR(-1.6*u)@AX,60,6)
    if k=='de':
        for i in range(4):a=i*math.pi/2+.785;prism(m,(1.2*u,c_(a)*.75*u,s_(a)*.75*u),(6.3*u,c_(a)*.36*u,s_(a)*.36*u),.2*u,'piel2',5,a)
        m.ball((5.5*u,0,0),.24*u,'luz',14,9);mark('g',t,(6.3*u,0,0),2)

def tha(k,L,m,t,r):  # nómadas: chatarra soldada, asimétrica
    u=L/10;S=[C,dict(C,h='cas2',h2='hull2'),dict(C,h='hull',h2='cas')];r2=R(len(k)+int(L*7));pk=.5+.045*L
    loft(m,[sec(-3.9*u,.8*u,.7*u,.55*u,e=.2*u),sec(-2.2*u,1.05*u,.8*u,.7*u,e=.2*u),sec(-1.9*u,.75*u,.55*u,.5*u)],r,S[1],.7,pk);loft(m,[sec(-2.0*u,.7*u,.62*u,.6*u,y=.12*u),sec(1.2*u,.8*u,.75*u,.55*u,y=.12*u),sec(1.4*u,.5*u,.4*u,.4*u,y=.12*u)],r,S[0],.7,pk)
    loft(m,[sec(1.3*u,.95*u,.6*u,.6*u,y=-.1*u),sec(2.9*u,.8*u,.5*u,.55*u,y=-.1*u),sec(3.9*u,.45*u,.2*u,.45*u,y=-.1*u)],r,S[2],.6,pk,.3,.4)
    # pala de proa con dientes
    for i in range(5):y=(-.8+.4*i)*u-.1*u;m.tube((3.6*u,y,-.1*u),(5.0*u-.25*abs(i-2)*u,y*1.25,-.25*u),.13*u,'cas2',6,.02*u)
    # góndola enorme a un lado y brazo con contenedores al otro
    q=1.9 if k!='bb' else 2.2;loft(m,[sec(-4.4*u,.5*u,.5*u,.5*u,y=q*u),sec(-3.4*u,.62*u,.62*u,.62*u,y=q*u),sec(-.6*u,.5*u,.5*u,.5*u,y=q*u),sec(.1*u,.25*u,.25*u,.25*u,y=q*u)],r,S[0],.6,pk);engine(m,t,-4.4*u,q*u,0,.46*u,C,.9)
    for x in(-2.8,-1.2):m.truss((x*u,.7*u,0),(x*u,(q-.4)*u,0),.36*u,'dark',.36*u,.045*u,5,.028*u)
    m.truss((-2.4*u,-.8*u,.1*u),(-2.0*u,-3.0*u,.1*u),.4*u,'hull2',.4*u,.05*u,5,.03*u)
    for i in range({'fr':2,'cr':3,'de':4,'bb':6}[k]):
        P=lambda a,b,h,i=i:V(((-3.2+(i%3)*.95)*u+a*u,(-2.0-(i//3)*.95)*u-b*u,(-.35+.12*(i%2))*u+h*u));m.block(P,0,.85,0,.8,0,.72,['cas','hull','cas2','blue'][(i*3+len(k))%4],.06*u,2);m.block(P,.12,.72,.1,.7,.7,.78,'dark',.02)
    engine(m,t,-3.9*u,-.35*u,.1*u,.36*u,C,.9);engine(m,t,-3.9*u,.42*u,-.15*u,.24*u,C,.8)
    for i in range(int(3+L*.7)):  # parches y tubos
        a=r2.uniform(-3.4,2.6)*u;b=r2.choice([-1,1]);P=lambda x,y,h,a=a,b=b:V((a+x*u,b*(.98*u+h),y*u));m.block(P,0,r2.uniform(.4,.9),-.3,.25,-.25*u,.06*u,r2.choice(['cas','hull','cas2','red' if i==0 else 'hull2']),.02)
    for i in range({'fr':2,'cr':3,'de':4,'bb':6}[k]):x=(-3+1.05*i)*u;m.tube((x,.2*u,.7*u),(x-.3*u,(.2+r2.uniform(-.5,.5))*u,r2.uniform(1.3,2.0)*u),.05*u,'cas2',5,.015*u)
    for x,y in((.2,.12),(2.2,-.1),(-1.4,.1))[:1 if k=='fr' else 3]:turret(m,t,(x*u,y*u,.72*u if x<2 else .5*u),.42+.045*L,C,nb=2)
    gun(m,t,(-1.0*u,q*u,.55*u),1,.08*u);gun(m,t,(.5*u,-.75*u,-.4*u),1,.08*u)
    if k in('de','bb'):y=-1.35*u;m.tube((-1.8*u,y,.55*u),(4.9*u,y,.4*u),.2*u,'hull2',10);m.tube((4.3*u,y,.41*u),(5.1*u,y,.4*u),.29*u,'cas',10);m.ball((5.1*u,y,.4*u),.16*u,'luz',10,7);mark('g',t,(5.2*u,y,.4*u),2);[m.tube((x*u,-.6*u,.2*u),(x*u,y,.5*u),.12*u,'dark',6) for x in(-1.2,.6,2.2)]

def jes(k,L,m,t,r):  # orden religiosa: catedral de marfil con agujas y arbotantes
    u=L/10;pk=.5+.045*L;loft(m,[sec(-4.2*u,.7*u,.9*u,.7*u),sec(-3.2*u,.8*u,1.15*u,.8*u,ft=.4),sec(1.6*u,.75*u,1.05*u,.75*u,ft=.4),sec(3.2*u,.55*u,.75*u,.55*u,ft=.4),sec(4.3*u,.2*u,.25*u,.25*u,ft=.4)],r,C,.7,pk,.18,.15)
    def spire(x,y,z,h,w):
        M=TR(x,y,z);m.lathe([(w,0),(w,h*.38),(w*1.25,h*.40),(w*1.2,h*.46),(w*.8,h*.48),(.012,h)],'cas',8,M,{2:'cas2',3:'cas2',4:'blue'});m.ball((x,y,z+h),.035*u+.015,'luz',7,5)
        for i in range(4):a=i*math.pi/2+math.pi/8+.39;P=lambda b,c,q,a=a:M@(RZ(a)@V((w*.95+q,b*w,c)));m.quad(P,-.22,.22,h*.08,h*.32,.01,'win')
    n={'fr':1,'cr':2,'de':3,'bb':3}[k]
    for i in range(n):spire((-2.9+i*1.55)*u,0,1.0*u,(2.5-.45*i)*u,.34*u)
    for y in(-1,1):
        loft(m,[sec(-3.9*u,.3*u,.45*u,.35*u,y=1.75*u),sec(-3.2*u,.36*u,.55*u,.42*u,y=1.75*u,ft=.4),sec(1.0*u,.3*u,.45*u,.35*u,y=1.75*u,ft=.4),sec(2.0*u,.08*u,.1*u,.1*u,y=1.75*u,e=.03)],r,C,.55,pk*.8,.15,.2,flip=y<0)
        for i in range(n+2):x=(-3.3+i*1.0)*u;W=curve((x,y*1.7*u,.4*u),(x,y*1.35*u,1.45*u),(x,y*.4*u,1.15*u),7);[m.tube(W[j],W[j+1],.07*u,'cas2',6) for j in range(7)];spire(x,y*1.75*u,.45*u,(.95 if i%2 else 1.3)*u,.12*u)
        for i in range({'fr':4,'cr':7,'de':9,'bb':11}[k]):  # vidrieras ojivales
            x=(-3.0+4.6*i/{'fr':4,'cr':7,'de':9,'bb':11}[k])*u;z=.25*u;w=.1*u;y0=y*.80*u;f=[V((x-w,y0,z)),V((x+w,y0,z)),V((x+w,y0*.93,z+.35*u)),V((x,y0*.87,z+.55*u)),V((x-w,y0*.93,z+.35*u))];o=V((0,y*.05*u,.03*u));f=[p+o for p in f];m.face(f if y<0 else f[::-1],'luz' if i%3==1 else 'win')
        engine(m,t,-4.2*u,y*.34*u,.1*u,.3*u,C,.8);engine(m,t,-3.9*u,y*1.75*u,0,.24*u,C,.8)
        for x in(-2.0,0,1.4)[:2 if k=='fr' else 3]:turret(m,t,(x*u,y*1.75*u,-.42*u),.3+.04*L,C,-1)
        gun(m,t,(2.0*u,y*1.75*u,0),1,.07*u)
        if k in('cr','bb'):loft(m,[sec(-1.6*u,.12*u,.16*u,.16*u,y=2.2*u),sec(-1.0*u,1.3*u,.26*u,.22*u,y=2.4*u),sec(-.2*u,1.3*u,.26*u,.22*u,y=2.4*u),sec(.5*u,.12*u,.12*u,.12*u,y=2.2*u)],r,C,.5,pk*.7,.1,.3,flip=y<0);spire(-.6*u,y*3.55*u,.2*u,1.7*u,.17*u)
    # rosetón de proa
    M=TR(3.55*u,0,.45*u)@RY(math.pi/2-.5);m.torus(.46*u,.09*u,'cas',M,28,8);m.lathe([(0,.02*u),(.42*u,.02*u)][::-1],'luz',24,M)
    for i in range(8):a=i*math.pi/4;m.tube(M@V((0,0,.04*u)),M@V((c_(a)*.44*u,s_(a)*.44*u,.04*u)),.03*u,'cas',5)
    mark('g',t,M@V((0,0,.2*u)),2 if k in('de','bb') else 1)
    if k=='de':m.tube((3.6*u,0,-.25*u),(6.0*u,0,-.25*u),.13*u,'cas2',10);m.tube((5.0*u,-.7*u,-.25*u),(5.0*u,.7*u,-.25*u),.1*u,'cas',8);m.tube((5.0*u,0,-.9*u),(5.0*u,0,.4*u),.1*u,'cas',8);mark('g',t,(6.0*u,0,-.25*u),2)

def ond(k,L,m,t,r):  # anfibios: mantas de nácar
    u=L/10
    def manta(W,x0,ch,H,z0,ma,mb,sw=1.,N=26,Mc=14):
        def P(i,j,o):
            s=-1+2*i/N;a=abs(s);v=j/Mc;c=ch*(1-a**1.7)**.8+.05*u;x=x0+c*.55-a**1.5*ch*.42*sw-v*c;h=H*(1-a)**1.25*math.sin(math.pi*min(1,v*.92+.05))**.75+.02*u;return V((x,s*W,z0+a*a*.85*u*sw-.35*u*a+(h if o>0 else -h*.55)))
        for i in range(N):
            for j in range(Mc):
                q=[P(i,j,1),P(i+1,j,1),P(i+1,j+1,1),P(i,j+1,1)];m.face(q,ma if (j+1)%5 or abs(i-N/2)>N*.36 else 'cas2');q=[P(i,j,-1),P(i+1,j,-1),P(i+1,j+1,-1),P(i,j+1,-1)];m.face(q[::-1],mb)
            for a,b in((0,0),(Mc,Mc)):q=[P(i,a,1),P(i+1,a,1),P(i+1,a,-1),P(i,a,-1)];m.face(q,ma);m.face(q[::-1],ma)
        return P
    W={'fr':3.0,'cr':3.6,'de':2.5,'bb':4.2}[k]*u;P=manta(W,.6*u,(6.2 if k!='de' else 7.6)*u,(.95 if k!='bb' else 1.15)*u,0,'piel','piel2')
    if k=='bb':manta(2.4*u,-.4*u,4.2*u,.75*u,1.0*u,'piel','piel2',.8);[flesh(m,curve((-.6*u,y*.6*u,.8*u),(-2.6*u,y*1.2*u,2.4*u),(-4.4*u,y*1.0*u,3.0*u),12),taper(.32*u,.03*u,12),'piel',10,.35) for y in(-1,1)]
    if k in('cr','de'):flesh(m,curve((.8*u,0,.6*u),(-1.8*u,0,1.7*u),(-3.6*u,0,2.7*u),14),taper(.36*u,.03*u,14),'piel',10,.4)
    for i in range({'fr':1,'cr':2,'de':3,'bb':3}[k]):y=(i-({'fr':1,'cr':2,'de':3,'bb':3}[k]-1)/2)*.8*u;T_=curve((-2.4*u,y,.05*u),(-4.2*u,y*1.3,.35*u),(-6.4*u+abs(y)*.5,y*2.0,-.1*u),16);flesh(m,T_,taper(.3*u,.025*u,16,.7),'piel',9,.7);m.ball(T_[-1],.07*u,'luz',8,6)
    for y in(-1,1):
        flesh(m,curve((3.4*u,y*.7*u,0),(4.6*u,y*.95*u,-.1*u),(5.1*u,y*.35*u,-.25*u),9),taper(.22*u,.05*u,9),'piel',9,.6);gun(m,t,(5.05*u,y*.38*u,-.2*u),1,.07*u);m.ball((3.1*u,y*.75*u,.32*u),(.24*u,.12*u,.13*u),'luz',12,8)
        for i in range(5):  # branquias de luz
            x=(1.9-i*.62)*u;a=V((x,y*(.75+.05*i)*u,-.42*u));b=V((x-.35*u,y*(1.35+.05*i)*u,-.24*u));m.tube(a,b,.05*u,'luz',6)
        for i in range(4):
            j=int(26*(.5+y*(.16+.085*i)));p=P(j,7,1);m.ball(p,.075*u,'luz',8,5)
            if i%2==0:mark('g',t,p+V((0,0,.1*u)))
        jet(m,t,(-2.2*u,y*.95*u,.02*u),.32*u,'piel2')
        if k=='bb':jet(m,t,(-1.7*u,y*1.9*u,.0),.24*u,'piel2')
    if k=='de':m.lathe([(.34*u,-1.2*u),(.5*u,0),(.42*u,.5*u),(.25*u,.5*u),(.2*u,.1*u),(0,.1*u)],'piel',18,TR(4.2*u,0,.0)@AX,{4:'luz'});mark('g',t,(4.8*u,0,0),2)

def rock(m,c,rad,ma,seed,n=22,k=14,amp=.28,cr=None):
    c=V(c);rad=V(rad);o=V((seed*3.7,seed*1.3,seed*7.1))
    def P(i,j):
        a=2*math.pi*(i%n)/n;b=math.pi*j/k;d=V((math.sin(b)*c_(a),math.sin(b)*s_(a),-c_(b)));q=noise.voronoi(d*1.9+o)[0];h=1-amp*1.3*(q[1]-q[0]<.12)*.35+amp*(noise.noise(d*1.4+o)+.5*noise.noise(d*3.7+o));w=max(abs(d.x),abs(d.y),abs(d.z))**.45;return c+V((d.x*rad.x,d.y*rad.y,d.z*rad.z))*h/w*.86
    for i in range(n):
        for j in range(k):
            q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)];q=[q[0],q[2],q[3]] if j==0 else q[:3] if j==k-1 else q
            d=(sum(q,V())/len(q)-c);vn=noise.noise(V((d.x/rad.x,d.y/rad.y,d.z/rad.z))*2.3+o*1.7);m.face(q,ma)
def gra(k,L,m,t,r):  # gigantes de roca: bloques de piedra con vetas y zunchos de metal
    u=L/10;dn=1+.35*(L>8);N=int(26*dn);K_=int(16*dn)
    B_={'fr':[(-1.4,0,0,2.6,1.5,1.15),(1.9,0,-.1,2.1,1.05,.85)],'cr':[(-2.3,0,.1,2.2,1.7,1.25),(.6,0,0,1.9,1.35,1.05),(3.0,0,-.15,1.7,.95,.75)],'de':[(-2.7,0,0,2.1,1.2,1.15),(-.2,0,.1,1.8,1.1,1.0),(2.0,0,0,1.6,.85,.8)],'bb':[(-2.7,0,.1,2.2,1.9,1.5),(.2,0,.25,2.0,1.6,1.35),(2.7,0,0,1.8,1.2,1.0),(-1.3,2.0,-.3,1.9,.8,.75),(-1.3,-2.0,-.3,1.9,.8,.75)]}[k]
    for i,(x,y,z,a,b,c) in enumerate(B_):rock(m,(x*u,y*u,z*u),(a*u,b*u,c*u),'piel' if i%2==0 else 'piel2',i+len(k)*3+int(L),N,K_,.26,True)
    for x,rr in{'fr':[(.35,1.2)],'cr':[(-.75,1.5),(1.9,1.1)],'de':[(-1.4,1.2),(1.0,1.0)],'bb':[(-1.1,1.75),(1.5,1.45)]}[k]:  # zunchos
        for i in range(12):a=(i+.5)*math.pi/6;M=TR(x*u)@RX(a);P=lambda p,q,h,M=M:M@V((p,q,rr*u*.93+h));m.block(P,-.26*u,.26*u,-rr*u*.27,rr*u*.27,-.25*u,.13*u,'cas' if i%2 else 'cas2',.04*u)
    for y in(-1,1):
        n={'fr':1,'cr':2,'de':1,'bb':2}[k];[engine(m,t,(-3.7 if i==0 else -3.4)*u,y*(.5+.75*i)*u,(.1-.1*i)*u,(.44-.08*i)*u,C,.9) for i in range(n)]
        for i in range({'fr':1,'cr':2,'de':2,'bb':3}[k]):x=(1.6-1.9*i)*u;yy=y*(1.0+(.45 if k!='de' else .1)+(.0 if k!='bb' else .3+.5*(i>0)))*u;turret(m,t,(x,yy,.35*u),.5+.045*L,C)
        for i in range(4):a=V(((-2.4+1.4*i)*u,y*.55*u,.75*u));shard(m,a,a+V((-.3*u,y*.45*u,(1.25-.2*i)*u)),.2*u,'luz',.35,5,i)
        for i in range(3):shard(m,((2.6-.3*i)*u,y*(.45+.25*i)*u,-.15*u),((5.0-.55*i)*u,y*(.35+.32*i)*u,-.3*u),.3*u,'piel2',.3,6,i)
    for x in{'fr':(-.9,),'cr':(-2.2,.7),'de':(-2.6,-.3),'bb':(-2.6,.3,2.5)}[k]:turret(m,t,(x*u,0,(1.28 if k!='bb' else 1.6)*u-abs(x)*.03*u),.55+.05*L,C,nb=3)
    if k in('de','bb'):x=4.0 if k=='bb' else 3.2;M=TR(x*u,0,0)@AX;m.lathe([(.7*u,-1.2*u),(.75*u,.9*u),(.6*u,1.0*u),(.42*u,.9*u),(.34*u,.2*u),(0,.15*u)],'cas2',16,M,{4:'luz',2:'cas'});m.torus(.76*u,.09*u,'cas',M@TR(0,0,.3*u),24,8);m.torus(.74*u,.09*u,'cas',M@TR(0,0,-.4*u),24,8);mark('g',t,((x+1.1)*u,0,0),3)

def syl(k,L,m,t,r):  # telépatas: piezas de porcelana que flotan alrededor de un ojo
    u=L/10;m.lathe([(0,-4.4*u),(.35*u,-4.1*u),(.75*u,-2.6*u),(.95*u,-.8*u),(.92*u,.4*u),(.70*u,1.6*u),(.62*u,1.9*u),(.5*u,1.95*u),(.44*u,1.7*u),(0,1.6*u)],'piel',34,AX@Matrix.Scale(.8,4,(1,0,0)),{2:'piel2',6:'cas2',7:'cas2',8:'cas2'})
    m.ball((1.9*u,0,0),.45*u,'luz',20,13);mark('g',t,(2.4*u,0,0),2)
    def arc(x,R1,a0,a1,w,h,ma,n=14,tx=0):
        for i in range(n):
            q=[]
            for a in(a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n):
                f=(a-a0)/(a1-a0);g=math.sin(math.pi*min(.97,max(.03,f)))**.5
                for dx,dr in((-w*g,0),(0,h*g),(w*g,0),(0,-h*g)):q.append(V((x+dx+tx*math.sin(a),c_(a)*(R1+dr),s_(a)*(R1+dr))))
            ce=sum(q,V())/8
            for j in range(4):a_=(j+1)%4;oface(m,[q[j],q[a_],q[4+a_],q[4+j]],ce,ma)
    for x,R1,n_,w,ph in{'fr':[(-.2,1.7,3,.55,.3)],'cr':[(.2,2.1,3,.7,.3),(-2.2,1.6,3,.45,1.3)],'de':[(1.0,1.5,4,.5,.4),(-.8,1.9,4,.6,1.1),(-2.6,1.5,4,.45,.4)],'bb':[(.6,2.6,4,.85,.4),(-1.6,3.1,3,.8,1.0),(-3.4,2.0,4,.5,.4)]}[k]:
        for i in range(n_):
            a=ph+i*2*math.pi/n_;b=2*math.pi/n_*.80;arc(x*u,R1*u,a,a+b,w*u,.16*u,'piel',max(8,int(20*b)));arc((x+.02)*u,(R1-.17)*u,a+.15,a+b-.15,.06*u,.05*u,'luz',12);p=V((x*u+w*u,c_(a+b/2)*R1*u,s_(a+b/2)*R1*u));mark('g',t,p)
    for y in(-1,1):
        n={'fr':1,'cr':1,'de':2,'bb':3}[k]
        for i in range(n):x,yy,zz=(2.8-.9*i)*u,y*(1.1+.75*i)*u,(-.1+.25*i)*u;W=[(x-1.7*u+3.6*u*j/14,yy,zz+.25*u*math.sin(j/14*3.1)) for j in range(15)];flesh(m,W,[.30*u*math.sin(math.pi*(.04+.92*j/14))**.7+.01 for j in range(15)],'piel' if i%2==0 else 'piel2',14,.55);gun(m,t,(x+1.9*u,yy,zz),1,.07*u);m.ball((x+.5*u,yy,zz+.36*u),(.3*u,.08*u,.05*u),'luz',10,6)
        m.ball((-3.7*u,y*.95*u,0),(.7*u,.3*u,.24*u),'piel2',16,10);m.ball((-4.3*u,y*.95*u,0),.2*u,'luz',12,8);mark('e',t,(-4.4*u,y*.95*u,0),.32*u)
    if k=='de':W=[((1.8+4.2*j/16)*u,0,-.75*u) for j in range(17)];flesh(m,W,taper(.3*u,.05*u,16),'piel2',12,.7);m.ball(W[-1],.13*u,'luz',10,7);mark('g',t,W[-1],2)

def var(k,L,m,t,r):  # flotas generacionales: quilla larguísima, anillo habitado y muchos motores
    u=L/10;pk=.45+.045*L;f=1.12 if k!='bb' else 1
    loft(m,[sec(.6*u,.42*u,.4*u,.38*u),sec(1.6*u,.85*u,.42*u,.38*u),sec(3.4*u,.6*u,.3*u,.28*u),sec(5.4*u*f,.06*u,.06*u,.06*u,e=.02)],r,C,.7,pk,.2,.4);loft(m,[sec(.9*u,.3*u,.4*u,.08,z=.36*u),sec(1.9*u,.36*u,.42*u,.08,z=.36*u),sec(2.9*u,.12*u,.1*u,.08,z=.3*u)],r,C,.4,pk*.8,.1,.8)
    m.truss((-3.2*u,0,0),(.9*u,0,0),.55*u,'hull2',.55*u,.06*u,6,.035*u);m.tube((-3.4*u,0,0),(1.0*u,0,0),.17*u,'cas2',10)
    loft(m,[sec(-4.4*u,.75*u,.6*u,.6*u,e=.3*u),sec(-3.5*u,.85*u,.7*u,.7*u,e=.3*u),sec(-3.0*u,.4*u,.35*u,.35*u)],r,C,.6,pk)
    for x,R1,n in{'fr':[(-1.0,1.35,10)],'cr':[(-.9,1.8,14)],'de':[(-.4,1.45,12),(-2.0,1.45,12)],'bb':[(-.3,2.5,20),(-2.0,2.1,18)]}[k]:
        for i in range(n):a=i*2*math.pi/n;M=TR(x*u)@RX(a);hw=R1*u*math.tan(math.pi/n)*.96;P=lambda p,q,h,M=M:M@V((p,q,R1*u+h));m.block(P,-.36*u,.36*u,-hw,hw,-.2*u,.16*u,'cas' if i%4 else 'cas2',.05*u);[m.quad(P,p*.2*u-.05*u,p*.2*u+.05*u,-hw*.6,hw*.6,.163*u,'win') for p in(-1,1)] if i%4 else mark('g',t,M@V((.3*u,0,(R1+.25)*u)))
        for i in range(4):a=i*math.pi/2+.4;m.tube((x*u,c_(a)*.15*u,s_(a)*.15*u),(x*u,c_(a)*R1*u,s_(a)*R1*u),.08*u,'cas2',7)
    for y in(-1,1):
        for i in range({'fr':1,'cr':2,'de':2,'bb':3}[k]):  # radiadores en flecha
            x=(-2.9+.1*i)*u;a=.45-.9*i/2;d=V((-1.5*u,y*2.5*u*c_(a),2.5*u*s_(a)));o=V((x,y*.7*u,.25*u-.3*u*i));q=V((-.75*u,0,0));sheet(m,[o,o+d,o+d+q*.7,o+q*1.3],'blue' if i==0 else 'cas2',.03);m.tube(o,o+d,.06*u,'cas',7);m.ball(o+d,.07*u,'luz',7,5)
        engine(m,t,-4.4*u,y*.42*u,.32*u,.31*u,C,.9);engine(m,t,-4.4*u,y*.42*u,-.32*u,.31*u,C,.9)
        loft(m,[sec(1.2*u,.1*u,.12*u,.12*u,y=1.0*u),sec(2.0*u,.2*u,.18*u,.18*u,y=1.15*u),sec(4.4*u,.03*u,.04*u,.04*u,y=.85*u,e=.02)],r,C,.4,pk*.7,.1,.2,flip=y<0);mark('g',t,(4.4*u,y*.85*u,0));turret(m,t,(1.7*u,y*.55*u,-.36*u),.32+.04*L,C,-1)
        if k=='bb':loft(m,[sec(-4.8*u,.4*u,.4*u,.4*u,y=2.3*u),sec(-3.6*u,.45*u,.45*u,.45*u,y=2.3*u),sec(-2.6*u,.15*u,.15*u,.15*u,y=2.2*u)],r,C,.5,pk,flip=y<0);engine(m,t,-4.8*u,y*2.3*u,0,.36*u,C,.9);m.tube((-3.8*u,y*.7*u,0),(-3.8*u,y*2.0*u,0),.14*u,'dark',7)
    if k=='de':m.tube((3.2*u,0,-.35*u),(6.4*u,0,-.2*u),.12*u,'cas2',10);m.ball((6.4*u,0,-.2*u),.12*u,'luz',10,7);mark('g',t,(6.4*u,0,-.2*u),2)
    for x in((3.2,) if k=='fr' else (3.0,.9)):turret(m,t,(x*u,0,(.34 if x>2 else .78)*u),.4+.04*L,C)

def myr(k,L,m,t,r):  # hongos: sombrero de proa, tallo, laminillas y micelio
    u=L/10
    def cap(M,R1,h,gl=True,ma='piel'):
        n=30;m.lathe([(R1*.18,-h*.05),(R1*.55,-h*.10),(R1*.92,-h*.02),(R1,h*.10),(R1*.94,h*.34),(R1*.72,h*.68),(R1*.40,h*.92),(0,h)],ma,n,M,{0:'piel2',1:'piel2',2:'piel2'})
        if gl:
            for i in range(int(16+R1*5)):a=i*2*math.pi/int(16+R1*5);p=lambda f,z:M@V((c_(a)*R1*f,s_(a)*R1*f,z));sheet(m,[p(.2,-h*.05),p(.9,-h*.02),p(.8,-h*.22),p(.3,-h*.42)],'luz' if i%4==0 else 'piel2',.015)
        for i in range(int(6+R1*3)):a=i*2.4;f=.25+.6*((i*5)%7)/7;zz=h*(1-f**2.4*.92);m.ball(M@V((c_(a)*R1*f*.97,s_(a)*R1*f*.97,zz*.98)),R1*(.06+.05*(i%3)),'piel2',8,5)
    R1={'fr':1.9,'cr':2.1,'de':1.45,'bb':2.7}[k]*u;xc={'fr':1.6,'cr':1.9,'de':1.8,'bb':1.9}[k]*u;cap(TR(xc)@AX,R1,(2.6 if k!='de' else 3.8)*u)
    S_=curve((xc,0,0),(-1*u,0,.5*u),(-4.2*u,0,0),18);flesh(m,S_,[(.62+.28*abs(math.sin(i*.55))+.2*(i/18))*u*(1.25 if k=='bb' else 1) for i in range(19)],'piel2',18,.9)
    n={'fr':3,'cr':6,'de':6,'bb':11}[k]
    for i in range(n):  # sombreros menores a los lados y arriba
        a=[.35,2.79,1.57,-.5,3.64][i%5];x=(.2-3.6*i/max(1,n-1))*u;d=V((.35,c_(a),s_(a))).normalized();l=(1.7+.5*((i*3)%4)/3)*u*(1.25 if k=='bb' else 1);p0=V((x,0,.25*u));p1=p0+d*l;flesh(m,curve(p0,p0+V((-.2*u,d.y*l*.7,d.z*l*.5)),p1,7),taper(.2*u,.13*u,7),'piel2',9);cap(TR(*p1)@d.to_track_quat('Z','Y').to_matrix().to_4x4(),(.62+.22*((i*5)%3))*u,.62*u,False,'piel' if i%3 else 'cas');gun(m,t,p1+d*.68*u,1,.09*u)
    for i in range({'fr':7,'cr':10,'de':10,'bb':15}[k]):  # micelio que cuelga detrás
        a=i*2.4;l=r.uniform(1.6,3.0)*u;p=V((-3.6*u,c_(a)*.5*u,s_(a)*.5*u));flesh(m,[p+V((-l*j/9,c_(a)*.09*u*j+math.sin(j*.9+i)*.07*u,s_(a)*.08*u*j+c_(j*.8+i)*.07*u)) for j in range(10)],taper(.12*u,.015*u,9),'piel2' if i%2 else 'cas',6);
        if i%3==0:m.ball(p+V((-l,c_(a)*.81*u,s_(a)*.72*u)),.06*u,'luz',7,5)
    for i in range(3):a=i*2.094+.5;jet(m,t,(-4.3*u,c_(a)*.45*u,s_(a)*.45*u),.28*u,'cas2')
    for i in range(6):a=i*math.pi/3;mark('g',t,(xc,c_(a)*R1,s_(a)*R1))
    if k in('de','bb'):m.lathe([(.5*u,-.4*u),(.42*u,.3*u),(.28*u,.35*u),(.2*u,.05*u),(0,0)],'cas2',16,TR(xc+(3.8 if k=='de' else 2.6)*u)@AX,{3:'luz'});mark('g',t,(xc+(4.2 if k=='de' else 3.0)*u,0,0),2)

def fighter(m,t,r):
    if SP in('sol','tha','jes','var'):
        loft(m,[sec(-.35,.09,.08,.07,e=.02),sec(.0,.11,.1,.07,e=.02),sec(.5,.02,.02,.02,e=.01)],r,C,2,.3,0,0)
        for y in(-1,1):sheet(m,[(.1,y*.08,0),(-.2,y*.45,.05 if SP!='jes' else .25),(-.42,y*.42,.05 if SP!='jes' else .25),(-.34,y*.08,0)],'blue' if SP!='sol' else 'solar',.012)
    elif SP in('lum','gra'):shard(m,(-.4,0,0),(.5,0,0),.14,'piel',.4,5);[shard(m,(-.35,y*.1,0),(.25,y*.42,.02),.07,'piel2',.4,4) for y in(-1,1)]
    elif SP=='ond':[sheet(m,[(.4,y*.02,0),(-.05,y*.5,.12),(-.18,y*.42,.1),(-.25,y*.04,0)],'piel',.02) for y in(-1,1)];flesh(m,[(.4,0,0),(.1,0,0),(-.3,0,0),(-.6,0,.02)],[.03,.09,.05,.01],'piel',8)
    elif SP=='myr':m.lathe([(.05,-.02),(.24,0),(.22,.1),(0,.26)],'piel',12,TR(.1)@AX,{0:'piel2'});flesh(m,[(.12,0,0),(-.15,0,0),(-.45,0,0)],[.08,.06,.03],'piel2',8)
    elif SP=='syl':m.ball((0,0,0),(.38,.1,.08),'piel',12,8);m.torus(.24,.03,'piel2',AX,18,6)
    else:m.ball((-.12,0,0),(.24,.12,.1),'piel',10,7);m.ball((.18,0,0),(.16,.1,.08),'piel2',10,7);[sheet(m,[(.1,y*.06,.06),(-.1,y*.42,.16),(-.4,y*.36,.14),(-.12,y*.05,.08)],'ala',.01) for y in(-1,1)]
    m.ball((-.36,0,0),.05,'luz',7,5)
FN=dict(vey=vey,sol=sol,lum=lum,tha=tha,jes=jes,ond=ond,gra=gra,syl=syl,var=var,myr=myr)[SP]
for i,k in enumerate(CL):
    t=f'{SP}_{k}';m=Mesh(t);FN(k,LEN[k],m,t,R(sum(map(ord,SP))+i));m.build(ang={'lum':18,'gra':24,'vey':50,'ond':60,'myr':55,'syl':50}.get(SP,30))
m=Mesh(SP+'_ft');fighter(m,SP+'_ft',R(1));m.build(ang=40)
export()
