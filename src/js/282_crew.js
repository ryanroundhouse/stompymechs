/* ============ CREW: FACIAL PLANES, INK AND WORKWEAR ============ */
/* Woven cloth catches a soft blue edge in the room light. Fade the weave below a pixel. */
HUM.mat.onBeforeCompile = sh => {
  sh.vertexShader = 'varying vec3 vCloth;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vCloth=position;');
  sh.fragmentShader = 'varying vec3 vCloth;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    vec2 thread=vec2(vCloth.x+.42*vCloth.y+vCloth.z,vCloth.y-.35*vCloth.x)*880.;
    vec2 weave=sin(thread)*(1.-smoothstep(vec2(.7),vec2(3.),fwidth(thread)));
    float weaveTint=.96+.072*(weave.x+weave.y)+.035*sin(vCloth.y*198.+sin(vCloth.z*25.)*3.);
    float woven=1.;
    #ifdef MIXED_CLOTH
      woven=1.-vSkin.z;
    #endif
    diffuseColor.rgb*=mix(1.,weaveTint,woven);
  `).replace('#include <opaque_fragment>', `
    outgoingLight+=woven*vec3(.027,.045,.065)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    #include <opaque_fragment>
  `);
};

/* One tiling surface for the entire crew. RG stores the two slopes of the pore
   field, B its hollows and A the slower variations in pigmentation. All four
   filter down together so sub-pixel pores disappear on the far side of a room. */
function crewSkinMap() {
  const N = 512, R = mulberry(4189), pixels = new Uint8Array(N * N * 4);
  const pigment = hfNoise(N, 8, 5, 927, .77), relief = hfNoise(N, 65, 3, 396, .72);
  for (let i = 0; i < 9200; i++) {
    const depth = .19 + R() * .46;
    hfStamp(relief, N, R() * N, R() * N, 1.6 + R() * 1.92, d => depth * (.18 * Math.sin(PI * d) - (1 - d) ** 2));
  }
  const pack = v => clamp(128 + v * 255, 0, 255);
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const row = y * N, up = (y + 1) % N, down = (y + N - 1) % N;
    pixels[4 * i] = pack(relief[row + (x + N - 1) % N] - relief[row + (x + 1) % N]);
    pixels[4 * i + 1] = pack(relief[down * N + x] - relief[up * N + x]);
    pixels[4 * i + 2] = pack((relief[i] - .461) * 1.52);
    pixels[4 * i + 3] = pack((pigment[i] - .5) * 1.84);
  }
  const tex = new THREE.DataTexture(pixels, N, N);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
const crewSurface = crewSkinMap();

/* The face keeps its original coordinates when the jaw moves. On the body the
   exposed parts of a sleeve or collar share a draw call with the cloth. */
function skinShader(sh, face) {
  sh.uniforms.skinTile = { value: crewSurface };
  const varying = 'varying vec4 vSkin;\n';
  sh.vertexShader = varying + (face ? 'attribute vec4 complexion;\n' : 'attribute float skinMask;\n') +
    sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (face ?
      'vSkin=complexion;' : 'vSkin=vec4(position.xy+vec2(.72,-.41)*position.z,skinMask,.16);'));
  sh.fragmentShader = varying + 'uniform sampler2D skinTile;\n' + sh.fragmentShader
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 grainUV=vSkin.xy*8.3;
      vec4 grain=texture2D(skinTile,grainUV)-.5;
      float flush=texture2D(skinTile,grainUV*.49).a-.5;
      float coverage=vSkin.z;
      diffuseColor.rgb*=1.+coverage*(grain.b*.22+grain.a*.063+flush*vec3(.012,.109,.153));
    `)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.74-.28*vSkin.w-.13*grain.b+.09*grain.a,coverage);
    `)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec3 tx=cross(-dFdy(vViewPosition),normal), ty=cross(normal,-dFdx(vViewPosition));
      vec2 dx=dFdx(grainUV), dy=dFdy(grainUV);
      vec3 U=tx*dx.x+ty*dy.x, V=tx*dx.y+ty*dy.y;
      float strength=.23*coverage*inversesqrt(max(max(dot(U,U),dot(V,V)),1e-20));
      normal=normalize(normal+(U*grain.r+V*grain.g)*strength);
    `)
    .replace('#include <opaque_fragment>', `
      float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=coverage*(vec3(.058,.054,.057)*rim*rim+diffuseColor.rgb*vec3(.22,.086,.05)*rim);
      #include <opaque_fragment>
    `);
}
HUM.mixed = HUM.mat.clone();
HUM.mixed.defines.MIXED_CLOTH = 1;
HUM.mixed.onBeforeCompile = sh => {
  HUM.mat.onBeforeCompile(sh);
  skinShader(sh, false);
};
HUM.head.onBeforeCompile = sh => skinShader(sh, false);

