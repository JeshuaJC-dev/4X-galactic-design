# Los seis megaproyectos en sus cuatro etapas de obra. Diseños propios.
# blender -b --factory-startup -P src/megaproyectos/obras.py -- carpeta [claves] [lado] [etapas]   →  carpeta/mega-<clave>-<1..4>.png
# Reutiliza las mallas y los materiales de src/precursores/ruinas.py. Después: node src/megaproyectos/webp.cjs carpeta
# En cada modelo, E es la etapa (1 cimientos, 2 armazón, 3 ensamblaje, 4 en marcha): lo que falta por montar no se crea o queda en andamios.
import os,sys
R_=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../precursores/ruinas.py'),encoding='utf-8').read()
i_,j_,k_=R_.index('def arq()'),R_.index('def mat('),R_.index('for K in KS:')
exec(R_[:i_]);exec(R_[j_:k_])
KS=A[1].split(',') if len(A)>1 and A[1] else ['matriz','megaast','recolector','puente','corona','archivo'];L=int(A[2]) if len(A)>2 else 480;ET=[int(x) for x in A[3]] if len(A)>3 else [1,2,3,4]
COL=dict(matriz=(.10,.62,.85),megaast=(1,.42,.08),recolector=(1,.60,.12),puente=(.38,.20,1),corona=(1,.40,.05),archivo=(.12,.85,.50))
HC=dict(matriz=(.44,.48,.54),megaast=(.46,.44,.42),recolector=(.50,.44,.34),puente=(.40,.40,.52),corona=(.40,.37,.36),archivo=(.46,.52,.50))
rot=lambda x=0,y=0,z=0:Euler((x,y,z)).to_matrix().to_4x4();tr=lambda x,y,z:Matrix.Translation((x,y,z));pi=math.pi;C,Sn=math.cos,math.sin
def cub(m,c,h,r,n=40,R=None,lz=.12,mt=0):   # bloque con placas, girado si hace falta
    i=len(m.v);j=len(m.m);m.box((0,0,0),h,mt);m.cover((0,0,0),h,r,n,.008,.05,lz);T=Matrix.Translation(V(c))@(R or Matrix())
    for q in range(i,len(m.v)):m.v[q]=T@m.v[q]
def andamio(m,c,h,r,n=26):   # jaula de vigas alrededor de lo que se está montando
    c=V(c)
    for _ in range(n):
        a=r.randrange(3);p=V([r.choice((-1,1))*h[k] if k!=a else 0 for k in range(3)])
        for k in range(3):
            if k!=a and r.random()<.5:p[k]=r.uniform(-1,1)*h[k]
        d=V((0,0,0));d[a]=h[a]*r.uniform(.4,1);m.beam(c+p-d,c+p+d,.010)
        if r.random()<.25:m.box(c+p+d,(.022,.022,.022),1)
def grua(m,p,l,r,s=1):
    p=V(p);m.beam(p,p+V((0,0,l)),.022);e=p+V((s*l*.8,-l*.2,l*1.15));m.beam(p+V((-s*l*.25,0,l*.95)),e,.014);m.beam(e,e-V((0,0,l*.5)),.004);m.box(e-V((0,0,l*.53)),(.06,.05,.04));m.box(e,(.02,.02,.02),1)
def chatarra(m,r,n,R,z=0):   # barcazas y piezas esperando turno
    for i in range(n):
        a=r.uniform(0,6.283);q=R*r.uniform(.9,1.12);p=V((q*C(a),q*Sn(a),z+r.uniform(-.25,.25)));t=rot(0,0,a+r.uniform(-.4,.4)).to_3x3();m.box(p,(.12,.04,.03),0,t);m.box(p+t@V((.03,0,.04)),(.05,.035,.02),2,t);m.box(p+t@V((-.125,0,0)),(.01,.025,.018),1,t)
