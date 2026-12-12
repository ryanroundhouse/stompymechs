/* ============ FIELD: THE SURFACE, THE TREE LINE AND THE CITY ============ */
/* Three scales of weathering in one tile. The same outcrop masks interrupt the albedo and the relief,
   so a ridge in the sand ends at the shale, and a patch of bare soil stays put as the camera moves. */
const terrainWeather = { landKind: { value: 0 }, landRadius: { value: 300 }, landWet: { value: 0 }, landDark: { value: 0 },
  landStone: { value: TX.rock }, landWear: { value: null } };
function terrainFinish(sh) {
  if (!terrainWeather.landWear.value) {
    const N = 512, a = hfNoise(N, 5, 6, 190, .61), b = hfNoise(N, 16, 5, 711, .64), c = hfNoise(N, 48, 4, 377);
    terrainWeather.landWear.value = dtex(N, d => {
      for (let i = 0; i < a.length; i++) { d[4*i] = a[i]*255; d[4*i+1] = b[i]*255; d[4*i+2] = c[i]*255; d[4*i+3] = 255; }
    });
  }
  Object.assign(sh.uniforms, terrainWeather);
  sh.vertexShader = 'varying vec4 vLand;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vLand=vec4(position,1.-normal.y);');
  sh.fragmentShader = `varying vec4 vLand;
    uniform sampler2D landWear,landStone;
    uniform float landRadius,landDark,landWet;
    uniform int landKind;
    float stripe(float v,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(v));}
  ` + sh.fragmentShader.replace('#include <map_fragment>', `
    vec2 ground=vLand.xz;
    vec3 wear=texture2D(landWear,ground*.0053).rgb;
    vec3 grit=texture2D(landWear,ground*.027).rgb;
    float dirt=dot(wear,vec3(.52,.32,.16))+.36*(grit.g-.5);
    float bank=smoothstep(.046,.28,vLand.w+.18*(grit.r-.5));
    float farK=smoothstep(16.,114.,vViewPosition.z);
    vec2 farUv=mat2(.23,.13,-.13,.23)*vMapUv + .23*wear.rg;
    vec3 sand=mix(texture2D(map,vMapUv).rgb,texture2D(map,farUv).rgb,.18+.63*farK);
    float roughK=1., relief=.58, windowLight=0., fissure=0.;
    vec3 surface=sand*(.68+.72*wear.r+.65*(grit.g-.5));
    if(landKind==1){
      // Street paint, expansion joints and reflections under the lamps on the 64 m block grid.
      vec2 local=abs(mod(ground+24.5,64.)-32.);
      float across=min(local.x,local.y),along=max(local.x,local.y);
      float city=1.-smoothstep(landRadius-8.,landRadius+8.,length(ground));
      float aa=clamp(.46*max(fwidth(ground.x),fwidth(ground.y)),.025,.85);
      float street=stripe(across,7.5,aa)*city;
      float line=(stripe(across,.17,aa)*step(2.8,mod(along,6.4))+stripe(across-6.85,.11,aa))*smoothstep(10.,10.4,along);
      float walk=stripe(along-9.,1.05,aa)*stripe(fract(across*.7)-.5,.26,.15)*step(across,6.4);
      float seam=stripe(min(abs(mod(ground.x,4.)-2.),abs(mod(ground.y,4.)-2.)),.044,aa);
      float pools=length(mod(ground+16.,64.)-32.);
      windowLight=city*landDark*(1.-smoothstep(.5,13.,pools))*(.4+.6*grit.r);
      surface*=mix(1.-.33*seam,.74+.23*stripe(across-3.3,1.,.8),street);
      surface+=street*(vec3(4.2,2.65,.58)*line+vec3(3.1)*walk)*smoothstep(.16,.5,grit.b)*(1.-smoothstep(.2,.72,aa));
      roughK=mix(.92,.24,landWet*smoothstep(.25,.59,dirt));
      relief=.29-.17*landWet;
    }else{
      vec2 stoneUv=vec2(ground.x-ground.y*.64,vLand.y*1.7+ground.y*.58+ground.x*.43)*.068;
      vec3 stone=texture2D(landStone,stoneUv).rgb;
      float exposure=max(bank,1.-smoothstep(.29,.46,dirt));
      vec3 rock=stone*(.69+1.5*wear.g);
      if(landKind==0){
        rock*=vec3(.96,.69,.58)*(.94+.06*sin(vLand.y*1.27+grit.r*4.+wear.r*6.));
        surface*=mix(vec3(1.18,.92,.77),vec3(1.03,1.1,1.15),smoothstep(.36,.65,dirt));
        relief=.43;
      }else if(landKind==2||landKind==3){
        surface*=mix(vec3(.53,.72,.67),vec3(1.3,1.,.87),smoothstep(.43,.67,dirt));
        rock*=vec3(1.38,.66,.92);
        roughK=1.-.52*landWet;
      }else if(landKind==4){
        rock*=vec3(.49,.8,1.1);
        roughK=1.-.72*exposure; relief=.36;
      }else if(landKind==5){
        fissure=(1.-smoothstep(.035,.14,sand.g))*smoothstep(.49,.75,dirt);
        surface*=1.62; rock*=1.24;
      }else{ relief=.42; }
      surface=mix(surface,rock,exposure*.91);
      relief*=1.-.7*exposure;
    }
    diffuseColor.rgb*=surface;
  `).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor*=roughK;')
    .replace('#include <normal_fragment_maps>', `
    vec3 mapN=mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(normalMap,farUv).xyz,farK)*2.-1.;
    mapN.xy*=relief*(1.-.77*farK);
    normal=normalize(tbn*vec3(mapN.xy,max(.55,mapN.z)));
  `).replace('#include <emissivemap_fragment>', `
    totalEmissiveRadiance+=vec3(.24,.132,.055)*windowLight+vec3(2.1,.27,.015)*fissure;
  `);
}