/* Colour and weathering are painted once, underneath the moving expression.
   Pick colours relative to the character's complexion so highlights stay tinted. */
function crewPigment(g, h, wash, spot, path) {
  const { age, nose, eyes, gap, width, lips, mouth, freckles, part } = h.profile;
  const R = mulberry(h.L.seed * 313 + 81), skin = h.C.skin;
  const tone = (r, green, b, alpha) => '#' + skin.clone().multiply(new THREE.Color(r, green, b)).getHexString() + alpha;
  const blush = tone(1.25, .49, .56, '9e'), shade = tone(.49, .39, .53, '93'), light = tone(1.68, 1.42, 1.28, '8a');
  const gleam = '#' + mixC(skin, '#ffdbba', .28).getHexString() + '59';
  const crease = tone(.27, .18, .18, 'ce'), brown = tone(.39, .25, .21, 'd1');
  const exposure = .37 + .34 * R() + age * .35;
  wash(0, 183, 96, 42, shade);
  wash(0, 151, 31, 25, tone(1.34, 1.19, 1.01, '65'));
  wash(0, nose + 5, 16 * width, 15, blush);
  wash(0, nose + 19, 5, 21, light);
  wash(0, nose + 14, 3, 12, gleam);
  wash(0, lips - 12, 18, 7, shade);
  wash(0, 24, 24, 13, light);
  for (const s of [-1, 1]) {
    g.save(); g.scale(s, 1);
    const high = eyes - 20 + R() * 4, cheek = 43 + 4 * R();
    /* Cool socket, warm cheek and the thin reflected edge of the lower lid. */
    wash(gap, eyes - 7, 30, 14, tone(.55, .42, .69, '9f'));
    wash(gap + 2, eyes + 8, 24, 9, shade);
    wash(63, 134, 18, 42, shade);
    wash(cheek, high - 8, 32, 23, blush);
    wash(cheek - 9, high - 16, 20, 17, tone(1.21, .73, .69, '74'));
    wash(cheek, high, 19, 6, light);
    wash(cheek - 2, high + .5, 15, 4, gleam);
    wash(gap + 3, eyes + 19, 17, 5, gleam);
    wash(57, 69, 16, 25, shade);
    wash(11 * width, nose + 4, 10, 10, blush);
    wash(mouth, lips - 1, 7, 6, shade);
    wash(10, 32, 21, 16, tone(1.1, .74, .74, '59'));
    /* A loose scatter of larger faint patches under the pinpoint marks. */
    for (let j = 0; j < 26; j++) {
      const x = 13 + R() * 46, y = high - 9 + (R() - R()) * 24;
      g.globalAlpha = exposure * (.16 + .28 * R());
      wash(x, y, 2 + R() * 7, 1 + R() * 5, j % 3 ? blush : light);
    }
    for (let j = 0; j < 38 + age * 51 + (freckles ? 94 : 0); j++) {
      const x = 2 + R() * 60, y = j % 5 ? high - 8 + (R() - R()) * 18 : 147 + 23 * R();
      const r = .23 + R() ** 3 * (freckles ? 1.45 : .91);
      g.globalAlpha = (freckles ? .68 : .29) * exposure * (.3 + R() * .81);
      spot(x, y, r, r * (.57 + .51 * R()), brown);
    }
    /* Fine folds taper off into the surrounding skin. */
    g.translate(gap, eyes); g.rotate(.06 * (R() - .5));
    g.globalAlpha = .26 + age * .62;
    path('M-13 -6 Q-1 -12 13 -5 Q0 -14 -13 -6', shade);
    path('M-11 -7 Q-2 -13 10 -8 Q-1 -15 -11 -7', light);
    g.globalAlpha = .08 + age * .7;
    path('M-12 -9 Q-3 -16 9 -12 Q-3 -18 -12 -9', crease);
    path('M15 -2 Q19 -4 26 -3 Q19 -5 15 -2 M13 -5 Q19 -8 24 -8 Q18 -9 13 -5', crease);
    g.restore();
    if (age > .32) {
      g.save(); g.scale(s, 1); g.translate(0, nose); g.scale(width, 1);
      g.globalAlpha = (age - .3) * .88;
      path('M14 -1 Q28 -12 30 -32 Q26 -12 14 -1', crease);
      path('M17 -3 Q27 -10 30 -28 Q30 -11 17 -3', light);
      g.restore();
    }
  }
  if (age > .32) {
    g.save(); g.translate(0, eyes + 32); g.rotate(part * .041);
    for (let j = 0; j < 3; j++) {
      g.globalAlpha = (age - .3) * (.65 - j * .12);
      g.scale(.93, 1); g.translate(R() * 4 - 2, j ? 6.4 : 0);
      path('M-39 -2 C-19 4 -5 0 5 2 Q20 4 36 -1 Q20 3 5 1 C-5 -1 -19 3 -39 -2', crease);
      path('M-21 0 Q-6 -2 4 0 Q-5 -3 -21 0', light);
    }
    g.restore();
  }
  if (R() < .53) {
    const x = part * (30 + R() * 28), y = 46 + R() * 42;
    wash(x, y, 3, 2.4, brown); spot(x, y, 1.02, .88, crease);
  }
}

