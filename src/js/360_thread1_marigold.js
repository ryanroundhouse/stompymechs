/* ============ STORY THREAD 1 — MARIGOLD: A MINING TOWN ON TRACKS, THE COMPANY THAT HOLDS ITS DEBT, AND AN ELEVEN-YEAR-OLD ON THE RADIO ============ */
Object.assign(CAST, { 9101: { build: 'heavy', h: 1.6, habit: 'hips', ...stLook('#b8b8b8', 3, 'headset') }, 9103: { build: 'slim', h: 1.34, habit: 'stand', ...stLook('#1b1b1b', 3, 'headset', '#c68642') }, 9107: { build: 'lean', h: 1.86, habit: 'back', ...stLook('#3b2416', 0, 'glasses') } });
STORY.mar = {
  name: 'MARIGOLD', sub: 'A town that would rather not be repossessed', col: '#ffc94a', emp: 'tyr', foe: 'vom', who: STC.ma, open: () => true, wait: 2, flags: ['pip', 'truce', 'ram', 'toll', 'hale'],
  fin: 'At Long Acre the mining town of Marigold stood up on four legs, walked to Kessel Ridge and trod a siege battery flat. Vance-Okoro has written the asset off. Few people outside the valley believed the first reports.',
  end: "That town owes us a favour, Commander, and it can walk now. I'm keeping the Mayor's channel on file.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'The Slowest Getaway', kind: 'escort', biome: 'desert', mood: 0, seed: 91011, diff: 2, pay: 150000, salv: 30, site: 'Saltpan Reach', op: 'SLOW TRAIN',
    tease: "Marigold is a mining crawler, forty-six metres of track with a town of two hundred built on her deck. She left her moorings on Saltpan Reach an hour ahead of the bailiffs. Vance-Okoro holds the town's debt and means to seize the crawler with the houses still on her. The Mayor wants an escort to Thresher Gap, where the company's writ ends. She is offering what is in the town strongbox, and a hot meal.",
    wire: "A mining town on tracks has left Saltpan Reach with Vance-Okoro's bailiffs an hour behind it. Its mayor is on an open channel, asking for mercenaries.",
    sites: { lz: [-620, 470, 40, 'LZ'], town: [-500, 370, 62, 'MARIGOLD'], w1: [-180, 200, 46, 'DRY WELLS'], w2: [200, -120, 48, 'THE RIBS'], gate: [600, -480, 62, 'THRESHER GAP'], repo: [-250, -420, 50, 'V-O CAMP'] },
    roads: [['town', 'w1', 'w2', 'gate']],
    brf: [
      { t: "Listen up. There's no broker on this one. The offer came in clear on an open channel, from a woman who identified herself as the Mayor of Marigold.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['card', 'THE JOB', ['Escort one vehicle across Saltpan Reach', 'Client: the town of Marigold, population 212', 'Opposition: Vance-Okoro Asset Recovery']]] },
      { t: "It's a one-vehicle escort, and the vehicle is the town. Marigold is a mining crawler, forty-six metres of her, with two hundred civilians living on her back. Vance-Okoro bought the debt, and they've sent Asset Recovery to seize the crawler with everybody still aboard.", show: [['site', 'town', 'MARIGOLD', '#ffc94a'], ['face', STC.ma, ['Mayor. Also the driver', 'Has run the town for thirty years', 'Asked us to "bring a big one"']]] },
      { t: "She's making for Thresher Gap. Vance-Okoro's writ ends at that ridge line, and a fresh court order will take them a week. The run is fourteen hundred metres. A crawler that size makes walking pace, so plan on most of the afternoon.", show: [['route', ['town', 'w1', 'w2', 'gate'], '#ffc94a'], ['site', 'gate', 'THRESHER GAP', '#8dff6a'], ['card', 'ROUTE', ['Dry Wells — the Ribs — Thresher Gap', '1.4 km at a brisk walk', 'She slows under fire. She does not stop']]] },
      { by: CREW.intel, t: "Opposition is Asset Recovery's field team, working out of this camp. Light mechs, some armour, one drone flight. The assessor in charge is a man named Hale. Everything I have on him says he'd sooner serve papers than open fire. The people he reports to aren't that patient.", show: [['foe', 'repo', 'V-O RECOVERY TEAM'], ['ring', 'repo', 260, 'PATROLS'], ['face', STC.hale, ['Assessor, Asset Recovery', 'Meticulous. Not known to be cruel', 'Carries the paperwork in triplicate']]] },
      { by: CREW.intel, t: "There are two holes in my picture. I have nothing on the Gap itself. The last overhead pass was dust from one end to the other, so treat it as unscouted. And the forecast says clear skies all day, but it comes from the Saltpan Reach station, and I wouldn't plan around anything they put out.", show: [['unk', 'gate', 'UNCONFIRMED'], ['unk', 'w2', 'WEATHER?']] },
      { by: CREW.chief, t: "I've had my hands inside that class of crawler, boss. Hadley-Voss built them thick, and she'll soak up more fire than you'd believe. What she can't do is turn. She won't dodge and she won't back up, so whatever they aim at her is going to land. Keep them off her tracks.", show: [['card', 'MARIGOLD', ['Hadley-Voss Type 9 crawler, about 80 years old', '2,100 tonnes with the town aboard', 'Armour: considerable. Agility: none', 'Do not stand in front of her']]] },
      { t: 'Orders. Link up with the Mayor at the town, stay on that crawler all the way to the Gap, and keep Recovery off her for fourteen hundred metres. She sets the pace. You hold the escort.', show: [['clear'], ['site', 'town', 'MARIGOLD', '#ffc94a'], ['route', ['town', 'w1', 'w2', 'gate'], '#ffc94a'], ['site', 'gate', 'THRESHER GAP', '#8dff6a'], ['foe', 'repo', 'V-O RECOVERY TEAM']] },
    ],
    async run(ms) {
      const S = ms.S, ma = STC.ma, pip = STC.pip, hale = STC.hale, xo = ms.ops, vo = { paint: FAC.vom.paint }, mw = { paint: FAC.maw.paint, tier: 0 };
      const M = stCrawler(S.town, stRoad([S.town, S.w1, S.w2, S.gate]), { halt: true }), togo = () => Math.round(stDist(M.pos, S.gate) / 10) * 10; fieldWho(ma, M); fieldWho(pip, M);
      M.onKill = () => lose('Marigold burned on the flats, well short of Thresher Gap. Her people got off on foot. Vance-Okoro took possession of the wreck.', .1);
      stTick(() => { if (ms.over || M.dead) return false; M.slow = !ms.v.ram && FD.t0.some(e => e.team === 1 && e.kind !== 'struct' && e.kind !== 'turret' && stDist(e.pos, M.pos) < 120) ? .5 : 1; return true; });
      nav('m', M, 'MARIGOLD', '#ffc94a'); setObj('a', 'Walk out to Marigold and meet the Mayor');
      await after(3); chatter(ma, "You're the escort? Hester Oyelaran, Mayor of Marigold. I'm driving her as well, so you'll get short answers. Walk over here where I can see you.");
      await until(() => near(M.pos, 135));
      await tell(pip, "Is that the mech? MA. IT'S THE MECH. Hello! I'm Pip, I do the radio, I'm eleven. Your mech's got really big feet. I'm going to call you Biscuit.");
      const r0 = await ask(ma, "That's my granddaughter. She runs the radio. Vance-Okoro bought our debt on Tuesday and the bailiffs were here Wednesday, so we're leaving today. We make for Thresher Gap and we don't stop. You ready?", ['Roll her out, Mayor.', 'Biscuit?', "Two hundred people on one crawler. I've flown worse."], 20, 0);
      if (r0 === 1) { chatter(pip, 'Because of the FEET. Keep up, Biscuit!'); stSet('pip', 1); } else if (r0 === 2) chatter(ma, "And I've driven worse, mercenary. Engines!");
      M.halt = false; sfx.play('servo'); setObj('a', null, 1); setObj('m', () => `Escort Marigold to Thresher Gap — ${togo()} m to run`); nav('g', S.gate, 'THRESHER GAP', '#8dff6a');
      /* the first notice */
      await until(() => stDist(M.pos, S.town) > 100);
      const r1 = await ask(hale, 'Vehicle designated MARIGOLD, and escort. This is Assessor Hale, Vance-Okoro Asset Recovery. The vehicle and everything aboard it are company property under a lien. You are required to halt. If you halt now, nothing will have to be itemised.', ["She's not stopping, Assessor.", 'Itemised?', '(Say nothing.)'], 18, 2);
      look(stFrom(.75, M.pos, stAng(M.pos, S.repo), 300, { ...vo, focus: M })[0], 'V-O RECOVERY TEAM'); msg('V-O RECOVERY TEAM INBOUND', 3); sfx.play('alarm');
      say(hale, r1 === 1 ? 'Damaged property is entered on the return one line at a time. It takes several days, and I would prefer to avoid it. ...Recovery team, proceed.' : r1 ? 'No reply received. That will be entered in the minutes. Recovery team, proceed.' : 'Then I am required to proceed. Let the record show that a request to halt was made first.');
      /* Dry Wells: nobody briefed a thrown track */
      await until(() => M.past(S.w1));
      M.halt = true; _v.copy(M.pos); _v.y += 3; explode(FD.fx, _v.clone(), 1.6); sfx.play('clang'); P.shake += .3;
      await tell(ma, "That bang was the port track pin. We're stopped. My fitters need ninety seconds to drift a new one in, so hold them off us till then. Pip, get your head inside.");
      chatter(pip, "I'm HELPING. Biscuit, don't let them shoot my house! It's the blue one!");
      const t0 = ms.t + 90; setObj('h', () => `Hold at Dry Wells while the track is pinned — ${secs(t0)}`);
      look(stFrom(.7, M.pos, stAng(M.pos, S.repo) + .5, 280, { ...vo, focus: M })[0], 'V-O RECOVERY TEAM'); say(xo, "They've seen her stop, Commander. Second recovery team coming in off the camp road. Keep them away from her tracks.");
      await after(42); if (ms.t < t0) stFrom(.6, M.pos, stAng(M.pos, S.repo) - .9, 280, { ...vo, focus: M });
      await until(() => ms.t >= t0); setObj('h', null, 1); M.halt = false; say(ma, "Pin's in and it's holding. We're rolling!");
      /* the Ribs: a sandstorm, and what comes with it */
      await until(() => stDist(M.pos, S.w1) > 110);
      const st = EV.B.storm; weatherShift(st[1], st[2], st[3], 12); await tell(CREW.intel, "Mira. Scratch the clear skies. There's a sandstorm front coming up from the south and it's moving fast. That forecast was the Saltpan Reach station's. Visibility's about to drop.");
      await after(7);
      const maw = () => stFrom(.8, M.pos, stAng(S.w1, S.w2) + PI / 2 + rand(-.4, .4), 230, { ...mw, focus: M }); let G = maw(); msg('UNKNOWN CONTACTS IN THE STORM', 3); sfx.play('alarm'); look(G[0], 'UNKNOWN CONTACTS');
      await tell(xo, "New contacts inside the storm, Commander. They aren't Vance-Okoro. That's Red Maw paint. Raiders, and they're going for the town.");
      chatter(pip, "Biscuit? There's people in the sand. They've got teeth painted on.");
      const r2 = await ask(hale, 'This is Hale. Those machines are Reavers. They will strip that town to the axles with the residents still aboard, and a stripped asset is a write-off. I propose a truce until the storm has passed. I am recording it as an accounting decision.', ['Truce. Put your guns on the Reavers.', 'No deals with bailiffs.'], 18, 0);
      if (r2 === 0) {
        stSet('truce', 1); ms.v.voA = spawn({ mech: 2, tank: 1, tier: 1 }, ...stOff(M.pos, stAng(M.pos, S.repo), 150), 0, 30, 0, { paint: FAC.vom.paint, ai: 'follow', lead: M, skill: 1, name: 'V-O RECOVERY' });
        say(hale, 'Recovery team, amended instruction. The town is to be protected until further notice. ...Yes. I am aware of what I said this morning.'); note("You took the assessor's truce in the storm.");
      } else { say(hale, 'Then I shall recover whatever the Reavers leave. Let the record show that I consider that outcome distasteful.'); G = G.concat(stFrom(.5, M.pos, stAng(M.pos, S.repo), 300, { ...vo, focus: M })); note("You refused the assessor's truce."); }
      (async () => { await after(26); if (!M.past(S.w2)) maw(); })();
      await until(() => M.past(S.w2));
      weatherShift(EV.mood[1], EV.mood[2], EV.mood[3], 14);
      if (ms.v.voA) { leave(ms.v.voA); say(hale, 'The storm has passed and the truce has lapsed with it. Recovery team, withdraw. I shall see you at the Gap.'); }
      chatter(pip, `Biscuit! I counted. You got ${P.kills} of them. I'm writing it on the wall.`);
      /* the Gap, and what Mira could not see under the dust */
      const B = stBig(mkMech(S.gate.x, S.gate.z, { ...PRESETS[2], paint: FAC.vom.paint }, 1, { ai: 'guard', skill: 1.2, hpK: 2.4, name: 'THE BAILIFF', yaw: stAng(S.gate, S.w2) }), 1.3); spawn({ turret: 2 }, S.gate.x, S.gate.z, 34, 50);
      await until(() => stDist(M.pos, S.gate) < 400);
      nav('b', B, 'THE BAILIFF', '#ff5a3a'); look(B, 'THE BAILIFF');
      await tell(xo, "Contact in the Gap, Commander. That's Mira's unknown, and the name on the hull reads THE BAILIFF. It's an assault frame, half as big again as standard, and it's standing in the only road out.");
      say(hale, 'A notice of seizure was always going to be served at the Gap. That machine is the notice.'); setObj('b', 'Clear THE BAILIFF out of Thresher Gap', 0, true);
      await until(() => B.dead || stDist(M.pos, B.pos) < 230);
      if (!B.dead) {
        await tell(ma, 'Mercenary, get out of the road, and get well clear. Pip, tell everybody to grab something bolted down. You too.');
        chatter(pip, 'IS MA GOING TO— SHE IS. SHE IS!');
        ms.v.ram = true; M.path = [B.pos]; M.wp = 0; M.speed = 16; M.turn = .7; setObj('b', 'THE BAILIFF — stay out of the road', 0, true);
        await until(() => B.dead || stDist(M.pos, B.pos) < 44);
        if (!B.dead) {
          const at = B.pos.clone(); at.y += B.cy; killEnt(B, 2); explode(FD.fx, at, 4); sfx.play('clang'); sfx.play('boom', 1.5); P.shake += 1; M.hp = Math.max(300, M.hp - 400); stSet('ram', 1);
          msg('MARIGOLD HAS SERVED NOTICE', 4); setObj('b', 'THE BAILIFF — run over by a town', 1); note('Marigold rammed THE BAILIFF out of Thresher Gap.'); bonus('One bailiff, flattened', 15000);
          await tell(ma, 'There. Notice served.'); say(hale, '...There is no form for that. I shall have to draft one.');
        }
        ms.v.ram = false; M.speed = 8; M.turn = .32; M.route([S.gate]);
      }
      if (!stGet('ram')) { setObj('b', null, 1); unnav('b'); chatter(pip, 'Awww. Ma wanted to run him over.'); }
      await until(() => stDist(M.pos, S.gate) < 40); M.halt = true; stShow(M.pos, 6, 50);
      await tell(ma, "That's Thresher Gap. Their writ stops at that ridge and they can't follow us past it. I owe you a hot meal, mercenary, and the strongbox. Marigold pays what she owes.");
      win(`Marigold rolled through Thresher Gap with the whole town aboard${stGet('ram') ? ', and a bailiff under it' : ''}.`);
    },
    epi: (ok, f) => ok ? [
      [STC.ma, "We're parked up past the ridge with everybody aboard and fed. Vance-Okoro will find another judge and come back with new paper. When they do, mercenary, yours is the first call I make."],
      [STC.pip, f['mar.ram'] ? "Biscuit! Ma ran over a ROBOT. There's a dent in the front of the town and I painted eyes on it. You have to come and see." : "Biscuit! I drew you on the water tower. You're the one with the feet."],
      f['mar.truce'] ? [CREW.intel, 'One more thing. Hale filed the truce with his head office. I\'ve seen the entry, and it reads "joint protection of a contested asset". Nothing required him to put it on paper. I\'m keeping a file on him.'] : null,
    ] : [
      [STC.ma, "We're stopped. They've clamped her tracks, and the clamp's as big as a house. They can't tow her and they can't make us get off, so we're sitting tight. Come back when your machine's fit, mercenary."],
      [STC.pip, 'Biscuit? Are you coming back? Ma says you are.'],
    ],
    prize(D, add) { stGift(D, 'gear.kit', 1); add('The Marigold strongbox (small coin, mostly)', 9000); repAdd('tyr', 4, 'saw a mining town through Thresher Gap'); },
  }, {
    /* ---------------- II ---------------- */
    title: 'High Water', kind: 'escort', biome: 'jungle', mood: 1, seed: 91027, diff: 3, pay: 190000, salv: 30, site: 'Sennet Lowlands', op: 'WET FEET',
    tease: 'Marigold has a claim waiting at Long Acre and one river valley to cross before she reaches it. The Karsk Directorate holds the weir road through the Sennet Lowlands and charges a toll on it. Vance-Okoro is a day behind with a new court order and more machines. It has rained for a week and the river is high. The Mayor is asking for the same escort.',
    wire: 'The crawler town Marigold has been sighted in the Sennet Lowlands, making for the weir road in monsoon rain. Her mayor is asking for the same mercenaries.',
    sites: { lz: [-560, -500, 40, 'LZ'], town: [-460, -400, 62, 'MARIGOLD'], toll: [-120, -160, 60, 'SENNET TOLL'], ford: [240, 120, 52, 'THE FORD'], high: [560, 460, 70, 'BELL HILL'], weir: [-380, 380, 46, 'SENNET WEIR'] },
    roads: [['town', 'toll', 'ford', 'high']],
    brf: [
      { t: 'Marigold again. She made Thresher Gap. Vance-Okoro found a judge inside the week and they have fresh paper, so the Mayor is moving the town again before it can be served.', show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'town', 'MARIGOLD', '#ffc94a'], ['card', 'THE JOB', ['Escort Marigold across the Sennet Lowlands', 'Thirteen hundred metres, most of it mud', 'She is as fast as she was last time']]] },
      { t: "Her route is the weir road. Through the toll at Sennet, across the ford, then up onto Bell Hill. The hill is solid rock and it stands well above the river. From the top she's a day's travel from her claim.", show: [['route', ['town', 'toll', 'ford', 'high'], '#ffc94a'], ['site', 'high', 'BELL HILL', '#8dff6a'], ['site', 'ford', 'THE FORD', '#ffc94a']] },
      { by: CREW.intel, t: 'The toll belongs to the Karsk River Authority. One blockhouse, sentry guns, a couple of machines. Karsk has no side in this. They collect on everything that uses the road and they fire on anything that runs the gate. Whether the town pays, talks or pushes through is between you and the Mayor. Shoot them and Karsk will hold it against us.', show: [['unk', 'toll', 'KARSK TOLL — NEUTRAL'], ['ring', 'toll', 150, 'SENTRY GUNS'], ['card', 'SENNET TOLL', ['Karsk River Authority', 'Will want paying. Can be argued with', 'Shooting them has consequences with Karsk']]] },
      { by: CREW.intel, t: "Vance-Okoro is coming up behind you this time. Expect the drones first, because mud doesn't slow them. Their heavier machines are slow over this ground and they only catch her if she halts. Every minute she spends stopped, they close.", show: [['foe', [-640, -180], 'V-O PURSUIT'], ['foe', [-300, -640], 'V-O DRONES']] },
      { by: CREW.chief, t: "The ford's what worries me, boss. River's a metre over last month's mark, and we're putting two thousand tonnes of town across a gravel bar. If she bogs down in that, I've got nothing in the shop that'll pull her out. You'd be pushing.", show: [['ring', 'ford', 120, 'SOFT GROUND'], ['card', 'THE RIVER', ['Running high after a week of rain', 'Held back upstream by Sennet Weir', 'Mechs wade. Towns do not']]] },
      { t: "Sennet Weir is upstream, here. It's Karsk property and it isn't part of this contract. I'm marking it so you know what's holding the river back.", show: [['site', 'weir', 'SENNET WEIR', '#5ac8ff']] },
      { t: "Get her through the toll, across the ford and up Bell Hill, and keep the drones off her upper decks. And keep the Mayor's goodwill, Commander. I think that town is going to be worth knowing.", show: [['clear'], ['site', 'town', 'MARIGOLD', '#ffc94a'], ['route', ['town', 'toll', 'ford', 'high'], '#ffc94a'], ['site', 'high', 'BELL HILL', '#8dff6a'], ['unk', 'toll', 'KARSK TOLL']] },
    ],
    async run(ms) {
      const S = ms.S, ma = STC.ma, pip = STC.pip, hale = STC.hale, xo = ms.ops, vo = { paint: FAC.vom.paint }, kc = mkChar(ms.c.seed + 3, 'KARSK RIVER AUTHORITY · SENNET TOLL', FAC.kar.col, 'Toll-Captain');
      const M = stCrawler(S.town, stRoad([S.town, S.toll]), { halt: true }), togo = () => Math.round(stDist(M.pos, S.high) / 10) * 10, back = () => stAng(M.pos, S.town); fieldWho(ma, M); fieldWho(pip, M);
      M.onKill = () => lose('Marigold is disabled in the Sennet mud and the river is rising round her. Her people are on the roofs, waiting for boats.', .1);
      stTick(() => { if (ms.over || M.dead) return false; if (!ms.v.bog) M.slow = FD.t0.some(e => e.team === 1 && e.kind === 'mech' && stDist(e.pos, M.pos) < 110) ? .55 : 1; return true; });
      /* the toll: a blockhouse, its guns and two machines, all of them neutral until somebody decides otherwise */
      const ta = stAng(S.toll, S.ford), K = [mkStruct('bunker', ...stOff(S.toll, ta + PI / 2, 34), 2, { name: 'SENNET TOLL HOUSE', ry: ta }), ...[-1, 1].map(s => mkTurret(...stOff(S.toll, ta + s * 1.2, 40), 2)), mkTurret(...stOff(S.toll, ta - PI / 2, 44), 2),
        ...[0, 1].map(i => mkMech(...stOff(S.toll, ta + PI / 2 + (i ? .5 : -.5), 52), { ...PRESETS[i ? 1 : 4], paint: FAC.kar.paint }, 2, { ai: 'hold', name: 'KARSK RIVER GUARD', minor: true, skill: 1.1, hpK: 1.2, yaw: ta + PI }))]; fieldWho(kc, K[0]);
      const sl = mkStruct('gen', S.weir.x, S.weir.z, 2, { name: 'SENNET WEIR SLUICE', hpK: 9 }); sl.inv = true;
      nav('m', M, 'MARIGOLD', '#ffc94a'); setObj('m', () => `Escort Marigold to Bell Hill — ${togo()} m to run`); nav('g', S.high, 'BELL HILL', '#8dff6a');
      await after(3); await tell(ma, "Morning, mercenary. The rain's not letting up and the river's still rising, so we go today. Bell Hill's thirteen hundred metres that way, and it's mud as far as the ford.");
      chatter(pip, "BISCUIT! I saved you a seat. It's on the roof. It's wet."); M.halt = false; sfx.play('servo');
      await until(() => stDist(M.pos, S.town) > 130);
      look(spawn({ drone: 3 + (ms.c.diff >> 1) }, ...stOff(M.pos, back() + .5, 260), 0, 40, 1)[0], 'V-O DRONES'); say(xo, 'Drone flight coming up the valley behind you, Commander. Vance-Okoro has found her. Keep them off her upper decks.');
      /* Sennet toll */
      await until(() => stDist(M.pos, S.toll) < 150 || M.arrived); M.halt = true;
      const r = await ask(kc, "Karsk River Authority, Sennet toll. Halt at the barrier. The charge for one vehicle of— is that a TOWN? ...Forty thousand an axle. I'll put her down as one axle, and that's a favour.", ['Pay the forty thousand.', 'Raise the barrier or lose it.', "Mayor, he's yours."], 20, 0);
      if (r === 0) { stSet('toll', 1); stPay('Sennet toll, one axle', -40000); say(kc, "The Directorate thanks you. Barrier's up. Go careful at the ford, the river's well over its mark."); note('You paid the Karsk toll at Sennet.'); }
      else if (r === 1) {
        stSet('toll', 2); rep('kar', -8); setTeam(K, 1, { alert: true, ai: 'hunt' }); say(kc, "You're threatening a Karsk toll post. ...All posts, all posts, the barrier is under attack!"); setObj('t', () => `Break the Sennet toll — ${alive(K)} left`);
        await until(() => !alive(K)); setObj('t', null, 1); chatter(ma, "I'd have paid the man, mercenary. I'd have argued him down first, but I'd have paid."); note('You shot your way through the Karsk toll.');
      } else {
        stSet('toll', 3); await tell(ma, "Young man, your number two sluice motor's been screaming since we came over the rise. I can hear the bearing from here. I've forty fitters aboard. We mend your motor and you lift that barrier. That's my offer.");
        await tell(kc, "...It's been doing that since March. All right. You've got one hour."); chatter(ma, 'Ten minutes. Pip, fetch the big spanner.');
        const t0 = ms.t + 60; setObj('t', () => `Hold at the toll while the fitters work — ${secs(t0)}`); setTeam(K, 0);
        look(stFrom(.9, M.pos, back(), 300, { ...vo, focus: M })[0], 'V-O PURSUIT'); say(xo, "Pursuit force coming up behind you, Commander. They know she's halted. The toll's guns are on our side while the fitters are inside, so use them.");
        await until(() => ms.t >= t0); setObj('t', null, 1); setTeam(K, 2); rep('kar', 3); say(kc, "It's stopped. That's the first quiet this post has had since March. Barrier's up. Go on through."); note('Marigold\'s fitters mended the Karsk sluice motor for passage.');
      }
      M.route([S.ford, S.high]); M.halt = false;
      /* what Head Office did */
      await until(() => stDist(M.pos, S.toll) > 170);
      await tell(hale, 'This is Assessor Hale. Head Office has reviewed my conduct at the Gap and has issued an order in my name. I did not sign it and I was not consulted. Move the town off the low ground immediately.');
      sl.inv = false; killEnt(sl, 2); for (let i = 0; i < 5; i++) { const [x, z] = stOff(S.weir, rand(TAU), rand(30)); explode(FD.fx, V3(x, S.weir.y + rand(4, 14), z), rand(2, 4)); } sfx.play('boom', 1.6); P.shake += .6; look(S.weir, 'SENNET WEIR');
      await tell(xo, "That was Sennet Weir, Commander. They've blown the sluice. A week of monsoon water is coming down this valley and the ford floods first. Get her across it.");
      const w0 = EV.wl, t1 = ms.t + 185; msg('THE WEIR IS GONE — THE RIVER IS RISING', 4); sfx.play('alarm');
      stTick(dt => { if (ms.over) return false; EV.wl = Math.min(w0 + 7, EV.wl + dt * 7 / 170); FD.water.position.y = EV.wl; return true; });
      setObj('f', () => `Get Marigold over the ford before the crest — ${secs(t1)}`); chatter(pip, "Biscuit, the river's in the KITCHEN.");
      (async () => { await until(() => ms.t >= t1 && !ms.v.clear); M.halt = true; lose('The flood crest reached the ford before Marigold was clear of it and drowned her engine deck. She is stranded in the ford with the river running through her streets.', .1); })();
      /* the ford: she bogs. Nobody briefed pushing a town */
      await until(() => stDist(M.pos, S.ford) < 60); ms.v.bog = true; M.slow = .1;
      await tell(ma, "She's bogged. The tracks are turning and we're not moving. I need another thousand horsepower and I haven't got it.");
      await tell(pip, 'BISCUIT. GET BEHIND US AND PUSH.'); setObj('p', 'Put your mech against her stern and push'); let pushed = 0, told = 0;
      const stern = () => _v2.set(M.pos.x - Math.sin(M.yaw) * 30, 0, M.pos.z - Math.cos(M.yaw) * 30);
      stTick(dt => {
        if (ms.over || !ms.v.bog) return false; const s = stern(), on = Math.hypot(P.pos.x - s.x, P.pos.z - s.z) < 17 && !P.dead; M.slow = on ? 1.05 : .1;
        if (on) { pushed += dt; P.heat += 3 * dt; if (Math.random() < .5) { _v.set(rand(-9, 9), 1, -24); M.obj.localToWorld(_v); puff(FD.fx, _v, 2, 3.5, .45, .35, 2, 4); } if (pushed > 2 && !told) { told = 1; msg('SHOULDER TO THE HULL — KEEP PUSHING', 3); chatter(pip, "IT'S WORKING! MA! BISCUIT'S PUSHING THE WHOLE TOWN!"); } }
        return true;
      });
      stFrom(.7, M.pos, back() + .4, 300, { ...vo, focus: PE }); spawn({ drone: 3 }, ...stOff(M.pos, back() - .6, 240), 0, 40, 1);
      await until(() => stDist(M.pos, S.high) < stDist(S.ford, S.high) - 75);
      ms.v.bog = false; ms.v.clear = true; M.slow = 1; setObj('p', null, 1); setObj('f', null, 1); stSet('pip', 1);
      await tell(ma, "She's out! We've got gravel under the tracks. Thirty years I've driven her, mercenary, and that's the first time anybody's had to push. I'm obliged to you.");
      look(stFrom(.9, M.pos, stAng(M.pos, S.high) + .7, 260, { ...vo, focus: M })[0], 'V-O PURSUIT'); say(xo, "That's the last of the pursuit, Commander. They're cutting the corner to get in front of her before the hill. Break them and she's clear.");
      await until(() => stDist(M.pos, S.high) < 40); M.halt = true;
      await tell(ma, "Bell Hill. We've rock under us, and the river's down there with Vance-Okoro on the wrong side of it. We'll be at Long Acre tomorrow. You'll come and see it, mercenary. I'm not asking.");
      win('Marigold crossed the Sennet in flood, pushed over the ford by her own escort. She is on Bell Hill, above the water.');
    },
    epi: (ok, f) => ok ? [
      [STC.pip, 'Biscuit! I told EVERYONE you pushed the town. Nobody believes me. Ma says to tell them she was there.'],
      [CREW.chief, "Boss, she's come home with track marks pressed into both shoulder plates, and I've measured them against a Type 9 link, so I know what you were leaning on. The plates held. I'll buff them out tonight, and you go easy on those shoulders for a day or two."],
      f['mar.toll'] === 3 ? [CREW.intel, 'I\'ve seen the Sennet toll log. The captain entered Marigold as "maintenance contractors, exempt". It\'s helped us with Karsk.'] : f['mar.toll'] === 2 ? [CREW.intel, "Karsk has the Sennet toll down as destroyed, and their report names Marigold's escort. That's us. Expect them to be cooler for a while."] : null,
      [STC.ma, "They blew a weir to stop one town crossing a river. Bailiffs don't do that. Whatever Vance-Okoro sends to Long Acre is going to be soldiers, and I'll want you there."],
    ] : [
      [STC.ma, "We're on the roofs and the river's going past the windows. Nobody drowned. She'll dry out, she's done it before. Come back when the water drops and we'll try it again."],
      [STC.pip, "Biscuit, there's a FISH in my ROOM."],
    ],
    prize(D, add, f) { stGift(D, 'gear.cool', 2); add("Marigold fitters' guild, whip-round", 12000); if (f['mar.toll'] === 3) repAdd('kar', 4, 'the Sennet toll: a sluice motor mended instead of a fight'); },
  }, {
    /* ---------------- III ---------------- */
    title: 'Marigold Stands', kind: 'garrison', biome: 'forest', mood: 1, seed: 91043, diff: 3, pay: 260000, salv: 35, site: 'Long Acre', op: 'FRONT PORCH',
    tease: 'Marigold is parked on her own claim at Long Acre. The claim is filed and stamped, and was paid for with the last of the ore. Vance-Okoro has stopped sending bailiffs and hired a contract battalion, with guns, to clear the site. The town has pulled her tracks for the winter and cannot move. The Mayor is asking for the same escort, to stand in front of the town.',
    wire: 'Vance-Okoro has let a contract for "site clearance" at Long Acre, where the town of Marigold is parked. The town is hiring mercenaries of its own.',
    sites: { lz: [-170, 400, 40, 'LZ'], town: [0, 40, 84, 'MARIGOLD · LONG ACRE'], north: [-90, -640, 46, 'NORTH ROAD'], west: [-660, -80, 46, 'WEST CUT'], bat: [560, -430, 74, 'KESSEL RIDGE'] },
    roads: [['town', 'bat']], guests: [STC.ma, STC.pip],
    brf: [
      { t: "We have guests in the room. Mayor Oyelaran of Marigold, and her signals officer. Mayor, it's your town. Go ahead.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'town', 'MARIGOLD', '#ffc94a'], ['card', 'THE JOB', ['Hold Long Acre against a contract battalion', 'Marigold is parked on her own claim', 'Tracks are pulled for winter. She cannot run']]] },
      { by: STC.ma, t: "Long Acre's ours. The claim's filed and stamped, and we paid for it with the last ore we had. So Vance-Okoro quit sending bailiffs and hired themselves soldiers. I've got two hundred people, forty fitters and one mining laser, and that won't stop a battalion. I'm told you might."},
      { by: STC.pip, t: "I'm the gunner! The laser's on the ROOF and I'm the one who shoots it. Ma says I only shoot what Biscuit's looking at, that's the rule. Does your mech really have a toilet in it?"},
      { t: "Moving on. It's a contract battalion and I expect it to fight by its own manual. That means two approaches, the north road and the west cut, in three waves. They're on a day rate, so they'll take their time, and they won't press an attack that's costing them machines.", show: [['foe', 'north', 'BATTALION — NORTH ROAD'], ['foe', 'west', 'BATTALION — WEST CUT'], ['route', ['north', 'town'], '#ff5a3a'], ['route', ['west', 'town'], '#ff5a3a']] },
      { by: CREW.intel, t: "They've also bought siege guns. I have the purchase order. I don't have the battery. It'll be somewhere inside eight hundred metres with a clear line to the town, which gives me three ridges, and I've nothing to pick between them until they fire.", show: [['unk', 'bat', 'GUNS?'], ['unk', [470, 380], 'GUNS?'], ['unk', [-520, -520], 'GUNS?'], ['ring', 'town', 800, 'SIEGE GUN RANGE']] },
      { by: CREW.chief, t: "That laser's a Hadley drill head, boss, built to cut basalt. It'll hole a mech clean through if the girl can put it on one. It's slaved to your reticle, so it fires at whatever you're aiming at. Hold on the target and give it six seconds between shots.", show: [['card', 'THE DRILL LASER', ['Roof-mounted, crewed by P. Oyelaran (11)', 'Fires on whatever you are aiming at', 'About six seconds to recharge', 'The fitters will patch you between waves']]] },
      { t: "Orders. Hold the ground in front of the town and break all three waves. If the guns open up, we fix them by their fire and you go and silence them. Marigold's tracks are off, so there's no fallback position. The line is the town.", show: [['clear'], ['site', 'town', 'MARIGOLD', '#ffc94a'], ['foe', 'north', 'NORTH ROAD'], ['foe', 'west', 'WEST CUT'], ['unk', 'bat', 'GUNS?']] },
    ],
    async run(ms) {
      const S = ms.S, ma = STC.ma, pip = STC.pip, hale = STC.hale, xo = ms.ops, vo = { paint: FAC.vom.paint }, M = stCrawler(S.town, [], { halt: true, gun: true, hp: 3800 }); fieldWho(ma, M); fieldWho(pip, M);
      M.onKill = () => lose('Marigold took a hit to the engine deck and is burning on her own claim. Vance-Okoro has filed for the salvage.', .1);
      nav('m', M, 'MARIGOLD', '#ffc94a'); setObj('m', 'Hold Long Acre — keep the battalion off the town');
      /* Pip's rule: she shoots what Biscuit is looking at */
      let zt = 4, hits = 0; stTick(dt => { if (ms.over || M.dead) return false; if ((zt -= dt) > 0) return true; const tg = nearestToAim(); if (!tg || tg.kind === 'struct' || stDist(tg.pos, M.pos) > 520) { zt = .4; return true; } zt = 6; M.zap(tg, 230); if (tg.dead && ++hits % 3 === 1) chatter(pip, pick(['GOT ONE!', "That's the rule! You look, I shoot!", 'Did you SEE that? MA, DID YOU SEE?'])); return true; });
      const wave = (k, site, label, o = {}) => { const W = stFrom(k, S[site], stAng(S[site], S.town), 60, { ...vo, focus: M, ...o }); look(W[0], label); msg(`${label} — INBOUND`, 3); sfx.play('alarm'); return W; };
      const mend = () => { stMend(.3, "MARIGOLD'S FITTERS ARE PATCHING YOUR ARMOUR"); M.hp = Math.min(M.max, M.hp + 500); };
      await after(3); await tell(ma, "Welcome to Long Acre, mercenary. It's not much to look at, and every metre of it's paid for. Stand your machine in front of the town. They'll be along soon enough.");
      chatter(pip, 'Biscuit! Look UP! I have a LASER.');
      await after(8); let W = wave(1, 'north', 'FIRST WAVE'); say(xo, "First wave on the north road. These are contract troops, Commander. They'll probe before they commit, so make the probe cost them machines.");
      await until(() => !alive(W)); setObj('w', 'First wave broken', 1); mend(); chatter(ma, "Bring her in under the crane, mercenary. My fitters will patch your plate while it's quiet.");
      await after(14); W = wave(1.1, 'west', 'SECOND WAVE'); W.push(...spawn({ drone: 3 }, S.north.x, S.north.z, 0, 40, 1).map(e => (e.alert = true, e))); say(xo, "Second wave, coming up the west cut. There's a drone flight swinging round from the north to pull you off it. Don't let it.");
      await until(() => !alive(W)); setObj('w', 'Second wave broken', 1); mend();
      /* the guns */
      const G = [0, 1, 2, 3].map(i => mkStruct('arty', ...stOff(S.bat, i * TAU / 4 + .5, 30), 1, { ry: stAng(S.bat, S.town), hpK: 1.4, name: 'SIEGE GUN · CASEMATED' })); for (const g of G) g.inv = true; spawn({ turret: 2 }, S.bat.x, S.bat.z, 44, 56);   /* under four metres of concrete: nothing a mech carries opens these. Something heavier will have to */
      await after(8); await tell(hale, "This is Assessor Hale. I am on Kessel Ridge as the company's observer, and my name has been entered on the fire order. The battery here is about to open on the town. I filed a written objection. It was acknowledged and nothing was done.");
      let shelling = true, sT = 1; stTick(dt => { if (ms.over || !shelling || !alive(G)) return false; if ((sT -= dt) > 0) return true; sT = rand(1.6, 2.8); const moving = M.up > .5, [x, z] = stOff(M.pos, rand(TAU), moving ? rand(50, 110) : rand(8, 70)); shell(x, z, 70, 16, 2.4); return true; });
      nav('b', S.bat, 'SIEGE BATTERY', '#ff5a3a'); look(G[0], 'SIEGE BATTERY · KESSEL RIDGE');
      await tell(xo, "Battery located. Kessel Ridge, seven hundred metres east of you. Four guns in casemates, under four metres of concrete. Nothing you carry will get through that, Commander. They can shell the town until it's gone, and the third wave is forming up on the north road.");
      await after(9);
      await tell(ma, 'Seven hundred metres, you said. ...Pip, ring the bell. Everybody off the decks and inside the hull. Mercenary, back your machine away from us. Further than that.');
      msg('MARIGOLD — ALL HANDS BRACE', 4); sfx.play('alarm'); P.shake += .4; await M.stand(); P.shake += .9; sfx.play('boom', 1.2); msg('MARIGOLD STANDS', 5);
      await tell(pip, 'MA. MA. WE HAVE GOT LEGS.');
      await tell(ma, "She's always had legs, girl. Your great-grandmother folded them away and put her on tracks. I'm standing her back up.");
      M.path = stRoad([S.town, S.bat]).slice(0, -1); M.wp = 0; M.speed = 10; M.turn = .45; M.halt = false; setObj('m', () => `Walk with Marigold to Kessel Ridge — ${Math.round(stDist(M.pos, S.bat) / 10) * 10} m`); setObj('g', () => `Siege guns — ${alive(G)} of 4 still firing`);
      await after(10); W = wave(1.2, 'north', 'THIRD WAVE', { focus: M }); say(xo, "Third wave on the north road, Commander. They've just watched the town stand up and they're coming on slowly. Keep them off her legs.");
      /* Kessel Ridge: she puts her foot through it */
      await until(() => stDist(M.pos, S.bat) < 95 || !alive(G));
      for (const g of G) { if (g.dead) continue; M.path = [g.pos]; M.wp = 0; await until(() => g.dead || stDist(M.pos, g.pos) < 30); if (!g.dead) { const at = g.pos.clone(); at.y += 3; killEnt(g, 2); explode(FD.fx, at, 3.4); sfx.play('step', 2); P.shake += .7; puff(FD.fx, at, 20, 6, .5, .4, 3, 12); } }
      shelling = false; M.halt = true; setObj('g', 'Siege guns — stepped on', 1); unnav('b'); msg('MARIGOLD HAS PUT HER FOOT THROUGH THE BATTERY', 5); stShow(M.pos, 7, 70);
      leave(FD.ents.filter(e => e.team === 1 && e.kind !== 'struct' && e.kind !== 'turret'));
      await tell(xo, "The battalion's withdrawing, Commander, all of it. They're on a day rate and that battery was their fire support. Let them go.");
      fieldWho(hale, S.ridge); look(S.ridge, 'KESSEL RIDGE · WHAT IS LEFT OF IT');
      const r = await ask(hale, 'This is Assessor Hale. The battery on Kessel Ridge has been destroyed and I am standing in the remains of it, underneath the town. I still hold the foreclosure order and have no means of serving it. I believe that makes me your prisoner. Please advise how you wish to proceed.', ['Go home, Hale.', "Mayor, he's yours.", 'Vance-Okoro can buy him back.'], 22, 0);
      stSet('hale', r + 1);
      if (r === 0) say(hale, 'Thank you. ...I shall file a full account of today, and I shall see that it is kept. For the record, I always thought it was a nice town.');
      else if (r === 1) { await tell(ma, 'Can you keep honest books, Mr Hale?'); await tell(hale, 'I do not know another way to keep them.'); say(ma, 'Then you start Monday. Pip, show Mr Hale where the kettle is.'); }
      else { stPay('Ransom: one assessor, lightly used', 60000); say(hale, 'Then I am to be itemised after all. Please see that the invoice is addressed to Asset Recovery, Head Office.'); }
      await after(2); win('Marigold stood up, walked seven hundred metres to Kessel Ridge and crushed the siege battery under her feet. Long Acre is hers.');
    },
    epi: (ok, f) => ok ? [
      [STC.ma, "Long Acre's ours, and the town's standing on it. I doubt I'll ever get her folded back down. If you're ever in a corner, mercenary, you call Marigold. She can walk to you now."],
      [STC.pip, "Biscuit! Ma says when I'm sixteen I can apply. To YOUR company. I've done the form already. It's in crayon but it's a real form."],
      f['mar.hale'] === 2 ? [STC.hale, 'Hale, Marigold municipal accounts. I have completed the first audit. The town shows a surplus for the first time on record, consisting of one mining laser. The Mayor has directed that it be transferred to you.'] : f['mar.hale'] === 1 ? [CREW.intel, "Hale resigned from Vance-Okoro this morning. I've got a copy of the letter. It's nine pages, and most of it's about the weir."] : [CREW.intel, "Vance-Okoro paid the ransom for Hale without arguing the figure, and demoted him the same day. From what I hear, he didn't object."],
    ] : [
      [STC.ma, "She's hurt, but we're still on our claim and they're still out there. This isn't settled. Get your machine mended and come back, mercenary."],
      [STC.pip, "Biscuit, I didn't even get to shoot the big one."],
    ],
    prize(D, add, f) { stGift(D, 'gear.core', 1); stGift(D, 'arm.pls', 1); add('Long Acre first-ore dividend', 30000); repAdd('tyr', 8, 'stood with Marigold at Long Acre'); repAdd('vom', -6, 'Long Acre: a foreclosure that did not go through'); },
  }],
};

