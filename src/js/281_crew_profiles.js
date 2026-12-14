/* ============ PEOPLE: CAST AND PROPORTIONS ============ */
/* Facial landmarks are millimetres on the unscaled skull. Keep this stream separate from
   the radio portraits and outfit draws. A guest looks the same in every room. */
const crewWomen = new Set([11, 23, 51, 311, 347, 373, 7401, 7866, 9101, 9103, 9145, 9161, 9167, 9181,
  9301, 9401, 9423, 9441, 9451, 9453, 9461, 9473, 9483, 9491, 9493, 9503, 9511]);
const crewTraits = {
  /* Varga, Sato and Dutch */
  11: { fw: .99, fh: .99, jaw: 56, chin: 25, cheek: 75, eye: '#789c8c', lid: 1.02, slant: 3, arch: 6, gap: 31, nose: 82, bridge: 16, lip: 1.16, mouth: 24, age: .36, cut: 'bob', part: -1, streak: '#b57a42', flair: .83, stance: 1.04 },
  23: { fw: 1.04, fh: .95, jaw: 56, chin: 24, cheek: 78, gap: 34, lid: .82, slant: 5, span: 18, arch: 3, nose: 87, width: 1.12, bridge: 11, lip: 1.32, mouth: 25, eye: '#9c6037', cut: 'knot', part: 1, streak: '#442836', age: .12, flair: .84, stance: .77 },
  37: { fw: 1.04, fh: 1.01, jaw: 72, chin: 38, cheek: 78, gap: 32, lid: .76, slant: -2, arch: 3, nose: 79, width: 1.26, bridge: 20, mouth: 29, age: .69, cut: 'crest', beard: true, hair: '#936738', bulk: 1.13, flair: 1.21, stance: 1.25 },
  /* Rook and Anvil */
  51: { fw: .98, fh: .93, chin: 22, jaw: 53, cheek: 77, gap: 32, lid: 1.14, span: 18, slant: 2, nose: 88, width: .83, bridge: 13, mouth: 22, smirk: 1.6, eye: '#7290ac', freckles: true, cut: 'sweep', part: -1, age: .05, flair: 1.26, legs: 1.03 },
  67: { fw: 1.065, fh: .98, chin: 42, jaw: 73, cheek: 79, gap: 30, span: 14, lid: .75, arch: 1, slant: 2, width: 1.17, bridge: 17, mouth: 26, cut: 'flat', stubble: true, age: .45, flair: .58, stance: 1.29, legs: .97 },
  /* Brandt and the regulars at the Last Round */
  311: { fw: 1.04, cheek: 79, chin: 29, jaw: 65, cut: 'knot', streak: '#837d78', age: .9, arch: 6, gap: 32, nose: 78, bridge: 17, mouth: 27, smirk: .9, flair: 1.16 },
  331: { cheek: 79, jaw: 72, chin: 33, lid: .77, nose: 80, width: 1.34, cut: 'shaved', beard: true, age: .71, legs: .97 },
  347: { jaw: 54, nose: 82, width: 1.04, cut: 'bob', gap: 32, span: 18, slant: 4, lip: 1.33, arch: 7, age: .19, part: 1, smirk: 1.1 },
  359: { fw: .94, fh: 1.055, jaw: 60, chin: 30, gap: 29, nose: 77, bridge: 21, age: .63, cut: 'shaved', glasses: true },
  373: { fw: 1.06, fh: .96, chin: 30, jaw: 65, cheek: 80, cut: 'sweep', age: .4, arch: 5, lip: 1.21, freckles: true, smirk: 1.4, stance: 1.13 },
  389: { jaw: 72, cheek: 77, width: 1.31, chin: 38, cut: 'shaved', bulk: 1.24, age: .4, stubble: true, stance: 1.26 },
  /* Rival captains, Kenji and Pip */
  7401: { jaw: 59, cheek: 76, gap: 33, age: .5, slant: 4, cut: 'knot', arch: 4, stance: 1.14, flair: .71 },
  7866: { jaw: 62, chin: 29, age: .51, cut: 'crop', freckles: true, flair: 1.24, smirk: 1.8 },
  8587: { jaw: 67, chin: 34, nose: 78, bridge: 19, cut: 'sweep', smirk: 1.6, arch: 6, flair: 1.31 },
  9147: { fw: 1.035, cheek: 78, gap: 34, lid: .8, slant: 4, cut: 'crop', eye: '#9c6037', width: 1.1, age: .26 },
  9103: { jaw: 52, chin: 21, cheek: 77, lid: 1.12, age: 0, freckles: true, cut: 'knot' }
};
function crewProfile(L) {
  const seed = L.seed, child = seed === 9103, R = mulberry(1031 * seed + 75), between = (a, b) => lerp(a, b, R());
  const named = VOX_WHO[seed] || (seed >= 9101 && seed <= 9513);
  const f = L.given ? VOX_HIGH.test(L.given) : crewWomen.has(seed) || (!named && VOX_HIGH.test(mkChar(seed, '').first));
  const age = /#(b8b8b8|e8e8e8)/i.test(L.hair) ? between(.53, 1) : between(.07, .67);
  const cut = (f ? ['sweep', 'bob', 'crop', 'knot', 'knot'] : ['crop', 'sweep', 'flat', 'knot', 'shaved'])[L.st];
  const P = {
    f, child, age, cut, part: R() < .5 ? -1 : 1, beard: !f && L.beard, stubble: !f && R() < .43, freckles: R() < .22,
    jaw: f ? between(52, 64) : between(61, 73), chin: f ? between(21, 30) : between(29, 42),
    cheek: between(72, 79), angle: between(38, 49), point: between(-2, 4), hollow: f ? between(.15, 1.5) : between(1, 3.3),
    gap: between(29, 34), eyes: between(115, 123), span: between(14.5, 17) + (f ? 1 : 0),
    lid: between(.74, 1) + (f ? .11 : 0), slant: L.bt * 3 + (f ? 2 : 0), arch: f ? between(3, 7) : between(.6, 4),
    nose: f ? between(80, 88) : between(77, 84), width: between(.83, 1.19) + (f ? 0 : .09), bridge: f ? between(11, 17) : between(15, 21),
    mouth: between(21, 26) + (f ? 0 : 2), lip: f ? between(.96, 1.32) : between(.73, 1.04), smirk: between(-.9, .8),
    tilt: between(-.035, .035), brow: between(.84, 1.14), bulk: between(.91, 1.07), legs: between(.973, 1.027),
    stance: between(.89, 1.14), flair: between(.65, 1.19), breath: between(1.26, 1.83), ...crewTraits[seed]
  };
  P.lips = P.nose * .57 + between(6, 9);
  const B = P.frame = { ...BUILDS[L.build] }, big = L.build === 'heavy' || L.build === 'broad';
  B.sw *= between(.97, 1.04) * (f ? .96 : 1.055);
  B.ww *= between(.94, 1.05) * (f ? .94 : 1.02);
  B.hw *= between(.97, 1.04) * (f ? 1.08 : .99);
  B.hd *= f ? 1.07 : 1;
  B.bu = child || !f ? 0 : between(.017, .026);
  B.cd *= f ? .97 : 1.035;
  B.lk *= between(.96, 1.05);
  P.neck = (f ? .88 : 1.09) * (big ? 1.09 : 1);
  P.arm = B.lk * P.bulk * (f ? .93 : 1.07);
  P.thigh = B.lk * (f ? 1.04 : .98);
  /* Bring the wrist to the belt, then turn the palm around the hip. */
  const spread = clamp(.66 + (.076 - (B.sw - B.ww)) * 3, .59, .83);
  P.akimbo = [-.2, spread, 1.06, 1.78, -.75, .61];
  P.look = { ...L, fw: P.fw ?? L.fw, fh: P.fh ?? L.fh, beard: P.beard, glasses: P.glasses ?? L.glasses,
    hair: P.hair || L.hair, eye: P.eye || L.eye };
  return P;
}
