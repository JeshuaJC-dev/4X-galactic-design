# Herramientas para modelar las naves de las batallas 3D: las usan naves.py y especies.py. Proa en +X, arriba +Z.
import bpy,bmesh,math,random,sys
from mathutils import Vector as V,Matrix,Quaternion
from mathutils.bvhtree import BVHTree
OUT=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
MATS={}
def mat(n,c,m=.4,r=.5,e=None):
    x=bpy.data.materials.new(n);x.use_nodes=True;b=next(q for q in x.node_tree.nodes if q.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=m;b.inputs['Roughness'].default_value=r
    if e:b.inputs['Emission Color'].default_value=(*e,1);b.inputs['Emission Strength'].default_value=1
    MATS[n]=x
mat('hull',(.62,.66,.70),.55,.5);mat('hull2',(.30,.34,.39),.6,.5);mat('dark',(.07,.08,.095),.7,.45);mat('foil',(.75,.45,.12),1,.35);mat('orange',(.9,.27,.04),.1,.45)
mat('win',(.02,.02,.02),.1,.2,(1,.72,.38));mat('cyan',(.02,.05,.06),.1,.3,(.2,.85,1));mat('solar',(.02,.04,.12),.6,.2);mat('visor',(.01,.012,.016),.2,.08);mat('white',(.86,.87,.88),.05,.32)
class Mesh:
    def __init__(s,name):s.name=name;s.v=[];s.f=[];s.m=[];s.uv=[];s.mats=[]
    def mi(s,m):
        if m not in s.mats:s.mats.append(m)
        return s.mats.index(m)
    def face(s,vs,m,uv=None):
        i=len(s.v);s.v+=[V(p) for p in vs];s.f.append(tuple(range(i,i+len(vs))));s.m.append(s.mi(m));s.uv.append(uv)
    # bloque achaflanado en coordenadas (u,v,h) llevadas a 3D por la función P
    def block(s,P,u0,u1,v0,v1,h0,h1,m,e=.03,nu=1,eu=None,top=None,us=1):
        eu=e if eu is None else eu
        o=P(u0,v0,h0);f0=len(s.f);inv=(P(u1,v0,h0)-o).cross(P(u0,v1,h0)-o).dot(P(u0,v0,h1)-o)<0  # P en espejo: hay que dar la vuelta a las caras
        U=[u0+(u1-u0)*i/nu for i in range(nu+1)];Ui=[u0+eu+(u1-u0-2*eu)*i/nu for i in range(nu+1)];hc=h1-min(e,(h1-h0)*.8)
        t=top or m
        for i in range(nu):
            a,b,c,d=Ui[i],Ui[i+1],U[i],U[i+1]
            s.face([P(a,v0+e,h1),P(b,v0+e,h1),P(b,v1-e,h1),P(a,v1-e,h1)],t,[(a*us,v0+e),(b*us,v0+e),(b*us,v1-e),(a*us,v1-e)])
            s.face([P(c,v0,hc),P(d,v0,hc),P(b,v0+e,h1),P(a,v0+e,h1)],m);s.face([P(a,v1-e,h1),P(b,v1-e,h1),P(d,v1,hc),P(c,v1,hc)],m)
            s.face([P(c,v0,h0),P(d,v0,h0),P(d,v0,hc),P(c,v0,hc)],m);s.face([P(c,v1,hc),P(d,v1,hc),P(d,v1,h0),P(c,v1,h0)],m)
        s.face([P(u0,v1,h0),P(u0,v0,h0),P(u0,v0,hc),P(u0,v1,hc)],m);s.face([P(u1,v0,h0),P(u1,v1,h0),P(u1,v1,hc),P(u1,v0,hc)],m)
        s.face([P(u0,v1,hc),P(u0,v0,hc),P(u0+eu,v0+e,h1),P(u0+eu,v1-e,h1)],m);s.face([P(u1,v0,hc),P(u1,v1,hc),P(u1-eu,v1-e,h1),P(u1-eu,v0+e,h1)],m)
        if inv:
            for q in range(f0,len(s.f)):s.f[q]=s.f[q][::-1];s.uv[q]=s.uv[q] and s.uv[q][::-1]
    def quad(s,P,u0,u1,v0,v1,h,m):s.face([P(u0,v0,h),P(u1,v0,h),P(u1,v1,h),P(u0,v1,h)],m)
    def tube(s,a,b,r,m,n=10,r2=None,cap=True):
        a,b=V(a),V(b);d=(b-a);q=d.to_track_quat('Z','Y');r2=r if r2 is None else r2
        ring=lambda c,rr:[c+q@V((rr*math.cos(2*math.pi*i/n),rr*math.sin(2*math.pi*i/n),0)) for i in range(n)]
        A,B=ring(a,r),ring(b,r2);L=d.length
        for i in range(n):
            j=(i+1)%n;s.face([A[i],A[j],B[j],B[i]],m,[(i/n*6.28*r,0),((i+1)/n*6.28*r,0),((i+1)/n*6.28*r,L),(i/n*6.28*r,L)])
        if cap:s.face(A[::-1],m);s.face(B,m)
    def lathe(s,prof,m,n=32,M=None,mats=None):
        M=M or Matrix();P=lambda r,z,i:M@V((r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z));l=0
        for k in range(len(prof)-1):
            (r0,z0),(r1,z1)=prof[k],prof[k+1];dl=math.hypot(r1-r0,z1-z0);mm=(mats or {}).get(k,m);rr=max(r0,r1)
            for i in range(n):
                q=[P(r0,z0,i),P(r0,z0,i+1),P(r1,z1,i+1),P(r1,z1,i)];w=6.283*rr/n;uv=[(i*w,l),((i+1)*w,l),((i+1)*w,l+dl),(i*w,l+dl)]
                if r0<1e-5:q=[q[0],q[2],q[3]];uv=[uv[0],uv[2],uv[3]]
                elif r1<1e-5:q=q[:3];uv=uv[:3]
                s.face(q,mm,uv)
            l+=dl
    def torus(s,R,r,m,M=None,n=48,k=10):
        M=M or Matrix();P=lambda i,j:M@V(((R+r*math.cos(6.28318*j/k))*math.cos(6.28318*i/n),(R+r*math.cos(6.28318*j/k))*math.sin(6.28318*i/n),r*math.sin(6.28318*j/k)))
        for i in range(n):
            for j in range(k):s.face([P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],m)
    def ball(s,c,r,m,n=16,k=10,M=None):
        c=V(c);rr=V(r) if hasattr(r,'__len__') else V((r,r,r));M=M or Matrix()
        P=lambda i,j:M@(c+V((rr.x*math.sin(math.pi*j/k)*math.cos(6.28318*i/n),rr.y*math.sin(math.pi*j/k)*math.sin(6.28318*i/n),-rr.z*math.cos(math.pi*j/k))))
        for i in range(n):
            for j in range(k):
                q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)]
                if j==0:q=[q[0],q[2],q[3]]
                elif j==k-1:q=q[:3]
                s.face(q,m)
    def truss(s,a,b,w,m,step=None,r=.05,n=6,rb=.03):
        a,b=V(a),V(b);d=b-a;q=d.to_track_quat('Z','Y');L=d.length;k=max(1,round(L/(step or w)));C=[q@V((x*w/2,y*w/2,0)) for x,y in((1,1),(-1,1),(-1,-1),(1,-1))]
        for c in C:s.tube(a+c,b+c,r,m,n)
        for i in range(k+1):
            p=a+d*i/k
            for j in range(4):
                s.tube(p+C[j],p+C[(j+1)%4],rb,m,5,cap=False)
                if i<k:s.tube(p+C[j],a+d*(i+1)/k+C[(j+1)%4],rb,m,5,cap=False)
    def build(s,T=None,ao=.9,ground=None,ang=34):
        me=bpy.data.meshes.new(s.name);T=T or Matrix();Ti=T.inverted();me.from_pydata([Ti@p for p in s.v],[],s.f)
        for m in s.mats:me.materials.append(MATS[m])
        me.polygons.foreach_set('material_index',s.m);uvl=me.uv_layers.new(name='UV')
        for p,uv in zip(me.polygons,s.uv):
            n=p.normal;ax=max(range(3),key=lambda i:abs(n[i]))
            for k,li in enumerate(p.loop_indices):
                co=me.vertices[me.loops[li].vertex_index].co
                uvl.data[li].uv=uv[k] if uv else ((co.y,co.z) if ax==0 else (co.x,co.z) if ax==1 else (co.x,co.y))
        bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4);bm.to_mesh(me);bm.free()
        for p in me.polygons:p.use_smooth=True
        me.set_sharp_from_angle(angle=math.radians(ang))
        # oclusión ambiental por vértice de cada cara
        bvh=BVHTree.FromPolygons([v.co for v in me.vertices],[tuple(p.vertices) for p in me.polygons]);rnd=random.Random(1)
        dirs=[]
        for i in range(36):
            z=(i+.5)/36;ph=i*2.39996;rr=math.sqrt(1-z*z);dirs.append(V((rr*math.cos(ph),rr*math.sin(ph),z)))
        col=me.color_attributes.new('Col','FLOAT_COLOR','CORNER');me.color_attributes.active_color=col;D=ao_dist(s.name);cache={}
        for p in me.polygons:
            q=p.normal.to_track_quat('Z','Y');nk=tuple(round(x,1) for x in p.normal)
            for li in p.loop_indices:
                vi=me.loops[li].vertex_index;key=(vi,nk);a=cache.get(key)
                if a is None:
                    o=me.vertices[vi].co.lerp(p.center,.04)+p.normal*.012;h=0
                    for d in dirs:
                        w=q@d;hit=bvh.ray_cast(o,w,D)
                        if hit[0] is not None:h+=(1-hit[3]/D)**.6
                    a=cache[key]=max(.12,1-ao*1.25*h/36)
                col.data[li].color=(a,a,a,1)
        ob=bpy.data.objects.new(s.name,me);ob.matrix_world=T;bpy.context.scene.collection.objects.link(ob)
        print(s.name,len(me.polygons),'caras');return ob
