# Unidades legendarias de las batallas 3D: guerreros de traje blanco, estrella de cristal y crucero del Anillo. Diseños propios.
# blender -b --factory-startup -P legendarias.py -- salida.glb   (lo llama construir.sh legendarias)
import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'taller.py'),encoding='utf-8').read())
for n,c in(('traje',(.9,.92,.95)),('gris',(.2,.22,.26)),('piel',(.7,.45,.33)),('pelo',(.04,.03,.03)),('luz',(.02,.05,.06)),('brasa',(.02,.05,.06)),('cristal',(.6,.8,.9))):mat(n,c,.1,.4)
ao_dist=lambda n:.25 if n[-2]=='g' else 1.6
# ---- Guerrero: cuerpo a lo largo de X (cabeza en +X, pecho hacia -Z); «giro» lo pone de pie
def curva(P,n):
    o=[]
    for i in range(len(P)-1):
        a,b,c,d=[V(P[max(0,min(len(P)-1,k))]) for k in(i-1,i,i+1,i+2)]
        for j in range(n):
            t=j/n;o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[V(P[-1])]
def miembro(m,P,R_,ma,n=12,k=5,sq=1.):
    pts=curva(P,k);rad=[p.x for p in curva([(q,0,0) for q in R_],k)];flesh(m,pts,rad,ma,n,sq)
def guerrero(nom,brD,brI,piD,piI,cara,alto,giro=False):
    m=Mesh(nom)
    miembro(m,[(-.2,0,.0),(-.05,0,.0),(.12,0,-.01),(.34,0,-.03),(.54,0,-.03),(.68,0,0),(.76,0,.01)],[.13,.175,.15,.2,.225,.17,.075],'traje',20,5,.70)
    miembro(m,[(-.03,0,0),(.03,0,0),(.08,0,-.005)],[.176,.172,.163],'gris',20,3,.74)
    m.tube((.72,0,.01),(.86,0,.02),.07,'piel',12)
    # peto: placas del pecho, hombreras y emblema con la luz del imperio
    for y in(-1,1):
        m.ball((.5,y*.1,-.115),(.12,.105,.055),'traje',14,8);m.ball((.63,y*.245,.0),(.115,.105,.11),'traje',14,9);m.ball((.66,y*.265,.045),(.085,.085,.07),'gris',12,7)
        miembro(m,[(.40,y*.085,-.150),(.30,y*.08,-.138),(.18,y*.07,-.128)],[.010,.012,.010],'luz',6,4)
        miembro(m,[(.62,y*.07,.14),(.4,y*.07,.148),(.12,y*.07,.105)],[.011,.013,.011],'luz',6,4)
    for y,b in((-1,brD),(1,brI)):
        h,c,f=V((.63,y*.27,0)),V(b[0]),V(b[1]);miembro(m,[h,h.lerp(c,.5),c],[.092,.088,.066],'traje');miembro(m,[c,c.lerp(f,.35),f],[.066,.074,.05],'traje')
        d=(f-c).normalized();miembro(m,[c.lerp(f,.5),c.lerp(f,.75),f],[.078,.07,.056],'gris');m.ball(f+d*.055,(.075,.068,.068),'gris',12,8);m.tube(c.lerp(f,.46),c.lerp(f,.5),.082,'luz',12)
    for y,b in((-1,piD),(1,piI)):
        h,k,t=V((-.12,y*.088,0)),V(b[0]),V(b[1]);m.ball(h,(.115,.112,.115),'traje',16,10);miembro(m,[h,h.lerp(k,.4),k],[.11,.112,.078],'traje');miembro(m,[k,k.lerp(t,.35),t],[.078,.088,.05],'traje')
        miembro(m,[k.lerp(t,.42),k.lerp(t,.7),t],[.093,.075,.06],'gris');d=(t-k).normalized();p=V(b[2]).normalized();miembro(m,[t-p*.05,t+p*.08,t+p*.2],[.06,.058,.034],'gris',10,4,.75);m.tube(k.lerp(t,.38),k.lerp(t,.41),.094,'luz',12)
    # cabeza: cráneo, mandíbula, pelo corto y ojos encendidos
    f,u=V(cara).normalized(),V(alto).normalized();y=u.cross(f);c=V((.95,0,.03))+u*.02;M=Matrix((( f.x,y.x,u.x,c.x),(f.y,y.y,u.y,c.y),(f.z,y.z,u.z,c.z),(0,0,0,1)))
    m.ball((0,0,.02),(.112,.092,.115),'piel',18,12,M);m.ball((.038,0,-.055),(.072,.062,.07),'piel',14,9,M);m.ball((.116,0,-.008),(.02,.014,.03),'piel',8,6,M)
    m.ball((-.022,0,.052),(.116,.1,.105),'pelo',18,11,M)
    for q in(-1,1):m.ball((.098,q*.036,.02),(.014,.017,.009),'luz',8,5,M);m.ball((0,q*.094,.005),(.022,.012,.03),'piel',8,6,M);m.ball((.1,q*.036,.038),(.014,.026,.007),'pelo',8,5,M)
    if giro:G=Matrix.Rotation(-math.pi/2,4,'Y');m.v=[G@p for p in m.v]
    m.build(ang=62,ao=.7)
