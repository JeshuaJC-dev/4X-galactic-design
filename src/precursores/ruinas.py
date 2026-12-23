# Las cuatro ruinas de los precursores. blender -b --factory-startup -P src/precursores/ruinas.py -- carpeta [claves] [lado]
# Deja <carpeta>/precursor-<clave>.png con fondo transparente. Después: node tests/optimizar-assets.js o convertir a webp.
import bpy,math,random,sys,os
from mathutils import Vector as V,Matrix,Euler
A=sys.argv[sys.argv.index('--')+1:];OUT=A[0];KS=A[1].split(',') if len(A)>1 else ['arq','cor','jar','vig'];L=int(A[2]) if len(A)>2 else 1000
COL=dict(arq=(1,.50,.10),cor=(.42,.16,1),jar=(.10,1,.28),vig=(1,.22,.05))
Q=[(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)];F=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
class M:
    def __init__(s):s.v=[];s.f=[];s.m=[]
    def box(s,c,h,m=0,R=None):
        i=len(s.v);c=V(c)
        for q in Q:
            p=V((q[0]*h[0],q[1]*h[1],q[2]*h[2]));s.v.append(c+(R@p if R else p))
        for f in F:s.f.append(tuple(i+k for k in f));s.m.append(m)
    def beam(s,a,b,w,m=0,w2=None):
        a,b=V(a),V(b);d=b-a;s.box((a+b)/2,(w,w2 or w,d.length/2),m,d.to_track_quat('Z','Y').to_matrix())
    def ring(s,R,n,h,m,T,gap=.0,skip=None,a0=0,a1=6.28319):   # sectores rectos alrededor del eje Z de T
        w=(a1-a0)*R/n/2*(1-gap)
        for i in range(n):
            if skip and skip(i):continue
            a=a0+(i+.5)*(a1-a0)/n;s.box(T@V((R*math.cos(a),R*math.sin(a),0)),(h[0],w,h[1]),m,T.to_3x3()@Matrix.Rotation(a,3,'Z'))
    def tube(s,a,b,r,n=10,m=0,ri=None,mi=1):
        a,b=V(a),V(b);q=(b-a).to_track_quat('Z','Y');ri=ri or r*.7;i=len(s.v)
        for c,rr in((a,r),(b,r),(b,ri),(a.lerp(b,.55),ri)):
            for k in range(n):s.v.append(c+q@V((rr*math.cos(6.28319*k/n),rr*math.sin(6.28319*k/n),0)))
        for j,mm in((0,m),(1,m),(2,m)):
            for k in range(n):s.f.append((i+j*n+k,i+j*n+(k+1)%n,i+(j+1)*n+(k+1)%n,i+(j+1)*n+k));s.m.append(mm)
        s.f.append(tuple(i+3*n+k for k in range(n)));s.m.append(mi)
    def cover(s,c,h,r,n,lo,hi,lz=.12):   # relieve de placas y luces en las caras de un bloque
        c=V(c)
        for _ in range(n):
            ax=r.randrange(3);sg=r.choice((-1,1));o=[(ax+1)%3,(ax+2)%3];p=[0,0,0];q=[0,0,0];t=r.uniform(lo,hi);p[ax]=sg*(h[ax]+t*.4);q[ax]=t
            for k in o:q[k]=h[k]*r.choice((.06,.1,.18,.3));p[k]=r.uniform(-1,1)*(h[k]-q[k])
            m=0
            if r.random()<lz:m=1;q[o[0]]=min(q[o[0]],.012);q[ax]=t+.006
            s.box(c+V(p),q,m)
def arq():   # cubo colosal sin terminar: falta una esquina y las grúas siguen en ella
    m=M();r=random.Random(4);N=13;c=3./N;K=V((1.5,-1.5,1.5));at=lambda i,j,k:V(((i+.5)*c-1.5,(j+.5)*c-1.5,(k+.5)*c-1.5));has=set()
    for i in range(N):
        for j in range(N):
            for k in range(N):
                if min(i,j,k,N-1-i,N-1-j,N-1-k)>1:continue
                p=at(i,j,k);d=(p-K).length
                if d<1.25+.5*math.sin(i*1.7+k)*math.cos(j*2.1) or r.random()<.05+max(0,.55-.25*d):continue
                has.add((i,j,k));out=[a for a in range(3) if (i,j,k)[a] in(0,N-1)];h=[c*.5*.96]*3;q=p.copy()
                for a in out:e=r.choice((0,0,.02,.05,.1,.17));h[a]+=e/2;q[a]+=math.copysign(e/2,p[a])
                m.box(q,h);
                if out:m.cover(q,h,r,9,.006,.03,.2)
    for i in range(3):   # canales de luz en las caras
        for z in(-.95,-.02,.62):
            for sg in(-1,1):
                a,b=V((0,0,0)),V((0,0,0));o=(i+1)%3;u=(i+2)%3;a[i]=b[i]=sg*1.505;a[u]=b[u]=z+.1*i;a[o]=-1.45;b[o]=1.45
                for t in range(26):
                    p=a.lerp(b,(t+.5)/26)
                    if (p-K).length>1.9 and r.random()<.7:m.box(p,[.012 if x==i else .05 if x==o else .012 for x in range(3)],1)
    for i in range(170):   # andamios donde todavía se construye
        p=V((r.uniform(-.1,1.5),r.uniform(-1.5,.1),r.uniform(-.1,1.5)))
        if (p-K).length>1.55:continue
        a=r.randrange(3);q=p.copy();q[a]-=r.uniform(.3,1.1)*(1 if K[a]>0 else -1);m.beam(p,q,.009);
        if r.random()<.35:m.box(p,(.02,.02,.02),1)
    for x,z in((.55,1.75),(1.0,1.55),(1.65,.6),(.1,1.9)):
        p=V((x,-1.0,z));m.beam(p-V((0,0,1.)),p+V((0,0,.35)),.022);e=p+V((.75,-.25,.42));m.beam(p+V((-.25,.08,.26)),e,.015);m.beam(e,e-V((0,0,.55)),.004);m.box(e-V((0,0,.58)),(.05,.05,.04),0);m.box(e,(.02,.02,.02),1)
    m.box((0,0,0),(.5,.5,.5),1);return m
