/* ============ MOTOR POOL: HULLS, UNDERCARRIAGES AND FLIGHT DECK ============ */
/* Shared paint per service and side. Keep the IFF lights and contrast bands readable in silhouette.
   Each moving assembly owns one weld, shared by all copies on either side. */
const FLEET = new Map();
function fleetSkin(team, type) {
  const key = team + '/' + type;
  if (!FLEET.has(key)) {
    const enemy = team === 1, civil = team === 2;
    const p = { pri: civil ? 0xc59b58 : enemy ? 0xb73a25 : 0x266495, sec: 0x343e4a,
      patch: civil ? 0xeac379 : enemy ? 0x662e2b : 0x223651, acc: civil ? 0xff7625 : 0xf4cd78,
      glow: enemy ? 0xff4b24 : 0x6effd1, pattern: 'shard' };
    if (type === 'air') Object.assign(p, { pri: 0x8c969c, patch: p.pri, acc: p.pri, ink: 0xefe8d0, pattern: 'rally' });
    if (type === 'works') Object.assign(p, { pri: 0x878981, patch: 0x616b73, acc: 0xe39131, pattern: 'stripe' });
    if (type === 'navy') Object.assign(p, { pri: 0x647588, patch: 0x455466, acc: p.pri, pattern: 'ice' });
    const m = makeMats(p);
    m.glass.emissive.setHex(0x389cc2); m.glass.emissiveIntensity = .59;
    m.lamp = glowMat(enemy ? 0xff3815 : civil ? 0xffb32c : 0x3bf8bd, 2.5);
    FLEET.set(key, m);
  }
  return FLEET.get(key);
}
function fleetGlass(g, m, w, h, y, z, tilt, n = 2) {
  const f = grp(g, 0, y, z, tilt);
  box(f, m.blk, w * 1.12, h * 1.25, .22);
  for (let i = 0; i < n; i++) {
    const x = (i + .5 - n / 2) * w / n;
    box(f, m.glass, w * .91 / n, h, .075, x, 0, .125);
    box(f, m.joint, w * .92 / n, .064, .13, x, h * .31, .145);
  }
  box(f, m.sec, w * 1.12, .11, .37, 0, h * .62, .07);
}
function fleetTire(g, m, s, x, z, r) {
  const hub = grp(g, s * x, r, z);
  cyl(hub, m.blk, r, r, .73, 0, 0, 0, 0, 0, Z, 16);
  for (let j = 0; j < 14; j++) {
    const a = TAU * j / 14; box(hub, m.blk, .81, r * .12, .2, 0, r * .97 * Math.cos(a), r * .97 * Math.sin(a), a, .1 * s);
  }
  mechDisc(hub, m, s * .39, 0, 0, r * .66, s * Z);
  for (let j = 0; j < 6; j++) cyl(hub, M.chrome, .05, .05, .14, s * .53, .39 * r * Math.cos(j * TAU / 6), .39 * r * Math.sin(j * TAU / 6), 0, 0, Z, 6);
  mechPlate(g, m.pri, 1, .29, 1.91, s * x, r * 2.24, z, .85, .77);
  return hub;
}
function fleetTracks(g, m, x, z, w, h, len) {
  for (const s of [-1, 1]) {
    const b = grp(g, x * s, 0, z), n = Math.ceil(len / h);
    mechPlate(b, m.blk, w, h, len * .82, 0, h * .5, 0, 1, 1.19, 0, 0, .06);
    for (let j = 0; j < n; j++) {
      const off = (j / (n - 1) - .5) * len * .81;
      mechDisc(b, m, s * w * .47, h * .43, off, h * .41, s * Z, j === n - 1 || !j ? MECH_BRASS : m.joint);
      mechPlate(b, m.pri, .22, h * .68, len / n * .97, s * (w * .5 + .14), h, off, .78, .93, -.09 * s, -.15);
      box(b, m.sec, .11, .12, len / n * .74, s * (w * .5 + .24), h * 1.1, off - .15);
    }
    for (const end of [-1, 1]) for (let i = 0; i < 6; i++) {
      box(b, m.joint, w * 1.03, .12 * h, .21, 0, (.085 + .16 * i) * h, end * len * (.42 + .012 * i), end * .42);
    }
    mechPlate(b, m.sec, w * 1.31, .29 * h, len * 1.05, 0, 1.16 * h, 0, .95, .92, 0, -.2, .09);
    for (const v of [-1, 1]) box(b, v > 0 ? M.white : m.lamp, w * .45, .14, .1, 0, h * 1.125, v * len * .523 - .04);
    box(b, m.acc, w * 1.27, .12, .42, 0, h * 1.307, len * .34);
  }
}
function fleetCab(g, m, w, z, y) {
  mechPlate(g, m.pri, w, 1.61, 2.54, 0, y, z, .84, .68, 0, -.22);
  fleetGlass(g, m, w * .75, .53, y + .28, z + .94, -.45);
  mechGrille(g, m, w * .67, .52, 0, y - .49, z + 1.27, 4, -.27);
  for (const s of [-1, 1]) {
    box(g, M.white, .38, .19, .25, w * .385 * s, y - .34, z + 1.16);
    box(g, m.glass, .075, .52, .92, .459 * s * w, y + .23, z - .17, 0, 0, s * .14);
    cyl(g, m.blk, .09, .12, 2.21, s * (w * .47 + .1), y + .17, z - 1.03);
  }
}
function fleetMotor(v, team, x, z) {
  const g = grp(FD.scene, x, heightAt(x, z), z), m = fleetSkin(v === 'truck' ? 2 : team, 'army');
  const wh = [], a = { g, wh }, mammoth = v === 'mam', small = v === 'dingo', fuel = v === 'fur';
  if (v === 'truck' || small) {
    for (const s of [-1, 1]) for (const k of small ? [-2.1, 0, 2.1] : [-3.2, -1, 2.6]) wh.push(fleetTire(g, m, s, 1.72, k, small ? .78 : .85));
    mechPlate(g, m.sec, 3.3, .64, small ? 6.4 : 8.6, 0, 1.02, 0);
    if (!small) {
      fleetCab(g, m, 3.39, 2.7, 2.62); box(g, m.joint, 3.74, .36, 1.6, 0, 1.52, 3.35);
      box(g, m.sec, 3.59, 2.65, 5.48, 0, 2.92, -1.64);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 9; i++) box(g, i % 4 ? m.joint : m.acc, .19, 2.55, .19, 1.81 * s, 2.92, .94 - i * .64);
        for (const y of [1.86, 4.19]) box(g, m.pri, .34, .25, 5.8, 1.75 * s, y, -1.64);
        box(g, m.pri, 1.67, 2.51, .22, .89 * s, 2.94, -4.37); box(g, m.blk, .11, 2.47, .11, s * .37, 2.94, -4.51);
        box(g, M.amber, .61, .15, .27, s * 1.19, 3.49, 2.42);
      }
      mechMark(g, '49', 1.09, 0, 2.84, -4.58, PI);
    } else {
      mechPlate(g, m.pri, 3.43, 1.43, 6.4, 0, 1.59, .09, .71, .83, 0, -.44);
      fleetCab(g, m, 2.72, 2.39, 1.99);
      for (const s of [-1, 1]) mechPipe(g, m.joint, .095, [s * 1.44, 1.3, 3.7], [s * 1.57, 2.61, 2.72], [s * 1.2, 2.85, 1.63], [s * 1.46, 1.9, .48]);
    }
  } else if (v === 'pike') {
    const body = a.body = grp(g, 0, 1.3, 0);
    mechPlate(body, m.sec, 5.42, 1.27, 9.43, 0, .11, 0, .81, .82);
    mechPlate(body, m.pri, 3.36, 1.67, 8.6, 0, .8, .82, .6, .66, 0, -1.41);
    fleetGlass(body, m, 1.77, .48, 1.48, 2.18, -.64);
    for (const s of [-1, 1]) {
      mechPlate(body, m.pri, 1.47, 5.85, 1.2, s * 1.74, .49, 3.62, .33, .4, -.59 * s, .16).rotation.x = Z;
      mechPlate(body, m.sec, .48, 3.36, 3.52, s * 2.06, 1.69, -3.43, .4, .35, s * .86, -1.66);
      box(body, M.cyan, .44, .12, 6.41, s * 1.78, -.54, 0);
      fleetJet(body, m, 1.62 * s, .68, -4.15, .91);
    }
    cyl(body, m.blk, .3, .36, 9.5, 0, 1.2, 5, Z, 0, 0, 10);
    for (let i = 0; i < 5; i++) cyl(body, i % 2 ? m.lamp : m.joint, .47, .49, i % 2 ? .14 : .6, 0, 1.2, 4 + i * 1.27, Z, 0, 0, 10);
    a.mz = grp(body, 0, 1.2, 10);
  } else {
    if (mammoth) for (const k of [-3.21, 3.21]) fleetTracks(g, m, 3.91, k, 1.98, 2.05, 5.65);
    else fleetTracks(g, m, fuel ? 2.7 : 2.5, 0, 1.38, 1.44, v === 'hail' ? 8.85 : 7.86);
    const hull = grp(g); if (mammoth) hull.scale.set(1.53, 1.51, 1.46);
    mechPlate(hull, m.sec, 4.58, 1.25, 7.72, 0, 1.22, 0, 1.02, 1.1);
    mechPlate(hull, m.pri, 4.89, .91, 8.72, 0, 1.9, 0, .81, .67, 0, -.48, .14);
    mechGrille(hull, m, 2.17, .61, 0, 1.1, 4.17, 4);
    mechGrille(hull, m, 2.46, .72, 0, 1.21, -4.21, 5, 0, PI);
    for (const s of [-1, 1]) {
      mechPlate(hull, m.sec, .91, .35, 2.8, s * 1.17, 1.98, 3.18, .65, .66).rotation.x = .35;
      box(hull, m.acc, .51, .14, .56, s * 1.17, 1.75, 4, .35);
    }
    if (fuel) {
      cyl(g, M.yellow, 1.43, 1.43, 4.61, 0, 3.36, -2.1, 0, 0, Z);
      for (const s of [-1, 1]) {
        cyl(g, M.hazard, 1.49, 1.49, .42, s * 1.61, 3.36, -2.1, 0, 0, Z);
        mechDisc(g, m, s * 2.3, 3.36, -2.1, 1.42, s * Z);
        mechPipe(g, MECH_BRASS, .136, [2.78 * s, 3.5, -2.1], [2.9 * s, 3.61, -.6], [2.24 * s, 2.56, .43], [1.26 * s, 2.63, 1.4]);
      }
    }
    if (v === 'hail') {
      fleetCab(g, m, 3.58, 2.96, 2.74);
      const dish = a.dish = grp(g, -1.4, 4.1, 2.35);
      sph(dish, m.sec, .84, 0, 0, 0, 1, 1, .26); cyl(dish, M.chrome, .04, .12, 1, 0, 0, .52, Z);
    }
  }
  if (!['pike', 'truck'].includes(v)) {
    const hood = v === 'hail', k = mammoth ? 1.6 : small ? .69 : 1;
    const hd = a.hd = grp(g, 0, mammoth ? 3.5 : fuel ? 2.5 : small ? 2.2 : 2.3, hood ? -1.6 : fuel ? 1.4 : mammoth ? -.8 : small ? -.6 : -.4);
    const br = a.br = grp(hd, 0, hood ? 1.4 : mammoth ? 1 : fuel ? .5 : small ? .4 : .7, hood ? 0 : mammoth ? 2.6 : small ? .4 : fuel ? .6 : 1.4, hood ? -.55 : 0);
    if (hood) fleetPod(br, m, 0, 0, 0, 4, 1.1, 5);
    else {
      const head = grp(hd); head.scale.setScalar(k);
      mechPlate(head, m.sec, 3.53, 1.22, 3.87, 0, .5, -.15, .83, .77);
      for (const s of [-1, 1]) {
        mechPlate(head, m.pri, .94, 1.01, 3.46, s * 1.44, .67, -.04, .67, .8, -.25 * s, -.21);
        mechDisc(head, m, s * 1.86, .66, .31, .49, s * Z);
      }
      cyl(head, m.joint, .71, .85, .33, .56, 1.21, -.6, 0, 0, 0, 10);
      box(head, m.lamp, 1.04, .15, .2, 0, 1.05, 1.55);
      box(head, m.blk, .93, .46, .8, -.63, 1.27, .46); box(head, m.glass, .62, .23, .06, -.63, 1.3, .88);
      cyl(head, M.chrome, .027, .058, 2.32, -.94, 2.17, -1.34);
      mechMark(head, mammoth ? '88' : small ? '16' : fuel ? '39' : '21', .73, -.92, .66, 1.61);
      if (mammoth) {
        mechPlate(head, m.pri, 3.52, .68, 2.31, 0, 1.36, -.73, .88, .68);
        mechGrille(head, m, 2.37, .79, 0, .94, -2.12, 5, 0, PI);
        for (const s of [-1, 1]) {
          mechPlate(head, m.sec, .92, 1.36, 2.36, 1.94*s, 1.09, -.64, .68, .82, .08*s, -.34);
          box(head, m.acc, .78, .27, 2.14, 1.99*s, 1.55, -.85);
          box(head, m.lamp, .47, .11, .12, 1.91*s, 1.25, .38);
        }
      }
      if (fuel) a.pl = noShadow(sph(br, M.amber, .23, 0, .37, 3.23));
      for (const s of mammoth || small ? [-1, 1] : [0]) fleetTube(br, m, mammoth ? s * 1.1 : s * .25, mammoth ? 7.55 : small ? 2.34 : fuel ? 3.54 : 4.55, small ? .105 : mammoth ? .37 : fuel ? .42 : .24);
    }
  }
  rigWeld(g, m, 'motor/' + v); return a;
}
function fleetTube(g, m, x, length, r) {
  cyl(g, m.joint, r, r * 1.21, length, x, 0, length / 2, Z, 0, 0, 10);
  mechPlate(g, m.sec, r * 3.31, r * 3, length * .48, x, .01, length * .2, .86, .83);
  for (const k of [.48, .78, .94]) cyl(g, k === .78 ? m.acc : m.blk, r * 1.41, r * 1.44, r * (k === .78 ? .39 : 1.65), x, 0, k * length, Z, 0, 0, 10);
  cyl(g, m.blk, r * .86, r, .07, x, 0, length + .02, Z, 0, 0, 10);
}
function fleetPod(g, m, x, y, z, n, w, d) {
  const b = grp(g, x, y, z);
  mechPlate(b, m.pri, (n + .47) * w, w * 2.37, d, 0, 0, 0, .91, .92, 0, 0, .09);
  box(b, m.blk, n * w, 2.02 * w, .32, 0, 0, d * .47);
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
    const dx = (i + .5 - n * .5) * w;
    cyl(b, m.joint, w * .44, w * .42, .22, dx, s * w * .48, d * .47 + .18, Z, 0, 0, 8);
    cyl(b, m.blk, w * .32, w * .32, .14, dx, s * w * .48, d * .47 + .28, Z, 0, 0, 8);
    cyl(b, m.lamp, w * .18, w * .18, .08, dx, s * w * .48, d * .47 + .34, Z, 0, 0, 8);
  }
  for (const s of [-1, 1]) {
    box(b, m.acc, .17, w * 2.21, .3, s * w * (n * .5 + .13), -.05, -.19 * d);
    for (let i = 0; i < 3; i++) box(b, m.sec, .18, w * .19, d * .42, s * w * (n * .5 + .16), (i - 1) * .48 * w, d * .16);
  }
}
function fleetTower(v, team, x, z) {
  const m = fleetSkin(team, 'army'), g = grp(FD.scene, x, heightAt(x, z), z);
  const tall = v === 'prism', pod = v === 'hydra', low = v === 'bas', rad = low ? 4.65 : tall ? 3.61 : pod ? 3.91 : 3.21;
  const y = low ? 1.6 : tall ? 11.2 : pod ? 4 : 3.4, hd = grp(g, 0, y, 0);
  const br = grp(hd, 0, pod ? .6 : low ? 0 : .2, v === 'sentry' ? 1.2 : 0, pod ? -.5 : low ? -1.1 : 0);
  cyl(g, m.sec, rad * .81, rad, 1.85, 0, .17, 0, 0, 0, 0, 12);
  cyl(g, m.joint, 1.36, 2.21, y - .7, 0, y * .5, 0, 0, 0, 0, 12);
  for (let i = 0; i < 8; i++) {
    const b = grp(g, 0, 0, 0, 0, i * TAU / 8);
    mechPlate(b, i % 2 ? m.sec : m.pri, rad * .56, low ? 2.12 : 1.83, 1.46, 0, .67, rad * .85, .79, .71, 0, -.52);
    box(b, m.acc, rad * .33, .14, .23, 0, .92, rad * .85 + .27, -.46);
    if (!low && i % 2) mechPlate(b, m.joint, .71, y * .83, .74, 0, y * .48, 2.31, .65, .66, 0, -.96);
  }
  for (const k of [.6, .86, .96]) cyl(g, k === .86 ? m.acc : m.blk, 1.86, 1.89, .19, 0, y * k, 0, 0, 0, 0, 12);
  let core, lens;
  if (tall) {
    for (let i = 0; i < 4; i++) {
      const b = grp(g, 0, 0, 0, 0, i * Z);
      mechPlate(b, m.pri, 1.41, 8.63, 1.26, 0, 5.63, 2.17, .34, .54, 0, -.83);
      box(b, m.lamp, .16, 5.71, .11, 0, 5.21, 2.29, -.126);
      const arm = grp(hd, 0, 0, 0, 0, i * Z + .78);
      mechPlate(arm, m.sec, .73, 3.6, .76, 0, 1.26, 1.32, .17, .33, 0, .66);
      box(arm, m.acc, .59, .14, .65, 0, 1.04, 1.58);
    }
    cyl(hd, m.joint, 1.75, 1.92, .91, 0, -.36);
    core = glowMat(team === 1 ? 0xff5030 : 0x60c8ff, 1.5);
    lens = noShadow(sph(hd, core, 1.19, 0, .9, 0));
    for (const h of [.22, 1.72]) cyl(hd, M.chrome, 1.47, 1.48, .11, 0, h);
  } else if (pod) {
    box(hd, m.sec, 1.32, 1.91, 1.89, 0, .52, -.1);
    for (const s of [-1, 1]) fleetPod(br, m, 1.81 * s, 0, .31, 2, .98, 3.63);
    box(hd, m.lamp, .68, .17, .25, 0, 1.07, .87);
    cyl(hd, M.chrome, .042, .079, 2.46, .25, 2, -.95);
  } else if (low) {
    fleetTube(br, m, 0, 4.3, .69);
    for (const s of [-1, 1]) {
      mechPlate(hd, m.pri, .9, 2.2, 2.48, s * 1.38, 0, .21);
      mechDisc(hd, m, s * 1.84, .18, .15, .82, s * Z);
    }
  } else {
    mechPlate(hd, m.pri, 3.61, 1.97, 3.61, 0, .36, 0, .77, .85);
    for (const s of [-1, 1]) {
      fleetTube(br, m, s * .94, 3.41, .23);
      mechDisc(hd, m, s * 1.71, .26, .39, .72, s * Z);
    }
    mechGrille(hd, m, 2.18, .83, 0, .25, -1.68, 4, 0, PI);
    mechPlate(hd, m.sec, 1.99, .74, 1.48, 0, 1.43, .41, .71, .83);
    box(hd, m.blk, 1.63, .41, .31, 0, 1.45, 1.03);
    box(hd, m.lamp, 1.25, .15, .12, 0, 1.46, 1.21);
    mechMark(hd, '05', .8, 0, .33, 1.74);
  }
  rigWeld(g, m, 'tower/' + v); return { g, hd, br, core, lens };
}
function fleetJet(g, m, x, y, z, r) {
  const b = grp(g, x, y, z); b.scale.setScalar(r);
  cyl(b, m.joint, .92, 1.05, 3.6, 0, 0, .43, Z, 0, 0, 12);
  for (const t of [2.16, -1.38]) {
    cyl(b, m.blk, .94, .94, .25, 0, 0, t, Z);
    cyl(b, m.acc, .99, .99, .14, 0, 0, t + (t > 0 ? -.2 : .2), Z);
  }
  for (let i = 0; i < 10; i++) {
    const a = i * TAU / 10;
    box(b, m.sec, .49, .29, 1.16, Math.sin(a), Math.cos(a), -.84, 0, 0, -a);
  }
  cyl(b, M.amber, .72, .72, .16, 0, 0, -1.47, Z);
  mechDisc(b, m, 0, 0, 2.29, .67, 0, M.chrome);
}
function fleetFan(g, m, x, y, z, r, ring) {
  const b = grp(g, x, y, z); b.scale.setScalar(r);
  if (ring) {
    const geo = geoC.fanRing || (geoC.fanRing = new THREE.TorusGeometry(.91, .123, 6, 24));
    fin(b, new THREE.Mesh(geo, m.sec), 0, 0, 0, Z, 0, 0);
    for (let i = 0; i < 3; i++) box(b, m.joint, 1.83, .11, .083, 0, -.14, 0, 0, i * PI / 3);
  }
  const rot = grp(b); cyl(rot, m.joint, .11, .16, .32, 0, 0, 0, 0, 0, 0, 8);
  for (let i = 0; i < (ring ? 7 : 5); i++) {
    const a = TAU * i / (ring ? 7 : 5), f = ring ? .81 : 1;
    box(rot, m.blk, ring ? .16 : .082, .035, f, Math.sin(a) * f / 2, .03, Math.cos(a) * f / 2, 0, a, .13);
    box(rot, m.acc, ring ? .16 : .082, .042, .067, Math.sin(a) * (f - .05), .03, Math.cos(a) * (f - .05), 0, a, .13);
  }
  return rot;
}
function fleetAir(v, team, x, z, alt) {
  const g = grp(FD.scene, x, heightAt(x, z) + alt, z), m = fleetSkin(team, 'air'), hunter = v === 'hunter', shr = v === 'shr';
  let rot = [], gun, tail;
  if (v === 'scr') {
    /* An exposed amber eye between two forward-swept crescents. */
    mechPlate(g, m.sec, 1.37, 1.11, 3.36, 0, 0, -.08, .56, .72, 0, -.32);
    mechDisc(g, m, 0, 0, 1.4, .58);
    noShadow(sph(g, M.amber, .31, 0, 0, 1.66, 1, 1, .69));
    fleetJet(g, m, 0, 0, -1.3, .53);
    for (const s of [-1, 1]) {
      const wing = grp(g, s*.46, .03, -.89, 0, 0, -Z*s);
      mechPlate(wing, m.pri, .44, 1.63, 1.79, 0, .81, 0, .34, .41, -.37*s, 1.39);
      mechPlate(wing, m.acc, .29, .36, 1.35, -.36*s, 1.57, 1.72, .46, .45, .06*s, .44);
      mechPlate(g, m.pri, .17, .74, 1.65, s*.59, .53, -.71, .39, .39, s*.42, -.43);
      box(g, m.lamp, .25, .07, .26, s*1.67, .37, .29);
    }
  } else if (v === 'vul') {
    const b = grp(g);
    mechPlate(b, m.sec, 4.29, 14.45, 2.14, 0, -.11, 2.53, .25, .49, 0, .21).rotation.x = Z;
    mechPlate(b, m.pri, 4.79, 2.74, 13.18, 0, .29, -.55, .67, .69, 0, .92);
    mechPlate(b, m.glass, 2.69, 1.79, 6.41, 0, 1.48, 3.14, .61, .61, 0, -.7);
    for (const k of [1.8, 3.91]) mechPlate(b, m.sec, 2.8, 1.89, .23, 0, 1.46, k, .62, .76, 0, -.3);
    mechMark(b, '73', 1.52, 0, .47, 7.01, 0, -.66);
    for (const s of [-1, 1]) {
      /* Long swept aerofoil, control surface, winglet and twin canted tails. */
      const wing = grp(b, 1.58 * s, .14, .64, 0, 0, -Z * s);
      mechPlate(wing, m.pri, 1.24, 12.1, 8.89, 0, 6.05, 0, .22, .21, -.48 * s, -6.12, .13);
      mechPlate(wing, m.sec, .51, 8.73, 2.91, 0, 4.42, -4.03, .44, .31, -.34 * s, -2.52);
      box(wing, m.acc, .4, .51, 2.63, -.44 * s, 11.21, -5.68, -.43);
      mechPlate(b, m.acc, .25, 1.45, 2.08, s * 13.42, 1.3, -5.43, .63, .3, s * .67, -.48);
      mechPlate(b, m.sec, .45, 3.01, 4.63, s * 1.85, 1.87, -4.65, .52, .34, s * 1.22, -2.73);
      fleetJet(b, m, s * 5, -.66, -1.88, 1.31);
    }
    mechPlate(b, m.blk, 2.45, .96, 7.96, 0, -1.33, -.31, .92, .86);
  } else if (hunter) {
    mechPlate(g, m.pri, 2.43, 1.42, 3.15, 0, 0, 0, .63, .56, 0, -.32);
    mechPlate(g, m.sec, 2.22, .81, 2.84, 0, -.61, .03, .79, .92);
    mechDisc(g, m, 0, -.07, 1.46, .71, 0, m.acc);
    noShadow(sph(g, m.lamp, .34, 0, -.07, 1.81, 1, 1, .53));
    for (const s of [-1, 1]) {
      box(g, m.joint, 1.72, .25, .63, 1.38 * s, .06, -.14);
      rot.push(fleetFan(g, m, s * 2.29, .34, 0, 1.16, true));
      mechPlate(g, m.acc, .24, 1.06, 1.07, .74 * s, .69, -.91, .42, .5, .42 * s, -.68);
    }
  } else {
    const b = grp(g);
    if (!shr) b.scale.set(.94, .91, .82);
    mechPlate(b, m.sec, 3.12, 2.09, 8.51, 0, -.14, .32, .89, .72, 0, -.3);
    mechPlate(b, m.pri, 2.86, 1.58, 6.77, 0, .66, .56, .65, .81, 0, -.46);
    if (shr) {
      mechPlate(b, m.glass, 2.39, 1.74, 3.46, 0, .57, 3.29, .65, .54, 0, -.37);
      box(b, m.joint, .13, 1.99, .16, 0, .51, 4.46, -.64);
    } else {
      mechPlate(b, m.pri, 2.71, 1.84, 3.4, 0, .53, 3.03, .48, .62, 0, -.21);
      fleetGlass(b, m, 2.24, .63, .78, 4.48, -.49, 3);
      mechPlate(b, m.acc, 1.47, .33, 4.8, 0, 1.36, .62, .46, .83);
    }
    mechPlate(b, m.sec, 2.44, .65, 1.66, 0, -.42, 4.23, .92, .94);
    box(b, m.lamp, 1.06, .12, .09, 0, -.42, 5.06);
    for (const s of [-1, 1]) {
      mechPlate(b, m.pri, 3.48, .42, 2.36, s * 2.4, .18, -.21, 1, .71, s * .37, -.36);
      mechGrille(b, m, 1.82, .7, s * 1.46, .11, -.81, 4, 0, s * Z);
      mechPipe(b, m.blk, .11, [s * 1.1, -.72, -1.83], [s * 1.36, -1.94, -2.12], [s * 1.36, -2.04, 2.07], [s * 1.15, -.68, 1.69]);
      if (shr) {
        fleetJet(b, m, s * 1.13, .76, -1.94, .61);
        fleetPod(b, m, s * 3.44, -.48, .15, 2, .61, 2.52);
      } else {
        fleetPod(b, m, s * 2.31, -.88, .28, 2, .76, 2.94);
        rot.push(fleetFan(g, m, 4.52 * s, .71, -.52, 1.91, true));
        mechPlate(b, m.acc, .31, 1.91, 2.29, s * 1.28, 1.18, -3.13, .44, .49, s * .87, -.89);
      }
    }
    if (shr) {
      cyl(g, m.joint, .23, .45, 1.24, 0, 1.91, -.47);
      rot = fleetFan(g, m, 0, 2.43, -.47, 6.62, false); rot.scale.y = .46;
      mechPlate(g, m.pri, .73, 7.42, .72, 0, .52, -5.87, 2.64, 2.14, 0, .57).rotation.x = Z;
      mechPlate(g, m.acc, .35, 3.06, 1.83, 0, 1.26, -8.73, .71, .53, 0, -.75);
      box(g, m.joint, 3.52, .16, .96, 0, .43, -8.36);
      tail = fleetFan(g, m, .38, 1.58, -9.04, 1.19, false); tail.parent.rotation.z = -Z;
      gun = grp(g, 0, -1.4, 3.2); sph(gun, m.joint, .68); fleetTube(gun, m, 0, 2.5, .14);
    }
  }
  rigWeld(g, m, 'air/' + v); return { g, rot, gun, tail };
}