A_=((-.62,-.11,-.03),(-1.08,-.09,.04),(-1,0,.12))
guerrero('leg_gu',((.98,-.29,-.02),(1.36,-.16,-.02)),((.36,.42,.02),(.07,.33,-.06)),A_,((-.55,.15,-.13),(-.98,.12,.05),(-1,0,.3)),(.86,0,-.5),(.5,0,.86))
guerrero('leg_gp',((.80,-.5,-.18),(.86,-.26,-.62)),((.42,.52,.1),(.62,.42,-.2)),((-.45,-.26,-.28),(-.86,-.24,-.04),(-.3,0,-1)),((-.6,.22,.08),(-1.0,.2,.32),(-.7,0,-.6)),(0,0,-1),(1,0,0),True)
guerrero('leg_gi',((.32,-.44,-.02),(.02,-.36,-.13)),((.32,.44,-.02),(.02,.36,-.13)),((-.6,-.12,-.03),(-1.05,-.11,.05),(-.75,0,-.6)),((-.57,.13,-.09),(-1.0,.11,.03),(-.75,0,-.6)),(0,0,-1),(1,0,0),True)
# ---- Estrella de cristal: luna acorazada y agrietada; la boca (+X) concentra el rayo entre seis garras
r=R(104);m=Mesh('leg_lu');t='leg_lu';RR=3.0;BO=.62
S=lambda a,p,h:V(((RR+h)*math.cos(p),(RR+h)*math.sin(p)*math.cos(a),(RR+h)*math.sin(p)*math.sin(a)))
grieta=lambda a,p:min(abs((a-(c+.35*math.sin(p*w)+.12*math.sin(p*9+c))+math.pi)%(2*math.pi)-math.pi)*math.sin(p) for c,w in((.4,2.1),(2.6,1.7),(4.5,2.6)))
Rx=Matrix.Rotation(math.pi/2,4,'Y');m.lathe([((RR-.14)*math.sin(BO+(math.pi-BO)*(1-i/30)),(RR-.14)*math.cos(BO+(math.pi-BO)*(1-i/30))) for i in range(31)],'brasa',60,Rx);N=22
for i in range(N):
    p0,p1=BO+(math.pi-BO)*i/N,BO+(math.pi-BO)*(i+1)/N;pm=(p0+p1)/2;n=max(4,round(2*math.pi*math.sin(pm)/.15));of=r.random()
    j=0
    while j<n:
        w=1 if r.random()<.55 else 2;w=min(w,n-j);a0,a1=(j+of)*2*math.pi/n,(j+w+of)*2*math.pi/n;j+=w;am=(a0+a1)/2
        if grieta(am,pm)<.045:continue
        g=.012/max(.15,math.sin(pm));H=r.choice([.0,.03,.05,.09]);P=lambda u,v,h:S(u,v,h);k=r.random();ma='hull' if k<.62 else 'hull2' if k<.92 else 'dark'
        m.block(lambda u,v,h:S(a0+(a1-a0)*u,p1+(p0-p1)*v,h),.03,.97,.03,.97,-.2,H,ma,.02,max(1,w))
        L=lambda u,v,h:S(a0+(a1-a0)*u,p1+(p0-p1)*v,h)
        for _ in range(r.randint(1,4)):
            u,v=r.uniform(.08,.62),r.uniform(.1,.62);m.block(L,u,u+r.uniform(.1,.3),v,v+r.uniform(.1,.3),H-.02,H+r.uniform(.02,.11),r.choice(['hull2','hull','dark']),.012)
        if r.random()<.55:
            v=r.uniform(.15,.85)
            for q in range(3*w):
                if r.random()<.7:m.quad(L,(q+.3)/(3*w),(q+.62)/(3*w),v-.03,v+.03,H+.006,'win')
z0,r0=RR*math.cos(BO),RR*math.sin(BO)
m.lathe([(r0+.16,z0-.12),(r0+.2,z0+.1),(r0+.06,z0+.2),(r0-.1,z0+.1),(r0-.16,z0-.2),(r0-.34,z0-.3),(r0-.4,z0-.75),(r0-.62,z0-.85),(r0-.7,z0-1.3),(.5,z0-1.5),(0,z0-1.5)],'hull2',48,Rx,{1:'hull',3:'dark',4:'luz',5:'dark',6:'hull2',7:'luz',8:'dark',9:'luz'})
shard(m,(z0-1.5,0,0),(z0+.75,0,0),.42,'cristal',.42,6)
for i in range(6):
    a=i*math.pi/3+.26;q=lambda rr,x:V((x,rr*math.cos(a),rr*math.sin(a)));s=q(.42,z0-1.35);shard(m,s,q(.75,z0-.35),.16,'cristal',.4,5)
    M=Matrix.Rotation(a,4,'X');seg=[((r0+.05,z0-.05),(r0+.28,z0+.75),.24,.2),((r0+.28,z0+.75),(r0+.08,z0+1.5),.2,.12),((r0+.08,z0+1.5),(r0-.45,z0+1.95),.12,.05)]
    for(ra,xa),(rb,xb),wa,wb in seg:
        A0,B0=M@V((xa,ra,0)),M@V((xb,rb,0));m.tube(A0,B0,wa,'hull2',8,wb);m.ball(B0,wb*1.35,'dark',10,7)
        for h in(-1,1):m.tube(A0.lerp(B0,.1)+M@V((0,wa*.7,h*wa*.7)),A0.lerp(B0,.9)+M@V((0,wb*.7,h*wb*.7)),.03,'luz',6)
    T=M@V((z0+1.98,r0-.5,0));m.ball(T,.09,'cristal',10,7);mark('g',t,T)
