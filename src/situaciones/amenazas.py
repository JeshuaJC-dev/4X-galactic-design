# Las dos amenazas de media partida: la nave del caudillo (cau) y el Gran Reloj (maq). Diseños propios.
# blender -b --factory-startup -P src/situaciones/amenazas.py -- carpeta [cau,maq] [lado]   →  carpeta/crisis-<clave>.png
# Reutiliza las mallas, los materiales y la escena de src/precursores/ruinas.py.
import os,sys,re
R_=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../precursores/ruinas.py'),encoding='utf-8').read()
i_,j_,k_=R_.index('def arq()'),R_.index('def mat('),R_.index('for K in KS:')
exec(R_[:i_]);exec(R_[j_:k_])
KS=A[1].split(',') if len(A)>1 else ['cau','maq'];COL=dict(cau=(1,.36,.06),maq=(.62,.85,1));HC=dict(cau=(.56,.47,.42),maq=(.52,.43,.28))
rot=lambda x=0,y=0,z=0:Euler((x,y,z)).to_matrix().to_4x4()
def gear(m,T,R,n,w,h,r,spokes=6,hub=.22,lz=.12,luz=True):   # rueda dentada en el plano XY de T
    N=max(36,n*3);m.ring(R-w/2,N,(w/2,h),0,T);m.ring(R-w*.5,N,(w*.28,h*1.25),0,T,.25);T3=T.to_3x3()
    for i in range(n):a=6.28319*i/n;m.box(T@V(((R+w*.32)*math.cos(a),(R+w*.32)*math.sin(a),0)),(w*.38,math.pi*R/n*.5,h*.9),0,T3@Matrix.Rotation(a,3,'Z'))
    if luz:
        for s in(-1,1):m.ring(R-w*.86,N,(.012,.008),1,T@Matrix.Translation((0,0,s*h*1.02)),.35)
    for i in range(spokes):
        a=6.28319*(i+.5)/spokes;c=T@V(((R-w+hub)/2*math.cos(a),(R-w+hub)/2*math.sin(a),0));b=((R-w-hub)/2+.02,w*.2,h*.55);Q3=T3@Matrix.Rotation(a,3,'Z');m.box(c,b,0,Q3)
        for q in range(9):u=r.uniform(-.9,.9);m.box(c+Q3@V((b[0]*u,r.uniform(-.6,.6)*b[1],b[2]*r.choice((-1,1)))),(r.uniform(.02,.08),r.uniform(.01,.04),r.uniform(.01,.03)),1 if r.random()<lz else 0,Q3)
    m.tube(T@V((0,0,-h*1.5)),T@V((0,0,h*1.5)),hub,28)
    for i in range(n*3):   # remaches y placas del aro
        a=r.uniform(0,6.283);q=R-w*r.uniform(.12,.8);m.box(T@V((q*math.cos(a),q*math.sin(a),h*r.choice((-1,1))*1.05)),(r.uniform(.01,.05),r.uniform(.01,.05),r.uniform(.008,.03)),0,T3@Matrix.Rotation(a,3,'Z'))
