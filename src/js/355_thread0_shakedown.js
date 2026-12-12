/* ============ STORY THREAD 0 — SHAKEDOWN: THE MECH CAME WITH A TEACHER, AND NOBODY WILL HIRE THE COMPANY UNTIL SHE HAS PASSED IT ============ */
/* The first sortie. It is the thread marked `first`, so on a new company's board it is the only card there is (115_first_day.js, storySync), and it is where the controls are taught:
   walking, steering, the torso and both triggers, heat, the jets, the sprint and, for the last few minutes, an actual fight. It is flown on the home range, alone, on the company's own account.
   Nothing in it should be able to strand a player: every lesson has a marker and a key prompt (tutKeys, 445_guide.js), a machine with no jets is excused the jump, somebody who has done all this
   before can go straight to the examination, and the bay crew patch the machine once if the fight goes badly */
Object.assign(CAST, { 9201: { bot: true }, 9203: { build: 'lean', h: 1.68, habit: 'hips', ...stLook('#b5651d', 2, 'scar') } });
const SHK_PL = new THREE.PlaneGeometry(1, 1), SHK_TX = [], SHK_PAIL = std({ color: 0xe6cf8a, metalness: .25, roughness: .6 });
/* what Dutch painted on the targets: three faces (0 cross, 1 a monocle and a moustache, 2 far too pleased with itself) and a bullseye (3) */
const shkTex = i => SHK_TX[i] || (SHK_TX[i] = labelTex(128, 128, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  if (i === 3) { for (const [r, c] of [[62, '#e9e2d0'], [48, '#b8301f'], [34, '#e9e2d0'], [20, '#b8301f'], [7, '#16120c']]) { g.fillStyle = c; g.beginPath(); g.arc(64, 64, r, 0, TAU); g.fill(); } return; }
  g.strokeStyle = g.fillStyle = '#16120c'; for (const x of [40, 88]) { g.beginPath(); g.arc(x, 52, 9, 0, TAU); g.fill(); }
  g.beginPath();
  if (i === 0) { g.moveTo(22, 28); g.lineTo(54, 40); g.moveTo(106, 28); g.lineTo(74, 40); g.moveTo(38, 102); g.quadraticCurveTo(64, 80, 90, 102); }
  else if (i === 1) { g.moveTo(40, 100); g.quadraticCurveTo(64, 112, 88, 100); g.moveTo(30, 82); g.quadraticCurveTo(48, 66, 64, 82); g.quadraticCurveTo(80, 66, 98, 82); g.moveTo(107, 52); g.arc(88, 52, 19, 0, TAU); g.moveTo(104, 66); g.lineTo(112, 104); }
  else { g.moveTo(28, 80); g.quadraticCurveTo(64, 124, 100, 80); g.lineTo(28, 80); g.moveTo(24, 32); g.lineTo(52, 34); g.moveTo(76, 28); g.lineTo(104, 36); }
  g.stroke();
}));
const shkPlate = (par, tx, w, h, x, y, z, rx = 0) => { const m = new THREE.Mesh(SHK_PL, std({ map: shkTex(tx), transparent: true, roughness: .9, metalness: 0 })); m.scale.set(w, h, 1); m.position.set(x, y, z); m.rotation.x = rx; par.add(m); return m; };
/* a kill on the range is not a kill: nothing is counted and nothing goes in the salvage */
const shkFree = e => { e.onDead = () => { if (e.by === 0) { YARD.loot.pop(); P.kills--; } }; return e; };
/* a target: an oil tank on a post with girders for arms and a bucket for a head. It stands as tall as a light mech, it does nothing whatever, and when it has had enough its head comes off */
function shkDummy(x, z, yaw, name, face) {
  const p = gpos(x, z), g = grp(FD.scene, p.x, p.y, p.z, 0, yaw, 0), top = grp(g); FD.misc.push(g);
  cyl(g, M.girder, .45, .7, 6, 0, 3, 0, 0, 0, 0, 8); box(g, M.hazard, 3.2, .6, 3.2, 0, .3, 0);
  cyl(top, M.rust, 2.2, 1.9, 4.4, 0, 7.6, 0, 0, 0, 0, 12); box(top, M.girder, 8.2, .6, .7, 0, 9.3, 0); shkPlate(top, 3, 3.1, 3.1, 0, 7.7, 2.22);
  for (const s of [-1, 1]) { box(top, M.steel, .9, 4.4, .9, s * 4.1, 7.2, 0, 0, 0, s * .1); cyl(top, M.black, .35, .45, 3, s * 4.3, 5.3, 1.2, 1.2, 0, 0, 8); }
  const hd = grp(top, 0, 11, 0); cyl(hd, SHK_PAIL, 1.5, 1.2, 2.3, 0, 0, 0, 0, 0, 0, 12); cyl(hd, M.girder, 1.75, 1.75, .15, 0, 1.15, 0, 0, 0, 0, 12); shkPlate(hd, face, 2.3, 2.3, 0, -.05, 1.46);
  const e = shkFree({ kind: 'struct', team: 1, name, obj: g, pos: g.position, cy: 7.8, r: 3.7, hp: 44, max: 44, nw: true, update() { }, col: circ(x, z, 1.2, p.y + 6) });
  e.crash = () => {
    FD.scene.attach(hd); g.remove(top); FD.misc.push(hd); const v = V3(rand(-8, 8), rand(18, 26), rand(-8, 8)), sp = V3(rand(-5, 5), rand(-3, 3), rand(-5, 5));
    stTick(dt => { v.y -= FD.grav * dt; hd.position.addScaledVector(v, dt); hd.rotation.x += sp.x * dt; hd.rotation.y += sp.y * dt; hd.rotation.z += sp.z * dt; const y = heightAt(hd.position.x, hd.position.z) + 1.1; if (hd.position.y > y || v.y > 0) return true; hd.position.y = y; puff(FD.fx, hd.position, 8, 3, .5, .4, 2, 4); sfx.play('step', .8); return false; });
  };
  FD.ents.push(e); return e;
}
/* a target that moves: a hunter drone with its gun taken out, flying a lazy oval over the butts and paying nobody any attention */
function shkPigeon(c, i) {
  const e = shkFree(mkDrone(c.x, c.z, 1)), rot = e.obj.children.filter(o => o.isGroup); e.name = 'TARGET DRONE'; e.hp = e.max = 20; e.pacify = true; e.rad = 34 + i * 17; e.ang = i * 2.1; e.dir = i % 2 ? -1 : 1;
  e.update = (dt, t) => { for (const r of rot) r.rotation.y += dt * 40; e.ang += e.dir * dt * 12 / e.rad; const x = c.x + Math.sin(e.ang) * e.rad, z = c.z + Math.cos(e.ang) * e.rad * .5; e.pos.set(x, heightAt(x, z) + 14 + i * 4 + Math.sin(t * 1.3 + i * 2) * 2.5, z); e.obj.rotation.set(0, e.ang + e.dir * PI / 2, 0); };
  return e;
}
/* the Table: a block nine metres high and forty across, with a bullseye on the top of it. There is no ramp. That is the lesson.
   It is as wide as it is because a light mech at a walk covers twenty metres a second, and the first landing ought not to need a second try */
