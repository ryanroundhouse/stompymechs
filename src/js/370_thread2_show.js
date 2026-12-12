/* ============ STORY THREAD 2 — THE GREATEST SHOW: THE CARNIVAL NEEDS A VILLAIN FOR ITS LIVE BROADCAST, AND THEN IT NEEDS RATHER MORE THAN THAT ============ */
Object.assign(CAST, { 9121: { build: 'lean', h: 1.82, habit: 'cross' }, 9123: { build: 'avg', h: 1.7, habit: 'hips' } });
STORY.car = {
  name: 'THE GREATEST SHOW', sub: 'Live, tonight, and not as rehearsed', col: '#ff6ec7', emp: 'hel', foe: 'maw', who: RIV.car.ch, forN: 'The Carnival', vsN: 'The running order', payer: 'THE CARNIVAL',
  open: () => CO.done >= 2, wait: 14, flags: ['bow', 'cast'],
  fin: 'The Carnival closed its season in Mirren Caldera, where the Understudy set off the volcano on cue. Nine million people watched. The Maestro has announced a tour.',
  end: "This company has been on every screen in the sector, Commander. I'm told the yard has a fan club. It also means everybody we fight from now on has seen how you fly.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'Opening Night', kind: 'headhunt', biome: 'urban', mood: 1, seed: 92011, diff: 2, pay: 140000, salv: 20, site: 'Brannoch Arcade', op: 'GREASEPAINT',
    tease: 'The Carnival opens its season tonight with a live broadcast from the old Brannoch Arcade, in which the Maestro fights a villain in single combat. The villain has pulled out. Quintero wants a replacement with a big machine and a bad reputation, and he has asked for you by name. The duel is staged in three acts and you lose in the third. The fee is high.',
    wire: 'The Carnival has lost the villain for its season opener and is advertising for another on every channel. Dario Quintero has asked to speak to the yard.',
    sites: { lz: [-420, 500, 40, 'LZ'], ring: [0, 0, 96, 'THE RING'], left: [-300, -260, 46, 'STAGE LEFT'], right: [320, -200, 46, 'STAGE RIGHT'], back: [40, -560, 52, 'BACKSTAGE'] },
    guests: [RIV.car.ch],
    brf: [
      { t: 'For the record, I advised against taking this contract. The client has asked to brief you himself. Mister Quintero, you have the floor. Keep it short.', show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['card', 'THE JOB', ['A staged duel, broadcast live', 'Client: the Carnival', 'Your part: the villain', 'You lose in the third act']]] },
      { by: RIV.car.ch, t: 'Short, she says! Darlings, tonight the Carnival opens its season live from the Brannoch Arcade, nine million watching, and I fight a monster in single combat. My monster is in bed with shingles. So I need another one by curtain-up, with a big machine and a name the house will boo, and I asked for you.', show: [['site', 'ring', 'THE RING', '#ff6ec7'], ['face', RIV.car.ch, ['Ringmaster of the Carnival', 'Tonight: the hero', 'Has never refused a bet', 'Will be firing blanks. So he says']]] },
      { by: RIV.car.ch, t: 'It runs in three acts. Act one, you make your entrance and wreck my set, so the house knows what you are. Act two is the duel, and I want real hits. My armour can take them and the cameras can tell the difference. Act three, I rally, you go down and you stay down, and I take the bow. Then everybody gets paid.', show: [['card', 'RUNNING ORDER', ['ACT I — the villain arrives. Break the props', 'ACT II — the duel. Make it look real', 'ACT III — the villain falls. Stay down', 'Applause is money: the fee rides on it']]] },
      { t: "His extras hold in the wings, here and here, under his understudy, a man named Vey. They come on in the third act to haul your machine off. The Carnival says all of them are loaded with blanks. I asked to inspect the ammunition and was handed a brochure, so I can't confirm it.", show: [['ally', 'left', 'EXTRAS — STAGE LEFT'], ['ally', 'right', 'EXTRAS — STAGE RIGHT'], ['face', STC.und, ['The Understudy. Has been for eleven years', 'Runs the extras and the pyrotechnics', 'Knows every cue in the show']]] },
      { by: CREW.intel, t: "One thing I can't account for is the backstage lot. The Carnival lists it as prop storage. On the overhead it's a walled yard with its own fuel store, so whatever they keep in there has an engine.", show: [['unk', 'back', 'BACKSTAGE — "PROPS"']] },
      { by: CREW.chief, t: "Your guns stay live, boss. I'm not unloading a machine on a client's say-so. He tells me theirs are all blank. I'd carry a repair kit in the cockpit all the same.", show: [['card', 'FOR THE AVOIDANCE OF DOUBT', ['Your weapons: live', 'Their weapons: "theatrical"', 'The audience: nine million', 'Do not actually kill the client']]] },
      { t: "Follow his running order, go down in the third act, and we collect. On paper it's the easiest fee we'll see this year. I've briefed easy fees before and I didn't enjoy how they went, so stay sharp out there.", show: [['clear'], ['site', 'ring', 'THE RING', '#ff6ec7'], ['ally', 'left', 'EXTRAS'], ['ally', 'right', 'EXTRAS'], ['unk', 'back', 'BACKSTAGE']] },
    ],
    async run(ms) {
      const S = ms.S, mae = RIV.car.ch, und = STC.und, dex = STC.dex, xo = ms.ops, V = RIV.car, cp = { paint: V.paint }, v = ms.v; v.app = 25;
      const clap = d => { v.app = clamp(v.app + d, 0, 100); }, lights = [0, 1, 2, 3, 4, 5].map(i => stBeam(gpos(...stOff(S.ring, i * TAU / 6, 82)), [0xff6ec7, 0xffcf3a, 0x7fe7ff][i % 3], 170, 2.2));
      const Mq = mkMech(S.ring.x, S.ring.z - 30, { ...V.roster[2], paint: V.paint }, 2, { ai: 'hold', name: V.call, hpK: 3, skill: 1.2, yaw: 0 }); Mq.pacify = true; fieldWho(mae, Mq);
      Mq.onKill = () => lose("The Maestro's machine was destroyed on a live broadcast, with the villain standing over the wreck. Nine million people were watching, and all of them saw who did it.", .05);
      stTick(dt => { if (ms.over) return false; if (v.act) clap(-dt * (v.live ? .25 : .8)); if (Math.random() < dt * (v.app / 60)) stFire(S.ring.x + rand(-90, 90), S.ring.y + rand(50, 95), S.ring.z + rand(-90, 90), ...pick([[1, .3, .6], [1, .8, .3], [.4, .8, 1]]), 50, 20); return true; });
      setObj('a', 'Take your mark in the Ring'); nav('r', S.ring, 'YOUR MARK', '#ff6ec7');
      await after(3); chatter(dex, "Good EVENING, viewers, live from the Brannoch Arcade! I'm Dex Halloway and I'll be calling it for you tonight. The Maestro is standing in the Ring, the lights are up, and we are waiting on the villain!");
      await until(() => near(S.ring, 110));
      await tell(mae, "Darling! You're late, and that's perfect, the house has been waiting for you. Give them something to boo. Places, everybody! We are LIVE!");
      /* ACT I */
      v.act = 1; unnav('r'); setObj('a', null, 1); setObj('p', () => `APPLAUSE ${stBar(v.app)}`); const props = [...spawn({ drone: 6 }, S.ring.x, S.ring.z, 50, 90, 1), ...spawn({ turret: 2 }, S.ring.x, S.ring.z, 60, 80, 1)];
      for (const e of props) { e.name = e.kind === 'drone' ? 'CONFETTI DRONE' : 'FOOTLIGHT'; e.hp = e.max = e.kind === 'drone' ? 22 : 50; e.alert = true; e.onKill = () => { clap(8); stFire(e.pos.x, e.pos.y + 4, e.pos.z, 1, .8, .3, 40, 16); }; }
      setObj('m', () => `ACT I — break the props: ${alive(props)} left`); chatter(dex, "And HERE comes the villain! Look at the SIZE of that machine! Boo it, viewers! Boo it from your sofas!");
      await until(() => !alive(props)); setObj('m', null, 1);
      /* ACT II */
      v.act = 2; setTeam([Mq], 1, { ai: 'hunt', alert: true }); let dealt = 0, hp0 = Mq.hp, slain = 0;
      stTick(() => { if (ms.over || v.act !== 2) return false; if (Mq.hp < hp0) { dealt += hp0 - Mq.hp; while (dealt > 30) { dealt -= 30; clap(4); } } if (Mq.hp < Mq.max * .45) { Mq.hp = Mq.max * .8; slain++; if (slain === 1) chatter(mae, "OH! I am SLAIN! ...No, wait, that's act three. Carry on, darling, carry on."); } hp0 = Mq.hp; return true; });
      await tell(mae, "Act two, the duel! Hit me, darling, and hit me properly. The house can tell when you're holding back. Keep off the cockpit, that's all I ask."); setObj('m', () => 'ACT II — the duel: hit the Maestro, and make it look real');
      await until(() => v.app >= 78 || slain >= 2); chatter(dex, "Oh, that's a HIT! The Maestro is REELING, viewers! The villain's all over him! Is tonight the night he goes down?");
      /* and then somebody changes the programme */
      await after(4); v.act = 3; v.live = true; setTeam([Mq], 0, { ai: 'hold' }); Mq.pacify = true;
      await tell(und, "Ladies and gentlemen: a change to tonight's programme. The part of the Maestro, which I have understudied for eleven years, will from this evening be played by nobody at all.");
      const X = [...spawn({ mech: 2, tier: 1 }, S.left.x, S.left.z, 0, 30, 1, { ...cp, name: 'EXTRA', skill: 1 }), ...spawn({ mech: 2, tier: 1 }, S.right.x, S.right.z, 0, 30, 1, { ...cp, name: 'EXTRA', skill: 1 })]; for (const e of X) { e.alert = true; e.focus = Mq; } look(X[0], 'THE EXTRAS'); sfx.play('alarm');
      await tell(xo, "Commander, the extras are moving out of both wings ahead of their cue, and they're firing live rounds. All of it's going at the Maestro. Protect the client.");
      await tell(mae, 'Lucien? Those are LIVE. Lucien! I am loaded with CONFETTI!'); setObj('m', () => `Keep the Maestro alive — he is armed with confetti · ${alive(X)} extras`); nav('q', Mq, 'THE MAESTRO', '#ff6ec7');
      chatter(dex, "This isn't in my running order. This is NOT in my running— keep rolling. KEEP ROLLING!"); for (const e of X) e.onKill = () => clap(9);
      await until(() => alive(X) <= 1);
      const U = stBig(mkMech(S.back.x, S.back.z, { ...V.roster[3], paint: { ...V.paint, pri: 0x2a1030, acc: 0xb48cff } }, 1, { name: 'THE UNDERSTUDY', hpK: 2.2, skill: 1.35 }), 1.15); U.alert = true; U.focus = Mq; fieldWho(und, U); const B2 = spawn({ mech: 1, tank: 2, tier: 1 }, S.back.x, S.back.z, 20, 50, 1, { ...cp, name: 'STAGEHAND' }); for (const e of B2) e.alert = true;
      look(U, 'THE UNDERSTUDY'); await tell(mae, "That's the Calliope coming out of the backstage lot. He's taken MY Calliope, the heaviest machine I own! Darling, I've nothing aboard but confetti. You'll have to play the hero for this scene. Drive him off!");
      nav('u', U, 'THE UNDERSTUDY', '#b48cff'); setObj('m', () => 'Keep the Maestro alive · drive off the Understudy');
      await until(() => U.dead || U.hp < U.max * .4);
      if (!U.dead) { U.inv = true; leave([U, ...B2]); unnav('u'); await tell(und, 'Very well. I know when a scene has gone against me, and I shall make my exit. But I know every cue in this show, Dario, and I am leaving with the keys to the pyrotechnics store.'); }
      clap(20); stShow(S.ring, 8, 80);
      const r = await ask(mae, "Well! That wasn't the show I wrote, darling, and the house liked it better. The cameras are still running and every one of them is on you. How do we end it?", ['Take the bow together.', "It's your stage. Take the bow alone.", 'Shoot his hat off.'], 22, 0);
      stSet('bow', r + 1);
      if (r === 0) { chatter(dex, "The hero and the villain are taking the bow TOGETHER! I've never seen that done in this ring! Listen to that crowd!"); clap(15); } else if (r === 1) say(mae, "Generous, darling. I'll take it, and I'll remember who gave it to me.");
      else { _v.copy(Mq.pos); _v.y += Mq.cy * 2 + 2; explode(FD.fx, _v.clone(), .8); sfx.play('cannon'); clap(30); await tell(mae, 'MY HAT—'); chatter(dex, 'THE VILLAIN SHOOTS HIS HAT OFF! WHAT AN ENDING! GOODNIGHT, BRANNOCH!'); }
      stShow(S.ring, 10, 90); stPay(`Broadcast bonus — applause ${Math.round(v.app)}%`, v.app * 700); await after(3);
      win('The villain saved the hero, live, in front of nine million people. The Carnival is calling it the best opening night it has ever had.');
    },
    epi: (ok, f) => ok ? [
      [RIV.car.ch, f['car.bow'] === 3 ? "The hat's in a glass case in the foyer, darling, hole and all, with your name on a brass plate under it. Nobody has ever upstaged me on my own stage before. The house loved it, so I've decided I did too." : 'Nine million, darling. NINE! The switchboard\'s had calls all night asking for you. They\'re asking for "the villain", but it\'s you they mean.'],
      [STC.dex, "Dex Halloway. I've called four hundred shows for the Carnival, and tonight was the first where I didn't know the ending before I sat down. I've never called a better one. Please don't ever do that to me again."],
      [CREW.intel, "I've been through the Carnival's losses. Vey left with the Calliope, about a dozen stagehands and the keys to their whole pyrotechnics store. He didn't take all that to go into hiding. I'd expect another broadcast."],
    ] : [
      [RIV.car.ch, 'We cut to an advertisement, darling, and told the house it was a technical fault. They believed it. We go again tonight, from the top.'],
    ],
    prize(D, add) { stGift(D, 'gear.cool', 1); rivRel('car', 10, 'opening night at the Brannoch Arcade'); },
  }, {
    /* ---------------- II ---------------- */
    title: 'The Last Act', kind: 'strike', biome: 'volcanic', mood: 1, tod: 'dusk', seed: 92027, diff: 4, pay: 240000, salv: 30, site: 'Mirren Caldera', op: 'CURTAIN',
    tease: "The Understudy has a show of his own. He has taken the Carnival's pyrotechnics, its announcer and a third of its troupe to the floor of Mirren Caldera, built a stage on the lava and gone on air, and his ratings are climbing. The Maestro wants his announcer back and the broadcast closed, live. He is flying with you, and he says his lance is carrying real ammunition this time.",
    wire: '"THE GRAND FINALE — one night only, from inside a volcano." A pirate broadcast is taking the Carnival\'s audience, and the Maestro wants his villain back.',
    sites: { lz: [-600, -400, 40, 'LZ'], m1: [-220, 60, 52, 'MAST · PROMPT SIDE'], m2: [220, -320, 52, 'MAST · OPPOSITE PROMPT'], m3: [100, 400, 52, 'MAST · THE GODS'], stage: [540, 100, 96, 'THE STAGE'] },
    guests: [RIV.car.ch],
    brf: [
      { t: "The target is Lucien Vey, the Understudy. He walked out of the Brannoch Arcade with the Carnival's heaviest machine and the keys to its pyrotechnics store. This is where he took them.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'stage', 'THE STAGE', '#b48cff'], ['card', 'THE JOB', ['Close a pirate broadcast in Mirren Caldera', 'Recover the announcer, Dex Halloway', 'The Maestro and his lance fly with us']]] },
      { by: RIV.car.ch, t: "He's built himself a stage on a live volcano, darlings, and I'm furious that I didn't think of it first. He goes out through three relay masts. While those stand he has an audience, and I know Lucien. As long as somebody's watching, he won't stop.", show: [['foe', 'm1', 'MAST · PROMPT SIDE'], ['foe', 'm2', 'MAST · OPPOSITE PROMPT'], ['foe', 'm3', 'MAST · THE GODS'], ['card', 'HIS RATINGS', ['Three relay masts carry the broadcast', 'Each one down takes a third of his audience', 'No audience, no Understudy']]] },
      { by: CREW.intel, t: "Each mast has a guard detail drawn from his stagehands. They're in Carnival machines and they fight the Carnival way. Fast, loud, and light on armour. The masts are too far apart to cover each other, so take them in whatever order suits you.", show: [['ring', 'm1', 130, ''], ['ring', 'm2', 130, ''], ['ring', 'm3', 130, ''], ['route', ['lz', 'm1', 'm3', 'stage'], '#8dff6a']] },
      { by: CREW.intel, t: "The stage is harder. Vey is in the Calliope, and my source says he's rebuilt her bigger. He's calling her the Grand Finale. I don't know what he's done to the ground around the stage. He left with every pyrotechnic charge the Carnival owned, so assume it's rigged.", show: [['foe', 'stage', 'THE GRAND FINALE'], ['unk', [400, 60], 'APPROACH — UNKNOWN'], ['face', STC.und, ['Eleven years in the wings', 'Knows every cue the Carnival has', 'Wants an ending. Any ending']]] },
      { by: CREW.chief, t: "That caldera's live, boss. The red stuff is lava. Walk a machine through it and you'll cook her, and lose plate off the legs while you're at it. Your sinks will run hot the whole time you're down there, so fit more than you'd normally carry.", show: [['card', 'MIRREN CALDERA', ['Active. Ashfall, and worse on no notice', 'Lava: heat and armour loss on contact', 'Heat sinks run hot here']]] },
      { t: 'Orders. Drop the three masts, then take the stage. The announcer comes home with us. And Mister Quintero, your lance is carrying live ammunition tonight. I inspected the magazines myself.', show: [['clear'], ['foe', 'm1', 'MAST'], ['foe', 'm2', 'MAST'], ['foe', 'm3', 'MAST'], ['foe', 'stage', 'THE GRAND FINALE']] },
    ],
    async run(ms) {
      const S = ms.S, mae = RIV.car.ch, und = STC.und, dex = STC.dex, xo = ms.ops, V = RIV.car, dark = { ...V.paint, pri: 0x2a1030, acc: 0xb48cff }, cp = { paint: dark }, v = ms.v; v.rat = 100;
      const L = rivLance('car', P.pos.x + 26, P.pos.z + 12, 0, { ai: 'follow', lead: PE, yaw: P.yaw }), Mq = L[0];
      const masts = ['m1', 'm2', 'm3'].map(k => { const m = mkStruct('comm', S[k].x, S[k].z, 1, { name: 'RELAY MAST', hpK: 1.3 }); foes(.7, S[k].x, S[k].z, 20, 70, { ...cp, ai: 'guard', name: 'STAGEHAND' }); spawn({ turret: 2 }, S[k].x, S[k].z, 26, 40, 1); stBeam(S[k], 0xb48cff, 200, 1.6); m.onKill = () => { v.rat -= 30; msg(`MAST DOWN — HIS RATINGS: ${v.rat}%`, 3.5); }; nav(k, m, 'MAST', '#ff5a3a'); return m; });
      setObj('m', () => `Cut the broadcast — ${alive(masts)} masts standing`); setObj('r', () => `THE UNDERSTUDY'S RATINGS ${stBar(v.rat)}`);
      const F = stBig(mkMech(S.stage.x, S.stage.z, { ...V.roster[3], paint: dark }, 1, { ai: 'hold', name: 'THE GRAND FINALE', hpK: 4.2, skill: 1.4, yaw: stAng(S.stage, S.lz) }), 1.6); F.inv = true; F.pacify = true; fieldWho(und, F);
      for (let i = 0; i < 6; i++) stBeam(gpos(...stOff(S.stage, i * TAU / 6, 70)), i % 2 ? 0xb48cff : 0xff5a3a, 190, 2.4);
      stTick(dt => { if (ms.over || F.dead) return false; if (Math.random() < dt * .6) stFire(S.stage.x + rand(-80, 80), S.stage.y + rand(60, 110), S.stage.z + rand(-80, 80), ...pick([[.7, .4, 1], [1, .3, .2], [1, .8, .3]]), 50, 22); return true; });
      await after(4); await tell(mae, "Real ammunition, darling! I'd forgotten how heavy she rides with full magazines. You have the lead tonight. My lance is behind you and we'll follow your cues.");
      chatter(dex, 'This is Dex Halloway, live from Mirren Caldera, and I\'ve been handed a card to read. It says, "The Understudy is magnificent." Viewers, the man who handed it to me is holding a gun.');
      await until(() => alive(masts) < 3); chatter(und, 'You have cut one mast, villain, and taken a third of my house with it. I have played to smaller. The show goes on.');
      await until(() => alive(masts) < 2); chatter(dex, "And a second mast is DOWN, viewers! That leaves one feed on the air. I've been told to say I'm sorry to see it go.");
      await until(() => !alive(masts)); setObj('m', null, 1); for (const k of ['m1', 'm2', 'm3']) unnav(k);
      await tell(und, 'Dark. You have put me in the DARK. ...Very well. I shall play the finale to an empty house, and I shall play it to the end. Come to the stage, villain.');
      setObj('s', 'Go to the stage'); nav('s', S.stage, 'THE STAGE', '#b48cff');
      /* nobody briefed the approach: he has wired it, and he is calling the cues */
      await until(() => near(S.stage, 330));
      look(F, 'THE GRAND FINALE'); await tell(xo, "That machine on the stage is the Calliope, Commander, rebuilt and carrying a great deal more armour. And I'm reading charges going live under the ground between you and the stage. A lot of them.");
      await tell(mae, "Those are MY charges! That's my third-act barrage, darling, I designed that cue myself. It walks across the ground in threes on either side and it never touches the centre aisle. Keep to the aisle and stay behind me!");
      const aisle = stAng(S.stage, P.pos); let cue = 0; msg('PYRO CUES — KEEP TO THE CENTRE AISLE', 4);
      stTick(dt => { if (ms.over || v.pyro === false) return false; if ((cue -= dt) > 0) return true; cue = 2.2; for (let i = 0; i < 7; i++) { const side = (i < 3 ? -1 : 1) * (34 + (i % 3) * 30 + rand(8)), d = rand(90, 310), [x, z] = stOff(S.stage, aisle + side / d, d); if (i !== 6) shell(x, z, 60, 15, 1.6 + i * .12); } return true; });
      await until(() => near(S.stage, 150)); v.pyro = false; F.inv = false; F.pacify = false; F.ai = 'hunt'; F.alert = true; setObj('s', null, 1); setObj('f', () => `Bring down THE GRAND FINALE — ${Math.max(0, Math.round(F.hp / F.max * 100))}%`); nav('s', F, 'THE GRAND FINALE', '#b48cff');
      await tell(und, 'For eleven years I stood in the wings and watched him take the bow. Tonight the stage is mine, and so is the mountain under it. Places!');
      /* his flame effects: a ring of charges round wherever he is standing, every few seconds */
      let ringT = 5; stTick(dt => { if (ms.over || F.dead || F.yield) return false; if ((ringT -= dt) > 0) return true; ringT = 8; for (let i = 0; i < 8; i++) { const [x, z] = stOff(F.pos, i * TAU / 8 + rand(.3), 30); shell(x, z, 45, 13, 1.8); } return true; });
      await until(() => F.dead || F.hp < F.max * .5);
      if (!F.dead) {
        const st = EV.B.storm; weatherShift(st[1], st[2], st[3], 8); P.shake += .8; sfx.play('boom', 1.6); msg('THE CALDERA IS ERUPTING — ON CUE', 5);
        await tell(und, 'And now the mountain! I have had charges laid in the vent since Tuesday. Nobody has EVER closed a show like this!');
        chatter(mae, "He's set off the volcano for a curtain, darling. I taught him to finish big. Watch the sky, it's coming down on all of us!");
        let bombT = 1, bombs = 26; stTick(dt => { if (ms.over || F.dead || bombs <= 0) return false; if ((bombT -= dt) > 0) return true; bombT = rand(.7, 1.4); bombs--; const [x, z] = stOff(P.pos, rand(TAU), rand(10, 70)); shell(x, z, 55, 14, 2.2); return true; });
        await until(() => F.dead || F.hp < F.max * .12);
      }
      let r = 0;
      if (!F.dead) {
        F.yield = true; F.inv = true; F.pacify = true; F.ai = 'hold'; setObj('f', 'THE GRAND FINALE — spent', 1);
        await tell(und, '...That was everything I had. Every charge is fired and every cue is spent. Dario. Tell me it was good.');
        await tell(mae, "It was the best finale I've ever seen, Lucien, and I'll never forgive you for it. ...Darling, he's beaten and he's yours. You decide.");
        r = await ask(mae, 'How does it end?', ['Bring the curtain down. Finish it.', 'The Carnival needs a villain. Hire him.'], 22, 1);
        if (r === 0) { F.inv = false; killEnt(F, 0); await tell(mae, "Curtain. ...He'd have wanted it quick, darling. He always told me my endings ran long."); }
        else { leave([F]); await tell(und, 'A contract? As the VILLAIN? With my name on the bill? ...Second billing. I have waited eleven years for any billing at all. I accept.'); }
      }
      stSet('cast', F.dead ? 1 : 2); stShow(S.stage, 12, 100); chatter(dex, "This is Dex Halloway, alive and back with the Carnival! That's the show, viewers. Goodnight from Mirren Caldera!");
      await after(4); win(stGet('cast') === 2 ? 'The Understudy closed his own show in an erupting caldera, and was hired out of the wreckage as the Carnival\'s permanent villain.' : 'The Understudy played his finale to the end and died on his own stage in an erupting caldera. The Carnival has its announcer back.');
    },
    epi: (ok, f) => ok ? [
      [RIV.car.ch, f['car.cast'] === 2 ? 'The posters are up, darling. "THE UNDERSTUDY — you will LOVE to hate him." He\'s asked for a dressing room of his own, so I\'ve given him the one I was keeping for you.' : "I've had his name put up over the door of the pyrotechnics shop, darling. Eleven years, and he never missed a cue. He wanted it above the title and I never gave it to him."],
      f['car.cast'] === 2 ? [STC.und, 'I have second billing. My name is under the title and over the animal acts. You could have finished it in the caldera, villain, and you gave me a part. Nobody had offered me one in eleven years. Thank you.'] : null,
      [STC.dex, "Dex Halloway again. The eruption wasn't in anybody's running order and I called every second of it. Don't tell the Maestro I said so, but Vey put on the better show."],
      [CREW.chief, "The Carnival sent a crate round, boss, stencilled FRAGILE, PYROTECHNIC, DO NOT REHEARSE NEAR. I've had the lid off and it's live ordnance. It's in stores. Come down and have a look."],
    ] : [
      [RIV.car.ch, "He's still on the air, darling, and his ratings are up, because he's showing the footage of us leaving. We go again. I won't have that be the last the house sees of me."],
    ],
    prize(D, add, f) { stGift(D, 'back.rak', 1); stGift(D, 'arm.mis', 1); add('Broadcast residuals', 28000); rivRel('car', 14, f['car.cast'] === 2 ? 'the Last Act: found the Carnival a villain' : 'the Last Act at Mirren Caldera'); },
  }],
};