def maq():
    m=M();r=random.Random(11);F=rot(math.pi/2-.12,0,.30)   # la esfera mira a la cámara
    gear(m,F,1.75,44,.26,.10,r,0,.0001);gear(m,F@Matrix.Translation((0,0,-.22)),1.36,60,.13,.06,r,8,.3)
    for i in range(60):   # minutos y horas de luz
        a=6.28319*i/60;big=i%5==0;m.box(F@V((1.40*math.cos(a),1.40*math.sin(a),.10)),(.075 if big else .03,.02 if big else .008,.012),1,F.to_3x3()@Matrix.Rotation(a,3,'Z'))
    for x,y,z,R,n,s in((.52,.44,.02,.56,26,5),(-.50,.36,.10,.42,20,5),(-.32,-.55,.0,.60,28,6),(.55,-.48,.12,.36,18,4),(.02,.02,.2,.30,16,0)):gear(m,F@Matrix.Translation((x,y,z)),R,n,.10,.05,r,s,.09)
    gear(m,rot(.35,1.05,.1),2.12,96,.09,.05,r,0,.0001);gear(m,rot(-.5,-.75,.4),2.32,110,.07,.04,r,0,.0001)   # anillos exteriores
    f3=F.to_3x3()
    for a,l,w,z in((1.15,.92,.055,.36),(2.75,1.28,.035,.42)):   # agujas
        c=F@V((l*.42*math.cos(a),l*.42*math.sin(a),z));Q3=f3@Matrix.Rotation(a,3,'Z');m.box(c,(l*.58,w,.022),0,Q3);m.box(c+Q3@V((0,0,.026)),(l*.54,w*.35,.006),1,Q3);t=F@V((l*math.cos(a),l*math.sin(a),z));m.box(t,(w*2.1,w*2.1,.022),0,Q3@Matrix.Rotation(.785,3,'Z'))
    m.tube(F@V((0,0,.1)),F@V((0,0,.5)),.11,24)
    for s in(-1,1):   # torres que sujetan la esfera y contrapesos
        p=V((s*1.05,.45,-1.5));m.box(p,(.17,.22,.62));m.cover(p,(.17,.22,.62),r,70,.01,.06,.2);m.beam(p+V((0,0,.6)),F@V((s*1.45,-.55,-.1)),.07)
        for q in range(3):x=s*(.28+.24*q);z=-2.35-.28*((q*2+(s>0))%3);m.beam((x,.3,-1.5),(x,.3,z),.008);m.tube((x,.3,z-.2),(x,.3,z+.2),.075,14);m.ring(.078,14,(.006,.01),1,Matrix.Translation((x,.3,z)))
    p=V((0,.5,-1.75));m.box(p,(.95,.2,.16));m.cover(p,(.95,.2,.16),r,120,.01,.06,.16)
    m.beam((0,.2,-1.7),(.30,.2,-2.75),.022);T=Matrix.Translation((.33,.2,-2.86))@rot(math.pi/2);gear(m,T,.26,16,.09,.05,r,4,.07)   # péndulo
    for i in range(16):   # autómatas alrededor
        d=V((r.uniform(-1,1),r.uniform(-.5,.4),r.uniform(-1,1))).normalized()*r.uniform(2.1,2.35);m.box(d,(.035,.02,.02),0,rot(0,r.random()*3,r.random()*3).to_3x3());m.box(d+V((.035,0,0)),(.01,.012,.012),1)
    return m