ao_dist=lambda n:.3 if n.endswith('ft') else 1.3
mat('hullb',(.22,.20,.20),.6,.5);mat('hullb2',(.10,.09,.095),.7,.5);mat('red',(.42,.03,.02),.2,.5);mat('blue',(.03,.13,.26),.2,.45);mat('redl',(.05,.02,.01),.1,.3,(1,.22,.05))
STY={'a':dict(h='hull',h2='hull2',p='blue',w='win',g='cyan'),'b':dict(h='hullb',h2='hullb2',p='red',w='redl',g='redl')}
def facet(a,b,c,d,out):
    n=(c-a).cross(d-b)
    if n.length<1e-7:return None
    n.normalize()
    if n.dot(out)<0:a,b,c,d=d,c,b,a;n=-n
    Lu=((b-a).length+(c-d).length)/2;Lv=((d-a).length+(c-b).length)/2
    if min(Lu,Lv)<.05:return None
    return (lambda u,v,h:a.lerp(b,u/Lu).lerp(d.lerp(c,u/Lu),v/Lv)+n*h),Lu,Lv
def panel(m,F,r,S,size,pg=.28,pw=.22,k=1.):
    P,Lu,Lv=F;g=.018*k
    def rec(u0,u1,v0,v1):
        w,h=u1-u0,v1-v0
        if w>size*1.5 or h>size:
            f=r.uniform(.36,.64)
            if w/1.5>h:c=u0+w*f;rec(u0,c,v0,v1);rec(c,u1,v0,v1)
            else:c=v0+h*f;rec(u0,u1,v0,c);rec(u0,u1,c,v1)
            return
        if min(w,h)<.1*k:return
        q=r.random();H=r.choice([.03,.045,.075])*k;t=S['p'] if r.random()<.07 and w*h<.3*k*k else S['h'] if r.random()<.74 else S['h2']
        m.block(P,u0+g,u1-g,v0+g,v1-g,-.03*k,H,t,.018*k)
        if q<pw and w>.4*k and h>.2*k:
            for row in range(max(1,min(3,int(h/(.22*k))))):
                v=v0+h*(row+1)/(max(1,min(3,int(h/(.22*k))))+1);n=int(w/(.13*k))
                for i in range(1,n):
                    if r.random()<.6:u=u0+w*i/n;m.quad(P,u-.032*k,u+.032*k,v-.022*k,v+.022*k,H+.004,S['w'])
        elif q<pw+pg:
            for _ in range(3):
                a,b=r.uniform(.12,.3)*k,r.uniform(.08,.22)*k;u=r.uniform(u0+g*2,max(u0+g*2,u1-a-g));v=r.uniform(v0+g*2,max(v0+g*2,v1-b-g))
                m.block(P,u,min(u1-g,u+a),v,min(v1-g,v+b),H-.01,H+r.uniform(.03,.11)*k,r.choice([S['h2'],S['h'],'dark']),.012*k)
    rec(.02,Lu-.02,.02,Lv-.02)
