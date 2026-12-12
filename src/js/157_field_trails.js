/* ============ FIELD: LIGHT TRAILS AND FLYING METAL ============ */
/* One dynamic batch for the whole scene. A segment can be a trail (endpoints fixed in space),
   a hot fragment (both endpoints fall together), or a camera-facing diffraction flare.
   The pool reuses slots in turn under heavy fire, including during the opening. */
const FX_RIB = (() => {
  const cap = 896, geo = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 2);
  geo.index = quad.index; geo.setAttribute('position', quad.attributes.position);
  const attr = name => {
    const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute(name, a); return a;
  };
  const head = attr('startP'), tail = attr('endP'), color = attr('lightC');
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 startP,endP,lightC;
      varying vec2 vUV; varying vec4 vLum;
      void main(){
        vec3 a=(viewMatrix*vec4(startP.xyz,1.)).xyz;
        vec3 b=(viewMatrix*vec4(endP.xyz,1.)).xyz;
        float t=position.x*.5+.5;
        vUV=vec2(t,position.y);
        vec3 p=mix(a,b,t);
        if(lightC.w>1.5){
          p.xy+=position.xy*startP.w;
        }else{
          vec2 span=b.xy*max(.05,-a.z)-a.xy*max(.05,-b.z);
          vec2 across=vec2(-span.y,span.x)/max(.0001,length(span));
          p.xy+=across*position.y*startP.w*mix(1.,lightC.w<.5?.13:1.,t);
        }
        vLum=vec4(lightC.rgb*endP.w*smoothstep(1.,4.,-p.z),lightC.w);
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,
    fragmentShader: `varying vec2 vUV; varying vec4 vLum;
      void main(){
        float u=vUV.x,v=abs(vUV.y);
        float k=1.-v;
        if(vLum.w>1.5){
          float x=abs(u*2.-1.);
          float r=length(vec2(x,v));
          k=pow(max(0.,1.-r),5.)*.38+pow(1.-x,2.)*exp(-v*83.)+exp(-x*68.)*pow(1.-v,8.)*.42;
        }else{
          k=k*k*k*(vLum.w<.5?1.-u:smoothstep(0.,.035,min(u,1.-u)));
        }
        gl_FragColor=vec4(vLum.rgb*k,1.);
      }`
  });
  mat.forceSinglePass = true;
  const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = 5; mesh.frustumCulled = false;
  geo.instanceCount = 0; FD.scene.add(mesh);
  const pool = [], randFx = mulberry(1947); let cursor = 0, live = 0;
  function put(a,b,width,hue,life,gain,kind=0) {
    const idx = live < cap ? live++ : cursor++ % cap;
    const f = pool[idx] || (pool[idx] = { a: V3(), b: V3(), v: V3(), c: new THREE.Color() });
    f.a.copy(a); f.b.copy(b); f.v.set(0,0,0); f.c.setHex(hue).multiplyScalar(gain);
    f.kind = kind; f.w = width; f.t = 0; f.life = life; f.fall = 0;
    return f;
  }
  function tick(dt) {
    let n = 0;
    for (let i = live-1; i >= 0; i--) {
      const f = pool[i];
      if (f.t >= f.life) { pool[i] = pool[--live]; pool[live] = f; continue; }
      const a = f.a, b = f.b, c = f.c, t = f.t, k = 1 - t/f.life;
      const dx=f.v.x*t, dy=(f.v.y-.5*f.fall*t)*t, dz=f.v.z*t;
      head.setXYZW(n,a.x+dx,a.y+dy,a.z+dz,f.w*(.43+.57*k));
      tail.setXYZW(n,b.x+dx,b.y+dy,b.z+dz,k*k);
      color.setXYZW(n,c.r,c.g,c.b,f.kind); n++; f.t += dt;
    }
    geo.instanceCount = n;
    if (n) for (const a of [head,tail,color]) { a.clearUpdateRanges(); a.addUpdateRange(0,n*4); a.needsUpdate = true; }
  }
  function burst(p,hex,s,n,heavy=false) {
    put(p,p,s*4.6,hex,.13,1.9,2);
    for (let i=0; i<n; i++) {
      const a=randFx()*TAU, v=(.46+randFx())*s, t=heavy ? .54 : .19;
      const f=put(p,p,(.048+.13*randFx())*s,hex,t*(.62+randFx()),3.6);
      f.v.set(Math.sin(a)*v*16,(randFx()*26-3)*s,Math.cos(a)*v*16);
      f.a.addScaledVector(f.v,.038+randFx()*.105); f.fall=heavy?24:14;
    }
  }
  return { put, burst, tick, clear() { cursor = live = geo.instanceCount = 0; } };
})();

/* The rail's wake uncoils as it cools. Its frame is perpendicular to the direction of travel. */
function fxRail(a,dir,length,hue) {
  const x=V3().crossVectors(dir, Math.abs(dir.y)<.98 ? _Y : V3(1,0,0)).normalize(), y=V3().crossVectors(x,dir);
  const p=a.clone(), q=V3(), n=Math.min(112,Math.ceil(length/2.4));
  for(let i=1;i<=n;i++) {
    const k=i*.79, r=Math.min(1.5,i*.32,(n-i)*.32);
    q.copy(a).addScaledVector(dir,length*i/n).addScaledVector(x,r*Math.cos(k)).addScaledVector(y,r*Math.sin(k));
    FX_RIB.put(p,q,.18,hue,.34,.97,1).v.copy(q).sub(a).addScaledVector(dir,-length*i/n).multiplyScalar(2.2);
    p.copy(q);
  }
}
function fxTrail(s,from,to) {
  const t = s.t, big = s.w?.big || 1;
  if (t === 'plasma' || t === 'ion') {
    FX_RIB.put(to,from,big*(t === 'ion' ? .44 : 1.36),s.hue,.23,1.7,1);
    FX_RIB.put(to,to,big*(t === 'ion' ? 2 : 4),s.hue,.055,.95,2);
  } else if (t === 'missile' || t === 'lob') {
    FX_RIB.put(to,from,.4*big,s.hue,.12,2.6,1);
  } else FX_RIB.put(to,from,(s.w?.small ? .13 : .32)*big,s.hue,.077,3.8);
}
