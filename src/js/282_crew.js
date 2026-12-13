/* ============ CREW: FACIAL PLANES, INK AND WORKWEAR ============ */
/* Woven cloth catches a soft blue edge in the room light. Fade the weave below a pixel. */
HUM.mat.onBeforeCompile = sh => {
  sh.vertexShader = 'varying vec3 vCloth;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vCloth=position;');
  sh.fragmentShader = 'varying vec3 vCloth;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    vec2 thread=vec2(vCloth.x+.42*vCloth.y+vCloth.z,vCloth.y-.35*vCloth.x)*880.;
    vec2 weave=sin(thread)*(1.-smoothstep(vec2(.7),vec2(3.),fwidth(thread)));
    diffuseColor.rgb*=.96+.072*(weave.x+weave.y)+.035*sin(vCloth.y*198.+sin(vCloth.z*25.)*3.);
  `).replace('#include <opaque_fragment>', `
    outgoingLight+=vec3(.027,.045,.065)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    #include <opaque_fragment>
  `);
};

/* The head is lofted in metres. Give the front of the loft a planar map in millimetres.
   Its temples, cheekbones, sockets, nose and lips are geometry. The ink moves with the
   surface, with one small repaint only when the eyes, expression or speech change. */
function crewFace(h, mesh, S, HR, MH, ey) {
  const L = h.L, C = h.C, fw = L.fw, fh = L.fh, lean = ['slim', 'curvy'].includes(L.build), far = h.far && !h.holo;
  const head = h.head = grp(h.spine, 0, .475 * h.k, -.004 * h.k); head.rotation.order = 'YXZ';
  const geo = hLoft(HR, far ? 32 : 76, { sub: far ? 2 : 5 }), p = geo.attributes.position;
  const uv = [], sq = (x, y) => Math.exp(-x * x - y * y);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * 1000 / fw, y = p.getY(i) * 1000 / fh, z = p.getZ(i), a = Math.abs(x);
    /* A tapered bridge and a short plane below the tip, with a break at the upper lip. */
    const nose = (lean ? 14 : 18) * sq(a / 9.6, (y - 89) / 15) + 10 * sq(a / 8, (y - 108) / 23)
      + 7 * sq((a - 10) / 6, (y - 84) / 6);
    const relief = nose + 5 * sq((a - 42) / 19, (y - 97) / 13) - 4 * sq((a - 50) / 12, (y - 63) / 17)
      + 4.5 * sq((a - 28) / 26, (y - 139) / 8) - 5.6 * sq((a - 31) / 20, (y - 118) / 13)
      + 3.5 * sq(a / 20, (y - 59) / 6) + 3 * sq(a / 18, (y - 49) / 5)
      - 1.6 * sq((a - 24) / 6, (y - 54) / 5) + 4 * sq(a / 23, (y - 22) / 11);
    p.setZ(i, z + .001 * relief * smooth(clamp(z * 24, 0, 1)));
    uv.push(.5 + x / 180, z > .002 ? y / 250 : 1);
  }
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals();
  for (const s of [-1, 1]) {
    const x = s * (hRing(HR, ey)[0] + .0025);
    S.add(PGEO.s, tintC(C.skin, .94), MH.clone().multiply(TRS(x, ey - .01, -.009, .16, 0, -.14 * s, .011, .029, .019)));
    S.add(PGEO.s, tintC(C.blush, .58), MH.clone().multiply(TRS(x + .007 * s, ey - .009, -.003, .18, 0, 0, .005, .017, .013)));
  }
  const size = far ? 96 : 256, base = document.createElement('canvas'); base.width = base.height = size;
  let g = base.getContext('2d');
  const skin = C.skin.getStyle(), hair = tintC(C.hair, .51).getStyle(), arch = mixC(C.hair, '#1f1516', .72).getStyle();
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
  for (const s of [-1, 1]) {
    g.save(); g.scale(s, 1);
    wash(31, 123, 34, 21, '#34192792'); wash(46, 92, 26, 18, '#b853363c');
    path('M63 115 L65 67 40 36 51 76 34 88 56 96Z', '#301b2427');
    path('M16 112 Q36 101 47 113 Q33 105 16 112', '#44201d7e');
    path('M17 110 Q26 105 32 106 L22 103Z', '#e9a98745');
    path('M6 128 L13 93 19 81 7 78 0 82 7 90Z', '#67272447');
    path('M3 80 Q9 86 14 81 L9 80 5 78Z', '#331617bd');
    path('M14 80 L21 75 25 64', '#501d1c47', 1.2);
    if (!lean) path('M14 143 L23 147 49 146 M34 104 L51 109 M44 115 L54 116', '#45191754', 1.1);
    g.restore();
  }
  path('M0 121 L3 95 6 90 -3 90Z', '#ffddbb57');
  wash(0, 67, 5, 10, '#5526213d');
  if (L.scar) {
    path('M51 163 L35 110 23 79', '#742d2bbf', 2.5); path('M52 163 L37 111 24 79', '#ffdeb79c', 1.1);
  }
  const random = mulberry(L.seed * 173);
  for (let i = 0; i < 1250; i++) {
    const x = random() * 136 - 68, y = random() * 185;
    const beard = L.beard && y < Math.min(104, 42 + Math.abs(x) * .94) && (Math.abs(x) > 27 || y < 41);
    spot(x, y, beard ? .97 : .48, beard ? 1.43 : .48, beard ? hair : '#40253521');
  }
  const tex = labelTex(size, size, () => {}); tex.anisotropy = 1;
  if (!far) { tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; }
  /* Keep the projected face opaque so the glowing neck can't shine through the lips. */
  const mat = h.holo ? new THREE.ShaderMaterial({
    vertexShader: HUM.holo.vertexShader, fragmentShader: HUM.holo.fragmentShader, defines: { CREW_FACE: 1 },
    uniforms: { ...HUM.holo.uniforms, ink: { value: tex }, tone: { value: Math.max(.015, .3*C.skin.r+.6*C.skin.g+.1*C.skin.b) } }
  }) : new THREE.MeshStandardMaterial({ map: tex, roughness: .94, envMapIntensity: .22, emissiveMap: tex, emissive: 0x333236 });
  mesh(head, geo.applyMatrix4(MH), mat); h.geos.push(tex, mat);
  g = tex.image.getContext('2d');
  /* Hinge the chin back and down. Blend the motion out across the cheeks and
     upper lip. Bind just the beard vertices of the second mesh, leaving the mic fixed. */
  const jaw = [];
  const bindJaw = (geometry, start = 0, end = geometry.attributes.position.count) => {
    const pos = geometry.attributes.position, points = [];
    for (let i = start; i < end; i++) {
      const y = pos.getY(i), z = pos.getZ(i);
      const height = (y - MH.elements[13]) / (h.he * fh), depth = (z - MH.elements[14]) / h.he;
      const w = smooth(clamp((.061 - height) / .034, 0, 1)) * smooth(clamp((depth + .02) / .065, 0, 1));
      if (w > 0) points.push(i, y, z, -depth * w * h.he, (height - .09) * w * h.he * fh);
    }
    jaw.push({ pos, points });
  };
  if (!far) bindJaw(geo);
  const lip = C.lip.getStyle(), shade = tintC(C.lip, lean ? .73 : .8).getStyle();
  const width = .965 + (L.seed % 7) * .014, tilt = (L.seed % 5 - 2) * .009;
  const mouth = (open, round) => {
    const corner = -.9 - 2.25 * open, top = .45 + open * 1.55, bottom = -.82 - open * 6.1;
    const span = 22 - Math.max(0, round) * 7, bow = lean ? 4.4 : 3.5;
    g.save(); g.translate(0, 55); g.rotate(tilt); g.scale(width * (1 - round * .19 - open * .03), 1);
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
      for (const { pos, points } of jaw) {
        const angle = open * .085;
        for (let j = 0; j < points.length; j += 5) {
          pos.setY(points[j], points[j + 1] + points[j + 3] * angle);
          pos.setZ(points[j], points[j + 2] + points[j + 4] * angle);
        }
        pos.needsUpdate = true;
      }
    }
    last = key; g.resetTransform(); g.drawImage(base, 0, 0); profile();
    for (const s of [-1, 1]) {
      g.save(); g.scale(s, 1); g.translate(0, 119);
      const slope = L.bt * 3 + (lean ? 1 : -1), high = 6.2 + slope * .28, open = 1 - Math.min(1, blink);
      const shape = 'M13 -2 Q27 ' + (high * 2 * open - 4) + ' 47 ' + (slope + 2) + ' Q34 ' + (-10 * open - 3) + ' 13 -2';
      g.save(); g.clip(new Path2D(shape)); g.fillStyle = '#c6b6a0'; g.fillRect(9, -11, 44, 23);
      const ix = 29 + yaw * s * 13, iy = .44 - pitch * 11;
      spot(ix, iy, 7.55, 8.2, '#181518'); spot(ix, iy, 6, 6.8, L.eye); spot(ix, iy, 3.65, 5.1, '#090b11');
      spot(ix - s * 2.7, iy + 2.5, 1.68, 1.48, '#f8f2de'); g.restore();
      path('M12 -2 Q27 ' + (high * 2 * open - 4) + ' 49 ' + (slope + 2) + ' L53 ' + (slope + 4) + ' L47 ' + (slope - .6) + ' Q28 ' + (high * 2 * open - 7) + ' 12 -2', '#231618');
      path('M15 -3 Q32 ' + (-10 * open - 3) + ' 47 ' + (slope + 2), '#30181ad0', 1.25);
      path('M13 4 Q27 16 47 7', '#2c141576', 1.25);
      g.translate(0, 12 + rise); g.rotate(slope * .024);
      path(lean ? 'M10 2 L15 6 38 10 52 4 38 6 16 0Z' : 'M9 2 L13 9 37 11 55 2 37 5 14 -1Z', arch);
      g.restore();
    }
    mouth(open, round); tex.needsUpdate = true;
  };
  paint(0, 0, 0, 0, 0); if (!far) h.crewGaze = paint;
  return far ? null : bindJaw;
}

/* Locks swept over the skull, built as ridged tapered ribbons. Coordinates are in head space. */
function crewHair(S, L, C, MH, st) {
  const strand = (a, b, c, width, tint) => {
    const p = [], ix = [], n = 8;
    for (let i = 0; i <= n; i++) {
      const t = i / n, q = 1 - t, w = width * (.48 + Math.sin(t * 3.3) * .62) * (1 - t * t);
      const pos = a.map((v, k) => (q * q * v + 2 * q * t * b[k] + t * t * c[k]) * .001);
      for (const j of [-1, 0, 1]) p.push(pos[0] * L.fw + j * w, pos[1] * L.fh + (j ? 0 : w * .37), pos[2] + (j ? 0 : w * .47));
      if (i) for (const j of [0, 1]) { const k = i * 3 + j; ix.push(k - 3, k, k + 1, k - 3, k + 1, k - 2); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    S.add(geo, tintC(C.hair, tint), MH);
  };
  const sweep = L.seed % 2 ? 1 : -1;
  if (st === 0 || st === 1 || st === 3 || L.top2) {
    for (let j = -4; j <= 4; j++) {
      const x = j * 12, end = x * .97 + 16, depth = 103 - Math.abs(end) * .34;
      const drop = L.top2 ? 198 : st === 1 ? 169 : 178;
      strand([sweep * x, 229, -31], [sweep * (x - 18), 257 - .006 * x * x, 133], [sweep * end, drop + 9 * Math.sin(j * .84) - Math.abs(end) * .15, depth], .022, 1.04 + .2 * Math.cos(j * 3));
    }
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) {
      strand([s * 37, 230, 19], [s * (83 + 6 * j), 190, 55 - j * 16], [s * (67 + j * 6), (st === 1 ? 35 : 118) - j * 9, 46 - j * 16], .012, .94 - j * .07);
    }
  } else if (st === 2) {
    for (let i = 0; i < 8; i++) {
      const z = 84 - 19 * i, y = 241 - z * z * .0068;
      strand([0, y - 12, z], [7, y + 40, z + 9], [-6, y + 35, z - 36], .023, .87 + i % 3 * .18);
    }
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
    if (officer) for (let j = 0; j < 3; j++) cs.add(UB, trim, TRS(s * (sw * .73 + k * .019 * j), (.371 - .004 * j) * k, -.008 * k, 0, 0, -s * .22, .01 * k, .009 * k, .086 * k));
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
  const panel = (y, t, a, w, c) => ua.add(hPatch(uaR, y * k, t * k, out - a, out + a, w * k, 11), c);
  ua.add(PGEO.s, band, TRS(-s * .021 * k, -.002 * k, 0, 0, 0, -.36 * s, .084 * k, .057 * k, .076 * k));
  panel(-.111, .036, 1.65, .018, tintC(band, .57));
  panel(-.093, .039, 1.48, flap ? .026 : .021, flap ? '#3e474e' : tintC(band, 1.16));
  panel(-.083, -.069, 1.45, .027, F.patch || '#78746c');
  panel(-.058, .011, .66, .029, '#1a222b');
  for (let j = 0; j < (F.epaul ? 3 : 2); j++) panel(-.044 + j * .017, -.036 + j * .017, .41 - j * .074, .031, F.epaul || F.patch || '#cba365');
  for (const y of [-.18, -.22, -.242]) if (F.sleeves !== 2) panel(y, y + .016, PI, .003, tintC(C.top, .74));
}
