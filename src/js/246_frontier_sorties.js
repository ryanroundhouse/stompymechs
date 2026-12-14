/* ============ FRONTIER · SITE MISSIONS ============ */
/* Each row is one planet. Numbers keep the original contracts. A full circuit
   offers every job exactly once. Keep the draw independent of terrain, ace,
   weather and laws so a flight log needs only its edition and planet number. */
const FRONT_SLATE = [
  ['airlift', 'quench', 'quiet'], ['medevac', 'pack', 2],
  ['slipstream', 'siege', 'custody'], ['scrap', 3, 'sweep'],
  ['carrier', 'tail', 4], ['production', 'rescue', 'cipher'],
  [0, 'supply', 'convoy'], ['battery', 'decoys', 'turncoat'],
  ['drop', 'breach', 'manifest'], [1, 'gauntlet', 'blackout'],
  ['shadow', 'switch', 5], ['fuse', 'turf', 'ambush'],
];
const frontJob = n => FRONT_SORTIES[n.order] || FRONT.sites[n.site];
function frontOrders(mode, turn, nodes) {
  /* Both strides are coprime to twelve. Weekly maps are shared by everyone. */
  const root = mode === 'weekly' ? 1723 : CO.seed >>> 0;
  const row = FRONT_SLATE[(root + turn * (root & 1 ? 5 : 7)) % FRONT_SLATE.length];
  nodes.slice(0, 3).sort((a, b) => a.seed - b.seed).forEach((n, i) => {
    const k = row[i];
    if (typeof k === 'string') { n.order = k; n.site = FRONT_SORTIES[k].site; }
    else n.site = k;
  });
}

/* The crawler drives a straight line from B to C. Give it room for the
   whole hull. Foot races and runners only need a mech-wide gap. */
function frontLanes(c, points) {
  const route = FRONT_SORTIES[c.order]?.route;
  if (!route) return;
  const lanes = [], radius = route === 'BC' ? 26 : 14;
  for (let i = 1; i < route.length; i++) {
    const [x, z] = points[route[i - 1]], [u, v] = points[route[i]];
    const steps = Math.ceil(Math.hypot(x - u, z - v) / radius);
    for (let j = 1; j < steps; j++) lanes.push([lerp(x, u, j / steps), lerp(z, v, j / steps), radius]);
  }
  return lanes;
}

/* One field ticker per contract. Retire the physical lights together with
   the HUD and radar marks when the pilot changes stages. */
function frontSortie(ms, job, kit) {
  const { A, B, C, LZ } = ms, pads = [A, B, C], lights = new Map();
  const clear = id => {
    unnav(id);
    for (const m of lights.get(id) || []) m.visible = false;
    lights.delete(id);
  };
  const mark = (id, p, label, r = 36, friendly = false) => {
    clear(id);
    const col = friendly ? 0x8dff6a : 0xffb21a, pole = stBeacon(p, col);
    lights.set(id, [pole, pole.userData.beam, stRing(p, r, col)]);
    nav(id, p, label, friendly ? '#8dff6a' : '#ffb21a');
  };
  const track = (id, e, label = e.name) => nav(id, e, label, e.team === 0 ? '#8dff6a' : '#ff885c');
  const site = (p, sk, name, hpK = 1, team = 1) => mkStruct(sk, p.x, p.z, team, { name, hpK });
  const hud = fn => setObj('order', fn);
  const call = text => { sfx.play('ok'); msg(text, 3); };
  const raid = (e, spec) => {
    const party = kit.pack(gpos(...ringPt(e.pos, 130)), spec);
    for (const u of party) u.focus = e;
    return party;
  };
  const tick = job.run({ ...kit, ms, A, B, C, LZ, pads, clear, mark, track, site, hud, call, raid });
  stTick(dt => {
    if (!ms.on || ms.over) return false;
    tick(dt);
    if (ms.over) {
      /* Freeze the last readout before dropping cargo and clearing its speed penalty. */
      const order = ms.obj.find(o => o.id === 'order');
      if (order?.fn) setObj('order', order.fn(), order.st);
      P.carry = false;
    }
    return !ms.over;
  });
}

