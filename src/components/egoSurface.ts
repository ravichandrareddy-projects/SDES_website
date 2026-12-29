import { BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, Mesh, ShaderMaterial, Vector3 } from 'three';

// Control points are in design space, with positive depth towards the viewer.
export type Point = [number, number, number];
export type Path = Point[];
export const fabric = 0, steel = 1, silver = 2, recess = 3, crystal = 4, edge = 5;
const vector = ([x,y,z]: Point) => new Vector3(x,y,z);
const curve = (points: Path) => new CatmullRomCurve3(points.map(vector));
const {sin, cos, PI} = Math;

// A joint has one indexed mesh. Surface type and occlusion travel with its vertices.
export class Sculpt {
  private positions: number[] = [];
  private indices: number[] = [];
  private finish: number[] = [];

  private grid(cols:number, rows:number, kind:number, point:(u:number,v:number)=>Vector3, shade:(u:number,v:number)=>number) {
    const start = this.positions.length / 3;
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
      const u=i/cols, v=j/rows;
      const p=point(u,v);
      this.positions.push(p.x,-p.y,p.z);
      this.finish.push(kind,shade(u,v),u,v);
      if(i && j) {
        const b=start+j*(cols+1)+i, a=b-cols-1;
        this.indices.push(a-1,a,b,a-1,b,b-1);
      }
    }
  }

  // Loft between shaped seams. The cross-section rounds in depth and pinches at pointed ends.
  sheet(kind:number, top:Path, bottom:Path, rise:number, light=1, folds=0) {
    const a=curve(top), b=curve(bottom);
    const cloth=kind===fabric;
    const steps=cloth?48:Math.max(10,top.length*5);
    const section=folds?36:kind===crystal?4:9;
    this.grid(steps,section,kind,(u,v)=>{
      const l=a.getPoint(u), r=b.getPoint(u);
      const width=Math.min(1,l.distanceTo(r)/(Math.abs(rise)*1.3+0.01));
      const billow=folds*(0.12*sin(18*v+4*u)+0.05*sin(35*v-6*u)+0.035*cos(50*v+4*u));
      const p=l.lerp(r,v);
      p.z+=width*rise*sin(PI*v)*(1+billow);
      return p;
    }, (u,v)=>light*(cloth?0.48+0.52*sin(PI*(0.15+v*0.85)):0.74+0.26*sin(PI*v)));
  }

  // Tapered tubing for raised ridges, armor piping, the haft and articulated fingers.
  ridge(kind:number, path:Path, radius:number, light=1, taper=0.75, sides=7) {
    const line=curve(path);
    const steps=path.length*5;
    const frames=line.computeFrenetFrames(steps,false);
    this.grid(steps,sides,kind,(u,v)=>{
      const i=Math.round(u*steps);
      const r=radius*(1-taper+taper*sin(PI*u)**0.55);
      return line.getPoint(u).addScaledVector(frames.normals[i],cos(2*PI*v)*r)
        .addScaledVector(frames.binormals[i],sin(2*PI*v)*r);
    },()=>light);
  }

  plate(top:Path,bottom:Path,rise:number,light=1,trim=2) {
    this.sheet(steel,top,bottom,rise,light);
    this.ridge(silver,bottom,trim,light);
    this.ridge(silver,top,trim*0.6,light*0.8);
  }

  build(material:ShaderMaterial,[x,y,z]:Point) {
    const geometry=new BufferGeometry();
    geometry.setAttribute('position',new Float32BufferAttribute(this.positions,3));
    geometry.setAttribute('finish',new Float32BufferAttribute(this.finish,4));
    geometry.setIndex(this.indices);
    geometry.translate(-x,y,-z);
    geometry.computeVertexNormals();
    const mesh=new Mesh(geometry,material);
    mesh.position.set(x,-y,z);
    return mesh;
  }
}

// Cool overhead strip light, green backlight, and specular highlights on worn edges.
// Shading is authored in display values for the transparent sRGB canvas.
export function guardianMaterial() {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms:{ clock:{value:0}, strike:{value:0} },
    vertexShader: `
      uniform float clock;
      attribute vec4 finish;
      varying vec4 skin;
      varying vec3 normalEye, local;
      void main() {
        skin=finish;
        normalEye=normalMatrix*normal;
        local=position;
        vec3 p=position;
        if(finish.x<0.5) {
          float freeEdge=smoothstep(200.,730.,-p.y);
          p.z+=freeEdge*18.*sin(p.x*.012+clock*1.8+p.y*.009);
          p.x+=freeEdge*15.*cos(clock*1.2+p.y*.007);
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec4 skin;
      varying vec3 normalEye, local;
      uniform float strike;
      float grain(vec3 p) {
        p=fract(p*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      void main() {
        vec3 n=normalize(normalEye);
        if(n.z<0.) n=-n;
        float noise=grain(floor(local*0.62))-.5;
        float mottling=grain(floor(local*.155))-.5;
        float rim=pow(1.-abs(n.z),2.);
        float key=max(0.,dot(n,normalize(vec3(-.54,.78,.28))));
        float back=max(0.,dot(n,normalize(vec3(-.73,.37,-.41))));
        float shine=max(0.,dot(n,normalize(vec3(-.44,.63,.67))));
        float glint=max(0.,dot(n,normalize(vec3(.80,.23,.55))));
        float v=skin.w;
        vec3 c;
        if(skin.x<.5){
          float thread=sin(local.x*1.9+local.y*2.8+noise*2.);
          float velvet=.075+.19*key+.53*back+.33*rim+.07*pow(shine,8.);
          c=vec3(.038,.31,.236)*velvet;
          c+=vec3(.20,.53,.39)*(pow(back,4.)+.25*rim)*key;
          c*=1.+noise*.32+thread*.08;
        } else if(skin.x<2.5) {
          float wear=.19*noise+.08*mottling;
          float spec=.28*pow(shine,17.)+.48*pow(shine,85.)+.21*pow(glint,26.);
          float sheen=.049+.15*key+rim*.18+spec;
          if(skin.x>1.5) sheen=.29+sheen*1.75;
          c=vec3(.96,1.,.97)*sheen*(1.+wear);
          c+=vec3(.20,.48,.38)*back*back;
          c+=vec3(.05,.19,.11)*strike*key;
        } else if(skin.x<3.5) {
          c=vec3(.009,.018,.017)+vec3(.01,.035,.026)*key;
        } else if(skin.x<4.5) {
          c=mix(vec3(.01,.86,.48),vec3(.85,1.,.96),pow(sin(v*3.14159),2.));
        } else {
          float k=pow(v,2.);
          c=mix(vec3(.006,.08,.065),vec3(.03,1.,.53),k*(.77+strike*.23));
          c+=smoothstep(.87,1.,v)*vec3(.65,.49,.56);
        }
        gl_FragColor=vec4(c*skin.y,1.);
      }`,
  });
}