mark('g',t,(z0+2.5,0,0),3);m.build(ang=28)
# ---- Crucero del Anillo: bloque acorazado con proa en horquilla y cañón de riel a lo largo
r=R(131);m=Mesh('leg_cr');t='leg_cr';C=dict(h='hull',h2='hull2',p='blue',w='win',g='cyan')
bx=lambda x,w,T_,b,y=0,z=0,e=.45:(x,y,z,w,min(e,T_*.7,b*.7),T_,b,w*.86,w*.86)
loft(m,[bx(-6.6,1.0,.8,.7),bx(-5.8,1.35,1.05,.9),bx(-2.2,1.4,1.1,.95),bx(-1.6,1.05,.85,.8),bx(1.4,1.0,.8,.75),bx(2.0,1.2,.75,.8)],r,C,1.15,1.1)
loft(m,[bx(-5.2,.7,.55,.1,0,1.05,.2),bx(-3.0,.75,.6,.1,0,1.1,.2),bx(-2.5,.4,.3,.1,0,1.05,.1)],r,C,.6,.9,.3,.6)
P=lambda u,v,h:V((-4.4+u,v,1.62+h));m.block(P,-.3,.75,-.42,.42,0,.42,'hull',.06);m.block(P,-.15,.35,-.95,.95,.12,.26,'hull2',.04);m.quad(lambda u,v,h:V((-3.64+h,u,1.86+v)),-.34,.34,-.05,.07,.005,'win')
for f in(False,True):
    y=-1 if f else 1
    loft(m,[bx(-5.4,.36,.62,.62,1.75),bx(-4.6,.46,.8,.78,1.85),bx(-2.4,.46,.8,.78,1.85),bx(-1.9,.28,.5,.5,1.7)],r,C,.9,1.,.3,.35,flip=f)
    loft(m,[bx(1.6,.34,.62,.66,.86),bx(2.6,.46,.78,.82,.98),bx(5.6,.42,.70,.74,.92),bx(7.0,.24,.42,.5,.78),bx(7.25,.18,.3,.36,.74)],r,C,.95,1.,.3,.2,flip=f)
    for x in(-4.9,-4.1,-3.3,-2.7):m.block(lambda u,v,h,x=x:V((x+u,y*(2.31+h),v*y)),-.26,.26,-.34,.34,-.02,.05,'dark',.02);m.quad(lambda u,v,h,x=x:V((x+u,y*(2.37+h),v*y)),-.2,.2,-.05,.05,0,'win')
    m.block(lambda u,v,h:V((u,y*(1.42+h),v*y)),2.8,5.4,-.5,.5,-.05,.09,'blue',.05,2);m.block(lambda u,v,h:V((-1.4+u,y*(1.0+h),v*y)),0,2.6,-.42,.42,0,.16,'dark',.03,3)
    for k in range(5):m.tube((-1.2+k*.52,y*1.12,-.36),(-1.2+k*.52,y*1.12,.36),.07,'hull2',7)
    engine(m,t,-6.6,y*.52,.32,.42,A,1.1);engine(m,t,-6.6,y*.52,-.38,.34,A);engine(m,t,-5.4,y*1.78,.0,.4,A,1.)
    for x in(-3.9,-2.9):turret(m,t,(x,y*1.85,.8),.85,A);turret(m,t,(x,y*1.85,-.78),.75,A,-1)
    turret(m,t,(3.4,y*1.0,.8),.75,A);turret(m,t,(4.8,y*.95,-.74),.7,A,-1)
    for i in range(4):
        for j in range(2):m.tube((-1.0+i*.42,y*(.3+j*.34),.78),(-1.0+i*.42,y*(.3+j*.34),.9),.11,'dark',10)
    m.tube((2.0,y*.2,0),(6.9,y*.2,0),.075,'hull2',8)
for z in(-.24,.24):m.tube((1.8,0,z),(7.0,0,z),.1,'hull2',8)
for k in range(9):x=2.4+k*.54;M=Matrix.Translation((x,0,0))@Rx;m.lathe([(.17,-.07),(.3,-.07),(.3,.07),(.17,.07),(.17,-.07)],'dark' if k%2 else 'hull2',16,M,{2:'luz' if k%2 else 'hull2'})
turret(m,t,(-.6,0,-.8),.9,A,-1);ant(m,(-5.0,.4,1.7),1.0,A);ant(m,(-5.0,-.4,1.7),.8,A);mark('g',t,(7.1,0,0),3);m.build(ang=28)
export()
