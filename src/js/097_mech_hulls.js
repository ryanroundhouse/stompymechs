/* ============ SPECIALIST HULLS: VESPER AND DREDGER ============ */
PARTS.torso.vex = {
  name: 'SWITCHBLADE', desc: 'Interceptor · folding vanes', tons: 11, armor: 53, cool: 7, sinks: 3,
  build: m => {
    const g = torsoBase(m, .89, { head: [0, 2.87, .81], arm: [2.53, 2.18, .15], back: [0, 2, -1.84], sr: .59 });
    mechPlate(g, m.sec, 1.62, 1.58, 2.26, 0, 1.13, 0, 1.49, 1.5, 0, .11);
    mechPlate(g, m.joint, 3.73, 1.38, 3.76, 0, 2.16, 0, .89, .87);
    mechPlate(g, m.pri, 2.31, 2.32, 1.91, 0, 1.91, 2.01, .22, .32, 0, .46).rotation.x = Z;
    mechPlate(g, m.acc, .46, 1.93, .32, 0, 2.68, 1.96, .26, .64, 0, .79).rotation.x = Z;
    for (const s of [-1, 1]) {
      mechPlate(g, m.pri, 1.19, 2.13, 2.69, 1.16 * s, 2.06, .94, .65, .86, .98 * s, -.88).rotation.z = s * -.19;
      mechPlate(g, m.sec, .48, 1.97, 2.26, 1.91 * s, 2.43, .77, .49, .44, .53 * s, -.63);
      for (let i = 0; i < 3; i++) box(g, i === 1 ? m.glow : m.blk, 1.29 - .15 * i, .123, .27, (1.04 + .17 * i) * s, 2.07 + .24 * i, 2.01 - .16 * i, 0, .39 * s, .42 * s);
      mechDisc(g, m, 1.89 * s, 2.35, -1.16, .66, s * Z);
      /* The trailing pair opens under power. Keep both pivots behind the arm sockets. */
      for (const j of [0, 1]) {
        const root = grp(g, s * 1.46, 2.49, -1.19 - .47 * j, -.26, 0, -.74 * s);
        const length = j ? 3.94 : 5.44, d = j ? 1.41 : 2.31;
        mechPlate(root, j ? m.sec : m.pri, .87, length, d, 0, length * .45, 0, .21, .23, 0, -1.47, .13);
        mechPlate(root, m.joint, .64, length * .84, d * .4, 0, length * .46, -.74, .23, .32, 0, -.81);
        mechPlate(root, m.acc, .28, length * .85, .32, 0, length * .48, .42, .39, .49, 0, -1.34);
        for (let i = 0; i < 4; i++) box(root, i === 0 ? m.glow : m.joint, .46, .13, .27, 0, .32 + .22 * i, d * .39 - i * .11, -.39);
        root.userData.tick = (dt, t, mech) => {
          const power = Math.min(1, Math.abs(mech.gait.eff));
          root.rotation.z = damp(root.rotation.z, -s * (.55 + j * .45 + power * .34 + .032 * Math.sin(t * 1.8)), 4, dt);
        };
        root.rotation.z = -s * (.55 + j * .45);
      }
    }
    return g;
  }
};
PARTS.head.lyn = {
  name: 'LYNX', desc: 'Split tracking visor', tons: 2.5, armor: 18, sensor: 74,
  build: m => {
    const g = new THREE.Group();
    cyl(g, m.joint, .59, .64, .54, 0, .27, 0);
    mechPlate(g, m.blk, 1.19, 1.17, 1.89, 0, .94, .18, 1.56, 1.09);
    mechPlate(g, m.pri, 1.92, .63, 2.44, 0, 1.47, .01, .49, .76, 0, -.17);
    mechPlate(g, m.sec, .47, .87, 1.27, 0, .79, .93, .3, .46, 0, .19).rotation.x = PI;
    for (const s of [-1, 1]) {
      box(g, m.glow, .74, .14, .21, s * .42, .97, 1.19, 0, .23 * s, .36 * s);
      mechPlate(g, m.pri, .43, 1.04, 1.86, s * .62, .71, .34, .74, .58, s * .43, -.27);
      mechPlate(g, m.acc, .27, 1.43, .73, s * .95, 1.65, -.42, .21, .18, s * .39, -.75);
      mechDisc(g, m, s * .95, .95, -.33, .31, s * Z);
    }
    return g;
  }
};
PARTS.torso.drg = {
  name: 'FOUNDRY', desc: 'Salvage tug · armoured gantry', tons: 26, armor: 142, cool: 8, sinks: 4,
  build: m => {
    const g = torsoBase(m, 1.52, { head: [0, 3.23, 1.92], arm: [4.18, 2.45, -.19], back: [0, 2.3, -2.54], sr: .96 });
    mechPlate(g, m.sec, 3.48, 1.56, 3.93, 0, 1.18, .12, 1.53, 1.21);
    mechPlate(g, m.pri, 6.61, 2.13, 4.86, 0, 2.54, -.15, .86, .86);
    mechPlate(g, m.joint, 3.71, 1.88, 3.03, 0, 2.36, 1.71, .93, .96);
    mechGrille(g, m, 2.67, 1.14, 0, 2.44, 3.23, 6);
    for (const s of [-1, 1]) {
      mechPlate(g, m.pri, 2.61, 3.27, 4.49, s * 2.56, 3.71, -.47, .75, .77, -.27 * s, -.73);
      mechPlate(g, m.joint, 1.71, 2.12, 2.33, s * 2.69, 4.02, .93, .91, .53, 0, -.21);
      mechGrille(g, m, 1.47, 1.66, s * 2.62, 3.95, 1.79, 6, -.36, s * .16);
      mechPlate(g, m.pri, 1.07, 2.61, 2.13, s * 1.91, 2.11, 2.31, .85, .81, .07 * s, -.27);
      box(g, M.hazard, .78, .41, .09, s * 1.91, 1.57, 3.22, -.18);
      for (let j = 0; j < 2; j++) {
        const x = s * (1.86 + j * .77);
        cyl(g, m.joint, .35, .39, 2.01, x, 5.23, -1.85 + j * .88);
        cyl(g, m.blk, .46, .46, .27, x, 6.15, -1.85 + j * .88);
        cyl(g, MECH_BRASS, .43, .43, .16, x, 5.83, -1.85 + j * .88);
      }
      mechPipe(g, m.blk, .18, [s * 3.12, 2.1, .81], [s * 2.97, 1.4, 1.71], [s * 2.72, .99, 2.64], [s * 2, 1.37, 2.67]);
      mechPipe(g, m.acc, .137, [s * 1.58, 3.05, 2.59], [s * 1.58, 5.27, 2.29], [s * 1.41, 5.62, 1.88], [s * 1.31, 5.62, -.51], [s * 1.4, 4, -1.09]);
      box(g, M.white, .43, .22, .19, s * 1.93, 2.89, 3.05);
    }
    mechPlate(g, m.sec, 3.42, .55, 2.91, 0, 5.59, .74, .89, .87);
    mechMark(g, '24', .84, 0, 5.57, 2.23);
    box(g, M.hazard, 2.64, .32, .31, 0, 1.52, 3.19);
    return g;
  }
};
