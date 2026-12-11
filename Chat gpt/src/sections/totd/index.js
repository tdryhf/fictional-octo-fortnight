// Thought of the Day: an assumption becomes a door, then the door opens into possibility.
// The portal, shards and light field move; the thought itself stays still and easy to read.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, ease, invLerp, lerp, rng, screenQuad } from '../../core/util.js';
import { AmbientBed } from './sfx.js';
import './totd.css';

const PALETTES = [
  [new THREE.Color('#ffce72'), new THREE.Color('#f798ff'), new THREE.Color('#68d7ff')],
  [new THREE.Color('#ffd887'), new THREE.Color('#ed87db'), new THREE.Color('#76dfff')],
  [new THREE.Color('#f6adff'), new THREE.Color('#9d87ff'), new THREE.Color('#77ddff')],
  [new THREE.Color('#fff0a0'), new THREE.Color('#ff9fd4'), new THREE.Color('#8be9ff')],
];
const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');

export default class Thought extends Section {
  static id = 'totd';
  static title = 'Thought of the Day';

  constructor(ctx) {
    super(ctx);
    this.steps = 4; // title → English → Hindi → French
    this.post = { bloom: .72, bloomRadius: .72, bloomThreshold: .72, toneMap: 1, exposure: 1.04, vignette: .22, grain: .012, saturation: 1.08 };
    this.camera = new THREE.PerspectiveCamera(38, ctx.size.aspect, .05, 90);
    this.camera.position.set(0, .08, 9.2);
    this.scene.background = new THREE.Color('#070816');
    this.scene.fog = new THREE.FogExp2('#09091a', .018);
    this.clock = 0; this.stepClock = 0; this.step = 0; this.portalOut = 0; this.entryMix = 0;
    this.audioBed = new AmbientBed(ctx.audio, 'totd');
    this._v = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(); this._o = new THREE.Object3D();
    this.buildBackground(); this.buildPortal(); this.buildParticles(); this.buildDOM();
    this.fromMat = new THREE.ShaderMaterial({ uniforms: { tPrev: { value: null }, uMix: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'uniform sampler2D tPrev;uniform float uMix;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(tPrev,vUv).rgb,uMix);}',
      transparent: true, depthTest: false, depthWrite: false });
    this.fromQuad = screenQuad(this.fromMat); this.fromQuad.renderOrder = 999; this.fromQuad.visible = false; this.scene.add(this.fromQuad);
  }

  buildBackground() {
    this.bgU = { uTime: { value: 0 }, uEnergy: { value: .2 }, uColor: { value: new THREE.Color('#8c65ff') } };
    const mat = new THREE.ShaderMaterial({ uniforms: this.bgU, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform float uTime,uEnergy;uniform vec3 uColor;varying vec2 vUv;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        void main(){vec2 p=(vUv-.5)*vec2(1.8,1.);float r=length(p);float a=atan(p.y,p.x);
          float core=exp(-r*r*11.)*(.3+uEnergy*.65);float halo=exp(-r*2.2)*(.035+uEnergy*.08);
          float ray=pow(max(0.,cos(a*8.+uTime*.08)),24.)*exp(-r*2.)*uEnergy*.09;
          vec3 c=vec3(.012,.014,.035)+uColor*(halo+core+ray);
          float stars=step(.9975,hash(floor(vUv*vec2(420.,250.))))*(.15+.5*hash(floor(vUv*vec2(420.,250.))+2.));
          c+=stars*vec3(.66,.78,1.)*(.75+.25*sin(uTime*1.2+vUv.x*30.)); gl_FragColor=vec4(c,1.);}` });
    const quad = screenQuad(mat); quad.renderOrder = -20; this.scene.add(quad);
  }

  buildPortal() {
    const g = new THREE.Group(); g.position.set(0, .05, -2.5); this.portal = g; this.scene.add(g);
    this.portalFrame = new THREE.Group(); g.add(this.portalFrame);
    const frameMat = new THREE.MeshBasicMaterial({ color: '#d5a5ff', transparent: true, opacity: .8, blending: THREE.AdditiveBlending });
    const edge = (w,h,d,x,y,z,material=frameMat) => { const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material); m.position.set(x,y,z); this.portalFrame.add(m); return m; };
    edge(5.1,.055,.16,0,1.62,0); edge(5.1,.055,.16,0,-1.62,0);
    edge(.055,3.3,.16,-2.52,0,0); edge(.055,3.3,.16,2.52,0,0);
    // Twin bevels and inset rails create a deep, architectural doorway rather than a flat card.
    const railMat = new THREE.MeshBasicMaterial({ color: '#86d9ff', transparent: true, opacity: .34, blending: THREE.AdditiveBlending });
    edge(4.66,.018,.12,0,1.44,.08,railMat); edge(4.66,.018,.12,0,-1.44,.08,railMat);
    edge(.018,2.88,.12,-2.34,0,.08,railMat); edge(.018,2.88,.12,2.34,0,.08,railMat);

    this.rings=[];
    const ringMat=(color,opacity)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity,blending:THREE.AdditiveBlending,depthWrite:false});
    const specs=[[1.18,.019,'#ffda8d',.88],[1.42,.012,'#f59cff',.6],[1.76,.009,'#65dfff',.42],[2.07,.006,'#b19aff',.28]];
    specs.forEach(([r,t,c,o],i)=>{
      const mesh=new THREE.Mesh(new THREE.TorusGeometry(r,t,12,180),ringMat(c,o));
      mesh.scale.set(1.32,.86,1); mesh.position.z=.18+i*.035; mesh.rotation.z=i*.21; g.add(mesh); this.rings.push(mesh);
    });
    this.innerLens=new THREE.Mesh(new THREE.CircleGeometry(1.12,96),new THREE.ShaderMaterial({
      uniforms:{uTime:{value:0},uPower:{value:.4},uColor:{value:new THREE.Color('#8f67ff')}},transparent:true,depthWrite:false,side:THREE.DoubleSide,
      vertexShader:'varying vec2 vP;void main(){vP=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform float uTime,uPower;uniform vec3 uColor;varying vec2 vP;void main(){float r=length(vP*vec2(1.,1.4));float a=atan(vP.y,vP.x);
        float bands=.5+.5*cos(r*63.-a*4.+uTime*.8);float swirl=exp(-r*4.)*(.28+.72*bands);
        float core=exp(-r*r*85.)*1.6;vec3 c=uColor*(swirl*uPower+core);gl_FragColor=vec4(c,clamp(swirl*uPower+core,0.,.72));}`
    })); this.innerLens.position.z=-.09; g.add(this.innerLens);

    this.outerHalo=new THREE.Mesh(new THREE.TorusGeometry(2.58,.004,8,240),ringMat('#4c9dff',.22));
    this.outerHalo.scale.set(1.26,.88,1); this.outerHalo.position.z=-.2; g.add(this.outerHalo);
    const prismGeo=new THREE.OctahedronGeometry(.12,0), prismMat=new THREE.MeshStandardMaterial({color:'#c5c6ff',emissive:'#522c9b',emissiveIntensity:1.7,metalness:.75,roughness:.16,transparent:true,opacity:.9});
    this.shardMesh=new THREE.InstancedMesh(prismGeo,prismMat,1100); this.shardMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.shardMesh.frustumCulled=false;
    this.shardData=[]; const random=rng(2031);
    for(let i=0;i<1100;i++){
      // Keep a generous negative-space aperture through the portal for the sentence to breathe.
      const angle=random()*Math.PI*2, radius=3.05+random()*5.0;
      const x=Math.cos(angle)*radius*1.36,y=Math.sin(angle)*radius*.92,z=(random()-.5)*2.8;
      this.shardData.push({x,y,z,angle,radius,phase:random()*Math.PI*2,speed:.2+random()*.8,size:.12+random()*.42});
      this.shardMesh.setColorAt(i,new THREE.Color().setHSL(.56+random()*.22,.65,.55+random()*.25));
    }
    this.scene.add(this.shardMesh);
  }