function shkTable(p, top = 9, hw = 20) {
  const g = grp(FD.scene, p.x, p.y, p.z), w = hw * 2; FD.misc.push(g);
  box(g, M.dark, w - 1.4, top - 1, w - 1.4, 0, (top - 1) / 2, 0); box(g, M.steel, w, 1, w, 0, top - .5, 0); box(g, M.hazard, w + .3, .9, w + .3, 0, top - 1.5, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(g, M.girder, 1.1, 1.4, top, sx * (hw - .8), top / 2, sz * (hw - .8), 0, 0, 0, 8); noShadow(box(g, M.amber, .7, .7, .7, sx * (hw - .8), top + .4, sz * (hw - .8))); }
  for (const s of [-1, 1]) for (const k of [-1, 1]) { box(g, M.girder, hw - 2, .5, .5, k * hw * .5, top * .45, s * (hw - .55), 0, 0, k * .5); box(g, M.girder, .5, .5, hw - 2, s * (hw - .55), top * .45, k * hw * .5, k * .5); }
  shkPlate(g, 3, 24, 24, 0, top + .04, 0, -PI / 2); rect(p.x, p.z, hw, hw, p.y + top); return { g, top: p.y + top, hw };
}
/* the firing point: four lamp posts and a painted square */
function shkPoint(p) {
  const g = grp(FD.scene, p.x, p.y, p.z); FD.misc.push(g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(g, M.girder, .3, .4, 5, sx * 9, 2.5, sz * 9, 0, 0, 0, 8); noShadow(box(g, M.amber, .8, .8, .8, sx * 9, 5.3, sz * 9)); }
  for (const s of [-1, 1]) { noShadow(box(g, M.hazard, 18, .12, 1, 0, .1, s * 9)); noShadow(box(g, M.hazard, 1, .12, 18, s * 9, .1, 0)); }
  return g;
}
const SHK_GRADE = ['present', 'C', 'B', 'B-plus', 'A', 'A-plus'], shkGrade = (t, a, b) => t < a ? 4 : t < b ? 3 : t < b * 1.6 ? 2 : 1;