def cau():
    m=M();r=random.Random(23)   # nave cosida con trozos de otras: proa hacia -X
    def bloque(c,h,n=60,R=None,lz=.09):
        f0=len(m.m)
        if R:
            i=len(m.v);m.box((0,0,0),h);m.cover((0,0,0),h,r,n,.01,.07,lz);T=Matrix.Translation(V(c))@R
            for q in range(i,len(m.v)):m.v[q]=T@m.v[q]
        else:m.box(c,h);m.cover(c,h,r,n,.01,.07,lz)
        for q in range(f0,len(m.m),6):   # chapas pintadas
            if m.m[q]==0 and r.random()<.16:m.m[q:q+6]=[2]*6
    X=-1.9
    for i,(w,h,l) in enumerate(((.13,.12,.26),(.22,.20,.26),(.31,.25,.28),(.36,.33,.30),(.43,.30,.30),(.40,.36,.34),(.46,.34,.30),(.38,.30,.26))):
        bloque((X+l,r.uniform(-.05,.05),r.uniform(-.05,.05)),(l*1.04,w,h),90);X+=l*1.93
    for s,y in((1,.34),(-1,-.34)):   # mandíbula de la proa
        a,b=V((-1.75,y*.5,-.05)),V((-2.62,y*.95,-.12));m.beam(a,b,.085,0,.12);m.beam(b,V((-3.0,y*.35,-.16)),.05,0,.09)
        for q in range(5):p=a.lerp(b,.15+.2*q);m.beam(p,p+V((-.12,-y*.55,.02)),.018)
        m.beam(a+V((0,s*.09,.05)),b+V((0,s*.09,.05)),.012,1)
    bloque((-.15,-.80,.12),(.62,.13,.16),70,rot(0,.03,.10));bloque((-.55,.78,-.10),(.44,.16,.12),60,rot(0,-.05,-.14));bloque((.75,.80,.20),(.40,.12,.20),60,rot(0,0,.08))   # cascos robados a los lados
    for a,b in(((-.4,-.3,.1),(-.3,-.72,.12)),((.3,-.35,.1),(.25,-.75,.14)),((-.7,.3,0),(-.6,.7,-.1)),((.7,.3,.1),(.75,.72,.2)),((.1,.3,0),(-.3,.7,-.1))):m.beam(a,b,.045)
    bloque((.55,-.02,.55),(.20,.15,.24),50,None,.3);bloque((.62,-.02,.92),(.13,.22,.09),50,None,.45);m.beam((.6,.05,.95),(.55,.10,1.6),.014);m.beam((.7,-.1,.95),(.78,-.16,1.38),.010)   # puente
    for i in range(9):   # velas de chapa y espinas del lomo
        x=-1.35+i*.27+r.uniform(-.05,.05);h=r.uniform(.25,.62);m.beam((x,r.uniform(-.1,.1),.25),(x+.24,r.uniform(-.2,.2),.35+h),.022,0,.05)
    for s in(-1,1):
        for q in range(3):m.box((.05+q*.38,s*(.52+.05*q),-.62-.12*q),(.17,.015,.30),0,rot(.25*s,.2,.1*q).to_3x3())
    for y,z,R in((-.26,.10,.20),(.26,.12,.20),(0,-.20,.24),(-.80,.15,.11),(.80,.22,.11)):x=2.3 if abs(y)<.5 else (.55 if y<0 else 1.2);m.tube((x-.25,y,z),(x+.16,y,z),R,20,0,R*.8,1);m.ring(R*1.05,20,(.02,.03),0,Matrix.Translation((x+.12,y,z))@rot(0,math.pi/2))
    for q in range(16):   # contenedores colgados del vientre
        x=-1.0+(q%8)*.31;y=-.13 if q<8 else .13;m.beam((x,y,-.25),(x,y,-.66),.008);bloque((x,y,-.72-r.uniform(0,.12)),(.12,.09,.075),8,None,.12)
    for q in range(5):y=r.uniform(-.2,.2);x=-1.2+q*.5;m.tube((x,y-.02,.38),(x-.42,y-.02,.44),.028,10);m.tube((x,y+.07,.38),(x-.42,y+.07,.44),.028,10);m.box((x+.04,y+.02,.36),(.10,.11,.06))
    for x,y,z in((-2.3,-1.25,.75),(-1.5,-1.5,-.75),(-2.7,.95,.35),(.2,-1.6,.95),(1.5,-1.4,-.55),(-.7,1.5,.95)):   # corsarios
        p=V((x,y,z));m.box(p,(.17,.035,.03));m.beam(p+V((.05,0,0)),p+V((.17,.17,.02)),.018);m.beam(p+V((.05,0,0)),p+V((.17,-.17,.02)),.018);m.box(p+V((.18,0,0)),(.02,.022,.02),1)
    return m
exec(R_[k_:].replace("mat('h',(.40,.41,.44),.5,.5)","mat('h',HC[K],.55,.45)").replace("(.05,.22,.07),0,.8","(.50,.05,.03) if K=='cau' else (.05,.22,.07),.2,.6").replace("c,3.2)","c,6 if K=='cau' else 3.2)").replace("4.2,(1,.93,.82)","(6.5 if K=='cau' else 4.2),(1,.93,.82)").replace("precursor-","crisis-").replace("(.75 if K=='arq' else .25,-1,.32 if K=='vig' else .5)","(-.62,-1,.42) if K=='cau' else (.12,-1,.16)"))