def matriz(E):   # tres antenas gigantes sobre un trípode orbital
    m=M();r=random.Random(5);cub(m,(0,0,-.55),(.42,.42,.24),r,130);m.ring(.62,40,(.07,.08),0,tr(0,0,-.55));m.ring(.71,40,(.012,.02),1,tr(0,0,-.55),.4)
    m.tube((0,0,-.8),(0,0,-1.5),.12,18);cub(m,(0,0,-1.45),(.2,.2,.12),r,40)
    for i in range(3):
        a=6.28319*i/3+.45;d=V((C(a),Sn(a),0));c=d*1.45+V((0,0,.15 if i else .55))
        if E<2:
            m.beam(d*.5+V((0,0,-.5)),d*.95+V((0,0,-.3)),.05);andamio(m,d*1.1+V((0,0,-.1)),(.24,.24,.24),r,16);continue
        m.beam(d*.5+V((0,0,-.5)),c-d*.12,.07);m.beam(d*.55+V((0,0,-.75)),c-d*.2-V((0,0,.2)),.03);cub(m,c,(.13,.13,.13),r,26)
        ax=(d+V((0,-.75,.55))).normalized();T=Matrix.Translation(c)@ax.to_track_quat('Z','Y').to_matrix().to_4x4()
        nr=2 if E==2 else 6
        for k in range(nr):   # plato: aros cada vez más abiertos
            R=.16+.155*k;z=.16+.34*(R/.95)**2;m.ring(R,18+k*7,(.074,.012),0 if k%2 else 2,T@tr(0,0,z)@rot(0,0,0),.05,(lambda q,k=k:E==3 and (q*7+k*3+i)%11<3))
        for k in range(12):   # nervios
            b=6.28319*k/12;R=.98 if E>2 else .8;m.beam(T@V((.1*C(b),.1*Sn(b),.12)),T@V((R*C(b),R*Sn(b),.12+.34*(R/.95)**2)),.014)
        if E>2:
            m.ring(1.0,48,(.022,.03),0,T@tr(0,0,.52));
            for k in range(3):b=6.28319*k/3;m.beam(T@V((.8*C(b),.8*Sn(b),.42)),T@V((0,0,1.05)),.012)
            m.box(T@V((0,0,1.05)),(.05,.05,.07),1 if E==4 else 0)
        if E==4:m.ring(1.03,60,(.01,.012),1,T@tr(0,0,.53),.25);[m.ring(.05+.05*k,20,(.008,.008),1,T@tr(0,0,1.16+.12*k)) for k in range(3)]
    if E<4:grua(m,(.3,-.3,-.3),.8,r);chatarra(m,r,7,1.7,-.5)
    if E==4:m.tube((0,0,-.3),(0,0,.45),.09,16);m.ring(.1,16,(.012,.02),1,tr(0,0,.4));m.beam((0,0,.4),(0,0,1.0),.014);m.box((0,0,1.0),(.03,.03,.03),1)
    return m
def megaast(E):   # dique de costillas con una nave enorme dentro
    m=M();r=random.Random(9);n=11
    for s in(-1,1):cub(m,(0,s*.95,-.75),(2.3,.10,.10),r,170);m.beam((-2.3,s*.95,-.62),(2.3,s*.95,-.62),.014,1)
    for i in range(6):m.beam((-2.1+i*.84,-.95,-.78),(-2.1+i*.84,.95,-.78),.045)
    up={1:3,2:n,3:n,4:n}[E]
    for i in range(up):   # costillas
        x=-2.1+i*.42;m.ring(1.05,26,(.055,.05),0,tr(x,0,-.05)@rot(0,pi/2),0,lambda q:False,-.5 if E>1 else 1.6,pi+.5 if E>1 else 4.6)
        if E>2 or i%2==0:m.ring(.985,26,(.008,.02),1,tr(x,0,-.05)@rot(0,pi/2),.3,None,-.4,pi+.4)
        if E>1 and i<n-1:
            for a in(.35,1.2,pi-1.2,pi-.35):m.beam((x,1.05*Sn(a-pi/2),-.05+1.05*C(a-pi/2)),(x+.42,1.05*Sn(a-pi/2),-.05+1.05*C(a-pi/2)),.018)
    if E>1:   # quilla y casco dentro del dique
        m.beam((-1.9,0,-.25),(1.9,0,-.25),.07)
        k=(0,0,5,9,9)[E]
        for i in range(k):x=-1.75+i*.42;h=.34-.05*abs(i-5)*.8;cub(m,(x,0,-.12),(.20,h*.95,h*.7),r,60,None,.2,0)
        for i in range(k,9):x=-1.75+i*.42;m.ring(.32,14,(.02,.02),0,tr(x,0,-.12)@rot(0,pi/2))
    if E>2:cub(m,(-.5,0,.28),(.3,.13,.10),r,40,None,.4);[m.tube((1.8,y,-.12),(2.12,y,-.12),.12,16,0,.09,1) for y in(-.2,.2)]
    for x,s in((-1.2,1),(.6,-1),(1.7,1)):   # torres con brazos
        if E>1 or s<0:cub(m,(x,s*1.22,.05),(.12,.10,.85),r,60);m.beam((x,s*1.2,.75),(x+.1,s*.35,.5),.03);m.box((x+.1,s*.33,.47),(.05,.05,.05),1)
    if E==4:
        for s in(-1,1):cub(m,(0,s*1.32,-.75),(1.2,.14,.2),r,90,None,.3)
        for i in range(8):m.box((-2.9-.0*i,(-.5 if i%2 else .5),-.6+.02*i),(.015,.015,.015),1)
        for i in range(5):m.box((-2.55-.22*i,-.62,-.72),(.03,.03,.012),1);m.box((-2.55-.22*i,.62,-.72),(.03,.03,.012),1)
        m.beam((-2.3,-.62,-.76),(-3.55,-.62,-.76),.02);m.beam((-2.3,.62,-.76),(-3.55,.62,-.76),.02)
    else:andamio(m,(1.2,0,-.05),(.9,.5,.5),r,30);chatarra(m,r,8,2.0,-.3)
    return m