/* The head is lofted in metres. Give the front of the loft a planar map in millimetres.
   Its temples, cheekbones, sockets, nose and lips are geometry. The ink moves with the
   surface, with one small repaint only when the eyes, expression or speech change. */
function crewFace(h, mesh, S, HR, MH, ey) {
  const L = h.L, C = h.C, fw = L.fw, fh = L.fh, P = h.profile, { f, age, eyes, gap, nose, lips, width } = P, far = h.far && !h.holo;
  const head = h.head = grp(h.spine, 0, .475 * h.k, -.004 * h.k); head.rotation.order = 'YXZ';
  const geo = hLoft(HR, far ? 32 : 96, { sub: far ? 2 : 5 }), p = geo.attributes.position;
  const detail = !far && !h.holo, complexion = [], offset = mulberry(L.seed * 19 + 7)();
  const uv = [], sq = (x, y) => Math.exp(-x * x - y * y);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * 1000 / fw, y = p.getY(i) * 1000 / fh, z = p.getZ(i), a = Math.abs(x);
    const bridge = (y - nose) / (eyes - nose), tip = .91 * P.bridge * sq(a / (11 * width), (y - nose - 6) / 13);
    const relief = tip + (f ? 8 : 11) * sq(a / (9 * width), (bridge - .7) / .68)
      + 4.6 * sq((a - 11 * width) / (7 * width), (y - nose - 2) / 7)
      + (f ? 3.1 : 4) * sq((a - 41) / 22, (y - eyes + 21) / 17) - P.hollow * sq((a - 50) / 14, (y - 65) / 22)
      + (f ? 2.2 : 5) * sq((a - gap + 3) / 26, (y - eyes - 17) / 10) - (f ? 3 : 5) * sq((a - gap) / 21, (y - eyes) / 12)
      + P.lip * (3 * sq(a / P.mouth, (y - lips - 4) / 5) + 3 * sq(a / 18, (y - lips + 5) / 5))
      - 1.7 * sq((a - P.mouth) / 6, (y - lips) / 6) + 4 * sq(a / P.chin, (y - 19) / 12);
    p.setZ(i, z + .001 * relief * smooth(clamp(z * 24, 0, 1)));
    uv.push(.5 + x / 180, z > .002 ? y / 250 : 1);
    if (detail) {
      /* Keep pores out of the eyes and mouth. The nose, brow and high cheek
         catch a narrower highlight than the temples and jaw. */
      const front = smooth(clamp(z * 30, 0, 1));
      const features = sq((a - gap) / P.span, (y - eyes) / 8) + sq(a / P.mouth, (y - lips) / 9);
      const shine = sq(a / 17, (y - nose - 15) / 27) + .63 * sq(a / 38, (y - 157) / 19)
        + .54 * sq((a - 43) / 22, (y - eyes + 19) / 12);
      const exposed = (1 - clamp(features * 2.2, 0, 1) * front) * (.82 + .18 * age);
      complexion.push(.089 * Math.atan2(x, z * 1000 + 12) + offset, .001 * y, exposed, shine * front);
    }
  }
  if (detail) geo.setAttribute('complexion', new THREE.Float32BufferAttribute(complexion, 4));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals();
  for (const s of [-1, 1]) {
    const x = s * (hRing(HR, ey)[0] + .0025);
    S.add(PGEO.s, C.skin, MH.clone().multiply(TRS(x, ey - .01, -.009, .16, 0, -.14 * s, .011, .029, .019)));
    S.add(PGEO.s, tintC(C.blush, .58), MH.clone().multiply(TRS(x + .007 * s, ey - .009, -.003, .18, 0, 0, .005, .017, .013)));
  }
  const size = far ? 96 : 320, base = document.createElement('canvas'); base.width = base.height = size;
  let g = base.getContext('2d');
  const skin = C.skin.getStyle(), hair = mixC(C.hair, '#1c1517', .75).getStyle(), arch = mixC(C.hair, '#211418', .86).getStyle();
  const path = (d, c, lw) => {
    const a = new Path2D(d);
    if (lw) { g.strokeStyle = c; g.lineWidth = lw; g.stroke(a); }
    else { g.fillStyle = c; g.fill(a); }
  };
  const spot = (x, y, w, r, c) => { g.save(); g.translate(x, y); g.scale(w, r); g.fillStyle = c; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
  const profile = () => { g.setTransform(size / 180, 0, 0, -size / 250, size * .5, size); g.lineCap = 'round'; };
  g.fillStyle = skin; g.fillRect(0, 0, size, size); profile();
  const wash = (x, y, w, r, c) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, w); gr.addColorStop(0, c); gr.addColorStop(1, c.slice(0, 7) + '00');
    g.save(); g.translate(0, y); g.scale(1, r / w); g.translate(0, -y); spot(x, y, w, w, gr); g.restore();
  };
  if (detail) crewPigment(g, h, wash, spot, path);
  for (const s of [-1, 1]) {
    g.save(); g.scale(s, 1);
    wash(gap, eyes + 3, 35, 21, f ? '#51233898' : '#3419279b');
    g.save(); g.translate(0, nose); g.scale(width, 1);
    wash(8, 1, 12, 6, '#59212358');
    path('M3 -1 Q8 3 14 0 Q12 -2 9 -2 L5 -3Z', '#41191cbc');
    path('M15 7 Q20 1 13 -2', '#57232475', .94); g.restore();
    g.restore();
  }
  wash(0, nose + 6, 6, 2.8, '#fff3d966');
  wash(0, lips + 10, 5, 9, '#56242149');
  if (L.scar) {
    path('M51 163 L35 110 23 79', '#742d2bbf', 2.5); path('M52 163 L37 111 24 79', '#ffdeb79c', 1.1);
  }
  const random = mulberry(L.seed * 173);
  if (!detail && P.freckles) for (let j = 0; j < 114; j++) {
    const x = (random() - .5) * 117, y = eyes - 20 + (random() - random()) * 16;
    spot(x, y, random() + .32, .84, '#70321c78');
  }
  /* Beard colour stays on the deforming jaw. Short strokes fan out under the chin
     and change direction above the lip. Fade to skin at the temples. */
  if (P.beard || P.stubble) {
    const full = P.beard, glint = mixC(hair, '#b57c53', .31).getStyle();
    /* Feather the undercoat into the cheek, then add individual hairs. */
    for (const sign of [-1, 1]) {
      g.save(); g.scale(sign, 1); g.translate(0, lips);
      g.globalAlpha = full ? .33 : .041;
      for (let i = -2; i <= 2; i++) {
        const x = P.mouth + 2 + i;
        g.save(); g.translate(0, -i * 1.4);
        path('M0 -60 L74 -60 74 47 Q55 9 ' + x + ' 4 Q' + x + ' -13 0 -14Z', hair);
        path('M0 9 Q4 17 15 13 Q26 11 ' + x + ' 0 Q15 6 0 7Z', hair);
        g.restore();
      }
      g.restore();
    }
    for (let j = 0; j < (far ? 1250 : 4000); j++) {
      const x = random() * 146 - 73, a = Math.abs(x), y = random() * 112;
      const line = Math.max(lips - 16 + Math.max(0, a - 19) * 1.19, lips + 15 - a * .39);
      if (y > line || (a < P.mouth + 3 && y < lips + 6 && y > lips - 13)) continue;
      g.globalAlpha = (full ? .65 : .22) * clamp((line - y) * .22, 0, 1);
      g.save(); g.translate(x, y); g.rotate((y > lips && a < 26 ? .74 : -.24) * Math.sign(x));
      spot(0, 0, full ? .66 : .47, full ? random() * 2.4 + 1.5 : 1, j % 8 ? hair : glint);
      g.restore();
    }
    g.globalAlpha = 1;
  }
  const tex = labelTex(size, size, () => {}); tex.anisotropy = 1;
  if (!far) { tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; }
  /* Keep the projected face opaque so the glowing neck can't shine through the lips. */
  const mat = h.holo ? new THREE.ShaderMaterial({
    vertexShader: HUM.holo.vertexShader, fragmentShader: HUM.holo.fragmentShader, defines: { CREW_FACE: 1 },
    uniforms: { ...HUM.holo.uniforms, ink: { value: tex }, tone: { value: Math.max(.015, .3*C.skin.r+.6*C.skin.g+.1*C.skin.b) } }
  }) : new THREE.MeshStandardMaterial({ map: tex, roughness: .94, envMapIntensity: detail ? .38 : .22, emissiveMap: tex, emissive: 0x545052 });
  if (detail) mat.onBeforeCompile = sh => skinShader(sh, true);
  mesh(head, geo.applyMatrix4(MH), mat); h.geos.push(tex, mat);
  g = tex.image.getContext('2d');
  /* Blend the hinge motion out across the cheeks and upper lip. */
  const jaw = [];
  if (!far) for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), z = p.getZ(i);
    const height = (y - MH.elements[13]) / (h.he * fh), depth = (z - MH.elements[14]) / h.he;
    const w = smooth(clamp((lips * .001 + .006 - height) / .034, 0, 1)) * smooth(clamp((depth + .02) / .065, 0, 1));
    if (w > 0) jaw.push(i, y, z, -depth * w * h.he, (height - .09) * w * h.he * fh);
  }
  const pigment = f ? mixC(C.lip, '#92373e', .43) : C.lip;
  const lip = pigment.getStyle(), shade = tintC(pigment, .7).getStyle();
  const mouth = (open, round) => {
    const corner = P.smirk - 1.85 * open, top = .45 + open * 1.55, bottom = -.82 - open * 6.1;
    const span = 22 - Math.max(0, round) * 7, bow = 4.1 * P.lip;
    g.save(); g.translate(0, P.lips); g.rotate(P.tilt); g.scale(P.mouth / 22 * (1 - round * .19 - open * .03), .62 + .38 * P.lip);
    wash(0, bottom - 5, 15, 5.5, '#421d1d38');
    /* Both lips meet at the corners. Keep the lower lip soft as it turns into the chin. */
    const lips = new Path2D();
    lips.moveTo(-24, corner);
    lips.bezierCurveTo(-12, corner + 1.4, -9, top + bow + 1.8, 0, top + bow - 1);
    lips.bezierCurveTo(9, top + bow + 1.8, 12, corner + 1.4, 24, corner);
    lips.bezierCurveTo(13, corner - 1, 11, bottom - 5.7, 0, bottom - 5.7);
    lips.bezierCurveTo(-11, bottom - 5.7, -13, corner - 1, -24, corner);
    const gloss = g.createLinearGradient(0, top, 0, bottom - 5.7);
    gloss.addColorStop(0, shade); gloss.addColorStop(.52, lip); gloss.addColorStop(1, skin);
    g.fillStyle = gloss; g.fill(lips);
    if (detail) {
      g.save(); g.clip(lips);
      g.translate(0, bottom);
      path('M-10 -1 l-1 -2 M-6 -1 l-1 -3 M-3 -1 l-.4 -3 M2 -1 l.4 -3 M7 -1 l1 -2 M10 0 l.8 -2', '#571d2138', .66);
      wash(-2, -2.2, 9, 1.52, f ? '#ffdfbb87' : '#ffdfbb50');
      g.restore();
    }
    /* A flatter upper edge and a mobile lower edge. Round vowels draw the opening inward. */
    const rim = new Path2D();
    rim.moveTo(-span, corner);
    rim.bezierCurveTo(-span * .74, corner, -span * .45, top + .95, 0, top - .24);
    rim.bezierCurveTo(span * .45, top + .95, span * .74, corner, span, corner);
    rim.bezierCurveTo(span * .69, corner - .7, span * .58, bottom, 0, bottom);
    rim.bezierCurveTo(-span * .58, bottom, -span * .69, corner - .7, -span, corner);
    g.fillStyle = '#321a1b'; g.fill(rim);
    if (open > .1) {
      g.clip(rim);
      wash(0, bottom - 1, span * .8, 3.6, '#a24e4778');
      g.globalAlpha = .78 * smooth(clamp((open - .1) * 1.6, 0, 1)) * (1 - Math.max(0, round) * .85);
      wash(0, top + .4, span * .8, 2.7, '#dbc4ac');
    }
    g.restore();
  };
  let last, drop = 0;
  const paint = (yaw, pitch, blink, talk, rise, round = 0) => {
    const key = [yaw, pitch, blink, talk, rise, round].map(v => Math.round(v * 13)).join('/');
    if (key === last) return;
    const open = talk < .04 ? 0 : talk;
    if (drop !== open) {
      drop = open;
      const angle = open * .085;
      for (let j = 0; j < jaw.length; j += 5) {
        p.setY(jaw[j], jaw[j + 1] + jaw[j + 3] * angle);
        p.setZ(jaw[j], jaw[j + 2] + jaw[j + 4] * angle);
      }
      p.needsUpdate = true;
    }
    last = key; g.resetTransform(); g.drawImage(base, 0, 0); profile();
    for (const s of [-1, 1]) {
      g.save(); g.scale(s, 1); g.translate(gap, eyes);
      const lid = P.lid * (1 - clamp(blink, 0, 1)), slope = P.slant, half = P.span;
      const upper = -5 + 12 * lid, lower = -5 - 3.7 * lid;
      const start = 'M' + -half + ' -2', end = ' ' + half + ' ' + slope;
      const line = start + ' C-7 ' + upper + ' 5 ' + (upper + slope * .74) + end;
      const shape = new Path2D(line + ' C5 ' + (lower + slope * .74) + ' -7 ' + lower + ' ' + -half + ' -2');
      if (lid > .035) {
        g.save(); g.clip(shape);
        const white = g.createLinearGradient(0, 6, 0, -5);
        white.addColorStop(0, '#77605b'); white.addColorStop(.62, '#f2e0ce'); white.addColorStop(1, '#c9b4a4');
        g.fillStyle = white; g.fillRect(-22, -12, 44, 24);
        const ix = yaw * s * 14 - 1.45, iy = .2 + slope * .32 - pitch * 11, iris = f ? 7.8 : 6.9;
        spot(ix, iy, iris, iris, '#1a151a'); spot(ix, iy, iris - 1.15, iris - .85, L.eye);
        wash(ix + s, iy - 4, 5.5, 2, '#ffcf8290'); spot(ix, iy, 3.8, 4.5, '#11111a');
        spot(ix - s * 2.7, iy + 2.35, 1.52, 1.52, '#fff7e6'); spot(ix + s * 3.5, iy - 2.1, .85, .79, '#ffe9b6');
        g.restore();
        path(start + ' C-7 ' + lower + ' 5 ' + (lower + slope * .74) + end, '#34181bc0', 1.08);
      }
      path(line + ' l' + (f ? '5 3' : '2 1') + ' q-3 0 -6 .3 Q0 ' + (upper * 1.39 + 5.9) + ' ' + -half + ' -2', '#21151a');
      path(line, '#21151a', f ? 1.66 : 1.2);
      path('M-14 3 Q-1 ' + (8 + 7 * lid) + ' 14 ' + (5 + slope), '#44191d87', 1.14);
      /* Brows carry different amounts of the expression on each side. */
      const a = P.arch, lift = rise * (1 + .29 * P.part * s) + P.tilt * 33 * s;
      g.translate(0, (f ? 14 : 11.8) + lift); g.rotate((slope + 1.7 - lift * .85) * .024);
      g.scale(.96, P.brow * (f ? .89 : 1.32));
      path('M-21 -1 L-19 4 Q-11 ' + (4 + a) + ' 6 ' + (4.4 + a) + ' Q14 ' + (4 + a) + ' 24 0 L7 ' + (a - .14) + ' Q-6 ' + (a - .8) + ' -21 -1', arch);
      if (L.scar && s === 1) path('M7 0 L10 12', skin, 2);
      g.restore();
    }
    mouth(open, round); tex.needsUpdate = true;
  };
  paint(0, 0, 0, 0, 0); if (!far) h.crewGaze = paint;
}

