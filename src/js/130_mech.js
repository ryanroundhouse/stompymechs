/* ============ MECH ============ */
/* All three owned machines and the model on the command deck carry the same enamel badge.
   Each drive has a different place for it on the fixed part of the waist. */
const MECH_BADGE = std({ map: ctex(256, 256, () => {}), roughness: .74, alphaTest: .5 });
function mechBadge(u, id) {
  const [y, z, size] = {
    rap: [.22, 1.37, .94], bip: [.09, 1.41, .9], hvy: [0, 1.85, 1.26], sup: [-.13, 2.25, 1.51], lgt: [.21, .94, .77],
    quad: [.01, 2.86, 1.07], hex: [.02, 4.69, .96], hov: [1.46, 2.9, .71], trk: [2.39, 3.47, .82],
  }[id], p = u.hip.parent;
  mechPlate(p, M.dark, size * 1.07, size * 1.06, .38, 0, y, z - .17, .94, 1);
  const geo = geoC.badge || (geoC.badge = new THREE.PlaneGeometry(1, 1));
  const badge = fin(p, new THREE.Mesh(geo, MECH_BADGE), 0, y, z + .035, 0, 0, 0);
  badge.scale.setScalar(size);
}
class Mech {
  constructor(cfg) {
    this.owned = YARD.bays.includes(cfg); this.cfg = { ...cfg }; this.root = new THREE.Group(); this.mats = makeMats(cfg.paint || 0);
    this.gait = { phase: 0, amt: 0, turn: 0, eff: 0, dt: 0, t: 0 }; this.twist = 0; this.pitch = 0; this.t = rand(10); this.onStep = null; this.run = 1; this.build();
  }
  /* Buffers, panel maps and insignia are shared. Tread maps and moving blade lights belong to a single part. */
  releaseParts() {
    for (const part of Object.values(this.slot)) if (part?.userData.disposables) for (const item of part.userData.disposables) item.dispose();
  }
  dispose() {
    this.root.removeFromParent(); this.releaseParts();
    for (const mt of Object.values(this.mats)) mt.dispose();
  }
  build() {
    if (this.slot) this.releaseParts();
    const c = this.cfg, m = this.mats, S = this.slot = {};
    applyPaint(m, c.paint);
    this.root.clear(); this.tick = [];
    S.legs = c.legs ? mechFit('legs', c.legs, m) : mechCradle(c); this.root.add(S.legs); this.legU = S.legs.userData; this.waist = this.legU.hip;
    if (this.owned && c.legs) mechBadge(this.legU, c.legs);
    S.torso = c.torso ? mechFit('torso', c.torso, m) : null; const a = S.torso && S.torso.userData, fit = (k, cat, side) => a && c[k] ? a[k].add(S[k] = mechFit(cat, c[k], m, side)) : S[k] = null;
    if (S.torso) this.waist.add(S.torso); fit('head', 'head'); fit('armL', 'arm', -1); fit('armR', 'arm', 1); fit('back', 'back');
    this.root.traverse(o => { if (o.userData.tick) this.tick.push(o); });
    this.legU.onStep = L => this.onStep && this.onStep(L);
    this.stats = mechStats(c);
    this.root.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(this.root), inv = this.root.matrixWorld.clone().invert(); if (b.isEmpty()) b.set(V3(-2.5, 0, -2.5), V3(2.5, 6, 2.5)); else b.applyMatrix4(inv);
    this.height = b.max.y; this.radius = Math.max(b.max.x, -b.min.x, 2.5); this.chestY = this.height * .62; this.off = false; this.gait.sag = 0; mechZones(this);
    this.update(0);
  }
  setPaint(i) { this.cfg.paint = i; applyPaint(this.mats, i); }
  slotBox(slot) {
    this.root.updateMatrixWorld(true); const o = this.slot[slot], b = new THREE.Box3(); if (o) b.setFromObject(o); if (!b.isEmpty()) return b;
    const t = this.slot.torso, p = ((t && t.userData[slot]) || this.waist).getWorldPosition(V3()); return b.set(p.clone().addScalar(-1), p.clone().addScalar(1));   /* an empty mount: a small box where the part will go */
  }
  setJets(on) { const f = this.slot.back && this.slot.back.userData.flames; if (f) for (const x of f) x.visible = on; }
  update(dt) {
    this.t += dt; const g = this.gait, u = this.legU; g.dt = dt; g.t = this.t;
    const mag = Math.min(1.6, Math.max(Math.abs(g.amt), Math.abs(g.turn) * .5)), e = Math.sqrt(mag);
    g.eff = g.amt < -.02 ? -e : e;
    if (u.stride && mag > .012) g.phase = (g.phase + dt * e * this.stats.speed * this.run * u.duty / (u.stride * (g.sk || 1) * (this.run > 1 ? 1.25 : 1))) % 1;
    u.anim(g);
    this.waist.rotation.y = this.twist;
    /* Let the shoulders settle on impact while the head and arm cradles keep a steadier line.
       Animate the neck mount, leaving the head's own broken pose and the crane's lift alone. */
    const walk = u.stride ? g.eff : 0, stride = Math.sin(g.phase * TAU) * walk;
    const idle = Math.max(0, 1 - mag * 2) * (1 - g.sag), breathe = Math.sin(this.t * 1.7) * idle;
    if (this.slot.torso) {
      const torso = this.slot.torso, neck = torso.userData.head;
      torso.rotation.x = breathe * .012 + .023 * walk * Math.sin(g.phase * TAU * 2 - .75);
      torso.rotation.z = .019 * stride - .032 * g.turn;
      neck.rotation.y = .117 * idle * Math.sin(this.t * .86) + .12 * g.turn;
      neck.rotation.x = -.61 * this.pitch - torso.rotation.x;
      neck.rotation.z = -torso.rotation.z;
    }
    for (const k of ['armL', 'armR']) {
      if (!this.slot[k]) continue;
      const a = this.slot[k].userData;
      a.recoil = damp(a.recoil, 0, 9, dt); a.fireT = Math.max(0, a.fireT - dt);
      a.pitch.rotation.x = -this.pitch - a.recoil * .05 + .013 * breathe + stride * a.side * (a.melee ? .12 : .023);
      a.pitch.position.z = -a.recoil * .35 + stride * a.side * .11;
    }
    for (const o of this.tick) o.userData.tick(dt, this.t, this);
  }
}

