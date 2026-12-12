/* ============ THE PAINT SHOP: ONE WRAP PER RIGID ASSEMBLY, ONE WEAR MAP PER PLATE ============ */
/* Red is the second colour and green the marking colour. The same cutting patterns draw the samples in the shop. */
function mechPattern(kind, colours) {
  const g = txCan(512, colours[0]), R = mulberry(7213);
  const poly = (i, ...pts) => { g.fillStyle = colours[i]; g.beginPath(); for (let j = 0; j < pts.length; j += 2) g.lineTo(pts[j], pts[j + 1]); g.closePath(); g.fill(); };
  const band = (x, w, i, offset = -256) => poly(i, x, 0, x + w, 0, x + w + offset, 512, x + offset, 512);
  if (kind === 'wood' || kind === 'dune' || kind === 'ice') {
    const n = hfNoise(512, 4, 5, 971, .48), step = kind === 'ice' ? 16 : 2;
    for (let y = 0; y < 512; y += step) for (let x = 0; x < 512; x += step) {
      const f = n[y * 512 + x], v = kind === 'dune' ? Math.sin(y * TAU * 4 / 512 + x * TAU / 512 + f * 8) : f;
      if (v < (kind === 'dune' ? .43 : .53)) continue;
      g.fillStyle = colours[v > (kind === 'dune' ? .94 : .64) ? 2 : 1]; g.fillRect(x, y, step, step);
    }
  } else if (kind === 'tiger') {
    for (let j = 0; j < 5; j++) {
      const y = j * 102, x = R() * 80;
      poly(1, 0, y, 100 + x, y + 21, 185 + x, y + 22, 290 + x, y + 60, 124, y + 40, 0, y + 57);
      poly(2, 512, y + 30, 420, y + 58, 370 - x, y + 56, 200 - x, y + 99, 395, y + 78, 512, y + 93);
    }
  } else if (kind === 'shard') {
    for (let i = 0; i < 26; i++) {
      const x = R() * 512, y = R() * 512, s = 30 + R() * 160, c = i % 4 ? 1 : 2;
      for (const u of [x, x + 512]) for (const v of [y, y - 512]) poly(c, u, v, u - .26 * s, v + .76 * s, u - 1.6 * s, v + 1.1 * s, u - .75 * s, v + .4 * s);
    }
  } else if (kind === 'check') {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { g.fillStyle = colours[1]; g.fillRect(i * 64, 160 + j * 64, 64, 64); }
    for (const y of [132, 364]) { g.fillStyle = colours[2]; g.fillRect(0, y, 512, 14); }
  } else if (kind === 'v') {
    for (const y of [-256, 0, 256]) for (const [i, t, w] of [[1, 0, 88], [2, 104, 20]]) {
      const h = y + t; poly(i, 0, h, 256, h + 120, 512, h, 512, h + w, 256, h + w + 120, 0, h + w);
    }
  } else {
    for (let j = -1; j < 3; j++) {
      const x = 512 * j;
      if (kind === 'rally') { band(x + 100, 182, 1, 512); band(x + 214, 58, 2, 512); band(x + 300, 15, 2, 512); }
      else { band(x + 210, 116, 1, -512); band(x + 345, 23, 2, -512); band(x + 380, 12, 2, -512); }
    }
  }
  return g.canvas;
}
const MECH_PATTERN = new Map();
function mechInk(p) {
  const k = p.pattern || 'stripe';
  if (!MECH_PATTERN.has(k)) MECH_PATTERN.set(k, txOf(mechPattern(k, ['#000', '#f00', '#0f0'])));
  return MECH_PATTERN.get(k);
}
function mechSwatch(p) {
  const hex = c => '#' + c.toString(16).padStart(6, '0'), g = txCan(96);
  g.drawImage(mechPattern(p.pattern, [p.pri, p.patch ?? p.sec, p.ink ?? p.acc].map(hex)), 0, 0, 96, 96);
  g.fillStyle = hex(p.acc); g.beginPath(); g.moveTo(36, 96); g.lineTo(96, 36); g.lineTo(96, 96); g.fill();
  return g.canvas.toDataURL();
}

/* Shared lacquer, bare steel and cavities. Red in the wear map records flaked paint.
   Keep the big insignia and ductwork off this tile: a hatch the size of a bolt gives away the scale. */