  buildParticles() {
    const count=1700, random=rng(78), positions=new Float32Array(count*3), sizes=new Float32Array(count), phases=new Float32Array(count);
    for(let i=0;i<count;i++){
      const a=random()*Math.PI*2, r=1.2+random()*7.5;
      positions[i*3]=Math.cos(a)*r*1.2; positions[i*3+1]=Math.sin(a)*r*.72; positions[i*3+2]=-5-random()*11;
      sizes[i]=.6+random()*2.6; phases[i]=random()*Math.PI*2;
    }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(positions,3)); geo.setAttribute('aSize',new THREE.BufferAttribute(sizes,1)); geo.setAttribute('aPhase',new THREE.BufferAttribute(phases,1));
    const mat=new THREE.ShaderMaterial({uniforms:{uTime:{value:0},uPx:{value:1},uColor:{value:new THREE.Color('#dfc5ff')},uPower:{value:.4}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`uniform float uTime,uPx,uPower;attribute float aSize,aPhase;varying float vA;void main(){vec3 p=position;p.x+=sin(uTime*.19+aPhase)*.12;p.y+=cos(uTime*.16+aPhase*1.3)*.09;
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPx*aSize*(5.5/-mv.z);vA=(.45+.55*sin(uTime*.7+aPhase))*uPower;}`,
      fragmentShader:`uniform vec3 uColor;varying float vA;void main(){vec2 p=gl_PointCoord-.5;float r=length(p);float a=exp(-r*r*22.)+exp(-r*r*95.)*.75;
        gl_FragColor=vec4(uColor*a*vA,a*vA);}`});
    this.stars=new THREE.Points(geo,mat); this.stars.frustumCulled=false; this.scene.add(this.stars);
  }