def recolector(E):   # espejos en abanico alrededor de un colector
    m=M();r=random.Random(12);T=rot(pi/2-.35,0,.35)
    m.tube(T@V((0,0,-.7)),T@V((0,0,.35)),.24,28);m.ring(.29,28,(.05,.07),0,T@tr(0,0,-.1));m.ring(.29,28,(.05,.05),0,T@tr(0,0,-.5));cub(m,T@V((0,0,-.85)),(.2,.2,.2),r,60,T)
    if E>1:[m.ring(.25,28,(.012,.02),1,T@tr(0,0,z)) for z in(.05,.2)]
    n=12;h={1:0,2:0,3:7,4:12}[E]
    for i in range(n):
        a=6.28319*i/n;Q3=T@rot(0,0,a)
        if E==1 and i%3:continue
        m.beam(Q3@V((.25,0,-.1)),Q3@V((.75 if E==1 else 2.0,0,.25 if E>1 else .05)),.026)
        if E>1:m.beam(Q3@V((.25,0,-.5)),Q3@V((1.4,0,.12)),.013)
        W=Q3@tr(1.32,0,.13)@rot(0,-.19,0)
        if i<h:
            for u in range(4):   # panel de espejo por tramos
                for s in(-1,1):m.box(W@V((-.52+u*.36,s*(.10+.05*u),.02)),(.165,.09+.045*u,.010),2,W.to_3x3());
            m.beam(W@V((-.7,.0,.035)),W@V((.72,0,.035)),.010,1 if E==4 else 0)
            for s in(-1,1):m.beam(W@V((-.70,s*.19,.02)),W@V((.74,s*.52,.02)),.014)
        elif E>1:
            for s in(-1,1):m.beam(W@V((-.70,s*.19,.02)),W@V((.74,s*.52,.02)),.011)
            m.beam(W@V((.74,-.52,.02)),W@V((.74,.52,.02)),.011)
    if E>1:m.ring(2.05,96,(.03,.04),0,T@tr(0,0,.27),.0 if E>2 else .35)
    if E==4:m.ring(2.10,96,(.010,.012),1,T@tr(0,0,.27),.4);m.tube(T@V((0,0,.35)),T@V((0,0,.75)),.13,24);m.ring(.11,24,(.05,.05),1,T@tr(0,0,.82))
    else:andamio(m,T@V((.9,-.5,.2)),(.3,.3,.3),r,18);chatarra(m,r,8,1.9 if E>1 else 1.1)
    return m