const FRONT_SORTIES = {
  /* SKYHOOK */
  airlift: {
    site: 0, type: 'garrison', tag: 'AIR BRIDGE',
    brief: 'Reach any tower to start the landings. Destroy each raiding party’s prism before it blacks out an approach light. Two lights must survive.',
    hint: 'Tracking fire and enough speed to switch towers',
    signal: 'Three cargo ships down safe. They brought the whole field hospital, right down to the blankets.',
    run({ pads, site, track, hud, pack, raid, hard, elite, status, call }) {
      const lights = pads.map((p, i) => {
        const e = site(p, 'comm', 'LIGHT ' + (i + 1), 2, 0);
        track('lamp' + i, e); return e;
      });
      const todo = lights.slice();
      let target, prism, t;
      hud(() => !target ? 'Reach a light · 65 m' : 'Lights ' + alive(lights) + '/3 · ' + target.name + ' · prism ' + status(prism) + ' · ' + stClock(t));
      return dt => {
        if (target && !target.dead && !prism.dead && (t -= dt) <= 0) killEnt(target, 1);
        if (alive(lights) < 2) return lose('The strip went dark. The relief pilots had to turn back.');
        if (!target && !pads.some(p => near(p, 65))) return;
        if (target && !target.dead && !prism.dead) return;
        if (!alive(todo)) {
          if (alive(lights) === 3) bonus('All approach lights intact', 18000);
          return win('The last relief flight is on the ground.');
        }
        todo.sort((a, b) => stDist(P.pos, a.pos) - stDist(P.pos, b.pos));
        target = todo.splice(todo.findIndex(e => !e.dead), 1)[0];
        t = hard ? 29 : 35;
        [prism] = pack(target.pos, { turret: 1, v: 'prism' });
        prism.focus = target; track('prism', prism, 'PRISM');
        call('PRISM DEPLOYED · ' + target.name);
        raid(target, { drone: 1 + hard + elite, tank: todo.length ? 0 : 1 });
      };
    },
  },
  slipstream: {
    site: 0, type: 'recon', tag: 'SLIPSTREAM', route: 'LBACL',
    brief: 'Fly the new supply route at ground level. Thread three gates in order and race home. Each gate buys 16 seconds. Take out the spotter for 15 more.',
    hint: 'Speed, sprint cooling and a quick shot',
    signal: 'The shuttles are flying your line. Our pilots have already given the last bend your name.',
    run({ B, A, C, LZ, site, track, pack, hud, tier, call }) {
      const route = [B, A, C, LZ], yaw = stAng(LZ, B);
      const scout = site(gpos(B.x + Math.cos(yaw) * 36, B.z - Math.sin(yaw) * 36), 'comm', 'SPOTTER', .65);
      track('scout', scout, 'SPOTTER +15');
      for (const p of [A, C]) pack(p, { turret: 1, tank: +(tier >= 5) }, true);
      let i = 0, t = 48 - tier, paid = false, gate;
      const next = () => {
        if (i === 3) return nav('gate', LZ, 'FINISH', '#8dff6a');
        const p = route[i];
        gate = stGate(p, stAng(route[i - 1] || LZ, p), 0xffb21a, 54);
        nav('gate', p, 'GATE ' + (i + 1));
      };
      next();
      hud(() => (i === 3 ? 'Sprint home' : 'Gate ' + (i + 1) + '/3') + ' · ' + stClock(t));
      return dt => {
        if (scout.dead && !paid) { paid = true; t += 15; call('SPOTTER DOWN · +15 s'); }
        if ((t -= dt) <= 0) return lose('The supply flight ran out of fuel waiting for the route.');
        if (!near(route[i], i === 3 ? 38 : 26)) return;
        if (i === 3) return win('Route clear. The supply shuttles are following your tracks.');
        gate.userData.beam.visible = false; gate.userData.lamp.emissiveIntensity = .2;
        i++; t += 16; call('GATE CLEAR · +16 s'); next();
      };
    },
  },
  shadow: {
    site: 0, type: 'recon', tag: 'UNDERBELLY',
    brief: 'Steal the cruiser’s flight codes. Spend 12 seconds under her within 90 m and below 45 heat, then break away to 190 m. We need that ship intact.',
    hint: 'Cool running and a shield for the approach',
    signal: 'We sent the fighter patrols a new heading. They’re halfway across the ocean by now.',
    run({ A, pack, hard, track, hud, call, pursuit }) {
      const ship = mkCapital('lev', A.x, A.z, 1, { name: 'LANTERN', alert: true });
      track('ship', ship); pack(A, { drone: 1 + hard }, true);
      let t = 0;
      hud(() => (t >= 12 ? 'Escape to 190 m' : 'Within 90 m · heat < 45 · ' + stBar(t / .12)) + ' · ' + Math.round(stDist(P.pos, ship.pos)) + ' m');
      return dt => {
        if (ship.dead) return lose('Lantern went down. Command has already changed the codes.');
        if (t >= 12) {
          if (!near(ship.pos, 190)) win('We broke contact with a clean copy of the flight codes.');
        } else if (near(ship.pos, 90) && P.heat < 45 && (t += dt) >= 12) {
          call('CODES COPIED · BREAK AWAY'); ship.flee = true; pursuit(P.pos);
        }
      };
    },
  },
  carrier: {
    site: 0, type: 'intercept', tag: 'SKY TOLL',
    brief: 'Bring down the carrier collecting a toll on every departure. Fight her directly or occupy the flak stations for five seconds each to get the port guns firing.',
    hint: 'Long range or a fast chassis to take the guns',
    signal: 'First freighter out paid the toll to the dockers’ relief fund. The next ten followed suit.',
    run({ A, B, C, hard, tier, track, pack, mark, clear, hud, status, call }) {
      const ship = mkCapital('hive', A.x, A.z, 1, { hpK: .65 + tier * .04, cap: hard ? 4 : 2, name: 'TITHE' });
      const guns = [B, C], charge = [0, 0];
      track('ship', ship);
      guns.forEach((p, i) => { mark('gun' + i, p, 'FLAK ' + (i + 1)); pack(p, { turret: 1, tank: +hard }, true); });
      let volley = 0;
      hud(() => 'Tithe ' + status(ship) + ' · Flak ' + charge.map(t => t >= 5 ? 'ON' : Math.floor(t * 20) + '%').join(' / '));
      return dt => {
        if (ship.dead) return win('Tithe is down. The departure lane is open.');
        const fire = (volley -= dt) <= 0;
        if (fire) volley = 2.5;
        guns.forEach((p, i) => {
          if (charge[i] < 5 && near(p, 36) && (charge[i] += dt) >= 5) {
            clear('gun' + i); mkTurret(p.x, p.z, 0, 'hydra').inv = true; call('FLAK ' + (i + 1) + ' ONLINE');
          }
          if (fire && charge[i] >= 5 && !ship.dead) {
            addBeam(p.clone().add(V3(0, 5, 0)), ship.pos.clone(), hot(0x8dff6a, 5), .85, .4);
            damage(ship, 105, ship.pos, 0);
          }
        });
      };
    },
  },
  drop: {
    site: 0, type: 'recovery', tag: 'DEAD DROP', route: 'BC',
    brief: 'Recover a flight recorder at the wreck. Get it aboard the outbound courier before she reaches the far terminal. She rolls when you pick up the box.',
    hint: 'Sprint to cut across the courier’s route',
    signal: 'Heard the recording. Those pilots stayed with the ship until every last passenger was in a pod.',
    run({ A, B, C, site, track, mark, clear, pack, hard, pursuit, hud, call }) {
      site(A, 'wreck', 'FLIGHT 8', 1, 2).inv = true;
      mark('box', A, 'RECORDER'); pack(A, { tank: 2, mech: +hard }, true);
      const e = stCrawler(B, [C], { halt: true, name: 'COURIER', speed: 10 });
      e.inv = true; track('courier', e);
      hud(() => e.halt ? 'Pick up the recorder' : 'Reach courier · 45 m · ' + Math.round(stDist(C, e.pos)) + ' m to terminal');
      return () => {
        if (e.halt && near(A, 36)) {
          P.carry = true; e.halt = false; clear('box'); pursuit(A); call('COURIER MOVING · INTERCEPT');
          nav('end', C, 'TERMINAL');
        }
        if (e.arrived) return lose('The doors sealed without the recorder.');
        if (!e.halt && near(e.pos, 45)) win('The recorder is aboard the courier.');
      };
    },
  },

  /* COLD FORGE */
  production: {
    site: 1, type: 'garrison', tag: 'NIGHT SHIFT',
    brief: 'Reach the mill to start the line. Keep it standing for three production runs. Each batch joins your side. Pick up spare steel for a one-time repair.',
    hint: 'Sustained fire to cover the first shift',
    signal: 'The night shift voted to keep the line running. Your name is chalked on the first chassis out the door.',
    run({ A, B, track, mark, clear, raid, hard, elite, hud, call, status }) {
      const mill = mkFactory(A.x, A.z, 0, { name: 'MILL', hpK: .38, first: 16, every: 17, stock: 3, cap: 6, tier: 1 });
      mill.pacify = true; track('mill', mill);
      let wave = -1, steel = true;
      hud(() => wave < 0 ? 'Start the line · 55 m' : 'Mill ' + status(mill) + ' · ' + mill.built + '/3 batches' + (steel ? ' · steel repairs 40%' : ''));
      return () => {
        if (mill.dead) return lose('The line went down before the last batch could deploy.');
        if (mill.built === 3) return win('All three shifts delivered. The port has its own defence force.');
        if (wave < 0) {
          if (!near(A, 55)) return;
          mill.pacify = false; mill.alert = true; mark('steel', B, 'SPARE STEEL', 36, true);
        }
        if (wave !== mill.built) {
          wave = mill.built; call('SHIFT ' + (wave + 1) + ' · CONTACTS');
          raid(mill, { mech: +(wave > 0) + elite, tank: 2, drone: +hard });
        }
        if (steel && near(B, 36)) {
          steel = false; clear('steel'); mill.hp = Math.min(mill.max, mill.hp + mill.max * .4); call('MILL PATCHED');
        }
      };
    },
  },
  quench: {
    site: 1, type: 'recon', tag: 'QUENCH',
    brief: 'Cool three runaway furnaces below 45 at the same time. Stand in a valve ring to vent it. Heat starts climbing at your first valve. At 100 the forge goes up.',
    hint: 'Fast legs to run the cooling circuit',
    signal: 'We caught the last ladle before it froze. There’s enough steel here to rebuild the bridge.',
    run({ pads, mark, site, pack, pursuit, hud, tier, call }) {
      const heat = [55, 55, 55], visited = new Set();
      pads.forEach((p, i) => {
        site(p, 'gen', 'FURNACE ' + (i + 1), 1, 2).inv = true;
        mark('valve' + i, p, 'VALVE ' + (i + 1)); pack(p, { tank: 1, turret: +(tier >= 4) }, true);
      });
      hud(() => 'Below 45 · ' + heat.map((h, i) => (i + 1) + ' [' + Math.floor(h) + ']').join('  '));
      return dt => {
        pads.forEach((p, i) => {
          if (near(p, 36)) {
            if (!visited.has(i)) { visited.add(i); if (visited.size === 2) pursuit(p); }
            if (heat[i] >= 45 && heat[i] - 28 * dt < 45) call('VALVE ' + (i + 1) + ' SAFE · KEEP VENTING TO ZERO');
            heat[i] = Math.max(0, heat[i] - 28 * dt);
          } else if (visited.size) heat[i] += dt * (.57 + tier * .012);
        });
        if (Math.max(...heat) >= 100) return lose('A furnace cracked. The crew abandoned the forge.');
        if (Math.max(...heat) < 45) win('All three furnaces are back inside tolerance.');
      };
    },
  },
  scrap: {
    site: 1, type: 'recovery', tag: 'BONE PICKER',
    brief: 'A Centipede swallowed the forge’s bearings. Break its segments and collect three cores from the debris. Leave the head running for extra pay.',
    hint: 'Accurate fire to separate the tail from the head',
    signal: 'The presses are turning. Someone kept a length of that tail to hang over the canteen.',
    run({ A, LZ, track, mark, clear, hud, hard, tier, pursuit }) {
      const worm = mkCentipede(A.x, A.z, 1, { n: hard ? 8 : 6, hpK: 1 + tier * .07, yaw: stAng(A, LZ) });
      worm.alert = true; track('head', worm, 'CENTIPEDE');
      const drops = new Map();
      let n = 0;
      worm.body.forEach((part, i) => {
        part.onKill = () => {
          const p = gpos(part.pos.x, part.pos.z), id = 'core' + i;
          mark(id, p, 'CORE', 18, true); drops.set(id, p);
        };
      });
      hud(() => 'Recover cores · ' + n + '/3 · ' + (worm.dead ? 'Head destroyed' : 'Live head +25,000'));
      return () => {
        for (const [id, p] of drops) if (near(p, 18)) {
          drops.delete(id); clear(id); sfx.play('ok');
          if (++n === 1) pursuit(P.pos);
          if (n === 3) {
            if (!worm.dead) bonus('Live specimen', 25000);
            return win('Three drive cores recovered from the Centipede.');
          }
        }
      };
    },
  },
  supply: {
    site: 1, type: 'assault', tag: 'FEED THE FIRE',
    brief: 'Shut down an assembly plant. Two depots feed it repairs and new patrols. Flatten the plant or take both depots and capture the idle line for a bonus.',
    hint: 'Burst damage or a long reach to cut the supply lines',
    signal: 'Their orders stopped at the shift change. Half the crew came over with their tools.',
    run({ A, B, C, track, site, hud, pack, tier, status, hard, mark }) {
      const plant = mkFactory(A.x, A.z, 1, { hpK: .8 + tier * .04, cap: 3, stock: 6, tier: hard ? 2 : 1 });
      const depots = [B, C].map((p, i) => {
        const e = site(p, 'depot', 'FEEDER ' + (i + 1), 1.2);
        track('feed' + i, e); pack(p, { turret: 1, tank: +hard }, true); return e;
      });
      track('plant', plant, 'ASSEMBLY'); plant.alert = true;
      let idle = false;
      hud(() => idle ? 'Take the idle line · 45 m' : 'Plant ' + status(plant) + ' · ' + alive(depots) + ' repair lines');
      return dt => {
        if (plant.dead) return win('The plant will never build another patrol.');
        if (alive(depots)) { plant.hp = Math.min(plant.max, plant.hp + dt * 13 * alive(depots)); return; }
        if (!idle) { idle = plant.pacify = true; mark('plant', A, 'CAPTURE', 45, true); }
        if (near(A, 45)) { bonus('Plant intact', 22000); win('The line is idle. Our engineers have the keys.'); }
      };
    },
  },
  fuse: {
    site: 1, type: 'strike', tag: 'LONG FUSE',
    brief: 'Hold the exhaust vent for eight seconds to start a meltdown. Get at least 140 m clear before the 18-second fuse burns down. Expect a cordon.',
    hint: 'Armour for the vent, sprint for the exit',
    signal: 'The blast opened a new skylight in the old works. For the first time in years we can see the stars.',
    run({ A, LZ, site, mark, clear, hud, pack, hard, elite, call }) {
      const core = site(A, 'gen', 'SMELTER', 1, 2);
      core.inv = true; mark('vent', A, 'VENT');
      pack(A, { mech: 1, turret: 1 + hard, tank: +elite }, true);
      let t = 0, fuse = 18;
      hud(() => t < 8 ? 'Arm vent · ' + stBar(t * 12.5) : 'Clear 140 m · ' + Math.floor(stDist(P.pos, A)) + ' m · ' + stClock(fuse));
      return dt => {
        if (t < 8) {
          if (near(A, 36) && (t += dt) >= 8) {
            clear('vent'); stRing(A, 140, 0xff4433); nav('blast', A, 'BLAST', '#ff4433'); nav('exit', LZ, 'WAY OUT', '#8dff6a');
            call('FUSE LIT · CLEAR THE RED RING'); pack(A, { tank: 2, drone: 1 + hard });
          }
        } else if ((fuse -= dt) <= 0) {
          core.inv = false; damage(core, core.max * 2, null, 0); stShow(A, 6, 24);
          if (near(A, 140)) return lose('You were caught inside the blast radius.');
          win('The smelter went up on cue. You beat the shock wave.');
        }
      };
    },
  },

  /* REDOUBT */
  convoy: {
    site: 2, type: 'escort', tag: 'LONG WALK', route: 'BC',
    brief: 'Guide a refugee crawler across the valley. Stay within 105 m to keep her moving. Clear the armoured roadblock at the halfway point or she’ll be pinned there.',
    hint: 'Midrange fire and a wingman to watch your back',
    signal: 'The crawler just came through the west gate. Kids on the roof waving your colours.',
    run({ B, C, track, hud, raid, hard, elite, status, call }) {
      const e = stCrawler(B, [C], { name: 'HOMESTEAD', hp: 1450, speed: 8, halt: true });
      track('home', e); nav('exit', C, 'WEST GATE');
      let wave = 0, block = [];
      hud(() => 'Homestead ' + status(e) + ' · ' + (alive(block) ? 'Clear roadblock · ' + alive(block) : e.halt ? 'Guide within 105 m' : Math.round(stDist(C, e.pos)) + ' m left'));
      return () => {
        if (e.dead) return lose('Homestead broke up short of the west gate.');
        if (e.arrived) return win('Homestead and her passengers made it through the pass.');
        e.halt = !near(e.pos, 105) || !!alive(block);
        if (!e.halt && wave < 3 && stDist(C, e.pos) <= stDist(B, C) * (1 - wave * .38)) {
          if (++wave === 2) {
            block = raid(e, { mech: 1 + elite, tank: 1 + hard });
            block.forEach((u, i) => track('block' + i, u, 'ROADBLOCK'));
            call('ROADBLOCK · CLEAR THE PASS');
          } else {
            raid(e, { tank: 1 + hard, mech: +elite, drone: 1 });
            call('AMBUSH · PROTECT HOMESTEAD');
          }
        }
      };
    },
  },
  breach: {
    site: 2, type: 'intercept', tag: 'GATECRASHERS', route: 'BAC',
    brief: 'Report to the gate. Intercept three runners before they reach its red perimeter. One can slip through. Two will break the lock.',
    hint: 'Cripple legs to buy time for the next runner',
    signal: 'The hinges are bent but the lock held. The night watch asked us to send their thanks.',
    run({ A, B, C, mark, pack, ace, track, clear, hard, elite, hud, call }) {
      mark('gate', A, 'GATE', 48);
      const runners = [], entries = [B, C, B];
      let t = 0, through = 0;
      hud(() => runners.length ? 'Runners stopped ' + runners.filter(e => e.dead && !e.out).length + '/3 · breaches ' + through + '/2' : 'Report to the gate · 48 m');
      return dt => {
        if (!runners.length && !near(A, 48)) return;
        if (!runners.length) { clear('gate'); nav('door', A, 'GATE'); stRing(A, 48, 0xff4433); }
        t += dt;
        const i = runners.length;
        if (i < 3 && t >= i * 19) {
          const p = entries[i], e = ace(p, [1, 3, 7][i], 'RUNNER ' + (i + 1), .83);
          Object.assign(e, { ai: 'goto', dest: A, vk: .74 }); runners.push(e);
          track('r' + i, e); call(e.name + ' INBOUND');
          pack(p, { tank: 1, drone: +hard, mech: +elite });
        }
        runners.forEach((e, i) => {
          if (e.dead || e.out || stDist(e.pos, A) > 48) return;
          through++; clear('r' + i); e.out = e.inv = e.pacify = true; leave([e]); msg('GATE BREACHED', 3);
        });
        if (through >= 2) return lose('Two runners got through. The lock has failed.');
        if (runners.length === 3 && runners.every(e => e.dead || e.out)) {
          if (!through) bonus('Clean interception', 18000);
          win('The gate held against all three pushes.');
        }
      };
    },
  },
  siege: {
    site: 2, type: 'strike', tag: 'RAIN MAKERS',
    brief: 'Two batteries are shelling a field hospital. Silence both before the roof gives way. Every battery you knock out halves the incoming fire.',
    hint: 'Long range or fast closing speed',
    signal: 'It went so quiet in surgery they could hear the old wall clock tick again.',
    run({ A, B, C, site, pack, hard, tier, track, hud, status }) {
      const ward = site(A, 'hab', 'WARD', 3.4, 0);
      const guns = [B, C].map((p, i) => {
        const e = site(p, 'arty', 'BATTERY ' + (i + 1), 1.6 + tier * .08);
        pack(p, { turret: 1, tank: +hard }, true); track('gun' + i, e); return e;
      });
      track('ward', ward);
      let t = 10;
      hud(() => 'Ward ' + status(ward) + ' · ' + alive(guns) + ' firing · volley ' + stClock(t));
      return dt => {
        if (ward.dead) return lose('The hospital roof collapsed under the barrage.');
        if (!alive(guns)) return win('Both batteries are silent. The hospital is standing.');
        if ((t -= dt) <= 0) {
          t = 8;
          guns.forEach((e, i) => { if (!e.dead) shell(A.x + (i ? 3 : -3), A.z, 100, 24, 2 + i); });
        }
      };
    },
  },
  rescue: {
    site: 2, type: 'escort', tag: 'SECOND WIND',
    brief: 'Restart a stranded pilot by staying within 40 m for six seconds. Take down the recovery squad together. Bring the pilot home alive.',
    hint: 'A durable chassis to draw fire off your partner',
    signal: 'Kite’s back on the duty board. She put herself down for your next watch.',
    run({ A, B, C, track, raid, pack, hard, elite, hud, call, status, ms }) {
      const kite = mkMech(A.x, A.z, { ...PRESETS[7], paint: ms.allyPaint }, 0, { name: 'KITE', ai: 'hold', hpK: 1.6, minor: true });
      kite.pacify = kite.inv = true; track('kite', kite);
      const guards = [B, C].flatMap(p => pack(p, { tank: 1, drone: +hard }, true));
      let t = 0, hunters;
      hud(() => hunters ? 'Kite ' + status(kite) + ' · ' + alive(hunters) + ' pursuers' : 'Restart Kite · 40 m · ' + stBar(t / .06));
      return dt => {
        if (kite.dead) return lose('Kite’s distress beacon has gone silent.');
        if (!hunters) {
          if (near(kite.pos, 40) && (t += dt) >= 6) {
            kite.pacify = kite.inv = false; kite.ai = 'follow';
            hunters = raid(kite, { mech: 1 + elite, tank: 1 + hard });
            hunters.forEach((e, i) => track('h' + i, e, 'PURSUER'));
            call('KITE ONLINE · CLEAR THE PURSUERS');
          }
        } else if (!alive(hunters)) {
          if (!alive(guards)) bonus('Outer patrol cleared', 12000);
          win('Kite has a clear run home.');
        }
      };
    },
  },
  turf: {
    site: 2, type: 'garrison', tag: 'TWO FLAGS',
    brief: 'Take both hill forts. Seven seconds in a ring flies our flag. Raiders can retake an unattended fort in twelve seconds. Keep both flags up together.',
    hint: 'Mobile firepower for a quick counterattack',
    signal: 'You can see those two flags from every street in town. Our neighbours are hanging theirs out too.',
    run({ B, C, mark, pack, hard, elite, hud, call, track }) {
      const hills = [B, C], flags = [0, 0], colours = ['WEST', 'EAST'];
      hills.forEach((p, i) => { mark('hill' + i, p, colours[i], 50); pack(p, { turret: 1, tank: +hard }, true); });
      let counter = false;
      hud(() => flags.map((f, i) => colours[i] + ' ' + Math.floor(f * 100) + '%').join(' · '));
      return dt => {
        hills.forEach((p, i) => {
          const id = 'hill' + i, before = flags[i];
          if (near(p, 50)) flags[i] = Math.min(1, before + dt / 7);
          else if (before && FD.ents.some(e => e.team === 1 && (e.mech || e.kind === 'tank') && stDist(p, e.pos) < 50)) {
            flags[i] = Math.max(0, before - dt / 12);
          }
          if (before === 1 && flags[i] < 1) { mark(id, p, 'LOSING ' + colours[i], 50); msg(colours[i] + ' UNDER ATTACK', 3); }
          if (flags[i] < 1 || before === 1) return;
          mark(id, p, colours[i] + ' HELD', 50, true); call(colours[i] + ' TAKEN');
          if (counter) return;
          counter = true;
          const units = pack(hills[1 - i], { mech: 1 + elite });
          units.forEach((e, j) => { e.ai = 'goto'; e.dest = p; track('raider' + j, e, 'RAIDER'); });
        });
        if (flags.every(f => f === 1)) win('Both hill forts are flying our colours.');
      };
    },
  },

  /* SWITCHYARD */
  medevac: {
    site: 3, type: 'recovery', tag: 'LAST LIFT',
    brief: 'Get at least two stranded crews to the dropship in one lift. The 95-second medical window starts at the first pickup. Bring all three for extra pay.',
    hint: 'Fast legs and armour for a loaded return',
    signal: 'The first thing they asked for after landing was the dispatch roster. They want the next run.',
    run({ pads, LZ, site, mark, clear, pack, hard, pursuit, hud, call }) {
      const aboard = new Set();
      let t = 95;
      pads.forEach((p, i) => {
        site(p, 'wreck', 'POD ' + (i + 1), 1, 2).inv = true;
        mark('pod' + i, p, 'CREW ' + (i + 1), 32, true);
        pack(p, { tank: 1, turret: +hard }, true);
      });
      hud(() => 'Crews ' + aboard.size + '/3 · ' + (aboard.size ? stClock(t) : 'Pick up two') + (aboard.size >= 2 ? ' · Extract or save all' : ''));
      return dt => {
        if (aboard.size && (t -= dt) <= 0) return lose('The medical flight had to leave without the crews.');
        pads.forEach((p, i) => {
          if (aboard.has(i) || !near(p, 32)) return;
          aboard.add(i); clear('pod' + i); P.carry = true; call('CREW ABOARD · ' + aboard.size + '/3');
          if (aboard.size === 2) nav('out', LZ, 'EXTRACT', '#8dff6a');
          else pursuit(p);
        });
        if (aboard.size >= 2 && near(LZ, 38)) {
          if (aboard.size === 3) bonus('No crew left behind', 30000);
          win(aboard.size + ' crews are safe aboard the medical flight.');
        }
      };
    },
  },
  tail: {
    site: 3, type: 'recon', tag: 'LOOSE TAIL', route: 'BC',
    brief: 'Copy 22 seconds of a smuggler’s transmissions before the terminal. Approach to 180 m to start the run. Stay 50–135 m away. Five seconds too close burns your cover.',
    hint: 'Responsive steering and quiet cooling',
    signal: 'We have their timetable. The next shipment of stolen cells goes straight back to the grid.',
    run({ B, C, track, pack, hard, hud, call }) {
      const e = stCrawler(B, [C], { name: 'SMUGGLER', halt: true, speed: 8 });
      e.team = 2; e.inv = true; track('tail', e); nav('end', C, 'TERMINAL');
      pack(C, { drone: 1 + hard, tank: 1 }, true);
      let t = 0, risk = 0;
      hud(() => e.halt ? 'Close within 180 m' : '50–135 m · ' + Math.round(stDist(e.pos, P.pos)) + ' m · copy ' + Math.floor(t) + '/22 s · alarm ' + Math.floor(risk * 20) + '%');
      return dt => {
        if (e.halt && near(e.pos, 180)) { e.halt = false; call('ROLLING · KEEP 50–135 m AWAY'); }
        if (e.arrived) return lose('The smuggler went dark inside the terminal.');
        risk = Math.max(0, risk + (near(e.pos, 50) ? dt : -dt * .6));
        if (risk >= 5) return lose('They spotted the tail and changed channels.');
        if (!near(e.pos, 50) && near(e.pos, 135) && (t += dt) >= 22) win('The whole smuggling schedule is on tape.');
      };
    },
  },
  switch: {
    site: 3, type: 'intercept', tag: 'SIDETRACK', route: 'BC',
    brief: 'Stop an armoured freight crawler before the terminal. Destroy it or seize the points for eight seconds to divert the cargo intact. It rolls 12 seconds after drop.',
    hint: 'Rush the switch or bring heavy firepower',
    signal: 'Their last freight run never made the depot. The patrols are already rationing power.',
    run({ A, B, C, track, mark, pack, hard, tier, hud, status }) {
      const e = stCrawler(B, [C], { name: 'FREIGHT', hp: 800 + 55 * tier, halt: true, speed: 9 });
      e.team = 1; track('load', e); mark('points', A, 'POINTS'); nav('end', C, 'TERMINAL');
      pack(A, { turret: 2, mech: +hard }, true); pack(B, { tank: 2 }, true);
      let t = 0, wait = 12;
      hud(() => 'Freight ' + status(e) + ' · ' + (e.halt ? 'rolls ' + stClock(wait) : Math.round(stDist(e.pos, C)) + ' m left') + ' · points ' + stBar(t * 12.5));
      return dt => {
        if (e.dead) return win('The freight train is off the line.');
        if (e.arrived) return lose('The freight crawler made the terminal.');
        if ((wait -= dt) <= 0) e.halt = false;
        if (near(A, 36) && (t += dt) >= 8) {
          setTeam([e], 0); e.route([A]); e.halt = false;
          bonus('Freight diverted intact', 25000); win('The points have switched. The cargo is ours.');
        }
      };
    },
  },
  battery: {
    site: 3, type: 'recovery', tag: 'HOT FREIGHT',
    brief: 'Carry a damaged cell to the substation. Above 65 heat its casing burns through in ten seconds. Cool running stops the damage. The coolant dock can restore it.',
    hint: 'Efficient cooling and low heat weapons',
    signal: 'That one cell got the pumps turning. Water just reached the upper floors of the tenements.',
    run({ A, B, C, mark, clear, hud, pack, pursuit, hard, call }) {
      mark('cell', B, 'CELL'); pack(B, { tank: 2, turret: +hard }, true);
      pack(C, { turret: 2, mech: +hard }, true);
      let integrity = 100, dock = true;
      hud(() => !P.carry ? 'Pick up the damaged cell' : 'Casing ' + Math.ceil(integrity) + '% · ' + (P.heat > 65 ? 'OVERHEATING' : 'Keep heat ≤ 65'));
      return dt => {
        if (!P.carry) {
          if (!near(B, 36)) return;
          P.carry = true; clear('cell'); pursuit(B); call('CELL LOADED · WATCH HEAT');
          mark('out', C, 'SUBSTATION', 36, true); mark('cool', A, 'COOLANT', 36, true);
        }
        if (dock && near(A, 36)) {
          dock = false; clear('cool'); P.heat = 0; integrity = 100; call('CASING RESTORED');
        }
        if (P.heat > 65 && (integrity -= 10 * dt) <= 0) return lose('The cell cooked off inside the cargo cradle.');
        if (near(C, 36)) {
          if (integrity === 100 && dock) bonus('Cold delivery', 18000);
          win('The substation is drawing power.');
        }
      };
    },
  },
  manifest: {
    site: 3, type: 'recovery', tag: 'FALSE BOTTOM',
    brief: 'One of two vaults holds the payroll. Read the manifest at the customs office or take your chances. A false vault calls guards. Get the pay back to the ship.',
    hint: 'Mobility or enough firepower to risk an ambush',
    signal: 'The dock crews got their back pay. There’s a queue outside the bakery for the first time in months.',
    run({ ms, A, B, C, LZ, mark, clear, hud, pack, pursuit, hard, call }) {
      const vaults = [B, C], real = ms.c.seed % 2;
      mark('office', A, 'CUSTOMS'); pack(A, { turret: 1, tank: +hard }, true);
      vaults.forEach((p, i) => { mark('vault' + i, p, 'VAULT ' + (i + 1)); pack(p, { tank: 1 }, true); });
      let known = false;
      hud(() => P.carry ? 'Return the payroll to the ship' : known ? 'Open vault ' + (real + 1) : 'Read customs records or risk a vault');
      return () => {
        if (P.carry) {
          if (near(LZ, 38)) win('The crews have their pay back.');
          return;
        }
        if (!known && (near(A, 36) || near(vaults[1 - real], 36))) {
          known = true; clear('office'); clear('vault' + (1 - real));
          if (!near(A, 36)) { pack(P.pos, { mech: 1, drone: 1 + hard }); msg('DECOY · GUARDS DEPLOYED', 3); }
          else call('MANIFEST · VAULT ' + (real + 1));
        }
        if (near(vaults[real], 36)) {
          P.carry = true; clear('office'); clear('vault0'); clear('vault1'); pursuit(P.pos);
          nav('out', LZ, 'PAYROLL', '#8dff6a'); call('PAYROLL ABOARD · EXTRACT');
        }
      };
    },
  },

  /* WOLF DEN */
  custody: {
    site: 4, type: 'headhunt', tag: 'WANTED ALIVE',
    brief: 'Get Ransom’s ledger. Below 35% hull he’ll surrender for a live bounty. If his mech goes up, recover the ledger from the wreck before the cleanup team.',
    hint: 'Controlled bursts for a live capture',
    signal: 'The names in that ledger match the crews who vanished this winter. Now we know where to look.',
    run({ A, ace, hud, status, track, pack, hard, mark, pursuit, call }) {
      const e = ace(A, 11, 'RANSOM', 1.6);
      track('man', e); pack(A, { tank: 1 + hard }, true);
      let salvage = false, t = 35;
      hud(() => salvage ? 'Recover ledger · ' + stClock(t) : 'Ransom ' + status(e) + ' · surrender below 35%');
      return dt => {
        if (!e.dead && e.hp < e.max * .35) {
          e.inv = e.pacify = true; e.ai = 'hold'; setTeam([e], 2);
          bonus('Ransom in custody', 30000); return win('Ransom surrendered the ledger with his machine.');
        }
        if (!e.dead) return;
        if (!salvage) {
          salvage = true; mark('book', e.pos, 'LEDGER'); pursuit(e.pos); call('RECOVER THE LEDGER · 35 s');
        }
        if (near(e.pos, 36)) return win('We recovered the ledger from Ransom’s wreck.');
        if ((t -= dt) <= 0) lose('The cleanup crew wiped the ledger.');
      };
    },
  },
  decoys: {
    site: 4, type: 'headhunt', tag: 'TRIPLICATE',
    brief: 'Three identical suits carry one command transponder. Reach the reader to identify the real officer, or hunt them on sight. Spare both doubles for a bonus.',
    hint: 'A fast chassis can avoid fighting the doubles',
    signal: 'All three suits used the same call sign. We can finally tell the families which one gave the orders.',
    run({ ms, pads, mark, clear, track, hud, ace, call }) {
      const suits = pads.map(p => ace(p, 6, 'ECHO', .94)), real = suits[ms.c.seed % 3];
      mark('reader', pads[0], 'READER', 50);
      suits.forEach((e, i) => track('echo' + i, e, 'ECHO ' + (i + 1)));
      let found = false;
      hud(() => found ? 'Eliminate the marked officer' : 'Identify command · ' + alive(suits) + ' echoes');
      return () => {
        if (real.dead) {
          if (alive(suits) === 2) bonus('Both doubles spared', 22000);
          return win('The command transponder is offline.');
        }
        if (!found && near(pads[0], 50)) {
          found = true; clear('reader'); suits.forEach((_, i) => clear('echo' + i));
          track('officer', real, 'COMMAND'); call('OFFICER IDENTIFIED');
        }
      };
    },
  },
  pack: {
    site: 4, type: 'headhunt', tag: 'MUSICAL CHAIRS',
    brief: 'A pack of three shares two shields. Only the marked hunter can take damage. The gap moves every 12 seconds. Bring all three down.',
    hint: 'Quick aim changes and burst damage',
    signal: 'The pack’s shield handoff is on every training screen at the academy. Our cadets spotted the gap too.',
    run({ pads, ace, track, hud, status, call }) {
      const pack = pads.map((p, i) => ace(p, [1, 5, 8][i], ['FANG', 'CLAW', 'HOWL'][i], .8));
      let t, open;
      const rotate = () => {
        const left = pack.filter(e => !e.dead);
        open = left[(left.indexOf(open) + 1) % left.length]; t = 12;
        for (const e of left) e.inv = e !== open;
        track('gap', open, 'EXPOSED · ' + open.name); call('EXPOSED · ' + open.name);
      };
      rotate();
      hud(() => alive(pack) + ' left · ' + open.name + ' ' + status(open) + (alive(pack) > 1 ? ' · ' + stClock(t) : ''));
      return dt => {
        if (!alive(pack)) return win('The last pack shield has collapsed.');
        if (open.dead || (alive(pack) > 1 && (t -= dt) <= 0)) rotate();
      };
    },
  },
  gauntlet: {
    site: 4, type: 'headhunt', tag: 'HOUSE RULES',
    brief: 'Beat three challengers in succession. Hold a corner for three seconds between rounds. Green repairs 30%, gold starts the next fight. Skip both repairs for a purse.',
    hint: 'A versatile build for three weight classes',
    signal: 'They took the house banner down. Every pilot in the cheap seats stayed to watch.',
    run({ A, B, C, ace, track, mark, clear, hud, status }) {
      let round = 0, clean = true, rival, hold = 0;
      const start = () => {
        rival = ace(A, [2, 9, 17][round], ['SPUR', 'TONGS', 'ANVIL'][round], 1 + round * .1);
        track('duel', rival); round++;
      };
      start();
      hud(() => rival ? 'Round ' + round + '/3 · ' + rival.name + ' ' + status(rival) :
        hold ? (near(B, 36) ? 'Repair' : 'Fight') + ' · ' + stClock(3 - hold) : 'Hold a corner · repair or fight');
      return dt => {
        if (rival) {
          if (!rival.dead) return;
          if (round === 3) {
            if (clean) bonus('Undefeated without repairs', 35000);
            return win('Three challengers down. You own the house.');
          }
          rival = null; hold = 0; mark('pit', B, 'REPAIR', 36, true); mark('fight', C, 'FIGHT');
          return;
        }
        hold = near(B, 36) || near(C, 36) ? hold + dt : 0;
        if (hold < 3) return;
        if (near(B, 36)) { clean = false; stMend(.3, 'CORNER REPAIRS'); }
        clear('pit'); clear('fight'); start();
      };
    },
  },
  ambush: {
    site: 4, type: 'headhunt', tag: 'CLOSE COMPANY',
    brief: 'Lark’s cloak defeats incoming fire. Get within 65 m to jam it. Eight seconds after you break contact the cloak comes back. Finish the hunt.',
    hint: 'Close-range punch and a quick turn',
    signal: 'The scouts have stopped seeing ghosts on the ridge. They sent us a strip of Lark’s cloak.',
    run({ A, B, ace, pack, elite, track, hud, status, call }) {
      const e = ace(A, 10, 'LARK', 1.65);
      e.inv = true; e.rng = 45; track('lark', e, 'CLOAKED');
      pack(B, { drone: 1 + elite });
      let t = 0;
      hud(() => 'Lark ' + status(e) + ' · ' + (e.inv ? 'Jam within 65 m' : 'Exposed ' + stClock(t)) + ' · ' + Math.round(stDist(P.pos, e.pos)) + ' m');
      return dt => {
        if (e.dead) return win('Lark is down. The ridge is clear.');
        t = near(e.pos, 65) ? 8 : Math.max(0, t - dt);
        if (e.inv !== (t === 0)) {
          e.inv = t === 0; track('lark', e, e.inv ? 'CLOAKED' : 'LARK'); call(e.inv ? 'CLOAK RESTORED' : 'LARK EXPOSED');
        }
      };
    },
  },

  /* GLASSHOUSE */
  quiet: {
    site: 5, type: 'recon', tag: 'OPEN MIC',
    brief: 'Record eight uninterrupted seconds at each listening post. Firing or leaving the ring resets that recording. Clear the guards first or let your wingman cover you.',
    hint: 'A shield and a wingman to cover radio silence',
    signal: 'Our translators picked out the prison roll call under the static. We’re calling the families now.',
    run({ ms, B, C, mark, clear, hud, pack, hard, pursuit, call }) {
      const posts = [B, C], trig = stTrig(), tapes = [0, 0];
      posts.forEach((p, i) => { mark('mic' + i, p, 'POST ' + (i + 1), 44); pack(p, { tank: 1, turret: 1 + hard }, true); });
      hud(() => 'Hold fire · ' + tapes.map(t => t >= 8 ? 'SAVED' : Math.floor(t) + '/8 s').join(' · '));
      return dt => {
        posts.forEach((p, i) => {
          if (tapes[i] >= 8) return;
          if (!near(p, 44) || ms.t - trig.t < .5) {
            if (tapes[i] > .7) msg('SIGNAL LOST · RECORD AGAIN', 2);
            tapes[i] = 0;
          } else if ((tapes[i] += dt) >= 8) { clear('mic' + i); call('RECORDING SAVED'); if (Math.min(...tapes) < 8) pursuit(p); }
        });
        if (Math.min(...tapes) >= 8) win('We have both sides of the conversation.');
      };
    },
  },
  sweep: {
    site: 5, type: 'recovery', tag: 'RED LIGHT', route: 'LA',
    brief: 'Steal a codebook and get back to the ship. Radar sweeps every 12 seconds. Slow below 3 m/s and stay grounded at the pulse. Three detections seal the port.',
    hint: 'Good brakes and armour for the stops',
    signal: 'Those codes opened the floodgates. A whole flotilla came through in the dark.',
    run({ A, LZ, mark, clear, hud, pack, hard, pursuit, call }) {
      mark('book', A, 'CODEBOOK'); pack(A, { tank: 1 + hard, turret: 1 }, true);
      let t = 12, strikes = 0;
      const moving = () => Math.abs(P.v) >= 3 || P.air;
      hud(() => (P.carry ? 'Extract' : 'Steal book') + ' · sweep ' + stClock(t) + (moving() ? ' · MOVING' : ' · SAFE') + ' · alarms ' + strikes + '/3');
      return dt => {
        if (t > 3 && t - dt <= 3) msg('RADAR IN 3 · BRAKE', 2.8);
        if ((t -= dt) <= 0) {
          t += 12; shockAt(P.pos, 1);
          if (moving()) {
            if (++strikes === 3) return lose('Radar confirmed your position. The port is sealed.');
            msg('DETECTED · ' + strikes + '/3', 3); pursuit(P.pos);
          } else call('SWEEP CLEAR');
        }
        if (!P.carry && near(A, 36)) {
          P.carry = true; clear('book'); nav('out', LZ, 'EXTRACT', '#8dff6a'); call('BOOK ABOARD · RETURN TO SHIP');
        }
        if (P.carry && near(LZ, 38)) {
          if (!strikes) bonus('Unseen', 20000);
          win('The stolen codebook is back aboard.');
        }
      };
    },
  },
  cipher: {
    site: 5, type: 'recon', tag: 'COMBINATION', route: 'ABCA',
    brief: 'Open a four-digit lock by stepping into the numbered rings in the displayed order. A wrong step erases the last digit. Beat the trace that starts at your first ring.',
    hint: 'Sprint cooling for the return leg',
    signal: 'The vault was full of property deeds. Half the old quarter just got their homes back.',
    run({ ms, pads, mark, hud, pack, tier, call }) {
      const start = ms.c.seed % 3, side = ms.c.seed % 2 ? 1 : 2;
      const code = [start, (start + side) % 3, (start + 2 * side) % 3, start];
      let n = 0, last = -1, t = 103 - tier * 2, running = false;
      pads.forEach((p, i) => { mark('pin' + i, p, 'KEY ' + (i + 1)); pack(p, { turret: 1, drone: +(tier >= 5) }, true); });
      hud(() => 'Code ' + code.map((v, i) => i < n ? '✓' : i === n ? '[' + (v + 1) + ']' : v + 1).join(' ') + ' · ' + stClock(t));
      return dt => {
        if (running && (t -= dt) <= 0) return lose('The trace completed and the vault changed its combination.');
        const i = pads.findIndex(p => near(p, 36));
        if (i === last) return;
        last = i;
        if (i < 0) return;
        running = true;
        if (i !== code[n]) { n = Math.max(0, n - 1); msg('WRONG KEY · NEXT ' + (code[n] + 1), 3); return; }
        if (++n === code.length) return win('All four tumblers turned. The vault is open.');
        call('ACCEPTED · NEXT ' + (code[n] + 1));
      };
    },
  },
  turncoat: {
    site: 5, type: 'assault', tag: 'CHANGE SIDES',
    brief: 'Three hardened batteries control the pass. Stay within 40 m of each for four seconds to turn it. Use the captured guns to wipe out the counterattack.',
    hint: 'A shield to survive the first conversion',
    signal: 'The battery crews turned the searchlights on the old parade ground. People are dancing out there.',
    run({ pads, mark, clear, track, pack, hud, hard, elite, call }) {
      const guns = pads.map((p, i) => {
        mark('gun' + i, p, 'HACK ' + (i + 1), 40);
        const e = mkTurret(p.x, p.z, 1, 'hydra'); e.inv = true; return e;
      });
      const times = [0, 0, 0], wave = [];
      let n = 0;
      hud(() => n < 3 ? 'Hack · ' + times.map(t => t >= 4 ? 'OURS' : Math.floor(t * 25) + '%').join(' / ') : 'Break counterattack · ' + alive(wave) + ' left');
      return dt => {
        guns.forEach((e, i) => {
          if (e.team === 0 || !near(e.pos, 40) || (times[i] += dt) < 4) return;
          n++; clear('gun' + i); setTeam([e], 0); stRing(pads[i], 40, 0x8dff6a); call('BATTERY OURS · ' + n + '/3');
          if (n >= 2) {
            const squad = pack(gpos(...ringPt(e.pos, 120)), { mech: 1 + elite, tank: 1 + hard });
            for (const u of squad) { track('reinforce' + wave.length, u, 'COUNTERATTACK'); wave.push(u); }
          }
        });
        if (n === 3 && !alive(wave)) win('The batteries held the pass against their former owners.');
      };
    },
  },
  blackout: {
    site: 5, type: 'strike', tag: 'DARK SIGNAL',
    brief: 'A hidden transmitter has blinded radar. Hunt it by range alone for a bonus, or visit the direction finder to mark it. Destroy the transmitter to restore radar.',
    hint: 'Mobile sensors and a fast turn to follow the range',
    signal: 'Our harbour screens just filled with little green dots. The fishing fleet made it back.',
    run({ ms, A, B, C, site, mark, clear, track, pack, hud, hard, status, call }) {
      const target = [B, C][ms.c.seed % 2], tower = site(target, 'comm', 'TRANSMITTER', 2.5);
      for (const p of [B, C]) pack(p, { turret: 1, tank: 1 + hard }, true);
      mark('fix', A, 'FINDER'); ms.jam = true;
      let fixed = false;
      hud(() => 'Transmitter ' + status(tower) + ' · ' + Math.round(stDist(P.pos, target)) + ' m · ' + (fixed ? 'located' : 'unaided +20,000'));
      return () => {
        if (tower.dead) {
          ms.jam = false;
          if (!fixed) bonus('Unaided fix', 20000);
          return win('Radar is clear. The fleet is back on our screens.');
        }
        if (!fixed && near(A, 36)) {
          fixed = true; clear('fix'); track('jammer', tower); call('SIGNAL LOCATED');
        }
      };
    },
  },
};
