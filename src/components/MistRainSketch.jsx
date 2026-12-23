import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function MistRain({ className, style }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    let onKey;
    const renderer = new THREE.WebGLRenderer({antialias:false});
    const dpr = Math.min(devicePixelRatio, 1.5);
    renderer.setPixelRatio(dpr);
    const W = () => host.clientWidth || 1, H = () => host.clientHeight || 1;
    renderer.domElement.style.cssText = 'display:block;touch-action:none;cursor:crosshair';
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 60);
    camera.rotation.order = 'YXZ';

    const uniforms = {
      uTime:{value:0}, uScale:{value:1}, uAspect:{value:1},
      uMouse:{value:new THREE.Vector2(0,0.25)}, uPower:{value:0.7},
      uTrail:{value:Array.from({length:12},(_,i)=>new THREE.Vector2(-i*.035,.25-i*.02))}
    };

    const streakGLSL = `
    uniform vec2 uTrail[12];
    vec2 gOff;
    float pow2(float x){ return x*x; }
    // rgb: dispersed colour, a: strength. p is screen space with x scaled by aspect
    vec4 streak(vec2 p, float time){
      p+=vec2(sin(p.y*7.+time*.7)+.5*sin(p.y*17.-time),sin(p.x*6.-time*.5)+.5*sin(p.x*15.+time*.8))*.008;
      float best=99., age=0.; vec2 off=vec2(0.);
      for(int i=0;i<11;i++){
        vec2 a=uTrail[i], ab=uTrail[i+1]-a;
        float h=clamp(dot(p-a,ab)/max(dot(ab,ab),1e-5),0.,1.);
        vec2 v=p-a-ab*h;
        float l=dot(v,v);
        if(l<best){ best=l; off=v; age=(float(i)+h)/11.; }
      }
      // one clean prism spectrum beside a hairline of white light
      float width=.048+age*.068;
      float x=dot(off,vec2(.6,.8))/width;
      float t=x*.95+.5;
      vec3 c=clamp(vec3(exp(-pow2((t-.85)*3.))+.3*exp(-pow2((t-.02)*5.)),exp(-pow2((t-.52)*3.2)),exp(-pow2((t-.2)*3.2))),0.,1.);
      c=mix(c,vec3(dot(c,vec3(.33))),.15);
      c+=vec3(.8,.88,1.)*exp(-pow2((x-.95)*5.))*.55;
      gOff=off;
      float taper=smoothstep(0.,.08,age+.03)*pow2(1.-age*.45);
      return vec4(c, exp(-best/(width*width)*.6)*taper*.5);
    }`;
    const vertexShader = streakGLSL+`
    uniform float uTime,uScale,uAspect,uPower,uSize,uAlpha;
    uniform vec2 uMouse;
    attribute float seed;
    varying vec3 vColor; varying float vAlpha,vStretch;
    uniform float uStretch;
    float bell(float x){ return exp(-x*x); }
    vec3 spectrum(float t){ // 0 violet, 1 red
      return clamp(vec3(
        bell((t-.85)*3.5)+.5*bell((t-.05)*6.),
        bell((t-.52)*3.8),
        bell((t-.2)*3.8)),0.,1.);
    }
    void main(){
      vec3 box=vec3(20.,12.,20.);
      vec3 p=position;
      p.y-=uTime*(4.+seed*1.8);
      p.x+=sin(uTime*.15+seed*6.28)*.03;
      p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;
      vec4 mv=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;

      // the pointer parts the mist
      vec2 d=(gl_Position.xy/gl_Position.w-uMouse)*vec2(uAspect,1.);
      float push=exp(-dot(d,d)*25.);
      gl_Position.xy+=d/(length(d)+.001)*push*.045*gl_Position.w/vec2(uAspect,1.);

      vec4 ribbon=streak(gl_Position.xy/gl_Position.w*vec2(uAspect,1.),uTime);
      float bow=ribbon.a*uPower;
      float reach=exp(-dot(d,d)*3.);
      float twinkle=.75+.25*sin(uTime*(2.+seed*4.)+seed*40.);
      float dist=-mv.z;
      float fade=smoothstep(.6,2.5,dist)*(1.-smoothstep(6.,10.,dist));
      vColor=mix(vec3(.55,.62,.72),ribbon.rgb*1.8,clamp(bow*.8,0.,1.));
      vAlpha=uAlpha*fade*twinkle*(.6+reach*.8+bow*1.2);
      float px=uScale/672.;
      float w=(.9+seed*.8)*uSize*px;
      float h=w*uStretch;
      float coc=min(abs(1.-4.2/max(dist,.6))*3.5*px,9.*px);
      float W=max(w+coc,1.4), H=max(h+coc,1.4);
      vAlpha*=pow(min(1.,w*h/(W*H)),.65);
      vStretch=H/W;
      gl_PointSize=H;
    }`;

    const fragmentShader = `
    varying vec3 vColor; varying float vAlpha,vStretch;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      q.x*=vStretch;
      float tail=max(0.,1.-q.y*q.y);
      if(abs(q.x)>1.) discard;
      gl_FragColor=vec4(vColor,exp(-q.x*q.x*2.5)*tail*tail*vAlpha);
    }`;

    // volumetric mist: drifting noise lit by the pointer, carrying a soft bow
    const mist=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
      uniforms:{...uniforms,uProj:{value:camera.projectionMatrix},uWorld:{value:camera.matrixWorld}},
      depthTest:false,depthWrite:false,
      vertexShader:`varying vec2 vN; void main(){ vN=position.xy; gl_Position=vec4(position.xy,0.,1.); }`,
      fragmentShader:streakGLSL+`
      uniform float uAspect;
      uniform float uTime,uPower; uniform vec2 uMouse; uniform mat4 uProj,uWorld;
      varying vec2 vN;
      float hash(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
      float noise(vec3 p){
        vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        #define H(x,y,z) hash(i+vec3(x,y,z))
        return mix(mix(mix(H(0,0,0),H(1,0,0),f.x),mix(H(0,1,0),H(1,1,0),f.x),f.y),
                   mix(mix(H(0,0,1),H(1,0,1),f.x),mix(H(0,1,1),H(1,1,1),f.x),f.y),f.z);
      }
      float fbm(vec3 p){ return .55*noise(p)+.3*noise(p*2.1)+.15*noise(p*4.3); }
      float bell(float x){ return exp(-x*x); }
      void main(){
        vec3 ray=normalize(vec3(vN.x/uProj[0][0],vN.y/uProj[1][1],-1.));
        vec3 m=normalize(vec3(uMouse.x/uProj[0][0],uMouse.y/uProj[1][1],-1.));
        vec3 w=mat3(uWorld)*ray;
        vec3 eye=uWorld[3].xyz;
        float d=0.;
        for(int i=0;i<5;i++){
          float k=float(i);
          vec3 q=(eye+w*(2.+k*1.5))*vec3(.85,.32,.85);
          q.y+=uTime*.11; q.x+=noise(q*.7+uTime*.04)*1.4;
          d+=smoothstep(.34,.82,fbm(q))*(1.-k*.13);
        }
        d*=.42;
        float light=bell(distance(ray,m)*1.9);
        float beam=bell((ray.x-m.x*.6)*3.6)*smoothstep(-.6,.7,ray.y);
        vec3 col=vec3(.36,.45,.58)*(d*(.075+light*.22+beam*.16)+beam*.012);
        vec4 ribbon=streak(vN*vec2(uAspect,1.),uTime);
        col+=ribbon.rgb*ribbon.a*uPower*(.19+d*.3);
        col+=(hash(vec3(gl_FragCoord.xy,1.))-.5)/255.;
        gl_FragColor=vec4(col,1.);
      }`
    }));
    mist.frustumCulled=false; mist.renderOrder=-1;
    scene.add(mist);

    function layer(count,size,alpha,stretch){
      const pos=new Float32Array(count*3), seed=new Float32Array(count);
      for(let i=0;i<count;i++){
        pos.set([Math.random()*20,Math.random()*12,Math.random()*20],i*3);
        seed[i]=Math.random();
      }
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.BufferAttribute(pos,3));
      g.setAttribute('seed',new THREE.BufferAttribute(seed,1));
      const m=new THREE.ShaderMaterial({
        uniforms:{...uniforms,uSize:{value:size},uAlpha:{value:alpha},uStretch:{value:stretch}},
        vertexShader,fragmentShader,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending
      });
      const points=new THREE.Points(g,m);
      points.frustumCulled=false;
      scene.add(points);
    }
    const small = W() < 700;
    layer(small?26000:80000, 1.2, .31, 8);   // fine mist rain
    layer(small?5000:14000, 1.4, .42, 25);   // thin falling threads

    const post = new THREE.Scene(), flat = new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2,2)); post.add(quad);
    const target2 = () => new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:false});
    const sceneRT=target2(), a1=target2(), b1=target2(), a2=target2(), b2=target2();
    const pass=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
      vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:f});
    const blur=pass({map:{value:null},d:{value:new THREE.Vector2()}},`
      uniform sampler2D map; uniform vec2 d; varying vec2 v;
      void main(){
        vec3 c=texture2D(map,v).rgb*.227;
        c+=(texture2D(map,v+d*1.385).rgb+texture2D(map,v-d*1.385).rgb)*.316;
        c+=(texture2D(map,v+d*3.231).rgb+texture2D(map,v-d*3.231).rgb)*.07;
        gl_FragColor=vec4(c,1.);
      }`);
    const grade=pass({uTrail:uniforms.uTrail,uAspect:uniforms.uAspect,uPower:uniforms.uPower,s:{value:sceneRT.texture},g1:{value:b1.texture},g2:{value:b2.texture},uTime:uniforms.uTime},streakGLSL+`
      uniform float uAspect,uPower;
      uniform sampler2D s,g1,g2; uniform float uTime; varying vec2 v;
      void main(){
        float lens=streak((v*2.-1.)*vec2(uAspect,1.),uTime).a*uPower*2.;
        vec2 bend=gOff*lens*.35/vec2(uAspect,1.);
        vec3 c=vec3(texture2D(s,v-bend*1.25).r,texture2D(s,v-bend).g,texture2D(s,v-bend*.75).b)*(1.+lens*.35)+texture2D(g1,v).rgb*.55+texture2D(g2,v).rgb*.75;
        c=1.-exp(-c*1.15);
        c*=1.-.55*smoothstep(.3,.85,distance(v,vec2(.5)));
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime),vec2(12.99,78.23)))*43758.5)-.5)*.012;
        gl_FragColor=vec4(c,1.);
      }`);
    function draw(mat,out){ quad.material=mat; renderer.setRenderTarget(out); renderer.render(post,flat); }
    function smear(src,a,b){
      blur.uniforms.map.value=src.texture; blur.uniforms.d.value.set(1/a.width,0); draw(blur,a);
      blur.uniforms.map.value=a.texture; blur.uniforms.d.value.set(0,1/a.height); draw(blur,b);
    }

    const path=new THREE.CatmullRomCurve3([[0,0,6],[1.5,.3,2],[0,-.2,-2],[-1.5,.2,2]].map(v=>new THREE.Vector3(...v)),true);

    const target=new THREE.Vector2(0,.25);
    let yaw=0,pitch=0,walk=0,drag=null,last=-10,clock=0,travel=0;
    let drift=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el=renderer.domElement;
    function point(e){
      const r=el.getBoundingClientRect();
      target.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
      last=clock;
    }
    el.addEventListener('pointermove',e=>{
      point(e);
      if(drag){
        yaw+=(e.clientX-drag[0])*.003;
        pitch=Math.max(-.6,Math.min(.6,pitch+(e.clientY-drag[1])*.003));
        drag=[e.clientX,e.clientY];
      }
    });
    el.addEventListener('pointerdown',e=>{point(e);if(e.pointerType==='mouse'){drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId);}});
    el.addEventListener('pointerup',()=>drag=null);
    el.addEventListener('pointercancel',()=>drag=null);
    el.addEventListener('wheel',e=>{walk-=e.deltaY*.005;},{passive:true});
    host.addEventListener('keydown',onKey=e=>{
      if(e.code==='Space'){drift=!drift;e.preventDefault();}
      if(e.key==='ArrowUp')walk+=.5;
      if(e.key==='ArrowDown')walk-=.5;
      if(e.key==='ArrowLeft')yaw+=.1;
      if(e.key==='ArrowRight')yaw-=.1;
    });

    function resize(){
      renderer.setSize(W(),H());
      camera.aspect=uniforms.uAspect.value=W()/H();
      camera.updateProjectionMatrix();
      uniforms.uScale.value=H()*dpr/(2*Math.tan(camera.fov*Math.PI/360));
    }
    function sizeTargets(){
      const w=Math.max(8,Math.floor(W()*dpr)), h=Math.max(8,Math.floor(H()*dpr));
      sceneRT.setSize(w,h);
      a1.setSize(w>>2,h>>2); b1.setSize(w>>2,h>>2);
      a2.setSize(w>>3,h>>3); b2.setSize(w>>3,h>>3);
    }


    const observer=new ResizeObserver(()=>{resize();sizeTargets();});
    observer.observe(host); resize(); sizeTargets();
    let prev=performance.now(),walked=0;
    renderer.setAnimationLoop(now=>{
      const dt=Math.max(0,Math.min((now-prev)/1000,.05));prev=now;
      clock+=dt;
      if(drift)travel+=dt/110;
      const ease=1-Math.exp(-dt*5);
      uniforms.uTime.value=clock;
      uniforms.uMouse.value.lerp(target,ease);
      const tr=uniforms.uTrail.value, m=uniforms.uMouse.value;
      tr[0].set(m.x*uniforms.uAspect.value,m.y);
      const lag=1-Math.exp(-dt*11);
      for(let i=1;i<12;i++){
        tr[i].x+=(tr[i-1].x-.032-tr[i].x)*lag;
        tr[i].y+=(tr[i-1].y-.018+Math.sin(clock*.9+i*.8)*.008-tr[i].y)*lag;
      }
      const idle=clock-last>3;
      uniforms.uPower.value+=((idle?.55:1)-uniforms.uPower.value)*ease*.4;
      walked+=(walk-walked)*ease;
      path.getPointAt(travel%1,camera.position);
      camera.position.x-=Math.sin(yaw)*walked;
      camera.position.z-=Math.cos(yaw)*walked;
      camera.rotation.set(pitch+uniforms.uMouse.value.y*.03,yaw-uniforms.uMouse.value.x*.05+Math.sin(travel*6.283)*.2,0);
      renderer.setRenderTarget(sceneRT); renderer.render(scene,camera);
      smear(sceneRT,a1,b1); smear(b1,a2,b2); draw(grade,null);
    });

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      host.removeEventListener("keydown", onKey);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      [sceneRT, a1, b1, a2, b2].forEach((t) => t.dispose());
      [blur, grade, quad.geometry].forEach((x) => x.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      el.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      tabIndex={0}
      aria-label="Misty rain with a refraction streak that follows the pointer"
      className={className}
      style={{ width: "100%", height: "100vh", overflow: "hidden", background: "#000", ...style }}
    />
  );
}
