/* ============ THE FRONTIER: FIELD RIGS, OBJECTIVES AND COMMANDERS ============ */
function frontLaunch(c) {
  P.front = null;
  if (!c || (c.story && STORY[c.story].first)) return;
  const p = c.front && frontPlan(c.front), held = p?.held || [], adapt = frontAdapt(c);
  const s = MS.v.front = { day: frontDay(), hits: {}, bounty: frontBounty(c), long: 0, close: 0, weapons: {}, duel: {}, drill: CO.front.drill, adapt, p, rig: CO.front.rig, ready: 0, until: 0, speed: 1, cool: 1, reload: 1, guard: 1 };
  if (c.story) return;   /* campaign races, duels and set pieces have their own rules */
  P.front = s;
  if (s.bounty) {
    setObj('factoryBonus', s.bounty.text + ' · ' + itemInfo(s.bounty.prize).name, 0, true);
    stTick(() => {
      if (MS.over) return false;
      if (!s.bounty.met(s)) return true;
      setObj('factoryBonus', 'Factory bounty · finish the job to claim', 1); return false;
    });
  }
  if (held.includes(0)) s.speed = 1.2;
  if (held.includes(1)) s.cool = 1.25;
  if (held.includes(2)) s.guard = .85;
  if (held.includes(3)) { P.sh += P.max * .2; P.shT = 5; }
  if (held.includes(4)) s.reload = .85;
  if (p) {
    s.guard *= 1 + .055 * (p.tier - 1);
    if (p.laws.includes(2)) s.guard *= 1.35;
    if (p.laws.includes(0)) {
      let t = 19, ring;
      stTick(() => {
        if (MS.over) return false;
        if (MS.t < t) return true;
        if (!ring?.visible) {
          if (!ring) ring = stRing(P.pos, 32, 0xff5326);
          else { ring.position.copy(P.pos); ring.position.y = heightAt(P.pos.x, P.pos.z) + .6; ring.visible = true; }
          msg('ION SURGE — CLEAR THE RED RING', 3.5); t += 4;
        } else {
          if (near(ring.position, 32)) stunEnt(PE, 2.8, 1);
          shockAt(ring.position, 2); ring.visible = false; t += 19;
        }
        return true;
      });
    }
    if (p.laws.includes(4)) {
      let wave = 0;
      stTick(() => {
        if (MS.over) return false;
        if (MS.t >= [35, 80][wave]) { hot1(spawn({ mech: 1, drone: 1, tier: 2 }, ...ringPt(P.pos, 160), 0, 25)); wave++; }
        return wave < 2;
      });
    }
    if (p.laws.includes(5)) {
      let t = 15;
      stTick(() => {
        if (MS.over) return false;
        if (MS.t >= t) { s.flux = s.last; t += 15; }
        return true;
      });
    }
  }
  /* Veteran clients pay for work in contested airspace. One fast, telegraphed
     interception on the open board, regardless of how long the contract lasts. */
  if (!p && c.diff === 5 && CO.done >= 10) {
    let warned = false;
    stTick(() => {
      if (MS.over) return false;
      if (!warned && MS.t >= 24) { warned = true; chatter(MS.ops, 'A fast patrol just turned back towards you. Watch your flanks.'); }
      if (MS.t < 34) return true;
      hot1(spawn({ drone: 2, tank: 1, tier: 2 }, ...ringPt(P.pos, 185), 0, 30));
      return false;
    });
  }
}
function frontUse() {
  const s = P.front;
  if (!s || !MS.on || MS.over || P.dead || s.rig < 0 || MS.t < s.ready) return;
  const k = s.rig, [name, , cd] = FRONT.rigs[k];
  if (k === 0) { s.until = MS.t + 7; P.fuel = 1; }
  if (k === 1 || k === 5) {
    const r = k === 1 ? 125 : 55;
    for (const e of [...FD.ents]) if (e.team === 1 && e.kind !== 'struct' && !e.dead && near(e.pos, r)) {
      stunEnt(e, k === 1 ? 4 : 1.3, 0); if (k === 5) damage(e, 120, null, 0);
    }
    shockAt(P.pos, r / 17);
  }
  if (k === 2) { P.heat = P.shut = 0; sfx.play('steam'); }
  if (k === 3) { zoneMend(); P.armor = Math.min(P.max, P.armor + P.max * .12); }
  if (k === 4) s.until = MS.t + 6;
  if (k === 6) s.until = MS.t + 9;
  if (k === 7) mkMech(...groundSpot(P.pos.x, P.pos.z, 18, 34), { ...PRESETS[1], paint: player.cfg.paint }, 0, { ai: 'follow', name: 'RESERVE', skill: 1.35, minor: true, drop: 38 });
  s.ready = cd ? MS.t + cd : Infinity; sfx.play('ok'); msg(name.toUpperCase() + ' ONLINE', 2);
}
function frontHud() {
  const s = P.front, out = [];
  if (s?.p && !MS.over) {
    const cls = player.stats.cls, stars = +(s.p.nodes[MS.c.target].role === cls) + +!s.p.r.classes.includes(cls) + +(P.armor >= P.max * .65);
    out.push(`TIER ${s.p.tier} · ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`);
  }
  if (s?.adapt) out.push(`${s.adapt} RESIST −${frontResist()}%`);
  if (s?.flux) out.push(s.flux + ' FLUX −35%');
  if (s && s.rig >= 0) {
    const t = s.until > MS.t ? 'ACTIVE ' + Math.ceil(s.until - MS.t) : s.ready === Infinity ? 'SPENT' : MS.t < s.ready ? Math.ceil(s.ready - MS.t) + 's' : 'READY';
    out.push(`[Q] ${FRONT.rigs[s.rig][0].toUpperCase()} · ${t}`);
  }
  $('frontHud').textContent = out.join('  /  ');
}
function frontDamage(e, d) {
  const s = P.front;
  if (!s || !MS.on || e.team !== 1 || !talMine(talBy)) return d;
  const fam = itemInfo(talBy).wclass;
  if (!fam) return d;
  const mobile = e.kind !== 'struct' && e.kind !== 'turret', range = P.pos.distanceTo(e.pos);
  if (mobile && fam === s.adapt) d *= 1 - frontResist() / 100;
  if (s.p) {
    if (mobile && s.p.laws.includes(1) && range > 135) d *= .6;
    if (s.p.laws.includes(2)) d *= 1.35;
    if (fam === s.flux) d *= .65;
    s.last = fam;
  }
  if (s.drill === 0) {
    if (e.frontFam && e.frontFam !== fam && MS.t - e.frontHit < 2) d *= 1.25;
    e.frontFam = fam; e.frontHit = MS.t;
  }
  if (s.drill === 1 && range > 165) d *= 1.22;
  if (s.drill === 2 && P.v > player.stats.speed * RUN * 1.06) s.cover = MS.t + 4;
  if (s.drill === 3 && range < 55) d *= 1.3;
  if (s.drill === 4 && P.heat > 65 && MS.t >= (s.pump || 0)) { s.ready -= 1; s.pump = MS.t + 1; }
  const credit = Math.min(d, Math.max(0, e.hp) + (e.sh || 0));
  if (range > 140) s.long += credit;
  if (range < 65) s.close += credit;
  s.hits[fam] = (s.hits[fam] || 0) + credit;
  s.weapons[talBy] = (s.weapons[talBy] || 0) + credit;
  if (e === s.commander) s.duel[talBy] = (s.duel[talBy] || 0) + credit;
  return d;
}
/* The contract generator owns the three clear landing pads, ship and weather.
   Here even a fast pilot can choose when and where to commit to a fight. */