# casco por secciones: (x, y, z, mitad de manga, canto, alto, bajo, manga arriba, manga abajo)
def loft(m,secs,r,S,size,k=1.,pg=.28,pw=.22,flip=False):
    def ring(s):
        x,y,z,w,e,t,b,wt,wb=s;y=-y if flip else y
        return [V((x,y+a,z+c)) for a,c in((w,e),(w,-e),(wb,-b),(-wb,-b),(-w,-e),(-w,e),(-wt,t),(wt,t))]
    R=[ring(s) for s in secs]
    for i in range(len(R)-1):
        c=(V(secs[i][:3])+V(secs[i+1][:3]))/2;c.y=-c.y if flip else c.y
        for j in range(8):
            a,b,cc,d=R[i][j],R[i+1][j],R[i+1][(j+1)%8],R[i][(j+1)%8];F=facet(a,b,cc,d,(a+b+cc+d)/4-c)
            if not F:continue
            P,Lu,Lv=F;m.quad(P,0,Lu,0,Lv,0,'dark');panel(m,F,r,S,size,pg,pw,k)
    for E,o in((R[0],-1),(R[-1],1)):m.face(E if o>0 else E[::-1],S['h2'])
MK=[]
def mark(kind,t,p,s=1.):
    o=bpy.data.objects.new(f'{kind}_{t}_{len(MK)}',None);o.location=p;o.scale=(s,)*3;bpy.context.scene.collection.objects.link(o);MK.append(o)