def puente(E):   # dos agujas curvas que sostienen el paso de luz
    m=M();r=random.Random(21);T=rot(pi/2-.12,0,.5);a1={1:.55,2:1.5,3:2.35,4:2.62}[E];cub(m,(0,0,-1.95),(.55,.30,.20),r,150);cub(m,(0,0,-2.25),(.28,.2,.16),r,50)
    for s in(-1,1):
        f=lambda a:T@V((1.62*Sn(a)*s,-1.62*C(a),0));N=int(a1/.075)
        for i in range(N):   # aguja: segmentos cada vez más finos
            a,b=i*.075,(i+1)*.075;w=.23*(1-a/3.6);p,q=f(a),f(b);mt=0
            if E==2 and i>8:m.beam(p,q,w*.25);m.ring(w*.8,8,(.012,.02),0,Matrix.Translation(p)@(q-p).to_track_quat('Z','Y').to_matrix().to_4x4());continue
            m.beam(p,q,w*.92,mt,w*.62);
            if i%2==0:m.beam(p.lerp(q,.2),p.lerp(q,.75),w*1.12,0,w*.78)
            if r.random()<.6:k=(q-p).to_track_quat('Z','Y').to_matrix();m.box(p+k@V((r.choice((-1,1))*w,r.uniform(-.4,.4)*w,0)),(.03,.03,.05),0,k)
            if E>2:g=lambda x,R:T@V((R*Sn(x)*s,-R*C(x),0));m.beam(g(a,1.62-w*1.0),g(b,1.62-w*1.0),.012,1)
        if E>2:
            for a in(.8,1.45,2.1):   # anclas y emisores
                o=T@V((1.95*Sn(a)*s,-1.95*C(a),0));m.beam(f(a),o,.04);cub(m,o,(.09,.09,.09),r,20,None,.3)
    for k in range(10):
        if E>1:a=(k+.5)*.18-.9;m.beam(T@V((1.8*Sn(a),-1.8*C(a),.16)),T@V((1.8*Sn(a+.18),-1.8*C(a+.18),.16)),.02)
    if E==4:   # el paso abierto
        for k in range(7):
            R=1.28-k*.17;m.ring(R,64,(.018-.0015*k,.006),1,T@tr(0,0,-.05*k)@rot(0,0,k*.4),.25+.07*k)
        for k in range(60):a=r.uniform(0,6.283);R=1.25*math.sqrt(r.random());m.box(T@V((R*C(a),R*Sn(a),-.25*(1.3-R))),(.05,.006,.006),1,T.to_3x3()@Matrix.Rotation(a+1.57,3,'Z'))
    else:grua(m,(.5,-.1,-1.75),.8,r);grua(m,(-.5,.1,-1.75),.7,r,-1);andamio(m,(0,0,-1.6),(.5,.3,.3),r,20);chatarra(m,r,7,1.5,-1.2)
    return m
def corona(E):   # anillo de púas que ciñe la estrella
    m=M();r=random.Random(31);T=rot(.42,.16,0);n=16;k={1:4,2:n,3:n,4:n}[E]
    for i in range(420):   # la estrella en el centro
        z=1-2*(i+.5)/420;a=i*2.39996;d=V((math.sqrt(1-z*z)*C(a),math.sqrt(1-z*z)*Sn(a),z));m.box(d*.60,(.052,.052,.012),1,d.to_track_quat('Z','Y').to_matrix())
    for i in range(n):
        a=6.28319*i/n;Q3=T@rot(0,0,a);big=i%2==0
        if E==1:
            if i%4==0:cub(m,Q3@V((1.6,0,0)),(.16,.26,.12),r,50,Q3);andamio(m,Q3@V((1.6,0,0)),(.25,.3,.25),r,12)
            continue
        cub(m,Q3@V((1.6,0,0)),(.10,.18,.10),r,24,Q3)
        if E>2 or i%4==0:   # púas hacia fuera y bobinas hacia la estrella
            l=(.72 if big else .42);m.beam(Q3@V((1.7,0,0)),Q3@V((1.7+l,0,.32*l)),.055,0,.03);m.beam(Q3@V((1.7,0,.05)),Q3@V((1.7+l*.9,0,.32*l*.9+.045)),.010,1 if E==4 else 0)
            m.tube(Q3@V((1.52,0,0)),Q3@V((1.12,0,0)),.06,12);m.ring(.07,12,(.012,.014),1,Q3@tr(1.2,0,0)@rot(0,pi/2))
    if E>1:
        sk=(lambda q:(q*5)%13<5) if E==2 else None
        for z in(-.10,.10):m.ring(1.6,112,(.045,.018),0,T@tr(0,0,z),0,sk)
        m.ring(1.6,112,(.02,.09),0,T,.1,sk);m.ring(1.49,112,(.008,.045),1 if E>2 else 0,T,.35,sk)
    if E>2:
        U=T@rot(1.1,.3,0);m.ring(1.02,84,(.03,.05),0,U,.05,(lambda q:q%7<3) if E==3 else None);m.ring(.985,84,(.008,.02),1,U,.4)
    if E==4:
        U=T@rot(-.9,.5,0);m.ring(1.22,96,(.025,.04),0,U,.05);m.ring(1.19,96,(.008,.02),1,U,.4)
        for i in range(8):a=6.28319*i/8;q=[T@V(((2.42+.05*j)*C(a),(2.42+.05*j)*Sn(a),.23)) for j in(0,2)];m.beam(q[0],q[1],.03,1)
    else:chatarra(m,r,12,2.0)
    return m
