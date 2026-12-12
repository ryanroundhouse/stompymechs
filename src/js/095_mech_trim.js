/* ============ FAIRINGS, HARNESSES AND COOLING ============ */
/* The shoulder travels with the pitch cradle. The fairing and its service panel
   identify the family even from behind, where a pilot sees most of the machine. */
function armTrim(g, m, id, s) {
  const u = g.userData, p = u.pitch, w = u.size, part = PARTS.arm[id], type = part.weapon.type;
  const melee = u.melee || id === 'claw', rack = type === 'missile' || type === 'lob';
  const hot = ['laser', 'beam', 'plasma', 'ion', 'arc'].includes(type);
  const b = grp(p); b.scale.setScalar(w);
  cyl(b, m.joint, .59, .59, 1.75, -.36 * s, 0, 0, 0, 0, Z, 12);
  mechPipe(b, m.blk, .115, [-s, .24, -.32], [-.68 * s, .82, -.92], [.48 * s, .71, -1.42], [.69 * s, -.52, -1.04]);
  mechPipe(b, MECH_BRASS, .057, [-1.14 * s, .22, -.44], [-.67 * s, .61, -1.12], [.34 * s, .44, -1.53], [.46 * s, -.5, -1.12]);
  if (melee) {
    /* A high, asymmetric shoulder shield with three overlapping leaves. */
    mechPlate(b, m.pri, 2.45, 1.61, 2.86, s * .24, .87, 0, .69, .71, s * .36, -.34);
    for (let i = 0; i < 3; i++) mechPlate(b, i === 1 ? m.sec : m.pri, .68, .72, 2.67 - i * .34, s * (1.22 - .08 * i), .19 - i * .52, 0, .66, .82, -.23 * s);
    box(b, m.acc, 1.26, .17, .3, s * .28, .37, 1.33);
    mechDisc(b, m, 1.29 * s, 1, -.18, .52, s * Z);
    mechMark(b, '18', .88, .43 * s, .99, 1.16, 0, -.43);
    mechDisc(b, m, .64 * s, -2.3, 0, .46, s * Z);
    mechDisc(b, m, -.65 * s, -2.3, 0, .43, -s * Z, MECH_BRASS);
    const wrist = u.melee ? u.muzzle.parent : null;
    if (part.fam === 'mau') {
      for (const d of [-1, 1]) {
        mechPlate(wrist, m.sec, 1.52, .21, 2.4, 0, .83 * d, 0, .88, .87);
        box(wrist, M.hazard, 1.03, .04, .52, 0, .95 * d, 0);
      }
    }
  } else if (rack) {
    mechPlate(b, m.sec, 2.07, .67, 2.6, 0, .51, .1, .91, .92, .07 * s, -.24);
    for (const a of [-1, 1]) mechPlate(b, m.pri, .68, .46, 3, a * .7, .86, .01, .77, .8, 0, -.2);
    for (let j = 0; j < 4; j++) box(b, m.joint, .97, .16, .19, 0, .91, .78 - j * .51);
    mechPlate(b, m.acc, .16, 1.55, 1.12, s * 1.015, -.56, -.14, 1, .81);
    mechGrille(b, m, .86, 1.07, s * 1.07, -.58, -.15, 5, 0, s * Z);
  } else if (hot || type === 'rail') {
    /* A duct with a swept heat shield outboard of it. */
    mechPlate(b, m.pri, 1.84, 1.06, 3.46, s * .07, .8, .16, .65, .63, .36 * s, -.54);
    mechPlate(b, m.sec, .54, 1.87, 2.95, s * .85, .54, .03, .71, .61, .28 * s, -.82);
    mechPlate(b, m.pri, .31, 1.63, 2.6, s * 1.14, .33, -.05, .59, .43, .32 * s, -.78);
    mechPlate(b, m.acc, .27, .28, 1.26, s * 1.44, 1.17, -.78, .84, .78, .05 * s, -.2);
    mechGrille(b, m, .94, .49, s * .2, .82, 1.38, 3, -.68);
    mechDisc(b, m, 1.24 * s, .15, .22, .41, s * Z, MECH_BRASS);
    for (const side of [-1, 1]) mechPlate(b, m.sec, .23, .74, 2.6, side * .58, -.49, 1.37, .78, .72, 0, -.32);
    box(b, m.glow, .65, .074, .11, .35 * s, .93, -1.65);
    if (id === 'las' || part.fam === 'lp') {
      const z = u.muzzle.position.z;
      for (const a of [-1, 1]) box(p, m.joint, .17, .17, z - 1.53, 0, -.5 + a * .39, z / 2 + .69);
      cyl(p, m.joint, .4, .48, .39, 0, -.5, z - .35, Z, 0, 0, 10);
      cyl(p, m.acc, .47, .47, .09, 0, -.5, z - .48, Z, 0, 0, 10);
    }
  } else {
    mechPlate(b, m.joint, 2.04, .56, 2.76, 0, .4, 0, .91, .95);
    mechPlate(b, m.pri, 2.24, 1.05, 2.86, s * .11, 1, -.12, .77, .79, s * .13, -.21, .14);
    mechPlate(b, m.pri, .44, 1.63, 2.14, s * 1.02, .01, -.01, .75, .92, -.09 * s);
    mechDisc(b, m, s * 1.25, -.07, -.28, .59, s * Z);
    mechMark(b, id === 'acn' ? '06' : '32', 1.03, .19 * s, 1, 1.12, 0, -.44);
    for (const t of [-1, 1]) box(b, m.acc, .1, .11, 1.91, s * (.84 + t * .105), 1.5, -.27);
    mechGrille(b, m, 1.02, .55, .18 * s, .95, -1.52, 3, 0, PI);
    if (part.fam === 'sg') {
      mechPlate(p, m.pri, .56 + part.lv * .5, .53, 1.69, 0, -.18, 1.79, .92, .82, 0, -.12);
      for (let j = 0; j <= part.lv; j++) {
        const x = (j - part.lv / 2) * .5;
        cyl(p, m.blk, .2, .2, .034, x, -.6, 3.37, Z, 0, 0, 10);
        box(p, m.joint, .24, .09, .63, x, .08, 1.8);
      }
    }
    if (part.fam === 'ac') {
      const z = u.muzzle.position.z;
      cyl(p, m.blk, .2 + .075 * part.lv, .2 + .075 * part.lv, .052, 0, -.65, z - .08, Z, 0, 0, 10);
      mechPlate(p, m.pri, 1.36, .51, 2.8, 0, -.11, 1.27, .74, .82, 0, -.21);
      for (const v of [2.25, 2.56]) cyl(p, m.acc, .42 * w, .42 * w, .1, 0, -.65, v, Z);
    }
    if (id === 'acn') {
      mechPlate(p, m.pri, 1.33, .53, 2.55, 0, -.046, 1.38, .62, .82, 0, -.19);
      for (const a of [-1, 1]) {
        cyl(p, m.joint, .12, .145, 1.78, a * .51, -.3, 1.87, Z, 0, 0, 8);
        cyl(p, MECH_BRASS, .136, .136, .22, a * .51, -.3, 2.42, Z, 0, 0, 8);
      }
      for (let j = 0; j < 3; j++) box(p, m.blk, .16, .21, .58, s * .67, .76 + .24 * j, .94 - .1 * j);
      for (const z of [1.91, 3.87]) cyl(p, m.joint, .49, .49, .16, 0, -.6, z, Z, 0, 0, 12);
      cyl(p, m.acc, .495, .495, .067, 0, -.6, 3.81, Z);
    }
  }
  /* Bundled supply lines and a recessed marker on the aft face. */
  mechPlate(b, m.sec, 1.26, .78, .64, 0, -.27, -1.26, .82, .86);
  for (const a of [-1, 1]) mechPipe(b, a > 0 ? m.joint : m.blk, .089, [s * .81, .1, -.55], [s * 1.02, -.59, -1.24 + a * .18], [s * .61, -1.01, -1.65 + a * .12], [.19 * s, -.49, -1.52]);
  box(b, m.glow, .43, .094, .07, .07 * s, -.21, -1.59);
}