/* A lock follows the surface from the part to the temple. Its width runs across the
   direction of growth. Shade the ridges in the same draw call as the cap and headset. */
function crewHair(S, P, C, MH, HR) {
  const { fw, fh } = P.look, { cut, part } = P, R = mulberry(P.look.seed * 83 + 131);
  const section = [-1, -.64, -.23, .14, .58, 1], ridge = [-.18, .36, .54, .48, .32, -.18];
  function lock(points, width, depth, tint, colour = C.hair) {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => V3(x * fw, y * fh, z)));
    const p = [], ix = [], colors = [], n = 12, cols = section.length;
    for (let i = 0; i <= n; i++) {
      const t = i / n, root = curve.getPoint(t), dir = curve.getTangent(t);
      const normal = V3(root.x * 1.28, Math.max(0, root.y - 158 * fh), root.z + 12).normalize();
      const along = V3().crossVectors(normal, dir).normalize(), out = V3().crossVectors(dir, along);
      const w = (.67 + .39 * Math.sin(t * PI)) * (1 - .99 * t ** 4);
      for (let j = 0; j < cols; j++) {
        const v = root.clone().addScaledVector(along, section[j] * width * w).addScaledVector(out, depth * ridge[j] * w);
        p.push(v.x * .001, v.y * .001, v.z * .001);
        const c = tintC(colour, tint * (.54 + ridge[j] * .92 + (j === 3 ? .75 : 0)) * (.77 + .23 * Math.sin(t * PI)));
        colors.push(c.r, c.g, c.b);
        if (i && j) {
          const k = i * cols + j;
          ix.push(k - cols - 1, k - 1, k, k - cols - 1, k, k - cols);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    S.add(geo, null, MH);
  }
  const bob = cut === 'bob', swept = bob || cut === 'sweep', tied = cut === 'knot';
  if (swept || tied) {
    for (const s of [-1, 1]) {
      const wide = s !== part;
      for (let j = 0; j < 7; j++) {
        const u = j / 6, edge = wide && swept, bang = (edge ? bob ? 26 : 35 : tied ? -4 : 10) * (1 - u);
        const end = bob ? 9 + 35 * u : tied ? 121 + 59 * u : 116 + 32 * u;
        lock([[part * (28 - 6 * u), 206 + u * 39, 73 - 78 * u],
          [s * (wide ? 18 : 49), 212 + 34 * u - bang, (edge ? 99 : 79) - 93 * u],
          [s * (61 + 12 * u), 183 + 25 * u - bang, 72 - 112 * u],
          [s * (82 + 4 * u), 139 + 42 * u, 37 - 116 * u],
          [s * (bob ? 85 + R() * 9 : tied ? 72 : 74), end + R() * 15, (bob ? 48 : 29) - 123 * u]],
          16 + 4 * R(), edge ? 12 : 9, .85 + R() * .44);
        if (j < 3 && swept) {
          lock([[part * 24, 214 + u * 32, 74 - u * 76],
            [s * (wide ? 18 : 49), 212 + 34 * u - bang, (edge ? 105 : 85) - 92 * u],
            [s * (66 + 12 * u), 184 + 25 * u - bang, 76 - 114 * u],
            [s * (87 + 5 * u), 137 + 42 * u, 40 - 115 * u],
            [s * (bob ? 86 : 74), end - 6, (bob ? 48 : 27) - 122 * u]], 3.5, 3, 1.41);
        }
      }
      if (wide && P.streak) {
        const fall = bob ? 29 : 0;
        lock([[part * 23, 209, 78], [s * 18, 219 - fall, 93 + fall * .61],
          [s * 60, 198 - fall, 79], [s * 82, 159 - fall, 46], [s * 79, bob ? 54 : 127, 38]], 5.2, 3, 1.04, P.streak);
      }
      if (tied || bob) lock([[s * 57, 190, 56], [s * 73, 154, 53], [s * 76, 105, 49], [s * 67, bob ? 35 : 74, 51]], 5, 4, 1.4);
    }
  } else {
    for (let i = -6; i <= 6; i++) {
      const u = i / 6, x = u * 61, fade = Math.abs(u) ** 1.7;
      const lift = (cut === 'crest' ? 33 : cut === 'flat' ? 16 : 9) * (1 - .42 * fade);
      lock([[x, 182 - 16 * fade + R() * 9, 77 - fade * 32], [x + part * 12, 215 + lift - fade * 24 + R() * 7, 78 - 21 * fade],
        [x - part * 9, 248 + lift * .64 - 26 * fade, 19 - 12 * fade], [x * .77, 244 - 20 * fade, -69]], 10 + R() * 5, 8, .86 + R() * .46);
    }
  }
  /* Close-cut sides and the swept-back nape share the loft with the skull. */
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
    const a = i * .19, off = bob ? 16 : 8;
    const points = [226, 209, 178, 147, 109].map((y, j) => {
      const r = hRing(HR, y * fh / 1000), v = hPt(r, .45 - a - j * .19, off * .001);
      return [s * v.x * 1000 / fw, y, v.z * 1000];
    });
    lock(points, 11, 5, .88 + R() * .36);
  }
}