async function frontMission(ms) {
  const { A, B, C, c } = ms, plan = ms.v.front.p, tier = Math.min(12, plan.tier), n = plan.nodes[c.target], job = n.site;
  const hard = tier >= 4, elite = tier >= 7;
  const opts = { skill: 1.12 + tier * .07, hpK: 1 + tier * .055 };
  const pack = (pt, spec, guard) => {
    const group = spawn({ tier: hard ? 2 : 1, ...spec }, pt.x, pt.z, 19, 44, 1, { ...opts, ai: guard ? 'guard' : 'hunt' });
    return guard ? group : hot1(group);
  };
  const pursuit = pt => pack(gpos(...ringPt(pt, 165)), { tank: 1, drone: hard ? 2 : 1, mech: elite ? 1 : 0 });
  const mark = (id, p, label, radius) => { nav(id, p, label); stBeacon(p); stRing(p, radius); };
  const ace = (p, i, name, scale) => {
    const e = mkMech(p.x, p.z, { ...PRESETS[i], paint: c.target === 3 ? FRONT.paint + plan.ace : ms.foePaint }, 1, { ...opts, name, hpK: opts.hpK * scale });
    e.alert = true; return e;
  };
  const step = () => after(.15);
  const status = e => Math.max(0, Math.ceil(e.hp / e.max * 100)) + '%';
  say(ms.ops, `${c.world.name}, ${c.target === 3 ? "planetary command" : c.site}. Operation ${c.op}. ${c.brief}`);
  if (c.target === 3) {
    const [name, id] = FRONT.aces[plan.ace], support = plan.left[0];
    const boss = ace(A, id, name, 2.1 + .11 * tier);
    ms.v.front.commander = boss;
    const rival = { ...mkChar(813 + plan.ace, 'PLANETARY COMMAND', '#ff7645'), name }; fieldWho(rival, boss);
    const again = CO.front.ace[plan.ace] && c.front === 'tour';
    if (again) boss.skill += .18;
    chatter(rival, (again ? 'Back for another round, Commander? ' : '') + FRONT.hail[plan.ace]);
    const relay = plan.ace === 5 ? mkStruct('comm', B.x, B.z, 1, { name: 'REPAIR RELAY' }) : null;
    if (relay) { nav('link', relay, 'REPAIRS', '#7fe7ff'); relay.onKill = () => unnav('link'); }
    if (support === 0) pack(A, { drone: hard ? 5 : 3 });
    if (support === 2) pack(A, { turret: 4, tank: 2 }, true);
    if (support === 3) boss.sh = (boss.sh || 0) + boss.max * .65;
    if (support === 4) ace(B, 10, 'SECOND', 1.15);
    if (support === 5) { ms.jam = true; const g = mkStruct('comm', C.x, C.z, 1, { name: 'JAMMER' }); nav('jam', g, 'JAMMER'); g.onKill = () => { ms.jam = false; unnav('jam'); }; }
    if (hard) pack(B, { mech: 1, tank: 1 });
    if (elite) pack(C, { drone: 2, mech: 1 });
    nav('ace', boss, name, '#ff653a');
    setObj('ace', () => `Defeat ${name} · ${status(boss)}${boss.sh > 0 ? ' + SHIELD' : ''}`);
    let phase = false, flank = false, pulse = 10, warned = false;
    stTick(dt => {
      if (ms.over || boss.dead) return false;
      if ((relay && !relay.dead) || support === 1) boss.hp = Math.min(boss.max, boss.hp + boss.max * .009 * dt);
      if (!flank && plan.ace === 1 && near(boss.pos, 225)) { flank = true; pursuit(P.pos); pursuit(P.pos); }
      if (plan.ace === 2 && near(boss.pos, 85)) P.heat += dt * 12;
      if (plan.ace === 3) {
        pulse -= dt;
        if (!warned && pulse < 3) { warned = true; msg('PULSE CHARGING — CLEAR 120 M', 2.9); }
        if (pulse <= 0) { if (near(boss.pos, 120)) stunEnt(PE, 2.5, 1); shockAt(boss.pos, 7); pulse = 13; warned = false; }
      }
      if (!phase && boss.hp < boss.max * .5) {
        phase = true;
        if (plan.ace === 0) boss.sh = (boss.sh || 0) + boss.max * .4;
        if (plan.ace === 4) boss.vk = 2;
        if (tier >= 2) pursuit(P.pos);
        chatter(rival, 'All remaining units. Close on my position.');
      }
      return true;
    });
    await until(() => boss.dead); unnav('ace'); setObj('ace', name + ' defeated', 1); return win(`${name} is down. ${c.world.name} is ours.`);
  }
  if (n.order) return frontSortie(ms, FRONT_SORTIES[n.order], { tier, hard, elite, pack, pursuit, ace, status });
  if (job === 0) {
    const stations = [A, B, C], limit = 142 - 3 * tier;
    stations.forEach((p, i) => { mark('u' + i, p, 'UPLINK ' + (i + 1), 36); pack(p, { turret: 1, tank: +hard }, true); });
    const seen = new Set();
    setObj('tag', () => `${seen.size}/3 uplinks · ${stClock(limit - ms.t)}${seen.size === 3 ? ' · reach the ship' : ''}`);
    while (ms.t < limit) {
      stations.forEach((p, i) => {
        if (seen.has(i) || !near(p, 36)) return;
        seen.add(i); unnav('u' + i); sfx.play('ok'); pursuit(p);
        if (seen.size === 3) nav('home', ms.LZ, 'DROPSHIP', '#8dff6a');
      });
      if (seen.size === 3 && near(ms.LZ, 38)) return win('Uplinks tagged. The fighters are grounded.');
      await step();
    }
    return lose('The uplinks finished broadcasting. We missed the window.');
  }
  if (job === 1) {
    const plants = [A, B].map((p, i) => {
      const e = mkStruct('gen', p.x, p.z, 1, { hpK: 1.6 + .1 * tier });
      nav('gen' + i, e, 'CORE ' + (i + 1)); e.onKill = () => unnav('gen' + i);
      pack(p, { turret: 1, mech: 1, tank: +hard }, true); return e;
    });
    let limit = 0;
    setObj('twin', () => 'Break both cores · ' + plants.map(status).join(' / ') + (limit ? ' · ' + stClock(limit - ms.t) : ''));
    await until(() => alive(plants) < 2); limit = ms.t + 24; msg('CASCADE STARTED — 24 SECONDS', 3);
    await until(() => !alive(plants) || ms.t >= limit);
    return alive(plants) ? lose('The surviving core isolated the fault.') : win('Both reactors went dark together.');
  }
  if (job === 2) {
    mark('hold', A, 'RELAY', 58); let t = 0, wave = 0;
    pack(A, { tank: 2, turret: 2 }, true);
    setObj('hold', () => `Upload in the ring · ${stClock(60 - t)}${near(A, 58) ? '' : ' · PAUSED'}`);
    await until(() => near(A, 58));
    stTick(dt => {
      if (ms.over || t >= 60) return false;
      if (near(A, 58)) t += dt;
      if (wave < 3 && t >= wave * 20) { pack(gpos(...ringPt(A, 158)), { mech: 1 + +(elite && wave === 2), drone: 1 + +hard, tank: wave++ % 2 }); }
      return true;
    });
    await until(() => t >= 60); return win('Upload complete. Their gun line answers to us.');
  }
  if (job === 3) {
    const cells = [B, C]; stRing(A, 38, 0x8dff6a); stBeacon(A, 0x8dff6a);
    cells.forEach((p, i) => { mark('cell' + i, p, 'BATTERY', 34); pack(p, { tank: 1, mech: +hard }, true); });
    for (let i = 0; i < 2; i++) {
      setObj('haul', 'Pick up a battery · ' + i + '/2 delivered');
      await until(() => cells.some(p => p && near(p, 34)));
      const j = cells.findIndex(p => p && near(p, 34)); cells[j] = null;
      unnav('cell0'); unnav('cell1'); nav('dock', A, 'RECEIVER', '#8dff6a'); P.carry = true; pursuit(P.pos);
      setObj('haul', 'Carrying a battery · deliver to the receiver');
      await until(() => near(A, 38)); P.carry = false; unnav('dock'); sfx.play('ok');
      if (!i) nav('cell' + (1 - j), cells[1 - j], 'BATTERY');
    }
    return win('Two batteries aboard. We have their shield bank.');
  }
  if (job === 4) {
    const pair = [ace(A, 9, 'TOOTH', 1.5), ace(B, 18, 'NAIL', 1.85)];
    pair.forEach((e, i) => { nav('hunt' + i, e, e.name); e.onKill = () => unnav('hunt' + i); });
    if (hard) pack(C, { drone: 3, tank: 1 });
    setObj('hunt', () => pair.map(e => e.name + ' ' + status(e)).join(' · '));
    await until(() => alive(pair) < 2);
    const survivor = pair.find(e => !e.dead);
    if (survivor) { survivor.vk = 1.8; survivor.skill *= 1.35; msg(survivor.name + ' IS OVERDRIVING', 3); }
    await until(() => !alive(pair)); return win('Both hunters accounted for.');
  }
  const hq = mkStruct('hq', A.x, A.z, 1); hq.inv = true; nav('hq', hq, 'SHIELDED HQ', '#ff653a');
  pack(A, { mech: 1, turret: 2, drone: +hard }, true);
  [B, C].forEach((p, i) => { mark('key' + i, p, 'BREACH', 40); pack(p, { tank: 1, turret: +hard }, true); });
  while (!hq.dead) {
    setObj('open', 'Hold either outer ring for 4 seconds');
    await until(() => near(B, 40) || near(C, 40));
    let upload = 0;
    setObj('open', () => 'Hold either outer ring · ' + stBar(upload * 25));
    stTick(dt => {
      if (ms.over) return false;
      if (near(B, 40) || near(C, 40)) upload = Math.min(4, upload + dt);
      return upload < 4;
    });
    await until(() => upload >= 4);
    hq.inv = false; nav('hq', hq, 'EXPOSED HQ', '#8dff6a');
    const end = ms.t + 55 - tier;
    setObj('open', () => `Destroy HQ · ${status(hq)} · ${stClock(end - ms.t)}`);
    await until(() => hq.dead || ms.t >= end);
    if (!hq.dead) { hq.inv = true; nav('hq', hq, 'SHIELDED HQ', '#ff653a'); pursuit(P.pos); }
  }
  return win('The command post is gone. Their network is ours.');
}