STORY.zero = {
  name: 'SHAKEDOWN', sub: 'The mech came with a teacher. The teacher will not let go', col: '#ff9ad0', emp: 'tyr', foe: 'maw', who: STC.mav, first: true,
  forN: 'Our own account', forS: 'OWN ACCOUNT', vsN: 'A syllabus', payL: 'Course deposit, refunded — Pallister Academy',
  open: () => true, wait: 0, flags: ['grade', 'arm'],
  get fin() { return `${YARD.name} has cleared the learner flag from its transponder and is open for contracts. Brokers who ignored the company for a week are returning its calls.`; },
  close: "That's the shakedown flown, Commander. The learner flag is off our transponder and the brokers have started calling. The board's filling now. Pick a contract.",
  again: "She'll want you back on the range, Commander. Until that transponder's clear, no broker will call us. I've put it back on the board. It's our own range, so the damage costs us nothing.",
  note: 'Flown alone, on our own range and on our own account. Nothing damaged out there is charged to the company, and if it goes wrong the card is back on the board at once. Commander Varga briefs it first. Until it is flown, it is the only offer on the board.',
  ch: [{
    title: 'First Day', kind: 'recon', biome: 'desert', mood: 0, seed: 41, diff: 1, pay: 30000, salv: 50, site: 'the Yard', op: 'LEARNER', home: true, solo: true, lay: true,
    tease: "The company's one mech came third-hand from Pallister Academy, a flying school. It was cheap because the school could not remove its instructor program, MAVIS, and she is still installed. She has the transponder announcing a CADET UNDER INSTRUCTION to every broker in the sector, which is why this board is empty. She will not clear it until somebody passes her course: six lessons and a final examination, flown on our own range. Chief Dutch says to pass it.",
    wire: "Our transponder is telling every broker in the sector CADET UNDER INSTRUCTION. It will go on saying so until the instructor's course has been passed.",
    sites: { lz: [0, 22, 0, ''], g1: [4, -128, 30, ''], g2: [-82, -212, 30, ''], g3: [-28, -322, 30, ''], range: [-28, -418, 46, 'FIRING POINT'], butts: [-28, -524, 64, 'THE BUTTS'], table: [-152, -456, 48, 'THE TABLE'], yard: [0, 30, 0, 'THE YARD'] },
    brf: [
      { t: "Take a seat, Commander. This is short, because it isn't a contract. There's no client, no fee, and no opposition that I know of. It's our own range, right outside the yard gate.", show: [['site', 'yard', 'THE YARD', '#ffb21a'], ['card', 'FIRST DAY', ['Not a contract: our own range', 'Flown alone', 'The only card on the board, for a reason']]] },
      { by: CREW.chief, t: "Here's why, boss. That mech came out of a flying school, and the school left its instructor program in her. I've tried to pull it and I can't. It's wired into the transponder, and the transponder is telling every broker in the sector we've got a learner in the seat.", shot: 'who' },
      { by: STC.mav, t: "Good morning, Cadet! I am MAVIS, your Mechanised Arts Virtual Instruction System. Today's syllabus is six lessons and one Final Examination. Successful cadets receive a certificate. Your course has been laid out!", show: [['route', ['yard', 'g1', 'g2', 'g3', 'range'], '#ff9ad0'], ['site', 'butts', 'THE RANGE', '#ff9ad0'], ['face', STC.mav, ['PALLISTER ACADEMY', 'Instructor program, non-removable', 'Cheerful']]] },
      { t: 'The course is walking, steering, gunnery and jump jets. Pass it and she signs you off, the learner flag clears from our transponder, and the brokers start taking my calls. Until then this company has no work. Do what she tells you.', show: [['card', 'THE COURSE', ['1 · Walking', '2 · Steering', '3 · Gunnery', '4 · Moving targets, and heat', '5 · Jump jets', '6 · She will not say']]] },
      { t: "When you're ready, take the lift down to the bay and launch. She'll brief you on everything else once you're moving. Expect her to be thorough.", show: [['clear'], ['site', 'yard', 'THE YARD', '#ffb21a'], ['route', ['yard', 'g1', 'g2', 'g3', 'range'], '#ff9ad0'], ['site', 'butts', 'THE RANGE', '#ff9ad0']] },
    ],
    async run(ms) {
      const S = ms.S, mav = STC.mav, snips = STC.snips, xo = ms.ops, dutch = CREW.chief, PINK = 0xff9ad0, OK = 0x54ff6a, st = player.stats, apron = gpos(0, 14), gr = {}, T0 = () => MS.t;
      const gate = k => { const i = +k[1], nx = S[i < 3 ? 'g' + (i + 1) : 'range'], pv = i > 1 ? S['g' + (i - 1)] : P.pos, G = stGate(S[k], stAng(pv, nx), PINK, 34); G.userData.beam.visible = false; return G; };
      const G = { g1: gate('g1'), g2: gate('g2'), g3: gate('g3') }, lit = k => { G[k].userData.beam.visible = true; }, pass = k => { G[k].userData.lamp.emissive.setHex(OK); G[k].userData.beam.visible = false; sfx.play('ok'); msg('GATE CLEARED', 1.6); };
      shkPoint(S.range); const TB = shkTable(S.table), onTable = () => Math.abs(P.pos.x - S.table.x) < TB.hw - .6 && Math.abs(P.pos.z - S.table.z) < TB.hw - .6 && P.pos.y > TB.top - .8;
      const tg = (dx, dz, name, face) => { const x = S.range.x + dx, z = S.range.z + dz; return shkDummy(x, z, stAng({ x, z }, S.range), name, face); };
      const D = [tg(-78, -64, 'THE LANDLORD', 0), tg(4, -108, 'A TAX INSPECTOR', 1), tg(84, -58, "DUTCH'S BROTHER-IN-LAW", 2)];
      const done = id => setObj(id, null, 1), mark = (id, text, opt) => setObj(id, text, 0, opt);
      if (!st.weapons) { await after(1.5); await tell(dutch, "Hold it there, boss. She's got nothing fitted on either arm, and that instructor's going to want targets shot before she signs anything. Walk her back in and I'll hang a couple of guns on her."); return lose('The KESTREL walked out onto the range with nothing fitted to either arm, and MAVIS will not examine a cadet who cannot shoot. Fit a weapon in the bay and fly it again.'); }

      /* ---- the introduction, and the way round it ---- */
      await after(1.4); tutKeys([['SPACE', 'Carry on after a message'], ['1 – 2', 'Answer a question']]);
      say(mav, 'Good morning, Cadet! I am MAVIS, your Mechanised Arts Virtual Instruction System, installed with the compliments of Pallister Academy. You have completed none of your six lessons. We shall put that right today!');
      say(dutch, "She came with the mech, boss, and I can't get her out. She's got the transponder telling the whole sector there's a student in the seat, and she'll keep it up till you've passed her course. Do what she says and get it passed.");
      const skip = await ask(mav, 'Before we begin, Cadet, I must ask for my records. Have you operated a walking machine before?', ['Never. Start at the beginning.', 'Yes. Take me straight to the examination.'], 30, 0);
      if (skip === 1) { await tell(mav, 'A returning student! How lovely. I have marked lessons one to five as "taken as read". You will be asked to prove it in the examination.'); for (const k in G) { G[k].userData.lamp.emissive.setHex(OK); } }
      else {
        /* ---- 1: walking ---- */
        say(mav, 'Lesson one: walking forward. Hold W and she walks. Take her through the gate ahead of you. S slows her down, and if you keep it held she walks backwards. Off you go!');
        mark('l1', 'LESSON 1 — Walk through the gate'); nav('g', S.g1, 'GATE 1', '#ff9ad0'); lit('g1'); tutKeys([['W', 'Forward'], ['S', 'Reverse']]); const t1 = T0();
        await until(() => near(S.g1, 17)); pass('g1'); done('l1');
        /* ---- 2: steering ---- */
        say(mav, 'Splendid! Lesson two: steering. A turns the legs to the left and D turns them to the right. The next two gates are set off to either side, so you will need both. Keep W held as you turn.');
        let n = 0; mark('l2', () => `LESSON 2 — Steer through the gates · ${n} of 2`); nav('g', S.g2, 'GATE 2', '#ff9ad0'); lit('g2'); tutKeys([['W', 'Forward'], ['A', 'Turn left'], ['D', 'Turn right']]);
        await until(() => near(S.g2, 17)); pass('g2'); n = 1; MS.dirty = true; nav('g', S.g3, 'GATE 3', '#ff9ad0'); lit('g3'); chatter(mav, pick(['Lovely line! Now turn the other way.', 'Nicely steered, Cadet! One more gate.', 'Good! The last gate is off to your other side.']));
        await until(() => near(S.g3, 17)); pass('g3'); n = 2; done('l2'); gr.loco = shkGrade(T0() - t1, 34, 52);
        /* ---- 3: the torso and the triggers ---- */
        say(mav, `Locomotion: ${SHK_GRADE[gr.loco]}. Lesson three is gunnery! The keys steer your legs. The MOUSE turns your torso, and your guns point wherever the torso does. Walk onto the firing point, between the lamps, and stop there.`);
        mark('l3', 'LESSON 3 — Stand on the firing point'); nav('g', S.range, 'FIRING POINT', '#ff9ad0'); tutKeys([['W', 'Forward'], ['S', 'Slow down / reverse'], ['MOUSE', 'Look about']]);
        await until(() => near(S.range, 11)); unnav('g');
        say(dutch, "I built you three targets out of scrap plate, boss, and I painted names on them. They're all people this company owes money to. Take your time and knock them down.");
        say(mav, 'There are three targets, Cadet, and I have set them wide apart so that you must turn your torso to find each one. The LEFT mouse button fires your left arm, which carries the laser. The RIGHT button fires your right arm, which carries the rotary cannon. Your shots land where the ring in the middle of your view is pointing. Begin!');
        D.forEach((e, i) => nav('d' + i, e, 'TARGET', '#ff5a3a')); mark('l3', () => `LESSON 3 — Destroy the targets · ${3 - alive(D)} of 3`); tutKeys([['MOUSE', 'Twist the torso and aim'], ['LEFT BUTTON', 'Left arm'], ['RIGHT BUTTON', 'Right arm']]); const t3 = T0(); let dn = 0;
        while (alive(D)) { await until(() => 3 - alive(D) > dn); dn = 3 - alive(D); D.forEach((e, i) => { if (e.dead) unnav('d' + i); }); MS.dirty = true; if (dn === 1) chatter(dutch, pick(["That's one down, boss. Two to go.", 'Ha! Do the one with the monocle.', 'He had it coming, boss. So do the other two.'])); }
        done('l3'); gr.gun = shkGrade(T0() - t3, 16, 30);
        /* ---- 4: things that move, and heat ---- */
        await tell(mav, `Gunnery: ${SHK_GRADE[gr.gun]}. Now, Cadet, you have twisted your torso, so your legs no longer point the way you are looking. W walks her where the legs point. Press X and the legs turn to face the way you are looking. Use it whenever you lose track of them.`);
        const B = [0, 1, 2].map(i => shkPigeon(S.butts, i)); look(B[0], 'TARGET DRONES');
        say(mav, 'Lesson four: moving targets. I am releasing three target drones, and they are unarmed. Aim the cannon a little ahead of them, because its rounds take time to arrive. Watch the HEAT gauge as you fire. Every shot heats the reactor, and at one hundred percent she shuts down until she has cooled. V vents coolant if it climbs too high.'); B.forEach((e, i) => nav('b' + i, e, 'DRONE', '#ff5a3a')); mark('l4', () => `LESSON 4 — Shoot down the target drones · ${3 - alive(B)} of 3`); tutKeys([['LEFT BUTTON', 'Laser · hits at once'], ['RIGHT BUTTON', 'Cannon · lead the target'], ['X', 'Legs to face front'], ['V', 'Vent coolant']]); const t4 = T0(); let bn = 0;
        while (alive(B)) { await until(() => 3 - alive(B) > bn); bn = 3 - alive(B); B.forEach((e, i) => { if (e.dead) unnav('b' + i); }); MS.dirty = true; if (bn === 2) chatter(mav, 'One drone left, Cadet! Aim ahead of it.'); }
        done('l4'); gr.move = shkGrade(T0() - t4, 18, 36);
        /* ---- 5: the jets ---- */
        if (st.jets) {
          say(mav, `Moving targets: ${SHK_GRADE[gr.move]}. Lesson five: jump jets! Walk to the Table, the block I have marked for you. Hold SPACE and she climbs. Let go and she comes down. The JETS gauge is your fuel, and it refills while you stand on the ground. Land her on top of the Table, please, and stay there.`);
          mark('l5', 'LESSON 5 — Land on top of the Table'); nav('g', V3(S.table.x, TB.top, S.table.z), 'THE TABLE', '#ff9ad0'); tutKeys([['SPACE', 'Jump jets — hold to climb'], ['W', 'Forward, in the air too']]); const t5 = T0(); let on = 0;
          (async () => { await until(() => near(S.table, 52) || onTable()); if (!onTable()) chatter(mav, 'Walk up close to the Table, Cadet. Hold SPACE until you are higher than its edge, then hold W as well and she will carry over the top. Then let go of both keys.'); })();
          (async () => { const t = T0() + 34; await until(() => T0() > t || on >= .5); if (on < .5) chatter(mav, 'A hint, Cadet. If the JETS gauge is empty, let go of SPACE and stand on the ground for a moment. The gauge will not fill while the key is held. Then walk in close and make one long burn.'); })();
          stTick(dt => { on = onTable() && !P.air ? on + dt : 0; return on < .5 && !ms.over; }); await until(() => on >= .5); unnav('g'); done('l5'); gr.jump = shkGrade(T0() - t5, 22, 40); stShow(V3(S.table.x, TB.top, S.table.z), 4, 34);
          await tell(mav, `A gold star! Jump jets: ${SHK_GRADE[gr.jump]}. The jets will also carry you over a wall, or out of a fight that is going badly. Do remember that they are there, Cadet.`);
        } else await tell(mav, `Moving targets: ${SHK_GRADE[gr.move]}. Lesson five is jump jets, and I see that this machine has none fitted. I shall mark the lesson "excused". Do have a set fitted in the bay one day, Cadet. With jets she can climb onto things, and over them.`);
      }
      for (const e of D) if (!e.dead) e.team = 2;
      if (MS.obj.length) { MS.obj.length = 0; setObj('ls', st.jets ? 'LESSONS 1 TO 5 — Passed' : 'LESSONS 1 TO 4 — Passed · 5 excused', 1); }   /* one line for the lot: the list is about to be needed for something else */

      /* ---- 6: the examination nobody was told about ---- */
      tutKeys(null);
      await tell(mav, 'That brings us to the Final Examination! Academy regulations require live opposition, so this morning I placed an advertisement on the open channel. It reads: "WANTED: opponents for a novice pilot. One small machine, no escort, valuable hangar." I have had ever so many replies!');
      const R = [], tail = { name: 'TAILOR', legs: 'rap', torso: 'pod', head: 'can', armL: 'sw1', armR: 'las', back: 'snk', sinks: 2, paint: FAC.maw.paint }; let SN = null, crates = 0;
      const ship = dropship(-34, -6, () => {
        SN = mkMech(-34, -6, tail, 1, { ai: 'guard', skill: .55, hpK: 1.5, yaw: 0 }); SN.name = "SNIPS' TAILOR"; SN.vk = .82; fieldWho(snips, SN); R.push(SN);
        for (const [x, z] of [[-62, 34], [28, -30]]) R.push(mkTank(x, z, 1, { v: 'dingo' })); for (const [x, z] of [[-20, 30], [40, 10]]) { const d = mkDrone(x, z, 1); d.name = 'REAVER DRONE'; R.push(d); }
      }, PI / 2, 1);
      say(xo, "Commander, Varga. A Red Maw dropship just came in over the east fence and it's putting down on our apron. They're answering your instructor's advertisement. Get back to the yard.");
      await until(() => SN); look(SN, 'RED MAW — ON THE APRON'); nav('y', apron, 'THE YARD', '#ff5a3a');
      say(snips, "Afternoon! Snips Halvard, Red Maw Salvage and Clearance. We saw your advert. Don't get up, we'll help ourselves. Lads! Fuel tanks first, then anything with wheels on it.");
      say(dutch, "Boss, they're UNBOLTING my FUEL TANKS! Hold SHIFT and RUN her back here!");
      say(mav, 'Lesson six: sprinting, followed by the Final Examination. Hold SHIFT together with W and she runs. Running heats the reactor quickly, so let go of SHIFT before the HEAT gauge reaches the top. Back to the yard, Cadet! I am timing you.');
      mark('l6', 'FINAL EXAMINATION — Get back to the yard'); tutKeys([['SHIFT + W', 'Sprint — it builds heat'], ['M', 'Map']]); const t6 = T0();
      stTick(dt => { if (ms.over || !alive(R)) return false; if (SN && !SN.dead && !SN.ej && stDist(SN.pos, apron) < 130 && (crates += dt / 60) > 6) crates = 6; return true; });   /* a crate a minute: somebody quick loses nothing */
      await until(() => near(apron, 215) || R.some(e => !e.dead && stDist(e.pos, P.pos) < 150)); gr.run = shkGrade(T0() - t6, 17, 26); for (const e of R) e.alert = true; stMend(1, 'TRAINING SAFETIES OFF — ARMOUR AT FULL');
      say(snips, "Hang about. Is that the student? Lads, it's the STUDENT! One small machine and no escort, just like the advert said. Go on, have its legs off.");
      say(mav, `Sprinting: ${SHK_GRADE[gr.run]}. Now, Cadet, a machine can be shot apart one part at a time. That one carries a SAW on its left arm. Aim at the arm and keep hitting it, and the arm will come off with the saw. The line under your reticle names the part you are aiming at.`);
      done('l6'); unnav('y'); mark('ex', () => `FINAL EXAMINATION — Run the Reavers off the yard · ${alive(R)} left`); mark('arm', "EXTRA CREDIT — Shoot off Snips' saw arm", true); nav('s', SN, 'SNIPS', '#ff5a3a');
      tutKeys([['LEFT / RIGHT BUTTON', 'Fire'], ['S', 'Back away from the saw'], ['R', 'Repair kit'], ['V', 'Vent coolant']]);
      let armOff = false, patched = false, kitTold = false, last = alive(R);
      SN.onKill = () => { unnav('s'); if (!ms.over) say(snips, armOff ? "Right. RIGHT. That's enough, lads, we're leaving! And you can KEEP the arm!" : "I'm out! I'm OUT! Who gives a student live ammunition? Lads, we're leaving!"); };
      stTick(() => {
        if (ms.over || !alive(R)) return false;
        if (!armOff && SN.zones.armL && SN.zones.armL.hp <= 0) { armOff = true; done('arm'); stSet('arm', 1); bonus('Extra credit: one saw arm, detached', 4000); if (!SN.dead) chatter(snips, pick(["My ARM! That's my saw arm! Have you any idea what one of those costs?", "That was my good arm! That was my ONLY good arm!"])); }
        if (!kitTold && P.armor < P.max * .6 && CO.kit > 0) { kitTold = true; chatter(dutch, "You're taking hits, boss. You've a repair kit aboard. Press R and it puts a good piece of your armour back, so use it now."); }
        if (!patched && P.armor < P.max * .3 && !P.dead) { patched = true; stMend(.5, 'BAY CREW — ARMOUR PATCHED'); chatter(dutch, "I've got a crew on the apron with plate and a welder, boss. That's the one patch I can give you. Hold S and back away from that saw!"); }
        if (alive(R) < last) { last = alive(R); MS.dirty = true; if (last === 2 && !SN.dead) chatter(snips, pick(['Mind the PAINT!', "Oi! We'd only just nicked that one!", 'This is NOT what the advert said!'])); }
        return true;
      });
      await until(() => !alive(R)); done('ex'); if (!armOff) setObj('arm', null, 3); unnav('s'); tutKeys(null);
      const left = clamp(P.armor / P.max, 0, 1); gr.exam = left > .65 ? 4 : left > .35 ? 3 : 2; const lost = Math.floor(crates), all = Object.values(gr), avg = all.reduce((a, b) => a + b, 0) / all.length + (armOff ? .6 : 0), word = avg >= 4.2 ? 'with Distinction' : avg >= 3.3 ? 'with Merit' : avg >= 2.4 ? '' : 'for Attendance';
      stSet('grade', clamp(Math.round(avg), 1, 5)); if (!lost) bonus('Nothing stolen from the yard', 5000); else note(`Red Maw got ${lost} crate${lost > 1 ? 's' : ''} of stores onto their dropship before they were seen off.`);
      await after(1.6); stShow(apron, 6, 70);
      say(mav, `Examination complete! The opposition has left the yard, the hangar is still ours, and the cadet has survived. It is my great pleasure to award you the Pallister Certificate of Basic Competence${word ? ', ' + word : ''}.`);
      say(mav, 'I am now required to remove the student flag from your transponder. ...There. You are showing as a licensed commercial operator. I remain installed, Cadet, and I shall be here whenever you would like a refresher.');
      say(xo, `Confirmed. We're showing as ${YARD.name} on every board in the sector, and I have two brokers holding on the line already. Bring her in to the apron, Commander.`);
      note(`MAVIS's report card — ${[['Locomotion', gr.loco], ['Gunnery', gr.gun], ['Moving targets', gr.move], ['Jump jets', gr.jump], ['Sprinting', gr.run], ['Final examination', gr.exam]].filter(r => r[1]).map(([l, v]) => `${l}: ${SHK_GRADE[v]}`).join(' · ')}${armOff ? ' · Extra credit: one arm' : ''}.`);
      if (armOff) YARD.loot.push({ kind: 'gift', key: 'arm.sw1' });
      mark('home', 'Walk her back onto the apron'); nav('y', apron, 'THE APRON', '#8dff6a');
      await until(() => near(apron, 34)); done('home');
      win(`MAVIS has signed the certificate, the Red Maw have left without the fuel, and for the first time the transponder says ${YARD.name}. The board is open.`);
    },
    epi: (ok, f) => ok ? [
      [CREW.chief, f['zero.arm'] ? "He said keep the arm, boss, so I had the lads bring it in. It's a ripsaw, shot about a bit, and it's in the salvage with the rest if you want it fitted. That was good flying for a first day." : "I've been round the fuel tanks, boss, and there's not a mark on them that wasn't there this morning. That was good flying for a first day. Go and get a coffee while I look her over."],
      [STC.mav, f['zero.grade'] >= 4 ? 'Commander! I have filed your certificate with the Academy. Yours is the highest score recorded this year, and I am very proud. Nobody else has sat the course this year. Congratulations!' : 'Commander! I have filed your certificate with the Academy. A refresher course is available whenever you would like one. I do hope you will ask!'],
    ] : [
      [CREW.chief, "She's dented, boss, and nothing worse, and the same goes for you. I'll have her straight by the time you've finished a coffee, and there's no bill because it's our own range. Go back out when you're ready."],
      [STC.mav, 'Not to worry, Cadet! A great many Pallister cadets take the course twice. I have kept your place, and we shall begin again whenever you are ready.'],
    ],
    prize(D, add) { stGift(D, 'gear.sink', 1); CO.kit = Math.max(CO.kit, 1); },
  }],
};