  buildDOM() {
    const c=this.ctx.content.thought;
    this.el.innerHTML=`<div class="totd-stage">
      <div class="totd-heading">THOUGHT OF THE DAY</div>
      <div class="totd-copy" aria-live="polite">
        <div class="totd-first"></div><div class="totd-second"></div>
      </div>
      <div class="totd-language" aria-hidden="true"></div>
    </div>`;
    this.heading=this.el.querySelector('.totd-heading'); this.copy=this.el.querySelector('.totd-copy');
    this.first=this.el.querySelector('.totd-first'); this.second=this.el.querySelector('.totd-second'); this.lang=this.el.querySelector('.totd-language');
    const m=/^(.*?[.!?])\s+(.*)$/.exec(c.quote);
    this.copyData=[
      {name:'ENGLISH',lang:'en',first:m?.[1]||c.quote,second:m?.[2]||''},
      {name:'हिन्दी',lang:'hi',first:'तुम किसी की पहली राय से कहीं ज़्यादा हो।',second:'तुम्हारा हर चुनाव वह दरवाज़ा खोल सकता है, जिसकी उन्होंने कल्पना भी नहीं की।'},
      {name:'FRANÇAIS',lang:'fr',first:'Tu es bien plus que la première impression des autres.',second:'Chacun de tes choix peut ouvrir une porte qu’ils n’avaient pas imaginée pour toi.'},
    ];
  }

  setStep(i, instant=false) {
    this.step=i; this.stepClock=this.time; this.chapter=i;
    this.copy.classList.toggle('visible',i>0);
    this.heading.classList.toggle('opening',i===0);
    this.lang.classList.toggle('visible',i>0);
    if(i>0){const d=this.copyData[i-1];this.first.textContent=d.first;this.second.textContent=d.second;this.copy.lang=d.lang;this.lang.textContent=d.name;}
    if(instant) this.stepClock=this.time-5;
  }

