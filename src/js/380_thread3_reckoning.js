/* ============ STORY THREAD 3 — DEAD RECKONING: MIRA SATO'S BROTHER WENT MISSING SIX YEARS AGO. HIS MACHINE DID NOT STOP WALKING ============ */
Object.assign(CAST, { 9141: { bot: true }, 9143: { build: 'broad', h: 1.9, habit: 'back', ...stLook('#b8b8b8', 4, 'beard') }, 9145: { build: 'slim', h: 1.76, habit: 'cross', ...stLook('#e8e8e8', 0, 'glasses') }, 9147: { build: 'lean', ...stLook('#1b1b1b', 0, 'headset', '#8d5524') } });   /* Kenji has his sister's colouring */
STC.ken = { name: 'Kenji Sato', first: 'Kenji', last: 'Sato', role: 'HELION DEEP SURVEY · RECORDED SIX YEARS AGO', seed: 9147, col: '#bfe9ff' };
/* a Helion heavy lifter over a walking machine: two winch drones hold the tethers, and the machine goes nowhere until they are shot off */
function stLifter(tg) {
  const g = grp(FD.scene, tg.pos.x, tg.pos.y + 46, tg.pos.z); tbox(g, M.dark, 12, 6, 28, .75, .8, 0, 0, 0); box(g, M.girder, 30, 1, 8, 0, 1.6, -3); for (const [px, pz] of [[-13, 0], [13, 0], [-13, -8], [13, -8]]) { cyl(g, M.steel, 2.6, 3, 5, px, .6, pz, 0, 0, 0, 12); noShadow(cyl(g, M.amber, 2.2, 2.2, .3, px, -2, pz, 0, 0, 0, 12)); } noShadow(box(g, M.cyan, 5, 1.2, .2, 0, 3.4, 11, -.5)); FD.misc.push(g);
  const W = [-1, 1].map(s => { const e = mkDrone(tg.pos.x + s * 11, tg.pos.z, 1); e.name = 'GRAPPLE WINCH'; e.hp = e.max = 150; e.r = 3.4; e.update = () => { e.pos.set(tg.pos.x + s * 11, tg.pos.y + 30, tg.pos.z); }; return e; }); let bt = 0;
  stTick(dt => { if (MS.over || !alive(W)) { sfx.play('ship'); ftween(5, k => { g.position.y = tg.pos.y + 46 + k * 260; g.position.x += k * 3; }, ease.in).then(() => stGone(g)); return false; } g.position.set(tg.pos.x, tg.pos.y + 46 + Math.sin(MS.t * 1.3) * 1.2, tg.pos.z);
    if ((bt -= dt) < 0) { bt = .12; for (const e of W) if (!e.dead) { const m = hot(0x66e0ff, 4); m.transparent = true; m.blending = THREE.AdditiveBlending; m.depthWrite = false; _o.copy(tg.pos); _o.y += tg.cy * 1.5; addBeam(e.pos.clone(), _o.clone(), m, .5, .16); } } return true; });
  return W;
}
STORY.dead = {
  name: 'DEAD RECKONING', sub: 'Something is lighting lamps for the lost', col: '#9fe8ff', emp: 'ord', foe: 'hel', who: CREW.intel, forN: 'Mira Sato', payer: 'M. SATO, PERSONAL ACCOUNT',
  open: () => CO.done >= 4, wait: 18, flags: ['vigil', 'lights', 'end'],
  fin: 'A Helion survey frame, lost six years, walked itself home across half the sector with nobody aboard. The Combine has declined to comment. The Ordo Ferrum has declared a feast day.',
  end: "Mira won't say thank you, Commander. She's halved her rates to this company instead. Take that as said.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'Dead Reckoning', kind: 'recon', biome: 'lunar', mood: 0, tod: 'night', seed: 93011, diff: 2, pay: 90000, salv: 25, site: 'Kaldur Secundus', op: 'NIGHT LIGHT',
    tease: "Six years ago a Helion deep-survey lance went silent on the dark side of Kaldur's second moon. One of its pilots was Kenji Sato. Eleven days ago a survey beacon carrying his personal key began transmitting from that surface. A second has followed, a hundred metres further on. Something is laying a trail. There is no client and no fee. Mira is asking the company to go.",
    wire: 'Mira Sato has asked for an hour of the commander\'s time, off the record. She has never asked for anything.',
    sites: { lz: [-560, 440, 40, 'LZ'], b1: [-300, 190, 34, 'BEACON'], b2: [-40, 250, 40, 'BEACON'], b3: [190, -30, 34, 'BEACON'], b4: [450, -250, 36, 'BEACON'], ridge: [610, -400, 50, 'THE TERMINATOR'] },
    brf: [
      { t: "This one isn't on the board as a contract, because there's no client and no fee. Mira asked for the room. Hear her out.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['card', 'THE JOB', ['Follow a trail of survey beacons', 'Kaldur Secundus, dark side', 'Client: one of our own']]] },
      { by: CREW.intel, t: "Six years ago my brother Kenji took a survey frame called LANTERN onto this moon for the Helion Combine. It was a four-machine lance. None of them came back, and Helion closed the file in nine days. I've read that file more times than I can count. I've never believed it.", show: [['face', STC.ken, ['Kenji Sato, survey pilot', 'Missing, presumed lost: 6 years', 'File closed by Helion in 9 days']]], shot: 'who' },
      { by: CREW.intel, t: 'Eleven days ago this beacon started transmitting on his personal key. Three days later, this one. Then this one. Each is within walking distance of the last. Survey pilots plant beacons as they move so a relief party can follow them in. Somebody up there is laying a trail.', show: [['site', 'b1', 'BEACON · 11 DAYS', '#9fe8ff'], ['site', 'b2', 'BEACON · 8 DAYS', '#9fe8ff'], ['site', 'b3', 'BEACON · 4 DAYS', '#9fe8ff'], ['route', ['lz', 'b1', 'b2', 'b3'], '#9fe8ff']] },
      { by: CREW.intel, t: "Each beacon holds a piece of survey log. Stand your machine beside one and I can pull it over the link. The trail runs east, toward the terminator, where the daylight ends. I can't tell you how many beacons there are. I can't tell you what's at the far end.", show: [['unk', 'b4', 'MORE?'], ['unk', 'ridge', 'END OF TRAIL?']] },
      { t: "Known opposition, none. There's an Ordo Ferrum party on the surface, pilgrims of some kind, and the Ordo doesn't normally fight over empty ground. If anybody else has picked up those beacons, the first we'll know of it is contact. Go in ready for that.", show: [['unk', [-60, 300], 'ORDO PARTY'], ['card', 'KALDUR SECUNDUS', ['Hard vacuum. One-third gravity: jets go far', 'No weather. No cover either', 'Other parties on the surface: unknown']]] },
      { by: CREW.chief, t: "In all the time she's been here Mira hasn't asked this company for one thing, boss. She does my stock-take when I fall behind and thinks I don't know it's her. Whatever she needs, the bay's good for it.", shot: 'who' },
      { t: "We're going because one of our own asked. Follow the beacons, pull every log, and bring back whatever there is to find. Mira will be on your channel the whole way.", show: [['clear'], ['route', ['lz', 'b1', 'b2', 'b3'], '#9fe8ff'], ['site', 'b1', 'BEACON', '#9fe8ff'], ['site', 'b2', 'BEACON', '#9fe8ff'], ['site', 'b3', 'BEACON', '#9fe8ff'], ['unk', 'ridge', 'END OF TRAIL?']] },
    ],
    async run(ms) {
      const S = ms.S, mira = CREW.intel, ken = STC.ken, lan = STC.lan, abb = STC.abb, cas = STC.cas, xo = ms.ops, hp = { paint: FAC.hel.paint }, B = ['b1', 'b2', 'b3', 'b4'].map((k, i) => { const b = stBeacon(S[k]); if (i) b.userData.beam.visible = false; return b; });
      const logs = ["Survey log, day one hundred and eleven. Kenji Sato, Helion Deep Survey. LANTERN and I have found something under the regolith. It reads as ore on the scanner, and the whole seam rings when he puts a foot down on it. I don't know what it is. My sister would. Ask Mira.",
        "Day one-nineteen. Helion has stopped answering my reports. They're sending recovery teams now, and I don't think I'm what they've come to recover. I've given LANTERN a standing order. If I ever stop giving orders, he walks home. He doesn't know where home is yet. I'll have to tell him.",
        'Day one-twenty... something. The suit\'s holed. Everything I have left is going into LANTERN\'s core and none of it into me. Mira will say that\'s typical. Little sister. "Lights on." That\'s the phrase. Say it and he\'ll know you.'];
      setObj('m', () => `Follow the beacons — ${ms.v.got | 0} logs recovered`); await after(3); chatter(mira, "I have you on the surface. First beacon bears east, three hundred metres. ...Thank you for doing this. I won't say it twice.");
      for (let i = 0; i < 4; i++) {
        const k = 'b' + (i + 1); B[i].userData.beam.visible = true; nav('b', S[k], 'BEACON', '#9fe8ff');
        if (i === 1) { /* the Vigil is already there */
          const Vg = [0, 1, 2].map(j => mkMech(...stOff(S.b2, j * TAU / 3 + .4, 30), { ...PRESETS[[1, 0, 5][j]], paint: FAC.ord.paint }, 2, { ai: 'hold', name: j ? 'VIGIL PILGRIM' : 'BROTHER THORNE', minor: j > 0, yaw: j * TAU / 3 + .4 + PI, hpK: 1.4 })); for (const e of Vg) e.pacify = true; ms.v.Vg = Vg; fieldWho(abb, Vg[0]);
          await until(() => near(S.b2, 120));
          const r = await ask(abb, 'Peace, mercenary. Brother-Mechanic Thorne, of the Vigil. A machine walks this moon with no hand upon it, lighting lamps for the lost. We follow it. We do not interfere. I would ask the same of you.', ["We're looking for its pilot.", 'Whose machine is it?', 'Stay out of my way.'], 20, 0);
          if (r === 2) say(abb, 'As you wish. The Vigil will keep clear of your road. Go in peace, mercenary.'); else { stSet('vigil', 1); say(abb, r ? "It is no one's. It keeps a standing order from a man six years gone, and it has kept that order without him. The Ordo holds such a thing holy. Walk with us, and judge it for yourself." : 'Then you and the Vigil seek the same thing. Walk with us. The lamps lead east.'); }
        }
        await stHold('s', S[k], 26, 4, i < 3 ? 'Hold beside the beacon while Mira pulls the log' : 'Hold beside the last beacon'); ms.v.got = i + 1; sfx.play('ok'); B[i].userData.lamp.emissiveIntensity = 1;
        if (i < 3) { look(S[k], 'SURVEY BEACON'); await tell(ken, logs[i]); if (i === 1) chatter(mira, "...That's his voice. I'd forgotten. He always sounded amused when he was frightened."); if (i === 2) chatter(mira, '"Lights on." He used to say it when the power failed at home. He was eight. I was five.'); }
      }
      unnav('b'); await tell(mira, "No log on this one, only a timestamp. Boss, this beacon was planted eleven hours ago. Whatever's laying them is on the ridge ahead of you, right now.");
      /* the end of the trail: nobody briefed a machine with no pilot */
      const L = stLantern(S.ridge, { inv: true, halt: true, yaw: stAng(S.ridge, S.b4) }); fieldWho(lan, L); nav('l', L, 'CONTACT', '#9fe8ff'); setObj('m', null, 1); setObj('l', 'Go up to the ridge');
      await until(() => near(S.ridge, 150)); look(L, 'UNKNOWN FRAME');
      await tell(mira, "...That's a Helion survey frame. That's his number on the hull. It's LANTERN. Kenji? KENJI. It's Mira—");
      await tell(lan, 'SURVEY UNIT LANTERN. PILOT: NOT ABOARD. STANDING ORDER: WALK HOME. QUERY: WHERE IS HOME.');
      await tell(mira, "There's nobody in it. Six years. It's been walking for six years with nobody in it.");
      const [dx, dz] = stOff(S.ridge, stAng(S.ridge, S.b4) + .9, 170); let H = []; dropship(dx, dz, () => { H = hot1(foes(1.1, dx, dz, 4, 30, { ...hp, name: 'HELION RECOVERY' })); for (const e of H) e.focus = PE; });
      await tell(cas, 'Director Castellan, Helion Special Recovery. That frame is Combine property. So is every byte in its core, and so is the survey it carries. Stand away from it. You will not be told twice.');
      L.halt = false; L.walk([gpos(820, -560)]); L.gone = true; setObj('l', () => `Drive off Helion's recovery team — ${H.length ? alive(H) : '…'} left`); unnav('l'); nav('l', L, 'LANTERN', '#9fe8ff');
      if (stGet('vigil')) { setTeam(ms.v.Vg, 0, { ai: 'follow', lead: L, pacify: false }); for (const e of ms.v.Vg) { e.pos.x = S.b4.x + rand(-30, 30); e.pos.z = S.b4.z + rand(-30, 30); } chatter(abb, 'The Vigil will stand between. Brothers, lamps up.'); }
      await until(() => H.length); await until(() => !alive(H));
      if (stDist(L.pos, S.ridge) < 170) { const H2 = stFrom(.8, L.pos, stAng(S.ridge, S.b4) - 1.3, 210, { ...hp, name: 'HELION RECOVERY', focus: PE }); H = H.concat(H2); look(H2[0], 'SECOND TEAM'); await tell(cas, 'Second team, go in. The first team failed me. I expect better of you.'); await until(() => !alive(H)); }
      setObj('l', null, 1); unnav('l');
      await tell(mira, "It's past the terminator and still walking. All I have is a bearing. It's walking home, and it doesn't know where home is. ...I do. Come back up, boss. I need to think.");
      extract('LANTERN walked into the dark with Helion\'s recovery team burning behind it. Mira has three logs, a bearing, and her brother\'s last instruction.');
    },
    epi: (ok, f) => ok ? [
      [CREW.intel, 'He recorded those logs knowing who\'d come looking. "Ask Mira." He always left me the hard part. ...It was heading for the old Helion winter camp. I\'ll have a location inside a week.'],
      f['dead.vigil'] ? [STC.abb, 'Thorne, of the Vigil. We saw you stand before the lamp-bearer when the Combine came. The Ordo keeps a ledger of such acts, mercenary. Your name is written in it now.'] : null,
      [CREW.xo, "Castellan signed the closure on that survey six years ago. She's known what was up there the whole time. Watch your back, Commander. Watch Mira's as well."],
    ] : [[CREW.intel, "The beacons are still transmitting. It's still out there, laying a trail for somebody to follow. I want that to be us. Please."]],
    prize(D, add) { stGift(D, 'gear.sink', 1); repAdd('ord', 3, 'Kaldur Secundus: stood by the lamp-bearer'); },
  }, {
    /* ---------------- II ---------------- */
    title: 'What the Ice Kept', kind: 'recovery', biome: 'glacial', mood: 0, seed: 93023, diff: 3, pay: 110000, salv: 25, site: 'Survey Camp Seven', op: 'COLD CASE',
    tease: "LANTERN's bearing runs to Survey Camp Seven, where Kenji Sato's lance wintered. It is the last place Helion admits to having heard from them. The camp has been under ice for six years. Mira means to read what is left of it herself, on the ground. She is no pilot, and she has not asked permission.",
    wire: 'Mira Sato has requisitioned a tracked survey rig, cold-weather gear and one escort. She has filled in the form herself and approved it.',
    sites: { lz: [-540, -400, 40, 'LZ'], camp: [-130, -110, 64, 'SURVEY CAMP 7'], shaft: [300, 230, 60, 'THE SHAFT'], east: [640, -180, 44, 'EAST MORAINE'] },
    roads: [['lz', 'camp', 'shaft']],
    brf: [
      { t: "Survey Camp Seven. Mira fixed it from the bearing LANTERN walked out on. She's going down there herself, in a survey rig. I told her analysts stay aboard, and she told me she wasn't asking.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'camp', 'SURVEY CAMP 7', '#9fe8ff'], ['card', 'THE JOB', ['Escort Mira\'s rig to the camp and beyond', 'She reads the site. You keep her alive', 'Helion will object']]] },
      { by: CREW.intel, t: 'Three hab modules, all iced in, with a data core in each. I need the rig parked beside each one for a few minutes while it reads the core. After that the trail goes on to this point, a survey shaft. LANTERN has been walking out to it and back for weeks.', show: [['route', ['lz', 'camp', 'shaft'], '#9fe8ff'], ['site', 'shaft', 'THE SHAFT', '#9fe8ff'], ['card', 'AT THE CAMP', ['Three hab cores to read', 'The rig must be parked beside each', 'Then on to the shaft']]] },
      { by: CREW.intel, t: "Castellan knows we have the beacon logs. If those cores say what I think they say, she can't afford to have them read. I expect a clean-up team. I expect it by air, from the east, as soon as we start pulling data.", show: [['foe', 'east', 'HELION — EXPECTED'], ['route', ['east', 'camp'], '#ff5a3a'], ['face', STC.cas, ['Director, Special Recovery', 'Signed the closure six years ago', 'Does not leave loose ends']]] },
      { t: "The rig is a tracked survey crawler. It's unarmed and it has next to no armour. It follows the marked road and it halts when it takes fire, and while it's halted Mira is sitting inside it. Stay close.", show: [['card', "MIRA'S RIG", ['Tracked survey crawler, unarmed', 'Follows the marked road', 'Halts when it is being shot at', 'One analyst aboard. Ours']]] },
      { by: CREW.chief, t: "I've welded on what spare plate I had, and it doesn't amount to much. Weather's clear right now, boss. That's a glacier, though, and I've seen clear turn to whiteout up there inside ten minutes. Don't trust it.", show: [['unk', 'shaft', 'WHAT IS LANTERN DOING HERE?']] },
      { t: "The camp, the three cores, then the shaft. And you bring her back, Commander. I'm holding you to that part personally.", show: [['clear'], ['route', ['lz', 'camp', 'shaft'], '#9fe8ff'], ['site', 'camp', 'SURVEY CAMP 7', '#9fe8ff'], ['site', 'shaft', 'THE SHAFT', '#9fe8ff'], ['foe', 'east', 'HELION — EXPECTED']] },
    ],
    async run(ms) {
      const S = ms.S, mira = CREW.intel, ken = STC.ken, lan = STC.lan, abb = STC.abb, cas = STC.cas, xo = ms.ops, hp = { paint: FAC.hel.paint, name: 'HELION RECOVERY' };
      const rig = mkTruck(S.lz.x + 26, S.lz.z - 18, 0, stRoad([S.lz, S.camp]).slice(1)); rig.name = "MIRA'S RIG"; rig.hp = rig.max = 1100; rig.halt = true; fieldWho(mira, rig); nav('r', rig, 'MIRA', '#7fe7ff');
      rig.onKill = () => lose('The rig is burning on the ice. Mira got out with frostbite and one cracked data core. It proves nothing.', .1);
      stTick(() => { if (ms.over || rig.dead) return false; if (!ms.v.park) rig.halt = !near(rig.pos, 150) || FD.t0.some(e => e.team === 1 && e.kind !== 'struct' && stDist(e.pos, rig.pos) < 90); return true; });
      const habs = [0, 1, 2].map(i => mkStruct('hab', ...stOff(S.camp, i * TAU / 3 + .6, 38), 2, { name: `HAB ${'ABC'[i]} · ICED IN`, ry: i * 2.1, hpK: 4 })); for (const h of habs) h.inv = true;
      setObj('m', 'Escort Mira\'s rig to Survey Camp Seven — it waits for you'); await after(3); await tell(mira, "Rig's rolling. It only moves while you're close, boss. If you drop back, I stop. Stay where I can see you.");
      const pk = foes(.5, ...stOff(S.camp, stAng(S.camp, S.lz), 90), 0, 26, hp);
      (async () => { await after(14); chatter(mira, "For the record, I have a hundred and forty hours in a simulator and none in anything that gets shot at. If I go quiet, I'm concentrating. Don't read anything into it."); await until(() => stDist(rig.pos, S.camp) < 330 || pk.some(e => e.alert)); hot1(pk); for (const e of pk) e.focus = rig; say(xo, "Helion pickets on the camp road, Commander. Somebody's been expecting visitors. Clear them before the rig gets there."); })();
      await until(() => stDist(rig.pos, S.camp) < 70); ms.v.park = true; rig.halt = true; setObj('m', null, 1);
      const found = ["Hab A, the mess log. They were on rations by day one-fourteen, because Helion had stopped the supply drops. There's no delay notice in here. The drops were cancelled.", 'Hab B, comms. Forty-one distress calls, every one logged as received by the Combine. Forty-one. They got one reply. "Remain on site. Recovery is scheduled."', 'Hab C. It\'s the order, countersigned. "Deposit confirmed. Survey team surplus to requirement. Do not recover." Signed S. Castellan. ...She put her name on it, boss.'];
      for (let i = 0; i < 3; i++) {
        const h = habs[i]; rig.path = [gpos(...stOff(h.pos, stAng(h.pos, S.camp), 16))]; rig.wp = 0; rig.halt = false; nav('h', h, 'HAB ' + 'ABC'[i], '#9fe8ff'); await until(() => rig.arrived || stDist(rig.pos, h.pos) < 24); rig.halt = true;
        if (i === 1) { const st = EV.B.storm; weatherShift(st[1], st[2], st[3], 14); chatter(xo, "Weather's closing in on you, Commander. I have a heavy lifter on the scope to the east, coming in under it. Castellan's early."); }
        if (i === 2) { const [x, z] = stOff(S.camp, stAng(S.camp, S.east), 130); look(null); dropship(x, z, () => { const W = hot1(foes(1, x, z, 4, 30, hp)); for (const e of W) e.focus = rig; ms.v.W1 = W; }, stAng(S.camp, S.east)); say(xo, "Helion clean-up team inbound from the east moraine. They're here to slag those cores before anybody reads them. Keep them off the rig."); }
        await stHold('s', h.pos, 60, i === 2 ? 30 : 9, `Cover the rig while Mira reads Hab ${'ABC'[i]}`); await tell(mira, found[i]);
      }
      unnav('h'); if (ms.v.W1) await until(() => !alive(ms.v.W1));
      /* the shaft */
      rig.path = stRoad([rig.pos, S.shaft]).slice(0, -1); rig.wp = 0; ms.v.park = false; setObj('m', 'Escort the rig to the shaft');
      (async () => { await until(() => stDist(rig.pos, S.camp) > 200); const A = stFrom(.8, rig.pos, stAng(S.camp, S.shaft) + 1.2, 190, { ...hp, focus: rig }); look(A[0], 'OUT OF THE WHITEOUT'); say(xo, 'Contacts in the whiteout, left of the rig! They waited for you to leave the camp. They wanted you in the open.'); await until(() => !alive(A)); chatter(mira, "I'm fine. I had my eyes shut, but I'm fine. Is it always like this? ...Don't answer that."); })(); const ring = [0, 1, 2, 3, 4, 5, 6].map(i => stBeacon(gpos(...stOff(S.shaft, i * TAU / 7, 30)), 0x9fe8ff)), L = stLantern(gpos(...stOff(S.shaft, 2.2, 14)), { inv: true, halt: true, yaw: 2.2 + PI }); fieldWho(lan, L);
      await until(() => stDist(rig.pos, S.shaft) < 80 && near(S.shaft, 130)); ms.v.park = true; rig.halt = true; setObj('m', null, 1); look(L, 'LANTERN');
      await tell(mira, "Seven lamps in a ring, around a shaft that somebody's filled in by hand. It's been carrying beacons out here, one at a time. For weeks.");
      await tell(lan, 'SURVEY UNIT LANTERN. CREW: ACCOUNTED FOR. FOUR OF FOUR. PILOT: ACCOUNTED FOR. SITE MARKED. STANDING ORDER RESUMES: WALK HOME.');
      await tell(mira, "...He's down there. They all are. There's nobody in that machine, and it dug them a grave and it's kept a light on it ever since.");
      const C = stBig(mkMech(...stOff(S.shaft, stAng(S.shaft, S.east), 210), { ...PRESETS[2], paint: FAC.hel.paint }, 1, { name: 'DIRECTOR CASTELLAN', hpK: 2.6, skill: 1.4 }), 1.2); C.alert = true; fieldWho(cas, C); const E = hot1(foes(.9, C.pos.x, C.pos.z, 10, 50, hp)); nav('c', C, 'CASTELLAN', '#ff5a3a'); look(C, 'DIRECTOR CASTELLAN');
      await tell(cas, 'Miss Sato. You have read my signature, so I will be plain. That frame carries the only complete survey of the deposit, and I am taking it. The grave is of no value to the Combine. Keep it.');
      const r = await ask(mira, "Boss, it won't listen to me. It's going to walk straight past her guns. What do I say to it?", ['Tell it: "Lights on."', 'Order it to follow the rig.', 'Tell it to run.'], 20, 0);
      if (r === 0) { stSet('lights', 1); await tell(mira, 'LANTERN. Lights on.'); await tell(lan, 'VOICE MATCH: SATO, M. — NEXT OF KIN. STANDING ORDER AMENDED: WALK HOME, WITH ESCORT. HELLO, MIRA.'); chatter(mira, 'Oh, you — you stupid, faithful — yes. Hello.'); }
      else say(lan, r === 1 ? 'COMMAND NOT RECOGNISED. PILOT VOICE REQUIRED. STANDING ORDER: WALK HOME.' : 'COMMAND NOT RECOGNISED. UNIT DOES NOT RUN. UNIT WALKS.');
      L.halt = false; L.walk([gpos(-900, 500)]); setObj('c', () => `Break Castellan's recovery team — ${alive([C, ...E])} left`);
      await until(() => C.dead || C.hp < C.max * .4); if (!C.dead) { C.inv = true; leave([C]); unnav('c'); await tell(cas, 'I am not paid to die over a survey tractor. I am withdrawing. This matter is adjourned, Miss Sato. The Combine will reopen it.'); }
      await until(() => !alive(E)); setObj('c', "Castellan's recovery team is broken", 1); L.gone = true; rig.path = stRoad([rig.pos, S.camp, S.lz]); rig.wp = 0; ms.v.park = false;
      await tell(mira, 'I have the order with her name on it. I have a grave to tell four families about. And he\'s walking again, heading west. Boss... I think I know where "home" is. Get me back up and I\'ll show you.');
      extract('Mira read Survey Camp Seven and found the order that left four people on the ice. LANTERN has marked their grave and walked on.');
    },
    epi: (ok, f) => ok ? [
      [CREW.intel, f['dead.lights'] ? "It said hello. A survey autopilot that's gone six years without a pilot, and it greeted me by name. Kenji must have taught it that. He'd have thought it was funny." : "It wouldn't answer to me. It only knows his voice. Or there's a phrase, and I should have tried it. Next time I'll know what to say."],
      [CREW.intel, "It's walking west by dead reckoning, and I've plotted the line. Boss, the line ends here, at the yard. This was my family's ground before it was the company's. Kenji told it where home was. It's coming here."],
      [CREW.chief, "Then it's got nine hundred kilometres to walk on a reactor nobody's serviced in six years, boss, with half of Helion behind it. I'll clear a bay. Get me that frame's measurements and I'll have a cradle built before it gets here."],
    ] : [[CREW.intel, "I got out with one core, and it's cracked. The camp is still there. So is Castellan. We have to go back before she slags the rest. Please."]],
    prize(D, add) { stGift(D, 'gear.kit', 1); add('Ordo Ferrum, offering for the dead of Camp Seven', 14000); repAdd('hel', -5, 'read what Survey Camp Seven had to say'); },
  }, {
    /* ---------------- III ---------------- */
    title: 'The Long Walk', kind: 'escort', biome: 'forest', mood: 0, seed: 93041, diff: 3, pay: 130000, salv: 30, site: 'Ashbrook Forest', op: 'WAY HOME',
    tease: 'LANTERN has come down off the ice and is walking west through Ashbrook Forest, at half the pace of a crewed machine. It does not stop and it does not fight. It will not go round an obstacle. Helion wants the survey in its core and will take the frame apart to get it. Mira wants it to arrive. The job is to walk beside it.',
    wire: 'Loggers in Ashbrook report a white machine walking through the forest at night with a lamp on its head, followed by monks. Mira says: that is him.',
    sites: { lz: [-600, 520, 40, 'LZ'], start: [-640, 380, 46, 'WHERE IT IS'], brook: [-220, 130, 52, 'ASH BROOK'], mill: [210, -150, 54, 'THE OLD MILL'], road: [600, -450, 62, 'THE WEST ROAD'] },
    roads: [['start', 'brook', 'mill', 'road']],
    brf: [
      { t: "LANTERN has come down into Ashbrook Forest and it's walking west. The job is a straight escort. You stay beside that machine until it gets where it's going.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'start', 'LANTERN', '#9fe8ff'], ['card', 'THE JOB', ['Escort LANTERN across Ashbrook Forest', 'It walks. It does not stop, fight or dodge', 'Half the pace of a crewed machine']]] },
      { by: CREW.intel, t: "It's navigating by dead reckoning, on one bearing it's held for six years. That takes it across the brook, past the old mill and onto the west road. Fifteen hundred metres in all. It won't path around an obstacle. It halts and queries its pilot for instructions, and there's no pilot aboard to answer.", show: [['route', ['start', 'brook', 'mill', 'road'], '#9fe8ff'], ['site', 'road', 'THE WEST ROAD', '#8dff6a'], ['unk', 'brook', 'IT MAY STOP HERE']] },
      { by: CREW.intel, t: "Castellan wants the core intact, so her teams will shoot for the legs. There's only one route and they know it as well as we do. I'd look for them wherever the trees open out and give them a line of fire.", show: [['foe', [-320, -60], 'HELION — LIKELY'], ['foe', [330, 60], 'HELION — LIKELY'], ['ring', 'mill', 170, 'OPEN GROUND']] },
      { t: "The Ordo's Vigil is walking with it. Ordo doctrine has forbidden interfering with a machine like that for twelve hundred years, and Brother Thorne tells me he intends to interfere anyway. They'll stand, Commander, but they're a religious order. Don't plan on them as a fighting unit.", show: [['ally', [-600, 330], 'THE VIGIL'], ['face', STC.abb, ['Brother-Mechanic, Ordo Ferrum', 'Keeper of the Vigil', 'Believes the machine is keeping a vow']]] },
      { by: CREW.chief, t: "By Mira's numbers that reactor's down to eleven percent, boss, and it drops with every hit the frame takes. Get it home with anything left on the gauge and I can take it from there.", show: [['card', 'LANTERN', ['Helion survey frame, 6 years unattended', 'Unarmed since it buried its guns', 'Takes punishment. Not unlimited', 'Answers only to a Sato']]] },
      { t: 'Walk it to the west road. Anything Helion puts in its path, you clear. That machine has covered nine hundred kilometres alone. It gets an escort for the rest.', show: [['clear'], ['route', ['start', 'brook', 'mill', 'road'], '#9fe8ff'], ['site', 'start', 'LANTERN', '#9fe8ff'], ['site', 'road', 'THE WEST ROAD', '#8dff6a']] },
    ],
    async run(ms) {
      const S = ms.S, mira = CREW.intel, lan = STC.lan, abb = STC.abb, cas = STC.cas, xo = ms.ops, hp = { paint: FAC.hel.paint, name: 'HELION RECOVERY' }, L = stLantern(S.start, { team: 0, hpK: 6, halt: true, yaw: stAng(S.start, S.brook) }); fieldWho(lan, L);
      L.onKill = () => lose('LANTERN is down in the bracken with its lamp out, and a Helion lifter is already overhead. It came most of nine hundred kilometres and fell in the last forest before home.', .1);
      const Vg = [0, 1].map(j => mkMech(...stOff(S.start, 2 + j, 26), { ...PRESETS[j ? 0 : 1], paint: FAC.ord.paint }, 0, { ai: 'follow', lead: L, name: j ? 'VIGIL PILGRIM' : 'BROTHER THORNE', hpK: 1.5, skill: .9 })); fieldWho(abb, Vg[0]);
      nav('l', L, 'LANTERN', '#9fe8ff'); setObj('m', 'Join LANTERN'); await until(() => near(L.pos, 110));
      await tell(lan, stFlag('dead.lights') ? 'ESCORT DETECTED. GOOD MORNING, MIRA. BEARING TWO-SIX-ONE. WALKING.' : 'UNKNOWN UNITS IN PROXIMITY. NO PILOT ABOARD TO ASSESS. BEARING TWO-SIX-ONE. WALKING.');
      chatter(abb, 'Mercenary. The Vigil has ruled that to walk beside him is not to interfere. We argued it all night. Lamps up, brothers.');
      L.halt = false; L.walk([S.brook, S.mill, S.road]); setObj('m', () => `Walk LANTERN to the west road — ${Math.round(stDist(L.pos, S.road) / 10) * 10} m · frame ${Math.round(L.hp / L.max * 100)}%`);
      const tend = line => { if (L.dead || !alive(Vg)) return; L.hp = Math.min(L.max, L.hp + L.max * .3); msg('THE VIGIL PATCHES LANTERN — FRAME +30%', 3); sfx.play('weld'); chatter(abb, line); };
      const hit = (k, a, o) => { const W = stFrom(k, L.pos, a, 230, { ...hp, focus: L, ...o }); look(W[0], 'HELION RECOVERY'); msg('HELION — SHOOTING FOR THE LEGS', 3); sfx.play('alarm'); return W; };
      await until(() => stDist(L.pos, S.start) > 150); let W = hit(.8, stAng(S.start, S.brook) - 1.2); say(xo, "Helion, out of the trees on your right! They're going for its legs. It won't turn and face them, Commander. You'll have to.");
      /* Ash Brook: it stops, because there is water and nobody to ask */
      await until(() => L.past(S.brook) || stDist(L.pos, S.brook) < 26); L.halt = true;
      await tell(lan, 'OBSTACLE: WATER. DEPTH UNKNOWN. PILOT ADVICE REQUIRED. ...PILOT ADVICE REQUIRED.');
      if (stFlag('dead.lights')) { await tell(mira, "Lights on, LANTERN. It's a brook. He walked you through a hundred like it. Go on."); await tell(lan, 'ADVICE ACCEPTED. PILOT WAS ALWAYS RIGHT ABOUT BROOKS.'); }
      else {
        const r = await ask(mira, "It's stopped. It wants its pilot to tell it the brook is safe, and it'll stand there until Helion takes it apart. Boss, I need ideas.", ['Mira, use the phrase from the third beacon.', "I'll wade it first. Let it watch.", 'Give it the depth and wait.'], 22, 0);
        if (r === 0) { stSet('lights', 1); await tell(mira, '"Lights on." ...LANTERN. Lights on.'); await tell(lan, 'VOICE MATCH: SATO, M. — NEXT OF KIN. HELLO, MIRA. ADVICE ACCEPTED.'); }
        else if (r === 1) { const far = gpos(...stOff(S.brook, stAng(S.brook, S.mill), 70)); nav('w', far, 'FAR BANK', '#9fe8ff'); setObj('w', 'Cross the brook where LANTERN can see you'); W = W.concat(hit(.6, stAng(S.brook, S.mill) + 1)); await until(() => near(far, 26)); unnav('w'); setObj('w', null, 1); await tell(lan, 'ESCORT HAS CROSSED. DEPTH INFERRED. PROCEEDING.'); }
        else { W = W.concat(hit(.8, stAng(S.brook, S.mill) + 1)); await after(40); await tell(lan, 'ADVICE LOGGED. CONFIDENCE LOW. NO BETTER ADVICE RECEIVED. PROCEEDING.'); }
      }
      L.halt = false; tend('Hold him steady, brothers. Weld what will take a weld, and be quick.');
      /* the mill: open ground, and something nobody briefed */
      await until(() => L.past(S.mill) || stDist(L.pos, S.mill) < 30); L.halt = true; const Wn = stLifter(L); look(Wn[0], 'HELION HEAVY LIFTER'); sfx.play('ship');
      await tell(xo, 'Heavy lifter, directly over it! They have tethers on the frame. They mean to lift it out whole. Two winch drones, one each side. Shoot them off it!');
      chatter(lan, 'UNIT RESTRAINED. UNIT IS NOT WALKING. THIS IS CONTRARY TO STANDING ORDERS.'); const t0 = ms.t + 55; setObj('g', () => `Shoot the winches off LANTERN — ${alive(Wn)} holding · ${secs(t0)}`); W = W.concat(hit(.7, stAng(S.mill, S.road) - .8, { focus: PE }));
      (async () => { await until(() => ms.t >= t0 && alive(Wn) > 0); lose('The lifter took LANTERN straight up through the canopy with its legs still walking. Helion has the core. Mira watched it go.', .1); })();
      await until(() => !alive(Wn)); setObj('g', null, 1); L.halt = false; await tell(lan, 'RESTRAINT REMOVED. RESUMING. NOTE FOR PILOT: UNIT DID NOT ENJOY THAT.'); tend('Brothers! He is standing still. Every torch we have, now!');
      await until(() => stDist(L.pos, S.mill) > 150); hit(1, stAng(S.mill, S.road) + .5); chatter(cas, "You are spending a great deal of ammunition on a dead man's errand, mercenary. Miss Sato cannot be paying you enough for it.");
      await until(() => L.done || stDist(L.pos, S.road) < 30); L.halt = true;
      await tell(mira, "The west road. I know this road. I learned to drive on it. Boss, he's two days' walk from the yard and he isn't going to stop. Neither is Castellan. Let's go home and get ready.");
      win('LANTERN crossed Ashbrook Forest on its own bearing, with a mercenary on one side and a line of monks on the other.');
    },
    epi: (ok, f) => ok ? [
      [STC.abb, 'The Vigil will walk the last of it with him, and stand where he stops. The Ordo has never before known where a pilgrimage would end. The brothers are giddy with it, Commander. Forgive us that.'],
      [CREW.intel, "Castellan can't let it reach us. Once it's in our yard, the survey is in a neutral company's hands with her signature attached. She'll come here, and she'll bring everything she has. I'm sorry, boss. I've brought this to your door."],
      [CREW.xo, "You've brought nothing to our door, Mira. You're one of this company, and it's your door too. I've recalled all hands. Rook and Anvil are aboard. We'll be ready, Commander."],
    ] : [[CREW.intel, "They have it in a holding yard two valleys over, and it's still trying to walk. I can hear it on his channel. We get it back, boss. Tell me we get it back."]],
    prize(D, add) { stGift(D, 'gear.cool', 1); add('Ordo Ferrum, pilgrims\' purse', 16000); repAdd('ord', 4, 'walked with the Vigil through Ashbrook'); },
  }, {
    /* ---------------- IV ---------------- */
    title: 'Lights On', kind: 'garrison', biome: 'desert', mood: 0, tod: 'night', seed: 41, diff: 4, pay: 160000, salv: 40, site: 'the Yard', op: 'PORCH LIGHT', home: true,
    tease: "LANTERN is one morning's walk from the yard, the ground Kenji Sato told it was home. Director Castellan cannot allow it to arrive, and she has stopped calling this a recovery. Everything Helion Special Recovery owns comes over the hills at first light. The company will fight on its own apron, in front of its own hangar, for a machine with nobody in it. Commander Varga has recalled all hands and has not put it to a vote.",
    wire: 'Helion Special Recovery has filed a flight plan that ends at our front gate. Commander Varga has recalled all hands.',
    sites: { lz: [0, 22, 0, ''], home: [40, -250, 0, 'THE OLD HOUSE'], north: [70, -770, 0, 'NORTH FLATS'], east: [740, -120, 0, 'EAST RIDGE'], west: [-720, -40, 0, 'WEST WASH'], yard: [0, 30, 0, 'THE YARD'] },
    face: 'home', guests: [STC.abb],
    brf: [
      { t: "Look at the map. You know this ground. That's our apron, our hangar and our fuel store. Helion Special Recovery hits it at first light, and this company will be standing on it when they do.", show: [['site', 'yard', 'THE YARD', '#ffb21a'], ['card', 'THE JOB', ['Defend the yard', 'LANTERN arrives from the north at dawn', 'Castellan arrives from everywhere else']]] },
      { by: CREW.intel, t: "He's coming in across the north flats. His bearing ends here, at the ruins out past the comm array. That was our family's house. He'll walk to it and halt, because that's all the order says. Then he's standing in open ground with eleven percent in the reactor.", show: [['route', ['north', 'home'], '#9fe8ff'], ['site', 'home', 'THE OLD HOUSE', '#9fe8ff'], ['ally', 'north', 'LANTERN']] },
      { t: "Castellan has three axes of attack and the lift to use all of them. The east ridge, the west wash, and a drop straight onto the yard. I make it four waves. She'll come in herself with the last one. An officer like that wants to see the job finished.", show: [['foe', 'east', 'HELION — EAST'], ['foe', 'west', 'HELION — WEST'], ['route', ['east', 'yard'], '#ff5a3a'], ['route', ['west', 'yard'], '#ff5a3a'], ['unk', [0, -420], 'AIR ASSAULT?']] },
      { t: 'We have help. Rook and Anvil launch on your wing. Dutch has the bay crews standing by on the apron to patch armour between waves. And Brother Thorne has brought the Vigil, all nine machines of it.', show: [['ally', 'yard', 'ROOK · ANVIL · BAY CREWS'], ['ally', 'home', 'THE VIGIL'], ['card', 'ON OUR SIDE', ['Rook and Anvil, on your wing', 'Bay crews: armour patched between waves', 'The Vigil: nine machines and a great deal of faith', 'Home ground']]] },
      { by: STC.abb, t: 'The Ordo has followed that lamp over a moon, over the ice and through the forest. We are not soldiers, Commander. We will stand where we are set, and we will not be moved from it.', shot: 'who' },
      { by: CREW.chief, t: "That's my yard they're coming for, and I don't take kindly to it. Boss, when you're hurting you bring her back to the apron. I'll have plate on you and have you turned around in thirty seconds. You've got my word on that.", shot: 'who' },
      { by: CREW.intel, t: "I don't know what he does when he gets there. He'll have completed an order that's six years old, and nobody has written him another. I'll be out on the apron. I'm not watching this one from inside.", show: [['unk', 'home', 'AND THEN?']] },
      { t: "It's our ground and these are our people. Hold the yard until that machine is home. What comes after that, we deal with when it comes.", show: [['clear'], ['site', 'yard', 'THE YARD', '#ffb21a'], ['site', 'home', 'THE OLD HOUSE', '#9fe8ff'], ['route', ['north', 'home'], '#9fe8ff'], ['foe', 'east', 'HELION'], ['foe', 'west', 'HELION']] },
    ],
    async run(ms) {
      const S = ms.S, mira = CREW.intel, lan = STC.lan, abb = STC.abb, cas = STC.cas, xo = ms.ops, dutch = CREW.chief, hp = { paint: FAC.hel.paint, name: 'HELION RECOVERY' }, apron = gpos(0, 20);
      const L = stLantern(S.north, { team: 0, hpK: 7, yaw: stAng(S.north, S.home) }); fieldWho(lan, L); L.hp = L.max * .7; L.pace = .24; L.walk([S.home]);   /* he has been walking for six years and is very nearly out of reactor: the last half kilometre takes him most of the battle */ nav('l', L, 'LANTERN', '#9fe8ff');
      L.onKill = () => lose('LANTERN fell on the north flats, in sight of the house. Helion took the core off the wreck while the yard was still burning.', .1);
      const wing = PILOTS.map((p, i) => { const e = mkMech(P.pos.x + (i ? -16 : 16), P.pos.z + 12, { ...PRESETS[p.mech], paint: player.cfg.paint }, 0, { ai: 'follow', lead: PE, name: p.ch.name, skill: 1.3, hpK: 1.8, yaw: P.yaw }); fieldWho(p.ch, e); return e; });
      const Vg = [0, 1, 2, 3].map(j => mkMech(...stOff(S.home, j * TAU / 4, 34), { ...PRESETS[[1, 0, 5, 3][j]], paint: FAC.ord.paint }, 0, { ai: 'guard', name: j ? 'VIGIL PILGRIM' : 'BROTHER THORNE', hpK: 1.5, skill: .9 })); fieldWho(abb, Vg[0]);
      const pads = stTick(() => { if (ms.over) return false; if (near(apron, 34) && !P.dead && P.armor < P.max * .97 && (ms.v.mendT || 0) < ms.t) { ms.v.mendT = ms.t + 24; stMend(.45, 'BAY CREWS ARE ON YOU — ARMOUR PATCHED'); chatter(dutch, pick(['Hold still. HOLD STILL. ...Done. Go.', 'Thirty seconds, I told you. That was twenty-eight. Go on.', "That weld's mine, boss. It'll hold longer than the plate round it. Go!"])); } return true; });
      const wave = (n, k, from, o = {}) => { const W = stFrom(k, S[from], stAng(S[from], S.yard), 40, { ...hp, focus: n % 2 ? L : null, ...o }); look(W[0], `HELION — WAVE ${n}`); msg(`WAVE ${n} — ${from.toUpperCase()}`, 3); sfx.play('alarm'); return W; };
      setObj('m', () => `Hold the yard until LANTERN is home — ${Math.round(stDist(L.pos, S.home) / 10) * 10} m · frame ${Math.round(L.hp / L.max * 100)}%`); setObj('d', 'Return to the apron when damaged — Dutch will patch you', 0, true);
      applyAtmo(1.5, .8, null); weatherShift(1, 1, null, 140); todShift('dawn', 250);   /* it starts before sunrise, and the sun comes up on it */
      await after(3); chatter(PILOTS[0].ch, "Rook, on your wing. For the record, boss, I'd have done this one for free. Don't tell Varga."); await after(4);
      let W = wave(1, 1, 'east'); await tell(xo, 'First wave, on the east ridge. This is our ground. Make them pay for every metre of it. All units, weapons free.');
      await until(() => alive(W) <= 1); W = W.concat(wave(2, 1.1, 'west')); chatter(PILOTS[1].ch, "Anvil. West wash. I have them. They're walking over where I park.");
      await until(() => alive(W) <= 1); const [ax, az] = [S.yard.x + 60, S.yard.z - 190]; dropship(ax, az, () => { const A = hot1(foes(1, ax, az, 4, 30, hp)); for (const e of A) e.focus = L; W.push(...A); }); say(xo, "Air assault! Dropship coming in over the comm array, right on top of the old house. That's wave three, and it's for LANTERN."); msg('WAVE 3 — FROM THE AIR', 3);
      await after(9); await until(() => alive(W) <= 1 && (L.done || stDist(L.pos, S.home) < 40));
      L.halt = true; look(L, 'LANTERN'); await tell(lan, 'HOME: REACHED. STANDING ORDER: COMPLETE. ELAPSED: SIX YEARS, FORTY DAYS. AWAITING PILOT.');
      await tell(mira, "He's standing in what used to be the kitchen. Boss, I'm going out to him. Varga's already said no. I'm going anyway.");
      /* the last wave: she comes herself */
      const C = stBig(mkMech(...stOff(S.east, 0, 20), { ...RIV.cob.roster[3], paint: FAC.hel.paint }, 1, { name: 'DIRECTOR CASTELLAN', hpK: 3.4, skill: 1.5 }), 1.3); C.alert = true; C.focus = L; fieldWho(cas, C); W = [C, ...wave(4, 1.3, 'east', { focus: L }), ...stFrom(.8, S.west, stAng(S.west, S.yard), 40, { ...hp, focus: L })]; nav('c', C, 'CASTELLAN', '#ff5a3a');
      await tell(cas, "A dead man's tractor, a clerk and a yard full of mechanics. That is all that stands between the Combine and its survey. Recovery teams, take the frame intact. Everything else is at your discretion.");
      setObj('c', () => `Break the last wave — ${alive(W)} left`); await until(() => C.dead || C.hp < C.max * .3);
      if (!C.dead) { C.inv = true; C.pacify = true; C.ai = 'hold'; await tell(cas, '...Recovery teams, stand down. Miss Sato, you hold my signature, and now you hold the survey as well. There is nothing left here for the Combine to recover. I am withdrawing.'); leave(W.filter(e => !e.dead)); }
      await until(() => !FD.ents.some(e => e.team === 1 && e.kind !== 'struct')); setObj('c', 'The last wave is broken', 1); unnav('c'); setObj('m', null, 1); setObj('d', null, 3);
      await tell(lan, 'REACTOR: FOUR PERCENT. PILOT NOT ABOARD. NEXT OF KIN PRESENT. QUERY: STANDING ORDERS?');
      const r = await ask(mira, "He's asking for orders, and I... I can't. Six years I've wanted to say something to him, and now I can't get it out. Boss. You do it. Please.", ['"Lights off, LANTERN. You are home. Rest."', '"New standing order: keep the lamp lit. Guard this yard."'], 30, 0);
      stSet('end', r + 1);
      if (r === 0) { await tell(lan, 'ORDER ACCEPTED. LIGHTS OFF. ...GOOD NIGHT, MIRA.'); L.lamp.emissiveIntensity = .3; chatter(abb, 'The vow is kept. The Vigil is ended. Brothers, lamps down.'); }
      else { await tell(lan, 'ORDER ACCEPTED. STANDING ORDER: KEEP THE LAMP LIT. GUARD THIS YARD. ...GOOD MORNING, MIRA.'); stShow(L.pos, 4, 40); chatter(abb, 'A new vow! Brothers, he has taken a new vow. The Ordo will have to write a liturgy for it.'); }
      await after(3); win(r ? 'LANTERN walked home, and was given a new order. It stands at the edge of the yard with its lamp lit, and it does not sleep.' : 'LANTERN walked home, and was told it could rest. Its lamp is out. It stands in the ruins of the house, facing the door.');
    },
    epi: (ok, f) => ok ? [
      [CREW.intel, f['dead.end'] === 2 ? "He's out by the fence with the lamp on. Dutch has run him a power line. I take my coffee out there in the mornings and tell him what's on the board. He corrects my bearings." : "I sat with him until the lamp went out. Then I sat a while longer. Kenji's buried on the glacier and his machine is home. I'd have had it the other way round, boss. But one of them got here."],
      [STC.abb, f['dead.end'] === 2 ? 'The Ordo has recognised your yard as a shrine with a living sentinel. You will receive pilgrims, Commander. They keep silence and they will touch nothing. They are also generous to bay crews.' : 'The Ordo has recognised your yard as a place of rest. We will send one brother, once a year, to trim a lamp that is not lit. Thank you for letting him stop.'],
      [CREW.intel, "I've sent the survey and Castellan's order to all four families and to every news desk in the sector. One more thing, boss. My rates to this company are halved, as of today. Please don't ask me to explain it."],
    ] : [[CREW.xo, "They've pulled back to regroup, and so have we. LANTERN is still out on the north flats and still walking. We go again at first light, Commander. Nobody takes this yard."]],
    prize(D, add) { stGift(D, 'gear.core', 1); stGift(D, 'arm.las', 1); add('Ordo Ferrum, founding gift for the shrine', 40000); repAdd('ord', 8, 'saw the lamp-bearer home'); repAdd('hel', -10, 'the Sato survey: published, with signatures'); },
  }],
};