/* Branch fans and split stone. One mesh per crown, with lighter tips and baked shade under each tier. */
function terrainCrown(kind) {
  const R = mulberry(501), verts = [], cols = [], geo = new THREE.BufferGeometry();
  const tri = (...ps) => { for (const [x,y,z,f] of ps) { verts.push(x,y,z); cols.push(f, f * .97 + .04, .18 + .73 * f); } };
  const ray = (a,r,h,f) => [r * Math.cos(a), h, r * Math.sin(a), f];
  if (kind === 'pine') {
    for (let k = 0; k < 6; k++) {
      const n = 10 - k, y = 2.6 + k * 1.48, r = 3.25 - k * .39, top = [0, Math.min(13, y + 4), 0, 1.26];
      for (let j = 0; j < n; j++) {
        const a = k * 1.55 + j * TAU / n, b = PI / n, t = r * (.8 + .32 * R()), f = .65 + R() * .62 + .11 * k;
        const tip = ray(a, t, y + R() * .82, f), root = ray(a, t * .66, y + 1.67, f * .93);
        for (const s of [-1,1]) {
          const side = ray(a + b * s, r * .64, y + .72, .42);
          tri(top, side, root); tri(root, side, tip);
        }
      }
    }
  } else if (kind === 'spire') {
    for (const [x,z,r,h] of [[0,0,.77,1],[.64,.16,.42,.55],[-.41,-.6,.36,.42]]) {
      const ring = (i, k, y, f) => [x * (1+y) + r * k * Math.cos(TAU*i/5), y * h, z * (1+y) + r * k * Math.sin(TAU*i/5), f];
      for (let i = 0; i < 5; i++) {
        const crown = j => ring(j,.56,.81+.11*Math.sin(TAU*j/5),1.24);
        const a = ring(i,1,-.05,.36), b = ring(i+1,1,-.05,.36);
        tri(a,b,crown(i)); tri(crown(i),b,crown(i+1)); tri(crown(i),crown(i+1),ring(2,.47,1,1.6));
      }
    }
  } else {
    const palm = kind === 'palm', shrub = kind === 'fern', scale = shrub ? .32 : 1, y = shrub ? -.16 : palm ? 10.85 : 9.3;
    const count = shrub ? 9 : palm ? 13 : 23;
    for (let i = 0; i < count; i++) {
      const a = i * 2.4, t = i / count, r = (5.9 - 3.3*t) * scale * (.78 + R()*.32), w = palm ? .27 : .54;
      const base = [0,y,0,.35], end = y + scale * (t * 4 + R() - (shrub ? 0 : 1.8)), f = .78 + t + .4 * R();
      const tip = ray(a,r,end,f), spine = ray(a,r*.52,y + (2.1 + 2.1*t) * scale, f*.87);
      for (const s of [-1,1]) {
        const side = ray(a + s*w,r*.59,spine[1]-scale*.8,f*.45);
        tri(base,side,spine); tri(spine,side,tip);
      }
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts,3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols,3)); geo.computeVertexNormals(); return geo;
}

