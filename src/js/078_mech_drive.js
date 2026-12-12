/* ============ THE RUNNING GEAR ============ */
/* A knee ram in the thigh frame. One pin is on the thigh, the other on the moving shin.
   The barrel and its gland point down the line of the two pins. The rod slides out of the gland. */
function mechRam(hip, knee, m, o, s) {
  const w = o.w, x = s * .79 * w, y = -o.L1 * .53, z = (o.rev ? 1 : -1) * w * .29;
  const ram = grp(hip, x, y, z), shaft = grp(ram);
  cyl(ram, m.blk, .142 * w, .14 * w, .36 * o.L1, 0, -.18 * o.L1);
  for (const d of [.04, .27, .34]) cyl(ram, d === .27 ? m.acc : MECH_BRASS, .168 * w, .168 * w, .065 * w, 0, -d * o.L1);
  cyl(shaft, M.chrome, .087 * w, .087 * w, 1, 0, -.5);
  for (const [p, v] of [[hip, y], [knee, -o.L2 * .32]]) {
    cyl(p, m.joint, .185 * w, .185 * w, .5 * w, s * .65 * w, v, z, 0, 0, Z, 8);
    cyl(p, MECH_BRASS, .097 * w, .097 * w, .08 * w, s * .91 * w, v, z, 0, 0, Z, 6);
  }
  ram.userData.tick = () => {
    const a = knee.rotation.x, c = Math.cos(a), q = Math.sin(a), v = -.32 * o.L2;
    const dy = -o.L1 + c * v - q * z - y, dz = v * q + c * z - z;
    ram.rotation.x = Math.atan2(-dz, -dy); shaft.scale.y = Math.hypot(dy, dz);
  };
  ram.userData.tick();
}
function legTrim(m, o, thigh, shin, foot) {
  const s = o.side || Math.sign(o.x), w = o.w, l = o.L2, f = o.footH, heavy = w > 1.25;
  mechDisc(thigh, m, s * .79 * w, 0, 0, .53 * w, s * Z);
  mechDisc(shin, m, s * .7 * w, 0, 0, .54 * w, s * Z, MECH_BRASS);
  if (o.radial) {
    /* Armoured carapace, a needle below it and a splayed three-pad foot. */
    mechPlate(shin, m.pri, 1.62 * w, l * .48, 1.6 * w, 0, -l * .13, .16, .59, .58, 0, .46).rotation.x = PI;
    mechPlate(shin, m.acc, 1.68 * w, .14, 1.65 * w, 0, -l * .02, .26, 1, 1);
    mechPlate(shin, m.sec, .74 * w, l * .58, .88 * w, 0, -l * .23, .58, .42, .24, 0, .18).rotation.x = PI;
    mechPipe(thigh, m.blk, .103, [0, -.32, .3], [0, -.85, .93], [0, -o.L1 * .84, .82], [0, -o.L1, .16]);
    for (const a of [0, TAU / 3, -TAU / 3]) mechPlate(foot, m.sec, .42, .45, 1.03, Math.sin(a) * .63, -.062, Math.cos(a) * .63, .65, .49, 0, -.17).rotation.y = a;
    return;
  }
  mechRam(thigh, shin, m, o, s);
  mechDisc(shin, m, -s * .67 * w, 0, 0, .45 * w, -s * Z, m.sec);
  mechDisc(foot, m, s * .63 * w, 0, 0, .37 * w, s * Z);
  mechDisc(foot, m, -s * .65 * w, 0, 0, .34 * w, -s * Z, MECH_BRASS);
  /* Thigh harness, braided oil line and fasteners on the outer cheek. */
  mechPipe(thigh, m.blk, .082 * w, [s * .38 * w, -.15, -.28 * w], [s * .55 * w, -.41, -.89 * w], [s * .55 * w, -o.L1 * .65, -.76 * w], [s * .39 * w, -o.L1 * .83, -.18 * w]);
  mechPlate(thigh, m.sec, .78 * w, .52 * o.L1, .4 * w, 0, -.38 * o.L1, w * .69, 1.22, 1, 0, .1);
  for (const v of [.32, .47]) box(thigh, m.joint, .56 * w, .09, .1, 0, -v * o.L1, w * .97);
  if (o.rev) {
    /* A long hock guard, swept aft above the joint. Long split talons over sprung black pads. */
    mechPlate(shin, m.pri, 1.08, 2.35, 1.05, 0, -.52, -.09, .76, .68, 0, -.38);
    mechPlate(shin, m.acc, 1.06, .16, 1.04, 0, -.67, -.12, 1, 1);
    mechPlate(shin, m.sec, .32, 1.65, .91, s * .52, -.66, -.12, .72, .5, 0, -.36);
    mechPlate(shin, m.pri, .76, 1.85, .52, 0, -1.75, .4, .62, .6, 0, -.07).rotation.x = PI;
    box(shin, m.acc, .39, .18, .09, 0, -1.15, .66);
    mechPlate(foot, m.pri, 1.04, 1.1, .96, 0, -.49, .25, .75, .73, 0, -.25);
    for (const a of [-.38, .38]) {
      const j = grp(foot, Math.sin(a) * w * 1.2, -f, w * 1.6, 0, a);
      mechPlate(j, m.blk, w * .59, .19, w * 2.52, 0, .08, 0, 1, .92);
      mechPlate(j, m.joint, .42, .42, .74, 0, .24, .73, .94, .61, 0, -.11);
      box(j, m.acc, .375, .1, .42, 0, .37, .55, .28);
    }
  } else {
    /* Knee shields above deep greaves, with the foot free to pivot underneath. */
    mechPlate(shin, m.pri, w * 1.29, 1.41 * w, .78 * w, 0, -.02 * w, .71 * w, .79, .79, 0, .16);
    mechPlate(shin, m.sec, w * .89, .68 * w, .27 * w, 0, .03 * w, 1.08 * w, .73, 1);
    box(shin, m.acc, .71 * w, .13 * w, .105 * w, 0, .08 * w, 1.22 * w);
    mechPlate(shin, m.pri, w * 1.51, l * .54, w * 1.67, 0, -l * .62, 0, .82, .77, 0, .06);
    mechPlate(shin, m.sec, .4 * w, l * .62, 1.59 * w, s * .71 * w, -l * .61, -.06, .65, .62, 0, -.14);
    mechPlate(shin, m.pri, 1.02 * w, l * .34, .3 * w, 0, -l * .69, .82 * w, .75, .76, 0, -.06);
    for (let j = 0; j < 3; j++) box(shin, j === 0 ? m.acc : m.blk, .42 * w, .085, .14, 0, -l * .75 + .15 * j, .94 * w);
    const toe = w < 1 ? 1.44 : heavy ? w * 1.42 : 1.83;
    for (const a of [-1, 1]) {
      mechPlate(foot, m.pri, .72 * w, .71 * f, w * 1.25, a * .39 * w, -f * .54, toe, .75, .64, -.035 * a, -.18);
      mechPlate(foot, m.blk, .73 * w, .24 * f, w * 1.3, a * .39 * w, -f * .88, toe, .96, .95);
      box(foot, m.joint, w * .44, .115, .18, a * .38 * w, -f * .65, toe + w * .55);
    }
    if (heavy) {
      for (let i = 0; i < 3; i++) mechPlate(shin, i === 1 ? m.acc : m.pri, .37, .32, 1.7, s * w * .84, -l * .81 + i * .36, -.2, 1, .84, -.08 * s, -.1);
      mechGrille(shin, m, .68 * w, .63 * w, 0, -l * .63, -.8 * w, 4, 0, PI);
    }
  }
}
