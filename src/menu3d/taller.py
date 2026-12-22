import bpy,bmesh,math,random,sys
from mathutils import Vector as V,Matrix,Quaternion
from mathutils.bvhtree import BVHTree
OUT=sys.argv[sys.argv.index('--')+1]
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
        U=[u0+(u1-u0)*i/nu for i in range(nu+1)];Ui=[u0+eu+(u1-u0-2*eu)*i/nu for i in range(nu+1)];hc=h1-min(e,(h1-h0)*.8)
        t=top or m
        for i in range(nu):
            a,b,c,d=Ui[i],Ui[i+1],U[i],U[i+1]
            s.face([P(a,v0+e,h1),P(b,v0+e,h1),P(b,v1-e,h1),P(a,v1-e,h1)],t,[(a*us,v0+e),(b*us,v0+e),(b*us,v1-e),(a*us,v1-e)])
            s.face([P(c,v0,hc),P(d,v0,hc),P(b,v0+e,h1),P(a,v0+e,h1)],m);s.face([P(a,v1-e,h1),P(b,v1-e,h1),P(d,v1,hc),P(c,v1,hc)],m)
            s.face([P(c,v0,h0),P(d,v0,h0),P(d,v0,hc),P(c,v0,hc)],m);s.face([P(c,v1,hc),P(d,v1,hc),P(d,v1,h0),P(c,v1,h0)],m)
        s.face([P(u0,v1,h0),P(u0,v0,h0),P(u0,v0,hc),P(u0,v1,hc)],m);s.face([P(u1,v0,h0),P(u1,v1,h0),P(u1,v1,hc),P(u1,v0,hc)],m)
        s.face([P(u0,v1,hc),P(u0,v0,hc),P(u0+eu,v0+e,h1),P(u0+eu,v1-e,h1)],m);s.face([P(u1,v0,hc),P(u1,v1,hc),P(u1-eu,v1-e,h1),P(u1-eu,v0+e,h1)],m)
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
ao_dist=lambda n:.5 if n.startswith('r_') else 1.6