def turret(m,t,p,s,S,up=1,ya=0,nb=2):
    M=Matrix.Translation(p)@Matrix.Rotation(0 if up>0 else math.pi,4,'X')@Matrix.Rotation(ya,4,'Z')@Matrix.Scale(s,4);P=lambda u,v,h:M@V((u,v,h))
    m.lathe([(.34,-.1),(.34,.06),(.28,.1),(0,.1)],S['h2'],14,M);m.block(P,-.3,.26,-.24,.24,.08,.3,S['h'],.05);m.block(P,-.2,.05,-.12,.12,.29,.36,'dark',.02)
    for i in range(nb):y=(i-(nb-1)/2)*.2;m.tube(P(.2,y,.19),P(.95,y,.24),.038*s,'dark',7);m.tube(P(.86,y,.235),P(1.0,y,.243),.055*s,S['h2'],7)
    mark('g',t,M@V((1,0,.24)))
def engine(m,t,x,y,z,r,S,l=1.):
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(-math.pi/2,4,'Y')
    m.lathe([(r*.75,-.3*l),(r*.82,.1*l),(r*1.08,.2*l),(r*1.08,.34*l),(r*.9,.42*l),(r*1.0,.95*l),(r*.86,.95*l),(r*.7,.45*l),(0,.4*l)],S['h2'],18,M,{2:S['h'],5:'dark',6:'dark',7:S['g']})
    for i in range(6):a=i*math.pi/3;c,s=math.cos(a),math.sin(a);m.tube((x-.4*l,y+c*r*.95,z+s*r*.95),(x-.93*l,y+c*r*1.05,z+s*r*1.05),.04*r/.4,'dark',5)
    mark('e',t,(x-.9*l,y,z),r)