def cor():
    m=M();r=random.Random(8)
    for k,(R,n,h,w) in enumerate(((1.72,84,.7,.05),(1.42,66,1.0,.052),(1.1,52,1.35,.05),(.78,38,1.75,.048),(.48,24,2.2,.045))):
        for i in range(n):
            a=6.28319*(i+.5*k)/n;x,y=R*math.cos(a),R*math.sin(a);hh=h*(.72+.28*math.sin(a*3+k*.8)+r.uniform(-.07,.07))
            if r.random()<.07:hh*=.35
            m.tube((x,y,-hh*.55),(x,y,hh),w,12);m.tube((x,y,-hh*.5),(x,y,-hh*.95),w*.8,10)
            for q in(.25,.6,.85):m.ring(w*1.12,10,(.012,.012),0,Matrix.Translation((x,y,hh*q)))
            if r.random()<.6:m.ring(w*1.06,10,(.006,.006),1,Matrix.Translation((x,y,hh*r.uniform(.3,.8))))
        T=Matrix.Translation((0,0,-.05*k));m.ring(R,n*2,(.15,.06),0,T);m.ring(R+.155,n*2,(.006,.012),1,T,.3);m.ring(R,n*2,(.19,.02),0,Matrix.Translation((0,0,.12)))
    m.tube((0,0,-1.4),(0,0,2.9),.13,20);[m.ring(.145,20,(.012,.014),1,Matrix.Translation((0,0,z))) for z in(1.5,1.9,2.3,2.7)]
    for i in range(8):a=6.28319*i/8;m.beam((.2*math.cos(a),.2*math.sin(a),-.1),(1.7*math.cos(a),1.7*math.sin(a),-.1),.05,0,.03)
    return m