function mechLacquer() {
  const N = 512, a = txCan(N, '#ececec'), h = txCan(N, '#808080'), w = txCan(N, '#00ffcc'), R = mulberry(486);
  const line = (g, c, width, x, y, X, Y) => { g.strokeStyle = c; g.lineWidth = width; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); };
  for (const [g, dark, light] of [[a, '#47423a', '#fff'], [h, '#464646', '#aaa'], [w, '#00ff42', '#9a92ff']]) {
    g.lineWidth = 3; g.strokeStyle = dark; g.strokeRect(4, 4, 504, 504);
    g.lineWidth = 2; g.strokeStyle = light; g.strokeRect(8, 8, 496, 496);
    for (const x of [27, 485]) for (const y of [27, 485]) {
      g.fillStyle = dark; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill();
      g.fillStyle = light; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill();
      line(g, dark, 2, x - 3, y, x + 3, y);
    }
  }
  for (let i = 0; i < 180; i++) {
    const x = R() * N, y = R() * N, l = R() ** 3 * 90, X = x + l * (R() - .5), Y = y + l, k = .35 + R() * 1.4;
    line(a, '#473e3955', k, x, y, X, Y); line(h, '#676767', k, x, y, X, Y); line(w, '#9486ff', k, x, y, X, Y);
  }
  const wear = hfNoise(N, 9, 6, 81, .62), grain = hfNoise(N, 90, 3, 25);
  const id = a.getImageData(0, 0, N, N), wd = w.getImageData(0, 0, N, N), hf = hfOf(h, N);
  for (let i = 0; i < wear.length; i++) {
    const x = i % N, y = i >> 9, d = Math.min(x, y, 511 - x, 511 - y), j = i * 4;
    const q = wear[i] * .72 + grain[i] * .28, grit = R() - .5, chip = q + grit * .22 + Math.max(0, 1 - d / 29) * .43 > .84;
    const k = .69 + q * .49 + grit * .11 - .16 * (y / N) ** 4 - Math.max(0, 1 - d / 40) * .23;
    for (let b = 0; b < 3; b++) id.data[j + b] = chip ? 218 : id.data[j + b] * k;
    hf[i] += .022 * grain[i] + .01 * grit - (chip ? .073 : 0);
    if (chip) { wd.data[j] = 255; wd.data[j + 1] = 139; wd.data[j + 2] = 255; }
    else wd.data[j + 1] *= .74 + .36 * q;
  }
  a.putImageData(id, 0, 0); w.putImageData(wd, 0, 0);
  return txMate(txOf(a.canvas, 1, 1, true), hfNormal(hfBlur(hf, N), N, 6), txOf(w.canvas));
}
const MECH_PLATE = mechLacquer();

/* A batch stores the finish number at each vertex. Project the pattern in the joint's own space
   so it wraps the corners, follows the animation and never repeats once on every little face. */
function mechAlloy(m) {
  const mt = std({ map: MECH_PLATE, metalness: .34, roughness: .63, envMapIntensity: .64 });
  mt.normalScale.setScalar(.7);
  const ink = mt.ink = { wrapMap: { value: null }, baseCoat: { value: m.pri.color }, underCoat: { value: m.sec.color }, trimCoat: { value: m.acc.color }, patchCoat: { value: new THREE.Color() }, markCoat: { value: new THREE.Color() } };
  mt.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, ink);
    sh.vertexShader = 'attribute float finishId; varying vec3 vDress;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vDress = vec3((position.xy + position.z * vec2(.68, -.73)) * .265, finishId);`);
    sh.fragmentShader = `varying vec3 vDress;
      uniform sampler2D wrapMap;
      uniform vec3 baseCoat, underCoat, trimCoat, patchCoat, markCoat;
    ` + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      vec2 ink = texture2D(wrapMap, vDress.xy).rg;
      float kind = vDress.z;
      vec3 paint = baseCoat * (1. - ink.r - ink.g) + patchCoat * ink.r + markCoat * ink.g;
      if(kind > .5) paint = underCoat;
      if(kind > 1.5) paint = trimCoat;
      if(kind > 2.5) paint = vec3(.104,.128,.16);
      if(kind > 3.5) paint = vec3(.018,.022,.029);
      if(kind > 4.5) paint = vec3(.72,.78,.85);
      if(kind > 5.5) paint = vec3(.67,.304,.096);
      float bare = texture2D(roughnessMap, vRoughnessMapUv).r;
      if(kind > 2.5) { bare *= .38; diffuseColor.rgb = mix(diffuseColor.rgb, diffuse, .68); }
      diffuseColor.rgb *= mix(paint, vec3(.49,.5,.51), bare);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
      metalnessFactor = mix(kind > 2.5 ? .74 : metalnessFactor, .86, bare);
      if(kind > 4.5) roughnessFactor *= .52;
      else if(kind > 2.5) roughnessFactor *= .87;`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      reflectedLight.directSpecular /= 1. + 1.45 * reflectedLight.directSpecular;`);
  };
  return mt;
}