def ant(m,p,h,S):p=V(p);m.tube(p,p+V((-.1*h,0,h)),.018,'dark',5,.008);m.ball(p+V((-.1*h,0,h)),.03,S['g'],6,5)
sec=lambda x,w,t,b,y=0,z=0,e=.12,ft=.62,fb=.55:(x,y,z,w,e,t,b,w*ft,w*fb)
R=random.Random
A,B=STY['a'],STY['b']
# aleta con costillas
def fin(m,x0,x1,z0,h,sw,S,th=.12,y=0,up=1,tilt=0):
    M=Matrix.Translation((0,y,z0))@Matrix.Rotation(tilt,4,'X');P=lambda u,v,q:M@V((x0+(u*(1-v/h*.62))*(x1-x0)-v*sw,-(q-th/2)*up,v*up));P2=lambda u,v,q:P(1-u,v,th-q)
    for F in(P,P2):m.block(F,0,1,0,h,th*.4,th,S['h'],.03,4,.02,top=S['h2']);m.block(F,.1,.55,h*.12,h*.4,th-.01,th+.03,S['h'],.015,2,.015);m.block(F,.62,.9,h*.12,h*.55,th-.01,th+.03,S['h'],.015,2,.015);m.block(F,.1,.9,h*.62,h*.72,th-.01,th+.03,S['p'],.01,2,.01)
    m.tube(P(0,h,th/2),P(1,h,th/2),th*.45,'dark',6);m.ball(P(1,h,th/2),.05,S['g'],7,5)
# tubo orgánico que sigue una curva
def flesh(m,pts,rad,ma,n=16,sq=.8,rib=0,alt=None):
    R_=[]
    for i,p in enumerate(pts):
        p=V(p);d=(V(pts[min(i+1,len(pts)-1)])-V(pts[max(i-1,0)])).normalized();s=d.cross(V((0,0,1)));s=s.normalized() if s.length>1e-3 else V((0,1,0));u=s.cross(d);k=rad[i]*(1+rib*(i%2))
        R_.append([p+s*math.cos(6.28318*j/n)*k+u*math.sin(6.28318*j/n)*k*sq for j in range(n)])
    for i in range(len(R_)-1):
        for j in range(n):m.face([R_[i][j],R_[i][(j+1)%n],R_[i+1][(j+1)%n],R_[i+1][j]][::-1],alt if alt and j in(n//4,n//4-1) else ma)
    m.face(R_[0],ma);m.face(R_[-1][::-1],ma)
# curva suave por puntos y miembro (brazo, pierna, torso) que la sigue
def curva(P,n):
    o=[]
    for i in range(len(P)-1):
        a,b,c,d=[V(P[max(0,min(len(P)-1,k))]) for k in(i-1,i,i+1,i+2)]
        for j in range(n):
            t=j/n;o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[V(P[-1])]
def miembro(m,P,R_,ma,n=12,k=5,sq=1.):
    pts=curva(P,k);rad=[p.x for p in curva([(q,0,0) for q in R_],k)];flesh(m,pts,rad,ma,n,sq)
# cristal o esquirla
def shard(m,a,b,w,ma,q=.35,n=5,tw=0):
    a,b=V(a),V(b);d=b-a;k=d.to_track_quat('Z','Y');c=a+d*q;R_=[c+k@V((w*math.cos(6.28318*i/n+tw),w*.55*math.sin(6.28318*i/n+tw),0)) for i in range(n)]
    for i in range(n):m.face([a,R_[(i+1)%n],R_[i]],ma);m.face([b,R_[i],R_[(i+1)%n]],ma)
def export():bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_yup=True,export_apply=False,export_vertex_color='ACTIVE',export_materials='EXPORT',export_animations=False,export_cameras=False,export_lights=False)