def jar():
    m=M();r=random.Random(5)
    for R,e,n in((1.9,(1.2,.2,.1),168),(1.42,(.75,-.5,.6),132),(.95,(1.5,.6,.2),92)):
        T=Euler(e).to_matrix().to_4x4();broke=r.randrange(n)
        m.ring(R,n,(.055,.15),0,T,.0,lambda i:(i-broke)%n<n//14);m.ring(R-.075,n,(.02,.12),1,T,.12,lambda i:(i-broke)%n<n//14 or r.random()<.12)
        m.ring(R+.07,n,(.02,.17),0,T,.55);m.ring(R,n//2,(.12,.02),0,T@Matrix.Translation((0,0,.15)),.3);m.ring(R,n//2,(.12,.02),0,T@Matrix.Translation((0,0,-.15)),.3)
        for i in range(n):
            if r.random()<.5 and (i-broke)%n>=n//14:
                a=6.28319*(i+.5)/n;h=r.uniform(.03,.12);p=T@V(((R-.09)*math.cos(a),(R-.09)*math.sin(a),r.uniform(-.09,.09)));q=T@V(((R-.09-h)*math.cos(a),(R-.09-h)*math.sin(a),r.uniform(-.1,.1)));m.beam(p,q,.012,2);m.box(q,(h*.3,)*3,2,Euler((r.random()*3,r.random()*3,0)).to_matrix())
        for i in range(6):a=6.28319*i/6+.3;m.beam(T@V((.34*math.cos(a),.34*math.sin(a),0)),T@V((R*math.cos(a),R*math.sin(a),0)),.014)
    for i in range(420):   # semilla central
        z=1-2*(i+.5)/420;a=i*2.39996;d=V((math.sqrt(1-z*z)*math.cos(a),math.sqrt(1-z*z)*math.sin(a),z));m.box(d*.36,(.03,.03,.02+.02*(i%3)),1 if i%5==0 else 0,d.to_track_quat('Z','Y').to_matrix())
    return m
def vig():
    m=M();r=random.Random(3);T=Euler((math.pi/2-.18,0,-.42)).to_matrix().to_4x4();T.translation=V((0,0,.55))
    for R,n,h,l in((1.5,140,(.16,.2),1),(1.2,120,(.07,.27),0),(1.0,96,(.09,.17),1)):
        m.ring(R,n,h,0,T);m.ring(R,n//2,(h[0]*.7,h[1]+.035),0,T,.35)
        if l:m.ring(R-h[0]-.006,n,(.008,h[1]*.5),1,T,.2)
        for i in range(n):
            if r.random()<.45:a=6.28319*(i+.5)/n;m.box(T@V(((R+h[0])*math.cos(a),(R+h[0])*math.sin(a),r.uniform(-.1,.1))),(r.uniform(.02,.09),.03,r.uniform(.03,.09)),0,T.to_3x3()@Matrix.Rotation(a,3,'Z'))
    for i in range(18):   # iris
        a=6.28319*i/18;m.box(T@V((.66*math.cos(a),.66*math.sin(a),.02)),(.26,.13,.012),0,T.to_3x3()@Matrix.Rotation(a+.62,3,'Z')@Matrix.Rotation(.22,3,'X'))
    for i in range(5):m.ring(.07+.075*i,24,(.034,.02+.012*(4-i)),1,T@Matrix.Translation((0,0,-.04)),.02 if i<2 else .3)
    for s in(-1,1):   # horquilla y torre
        a,b,c=V((s*1.62,s*.7,.55)),V((s*1.25,s*.5,-.95)),V((0,0,-1.75));m.beam(a,b,.13,0,.2);m.beam(b,c,.13,0,.2);m.beam(a+V((0,-.21,0)),b+V((0,-.21,0)),.012,1);m.box(a,(.2,.25,.25),0);m.cover(a,(.2,.25,.25),r,24,.01,.04)
    h=(.27,.27,.75);m.box((0,0,-2.2),h);m.cover((0,0,-2.2),h,r,110,.01,.06,.22)
    for i in range(10):x=r.uniform(-.3,.3);m.beam((x,r.uniform(-.3,.3),-2.8),(x,r.uniform(-.3,.3),-3.2-r.random()*.5),.02)
    return m
def mat(n,c,mt,ro,e=None,k=0):
    x=bpy.data.materials.new(n);x.use_nodes=True;b=next(q for q in x.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=mt;b.inputs['Roughness'].default_value=ro
    if e:b.inputs['Emission Color'].default_value=(*e,1);b.inputs['Emission Strength'].default_value=k
    else:   # manchas de óxido y desgaste
        t=x.node_tree;z=t.nodes.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=5;z.inputs['Detail'].default_value=9;g=t.nodes.new('ShaderNodeValToRGB');g.color_ramp.elements[0].position=.36;g.color_ramp.elements[0].color=(*[v*.35 for v in c],1);g.color_ramp.elements[1].position=.66;g.color_ramp.elements[1].color=(*c,1);t.links.new(z.outputs[0],g.inputs[0]);t.links.new(g.outputs[0],b.inputs['Base Color'])
    return x
for K in KS:
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;m=globals()[K]();me=bpy.data.meshes.new(K);me.from_pydata(m.v,[],m.f)
    c=COL[K]
    for x in(mat('h',(.40,.41,.44),.5,.5),mat('l',(0,0,0),0,.4,c,3.2),mat('p',(.05,.22,.07),0,.8)):me.materials.append(x)
    me.polygons.foreach_set('material_index',m.m);me.update();o=bpy.data.objects.new(K,me);S.collection.objects.link(o);b=o.modifiers.new('b','BEVEL');b.width=.005;b.segments=1
    def sol(rot,e,cc,an=.02):
        l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=cc;l.angle=an;q=bpy.data.objects.new('s',l);q.rotation_euler=rot;S.collection.objects.link(q)
    sol((.95,0,-.85),4.2,(1,.93,.82));sol((1.9,0,2.5),2.6,(.45,.65,1));sol((-.6,0,.4),.35,c,.5)
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=next(q for q in w.node_tree.nodes if q.type=='BACKGROUND');bg.inputs[0].default_value=(.03,.045,.08,1);bg.inputs[1].default_value=.9
    ca=bpy.data.cameras.new('c');ca.lens=70;co=bpy.data.objects.new('c',ca);S.collection.objects.link(co);S.camera=co;d=V((.75 if K=='arq' else .25,-1,.32 if K=='vig' else .5)).normalized();co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
    bpy.context.view_layer.update();cs=[x for v in m.v[::7] for x in v];p,_=co.camera_fit_coords(bpy.context.evaluated_depsgraph_get(),cs);co.location=V(p)+d*.02
    S.render.engine='CYCLES';S.cycles.samples=48;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=L
    try:
        P=bpy.context.preferences.addons['cycles'].preferences;P.compute_device_type='OPTIX';P.get_devices();[setattr(x,'use',True) for x in P.devices];S.cycles.device='GPU'
    except Exception as e:print('CPU',e)
    S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=os.path.join(OUT,'precursor-'+K+'.png');bpy.ops.render.render(write_still=True);print('ruina',K,len(m.f))