  enter(from) {
    this.portalOut=0; this.entryMix=from&&from.tex?1:0; this.stepClock=this.time; this.chapter=0;
    this.fromQuad.visible=!!(from&&from.tex); this.fromMat.uniforms.tPrev.value=from?.tex||null; this.fromMat.uniforms.uMix.value=this.fromQuad.visible?1:0;
    this.setStep(0,false); this.camera.position.set(0,.08,9.2);
    if(!SHOT){this.audioBed.start();this.ctx.audio.fade('totd',.6,.7);}
  }

  update(t,dt) {
    this.clock=t; const since=t-this.stepClock, phase=this.chapter;
    const palette=PALETTES[phase];
    this.bgU.uTime.value=t; this.bgU.uColor.value.copy(palette[1]); this.bgU.uEnergy.value=.26+.32*Math.sin(t*.21)**2+(phase===2?.42:0);
    const U=this.innerLens.material.uniforms; U.uTime.value=t;U.uPower.value=.52+.2*Math.sin(t*.75)+(phase===2?.35:0);U.uColor.value.copy(palette[1]);
    const pu=this.stars.material.uniforms;pu.uTime.value=t;pu.uPx.value=this.ctx.renderer.getPixelRatio()*this.ctx.size.h/1080;pu.uColor.value.copy(palette[0]);pu.uPower.value=.7;
    this.portal.rotation.z=.035*Math.sin(t*.18)+(phase===2?Math.sin(since*2.3)*.06:0);
    this.portal.rotation.y=.08*Math.sin(t*.14);
    this.portal.scale.setScalar(1+.015*Math.sin(t*.54));
    this.rings.forEach((ring,i)=>{ring.rotation.z=(i%2?1:-1)*(t*.045+i*.24);ring.material.color.copy(palette[i%3]);});
    this.outerHalo.rotation.z=-t*.022;
    const explode=phase===2?ease.glide(invLerp(.05,1.25,since))*(1-ease.glide(invLerp(2.2,4.2,since))):phase===3?.12:0;
    const dummy=this._o;
    for(let i=0;i<this.shardData.length;i++){
      const d=this.shardData[i], spiral=t*d.speed*.22+d.phase, out=1+explode*(1.4+.8*Math.sin(d.phase*3));
      dummy.position.set(d.x*out+Math.cos(spiral)*explode*.45,d.y*out+Math.sin(spiral)*explode*.45,d.z+Math.sin(t*.4+d.phase)*.16);
      dummy.rotation.set(t*.24+d.phase,t*.37+d.phase*.7,spiral); const s=.72*d.size*(1+explode*.24);dummy.scale.setScalar(s);dummy.updateMatrix();this.shardMesh.setMatrixAt(i,dummy.matrix);
    }
    this.shardMesh.instanceMatrix.needsUpdate=true;
    const dolly=ease.glide(invLerp(0,7,t)); this.camera.position.set(.13*Math.sin(t*.1),.08+phase*.012,9.2-1.15*dolly-.28*(phase>1?1:0));
    this.camera.lookAt(0,0,-1.6);
    if(this.fromQuad.visible){this.entryMix=Math.max(0,this.entryMix-dt*2.4);this.fromMat.uniforms.uMix.value=this.entryMix;if(this.entryMix<=0)this.fromQuad.visible=false;}
    const flash=phase===2?Math.exp(-Math.max(0,since-.12)*2.8)*.14:0;
    this.post.bloom=.62+flash; this.post.exposure=1.02+flash*.25;
  }

  async leave() {
    const start=this.portalOut;
    await this.ctx.anim(.75,(p)=>{this.portalOut=lerp(start,1,ease.glide(p));this.portal.scale.setScalar(1+this.portalOut*.14);this.post.bloom=lerp(this.post.bloom,.1,p);},ease.linear);
    return null;
  }

  exit() { this.audioBed.stop(); this.ctx.audio.fade('totd',0,1); this.copy.classList.remove('visible'); this.lang.classList.remove('visible'); this.post.bloom=.72; }

  resize(w,h) { this.camera.aspect=w/h;this.camera.updateProjectionMatrix(); }
}