def archivo(E):   # biblioteca vertical: pisos de estanterías en espiral
    m=M();r=random.Random(44);N={1:2,2:5,3:9,4:12}[E];m.tube((0,0,-1.75),(0,0,-1.75+(.6 if E==1 else .33*N+.3)),.16,20);m.ring(.17,20,(.014,.02),1,tr(0,0,-1.5))
    for k in range(3):m.ring(.35+.22*k,40,(.12,.05),0,tr(0,0,-1.85-.10*k),.04)
    m.tube((0,0,-2.0),(0,0,-2.9),.10,14,0,.04,1);[m.ring(.13,14,(.03,.03),0,tr(0,0,-2.1-.2*k)) for k in range(4)]
    for j in range(12 if E>1 else 3):
        z=-1.5+.33*j;R=1.05-.045*abs(j-4.5)*1.5+(.12 if j%3==0 else 0);n=22;full=j<N
        if not full:
            if j<N+3 and E>1:m.ring(R,18,(.012,.012),0,tr(0,0,z));[m.beam((R*C(q*.785),R*Sn(q*.785),z),(R*C(q*.785),R*Sn(q*.785),z+.33),.010) for q in range(8)]
            continue
        m.ring(R,44,(.10,.018),0,tr(0,0,z-.13),.02);m.ring(R,44,(.10,.018),0,tr(0,0,z+.13),.02)
        for i in range(n):
            a=6.28319*(i+.5*j)/n;Q3=rot(0,0,a)
            if (i+j*3)%n<3:continue   # hueco en espiral
            m.box(Q3@V((R,0,z)),(.085,.10,.105),0,Q3.to_3x3())
            for q in range(4):
                if r.random()<.75:m.box(Q3@V((R+.088,-.072+.048*q,z)),(.008,.014,r.uniform(.05,.095)),1 if r.random()<(.55 if E==4 else .22) else 2,Q3.to_3x3())
        for i in range(4):a=6.28319*i/4+j*.27;m.beam((.15*C(a),.15*Sn(a),z),(R*C(a),R*Sn(a),z),.028)
    if E==4:
        zt=-1.5+.33*12;m.ring(.62,40,(.05,.05),0,tr(0,0,zt));m.beam((0,0,zt-.2),(0,0,zt+.75),.03,0,.02);m.box((0,0,zt+.35),(.10,.10,.10),1,rot(.6,.6,0).to_3x3());[m.ring(.24+.07*k,36,(.010,.012),1,tr(0,0,zt+.35)@rot(.5*k,.4*k-.3,0),.2) for k in range(3)]
        for i in range(26):a=r.uniform(0,6.283);R=r.uniform(1.35,1.7);z=r.uniform(-1.3,2.2);m.box((R*C(a),R*Sn(a),z),(.05,.008,.07),2 if i%3 else 1,rot(r.random(),r.random(),a).to_3x3())
    else:grua(m,(.45,-.35,-1.75+(.33*N if E>1 else .3)),.7,r);andamio(m,(0,0,-1.5+.33*N),(.8,.8,.2),r,24);chatarra(m,r,6,1.4,-1.2)
    return m
B_=R_[k_:].replace("m=globals()[K]();","m=globals()[K](E);").replace("mat('h',(.40,.41,.44),.5,.5)","mat('h',HC[K],.55,.42)").replace("c,3.2)","c,(.9,1.0,1.1,1.5)[E-1])").replace("mat('p',(.05,.22,.07),0,.8)","mat('p',PC[K],.35,.4)").replace("'precursor-'+K+'.png'","'mega-%s-%d.png'%(K,E)").replace("(.75 if K=='arq' else .25,-1,.32 if K=='vig' else .5)","DC[K]").replace("4.2,(1,.93,.82)","5.4,(1,.94,.85)").replace("samples=48","samples=40").replace("print('ruina'","print('obra',E")
PC=dict(matriz=(.62,.68,.74),megaast=(.60,.28,.06),recolector=(.80,.62,.26),puente=(.5,.5,.6),corona=(.5,.3,.1),archivo=(.62,.50,.30))
DC=dict(matriz=(.2,-1,.30),megaast=(-.75,-1,.45),recolector=(.1,-1,.12),puente=(.1,-1,.10),corona=(.1,-1,.42),archivo=(.25,-1,.22))
B_=B_.replace("for K in KS:","for K,E in [(k,e) for k in KS for e in ET]:",1)
# misma cámara para las cuatro etapas: encuadra la unión de todas
B_=B_.replace('for v in m.v[::7] for x in v]','for e in(1,2,3,4) for v in globals()[K](e).v[::7] for x in v]')
exec(B_)