/* Clothing follows the same lofts and pose as the person underneath it. Webbing wraps the
   chest. The upper arm carries an independent sleeve cap so a salute still bends cleanly. */
function crewJacket(h, cs, CH, cp, sw) {
  const { k, C, fit: F, o } = h, r = o.role, officer = r === 'officer', pilot = F.harness, crew = F.pouch || r === 'tech';
  const base = F.vest || C.top, dark = tintC(base, .46), edge = tintC(base, 1.64);
  const trim = officer ? '#dea658' : pilot ? '#ec9743' : crew ? '#df8534' : F.patch || '#8192a2';
  const patch = (y, t, a, b, d, color, n = 9) => cs.add(hPatch(CH, y * k, t * k, Z + a, Z + b, d * k, n), color);
  const strip = (a, b, c, d, thick, color, dep) => {
    for (let i = 0; i < 6; i++) cs.rod(cp(lerp(a, c, i / 6), Z + lerp(b, d, i / 6), dep), cp(lerp(a, c, (i + 1) / 6), Z + lerp(b, d, (i + 1) / 6), dep), thick * k, color);
  };
  const suit = officer || r === 'suit' || r === 'analyst' || r === 'ops';
  const high = officer || pilot;
  /* Roll collar with a recessed gasket, cut open at the throat. */
  patch(.36, high ? .437 : .41, .15, TAU - .15, .014, '#181f26', 20);
  patch(.36, high ? .434 : .404, .29, TAU - .29, .024, pilot ? '#485561' : edge, 20);
  patch(high ? .42 : .393, high ? .427 : .399, .3, TAU - .3, .026, trim, 20);
  if (pilot) for (const y of [.088, .128, .168]) patch(y, y + .031, -1.27, 1.27, .007, tintC(C.top, .65));
  if (suit) {
    patch(.01, .234, -.07, .07, .006, dark, 2);
    patch(.018, .236, -.027, .004, .008, '#6a7376', 1);
    for (const y of [.071, .145, .214]) cs.add(PGEO.s, trim, TRS(.015 * k, y * k, cp(y, Z, .009).z, 0, 0, 0, .004 * k));
  }
  for (const s of [-1, 1]) {
    const raised = F.vest ? .02 : pilot ? .014 : .006;
    const panel = (y, t, a, b, d, c) => patch(y, t, s < 0 ? -b : a, s < 0 ? -a : b, d, c);
    panel(.285, .37, .26, 2.75, raised, pilot ? '#252d32' : dark);
    panel(.291, .355, .3, 2.72, raised + .003, pilot ? '#43505a' : edge);
    panel(.312, .323, .45, 2.5, raised + .005, officer ? trim : dark);
    if (suit) {
      strip(.344, .39 * s, officer ? .229 : .267, .035 * s, .012, dark, .011);
      strip(.349, .39 * s, officer ? .232 : .267, .035 * s, .0029, officer ? trim : edge, .023);
    }
    if (pilot || (crew && s < 0)) {
      panel(.016, .374, .52, .83, .02, '#1d2428');
      for (const a of [.55, .78]) panel(.041, .355, a, a + .02, .022, '#967648');
      for (const y of [.12, .267, .302]) {
        panel(y, y + .023, .478, .864, .025, '#939393'); panel(y + .005, y + .018, .53, .79, .027, '#32363a');
      }
    }
    if (!pilot) {
      panel(.149, .227, .4, 1.04, raised, dark); panel(.152, .22, .42, 1.02, raised + .003, C.top);
      panel(.211, .236, .4, 1.04, raised + .005, edge); panel(.214, .222, .68, .75, raised + .007, '#abab97');
    }
    if (F.epaul) {
      /* Mount the rank bars on the same sloping board for every shoulder width. */
      const board = TRS(s * sw * .793, .353 * k, -.003 * k, 0, 0, -s * .23, k);
      const bar = (x, y, w, height, d, c) => cs.add(UB, c, board.clone().multiply(TRS(s * x, y, 0, 0, 0, 0, w, height, d)));
      bar(0, 0, .107, .02, .074, dark);
      bar(0, .011, .1, .005, .07, C.top);
      if (officer) for (let j = -1; j <= 1; j++) bar(.019 * j, .016, .01, .007, .072, trim);
      else bar(.01, .016, .023, .007, .071, F.epaul);
    }
  }
  if (pilot || crew) {
    const x = cp(.204, Z, .031);
    cs.add(UB, '#23272c', TRS(0, x.y, x.z, 0, 0, 0, .09 * k, .072 * k, .022 * k));
    for (let i = 0; i < 4; i++) cs.add(UB, ['#cdb884', '#e78928', '#9dcac9', '#384351'][i], TRS((i - 1.5) * .018 * k, .214 * k, x.z + .013 * k, 0, 0, 0, .013 * k, .021 * k, .005 * k));
    for (let j = 0; j < 2; j++) cs.add(UB, '#7c8790', TRS(0, (.18 + .009 * j) * k, x.z + .012 * k, 0, 0, 0, .07 * k, .003 * k, .006 * k));
  }
  if (officer || r === 'ops') {
    for (let i = 0; i < 6; i++) {
      const a = -.79 + i % 3 * .112, y = .249 + (i > 2 ? .018 : 0);
      patch(y, y + .016, a, a + .11, .014, ['#ad4433', '#d19435', '#91aeb2', '#d5cdbf', '#8b3030', '#295a77'][i], 1);
    }
  }
}
function crewSeam(h, ua, uaR, out, s) {
  const { k, fit: F, C } = h, flap = F.harness || F.knee, band = F.vest || C.top;
  const pad = h.profile.f && !flap ? .76 : 1;
  const panel = (y, t, a, w, c) => ua.add(hPatch(uaR, y * k, t * k * (t > 0 ? pad : 1), out - a, out + a, w * k * pad, 11), c);
  ua.add(PGEO.s, band, TRS(-s * .022 * k, .003 * k, 0, 0, 0, -.36 * s, .085 * k * pad, .056 * k * pad, .076 * k * pad));
  panel(-.111, .036, 1.65, .018, tintC(band, .57));
  panel(-.093, .039, 1.48, flap ? .026 : .021, flap ? '#3e474e' : tintC(band, 1.16));
  panel(-.083, -.069, 1.45, .027, F.patch || '#78746c');
  panel(-.058, .011, .66, .029, '#1a222b');
  for (let j = 0; j < (F.epaul ? 3 : 2); j++) panel(-.044 + j * .017, -.036 + j * .017, .41 - j * .074, .031, F.epaul || F.patch || '#cba365');
  for (const y of [-.18, -.22, -.242]) if (F.sleeves !== 2) panel(y, y + .016, PI, .003, tintC(C.top, .74));
}