function packTrim(g, m, id) {
  if (id === 'jet' || id === 'snk') return;
  if (id === 'bst') {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const a = i * TAU / 10;
        box(g, i % 2 ? m.joint : m.sec, .25, .27, 1.06, s * .9 + Math.sin(a) * .71, .3 + Math.cos(a) * .71, -1.82, 0, 0, -a);
      }
      mechDisc(g, m, s * .9, .3, -2.58, .31, PI);
      mechPlate(g, m.pri, .51, 1.69, 1.91, s * 1.6, .79, -1.14, .64, .53, .32 * s, -.61);
    }
  } else if (id === 'plt') {
    for (let j = 0; j < 2; j++) for (let i = -2; i <= 2; i++) mechPlate(g, i % 2 ? m.pri : m.sec, .67, .81, .42, i * .66, .26 + .84 * j, -1.06, .9, .84, 0, .16);
    mechMark(g, '54', .51, 0, 1.1, -1.22, PI, -.25);
  } else {
    mechPlate(g, m.pri, 2.66, 1.46, 1.19, 0, .11, -.51, .82, .9);
    mechGrille(g, m, 1.23, .68, 0, .06, -1.09, 4, 0, PI);
    for (const s of [-1, 1]) {
      mechPipe(g, m.joint, .094, [s * .87, .61, -.49], [s * 1.19, .5, -1.14], [s * 1.12, -.49, -1.27], [s * .57, -.48, -.86]);
      box(g, m.glow, .12, .41, .1, .88 * s, .09, -1.13);
      if (id === 'rad' || id === 'ecm' || id === 'shd') mechPlate(g, m.sec, .47, 1.13, .84, s * .9, .89, -.47, .61, .58, -.19 * s, -.03);
    }
    if (id === 'art') {
      const b = g.userData.muzzles[0].parent;
      cyl(b, m.blk, .38, .38, .052, 0, 0, 7.4, Z, 0, 0, 10);
      for (const z of [2.41, 2.73, 6.36]) cyl(b, m.acc, .47, .47, .13, 0, 0, z, Z);
      for (const s of [-1, 1]) mechPlate(b, m.pri, .27, .84, 2.11, s * .68, .16, .35, .73, .78, 0, -.37);
    } else if (id === 'rak' || id === 'lrk') {
      const housings = new Set(g.userData.muzzles.map(mz => mz.parent));
      for (const b of housings) {
        const z = id === 'rak' ? -1.2 : -1.3;
        mechGrille(b, m, id === 'rak' ? .92 : 2.42, .72, 0, .06, z, 4, 0, PI);
      }
    }
  }
}