const districtParts = new Map();
function districtTrim(x,y,z,w,h,d,mat) {
  const add = (m, sx,sy,sz, dx,dy,dz) => {
    if (!districtParts.has(m)) districtParts.set(m, []);
    districtParts.get(m).push({ x:x+dx, y:y+dy, z:z+dz, sx,sy,sz });
  };
  const style = BLD.indexOf(mat), trim = [M.blue,M.rust,M.yellow][style], cap = hash2(x,z), top = M.girder;
  add(EM.conc,w+.38,.4,d+.38,0,h-.2,0);
  add(M.dark,w+.52,Math.min(3.6,h*.38),d+.52,0,1.1,0);
  for (let q=h-.55; q>2; q-= 12 + style*6) add(top,w+.86,.63,d+.86,0,q,0);
  for (const s of [-1,1]) {
    add(top,.38,.48,d,s*w*.49,h+.17,0); add(top,w,.48,.38,0,h+.17,s*d*.49);
    const dx = (cap-.5)*w*.65;
    add(top,4.2,h,.8,dx,h*.5,s*d*.5);
    add(trim,2.6,h*.72,1,dx,h*.64,s*d*.5);
    add(EM.lamp,1.7,.24,1.1,dx,h-1.4,s*d*.5);
    add(top,1,h,3.8,s*w*.5,h*.5,-d*.21);
    add(trim,1.1,1.4,3.85,s*w*.5,h-1.25,-d*.21);
    add(top,7,.54,2.2,dx,3.3,s*d*.5);
    add(EM.lamp,4,.24,.26,dx,3.15,s*(d*.5+1.12));
    for (const j of [-1,1]) add(top,.94,h,1.42,s*w*.49,h*.5,j*d*.46);
    const vx=s*(w*.5-3), vz=d*.5-5;
    add(top,3.6,1.3,6,vx,h+.62,vz);
    for(let i=-2;i<=2;i++) add(M.dark,3,.16,.62,vx,h+1.3,vz+i);
  }
  if (h>36 && cap>.34) {
    const px=w*.5-2, pz=3-d*.5;
    add(top,1.65,3.8,1.65,px,h+1.9,pz); add(M.dark,.29,10,.29,px,h+6,pz);
    add(EM.lamp,.5,.72,.5,px,h+11,pz);
  }
}

/* Loose stones, windblown debris and undergrowth are scenery. Keep the mission seed and the
   collision grid for the things heavy enough to stop a mech. */
function terrainScatter(seed) {
  const R = mulberry(seed ^ 71489), veg = EV.key === 'jungle' || EV.key === 'forest';
  const mat = ({glacial: EM.snow, lunar: EM.moon, volcanic: EM.basalt})[EV.key] || EM.rock;
  const plants = [], stones = [];
  if (!GEO.gravel) GEO.gravel = new THREE.IcosahedronGeometry(1, 0);
  for (let j = 0; j < 280 * FD.k * FD.k; j++) {
    const site = freeXZ(R, 395, 1, (EV.wl ?? -99) + .5);
    if (!site) continue;
    const leaf = veg && R() < .79, n = 3 + R() * 6, size = .27 + R() * .75;
    for (let i = 0; i < n; i++) {
      const x = site[0] + (R()-.5) * i * 2, z = site[1] + (R()-.5) * i * 3;
      const s = size * (1.4 - i/n) * (leaf ? .91 : .66);
      (leaf ? plants : stones).push({x, z, y:heightAt(x,z)-.05, sx:s, sy:s*(.34+R()*.62), sz:s*.84, ry:R()*TAU});
    }
  }
  scatter(GEO.gravel,mat,stones,false);
  if (plants.length) scatter(GEO.fern,EM.fern,plants,false);
}
