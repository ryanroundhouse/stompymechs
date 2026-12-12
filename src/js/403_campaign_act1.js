/* ============ THE CAMPAIGN — FALSE DAWN. ACT I, THE GOOD CLIENT: SOMEBODY HAS BUILT A SECOND SUN, PAYS PROMPTLY, AND WOULD LIKE THREE BEACONS PLANTED ============ */
STORY.sun = {
  name: 'FALSE DAWN', sub: 'Somebody has hung a second sun over the sector, and is asking what it is worth', col: '#ffd27a', emp: 'tyr', foe: 'hel', who: CREW.xo, main: true,
  get forN() { const c = stState('sun').ch; return c < 3 ? 'The Kaldur Concord' : c === 3 ? 'Nobody. This one is ours' : 'Everybody under that sky'; },
  get vsN() { const c = stState('sun').ch; return c === 1 ? 'The Vigil of Ordo Ferrum' : c < 3 ? 'Red Maw Reavers' : 'The Kaldur Concord'; },
  get payer() { return stState('sun').ch < 3 ? 'THE KALDUR CONCORD' : 'THE FREE LEAGUE WAR CHEST'; },
  open: () => CO.done >= 3, wait: 8, flags: ['vigil', 'oath', 'cob', 'ver', 'key', 'show', 'thale', 'end'],
  note: 'This is the campaign: eight operations in three acts, and the sector is not the same after some of them. Its card stays on the board until it is flown; lose one and it is back within hours.',
  fin: "The sun rose over the Meridian Field this morning. It was the sector's first real sunrise since the Array was turned across the sun, and nobody was steering it.",
  close: "That's the end of it, Commander. The Concord is broken and the dark is over. I've closed the file, and I can't tell you which drawer it belongs in. Go outside and stand in the daylight for a minute. Nobody's selling it any more.",
  again: "We go back, Commander. There's nobody else to send. The card will be on the board again in a few hours.",
  ch: [{
    /* ---------------- I ---------------- */
    act: 1, title: 'First Light', kind: 'recon', biome: 'desert', mood: 0, tod: 'night', seed: 93011, diff: 2, pay: 120000, salv: 20, site: 'Tarsis Flats', op: 'LAMPLIGHTER', emp: 'hel', foe: 'maw', who: STC.stroud,
    tease: 'The Kaldur Concord is hiring for one night on the Tarsis Flats. The Concord is the board the five powers set up to arbitrate their contracts, and it owns the Daybreak Array: an orbital mirror eleven kilometres across, built to put daylight on the polar towns through the dark season. The Array opens for the first time tonight. It cannot find the ground until three alignment beacons have been planted by hand, and Red Maw scrappers strip anything left standing on the Flats overnight. Commissioner Stroud is paying well above the rate. She asked for a small company, and said it was because small companies listen.',
    wire: 'A Commissioner of the Kaldur Concord has landed at the yard in person and asked for the company by name. She brought a contract with the fee already filled in, and her own coffee.',
    after: 'The Daybreak Array opened over the Tarsis Flats at two in the morning. Witnesses describe a sunrise that took nine seconds.',
    sites: { lz: [-560, 420, 40, 'LZ'], b1: [-220, 140, 46, 'BEACON ONE'], b2: [240, 260, 46, 'BEACON TWO'], b3: [320, -220, 46, 'BEACON THREE'], dish: [-60, -400, 70, 'GROUND STATION'], ridge: [-440, -540, 40, 'THE RIDGE'] },
    guests: [STC.stroud],
    brf: [
      { t: "New client, and a large one. The Kaldur Concord is the arbitration board the five powers set up to keep their contract disputes from turning into wars. All five fund it, and it owns the mirror they've just put in orbit. Commissioner Stroud will brief you herself. Commissioner.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['card', 'THE CLIENT', ['The Kaldur Concord', 'Arbitration board of the five powers', 'Pays above the rate, in advance', 'Asked for us by name']]] },
      { by: STC.stroud, t: 'Thank you, Commander Varga. North of the Kessel line the dark season lasts seventy days. It kills four hundred people every year, some by cold and the rest by what people do to one another in the dark. I intend to end that. The Daybreak Array is an orbital mirror, and tonight I will open it for the first time.', show: [['face', STC.stroud, ['Commissioner of the Concord', 'Twenty years an arbitrator', 'Has never lost a ruling on appeal', 'Does everything promptly']]] },
      { by: STC.stroud, t: 'A mirror eleven kilometres across must know where the ground is to within one metre. That requires three alignment beacons, planted by hand at these points. Each must be held on its mark until it has calibrated. My ground station will be listening from the north.', show: [['site', 'b1', 'BEACON I', '#ffd27a'], ['site', 'b2', 'BEACON II', '#ffd27a'], ['site', 'b3', 'BEACON III', '#ffd27a'], ['ally', 'dish', 'GROUND STATION'], ['route', ['lz', 'b1', 'b2', 'b3', 'dish'], '#8dff6a']] },
      { by: CREW.intel, t: "After dark the Flats belong to Red Maw scrappers. They'll come for each beacon as it goes up, and for the station's dish once they work out what it is. The station is held by a Concord peacekeeper detail under a Marshal Thale. They don't leave their perimeter, so don't count on them coming out to help you.", show: [['foe', [60, 60], 'SCRAPPERS — ROAMING'], ['ring', 'dish', 150, 'PEACEKEEPERS']] },
      { by: CREW.intel, t: "For the file, I've checked the financing and it's real. All five powers signed. There's one annex to the build contract that I can't open. It covers focus tolerances, and it's sealed at Commissioner level.", show: [['card', 'DAYBREAK ARRAY', ['Orbital mirror, 11 km, folded', 'Purpose: daylight for the polar towns', 'Owner: the Concord', 'One annex sealed: "focus tolerances"']]] },
      { by: CREW.chief, t: "A mirror that size can put noon on a whole town, boss. Tighten her up and she'll put all of that on a spot the size of a pinhead. Comes down to whose hand is on the controls. I'm only saying.", show: [['face', STC.wick, ['Tomasz "Wick" Abara', 'Chief lamplighter: he built her', 'On the ground station channel tonight']]] },
      { t: "Orders. Plant the three beacons and hold each one until it calibrates, then fall back on the ground station. After that we watch the sun come up at two in the morning and go home paid. It's a night drop, so work by your lamp.", show: [['clear'], ['site', 'b1', 'I', '#ffd27a'], ['site', 'b2', 'II', '#ffd27a'], ['site', 'b3', 'III', '#ffd27a'], ['ally', 'dish', 'GROUND STATION']] },
    ],
    async run(ms) {
      const S = ms.S, st = STC.stroud, wick = STC.wick, thale = STC.thale, mira = CREW.intel, dutch = CREW.chief, v = ms.v;
      const dish = mkStruct('comm', S.dish.x, S.dish.z, 0, { name: 'GROUND STATION', hpK: 6 }); dish.onKill = () => lose('The ground station was destroyed, and without it the Daybreak Array cannot find the ground. The Concord has cancelled payment.', .1);
      spawn({ mech: 2, tier: 1 }, S.dish.x, S.dish.z, 30, 50, 0, { paint: SUN_PAINT, name: 'PEACEKEEPER', ai: 'hold' }); const wreck = mkStruct('depot', S.ridge.x, S.ridge.z, 2, { name: 'ABANDONED DEPOT' });
      setObj('m', 'Plant the beacons — 0 of 3'); await after(3);
      await tell(wick, "Ground station to the lance, this is Wick. I built her, so if anything goes wrong tonight that's on me, and I'd like that said before we start. Right. Three beacons. Stand on each mark until the beacon sings, that's her telling you she's got it. That's all she needs to find the ground.");
      for (let i = 0; i < 3; i++) {
        const p = S['b' + (i + 1)]; nav('b', p, `BEACON ${STNUM[i]}`, '#ffd27a'); setObj('m', `Plant the beacons — ${i} of 3`);
        await until(() => near(p, 160)); if (i) hot1(stFrom(.45 + i * .2, p, stAng(S.lz, p) + rand(-.7, .7), 220, { paint: 1, name: 'SCRAPPER' }));
        if (i === 1) chatter(mira, "Scrappers inbound on the beacon. They've seen the light and they want the casings. They'll take your armour too if you let them close.");
        await stHold('h', p, 60, 12, `Hold the mark — beacon ${STNUM[i]} calibrating`); stBeacon(p, 0xffd27a); sfx.play('ok');
        chatter(wick, ["That's one. She can hear it. Oh, that's a clean signal.", "Two. I've got a baseline. One more and she'll know where the whole desert is.", "Three! Three, and she's locked, to nine tenths of a metre. Commander, I could kiss your machine."][i]);
      }
      unnav('b'); setObj('m', 'Plant the beacons — 3 of 3', 1);
      const a0 = stAng(S.dish, S.lz), W = [...stFrom(1, S.dish, a0 + 2.2, 300, { paint: 1, name: 'REAVER', focus: dish }), ...stFrom(.7, S.dish, a0 - 2, 320, { paint: 1, name: 'REAVER', focus: dish })]; look(W[0], 'RED MAW — FOR THE DISH'); sfx.play('alarm');
      await tell(thale, 'Marshal Thale, Concord peacekeepers. Reavers closing on the ground station from two bearings. You are paid to defend it, mercenary. Get back here.');
      nav('d', dish, 'GROUND STATION', '#ffd27a'); setObj('d', () => `Hold the ground station — ${alive(W)} reavers · dish ${Math.round(dish.hp / dish.max * 100)}%`);
      await until(() => alive(W) <= 1); leave(W); setObj('d', null, 1); unnav('d'); dish.inv = true;
      await tell(st, 'Commander. You have stood in the dark all night on my account. Allow me to correct that. Mister Abara, open her.');
      await tell(wick, "Aperture in five. Don't look straight at— no. Look. Everybody ought to see this once.");
      msg('THE DAYBREAK ARRAY IS OPENING', 5); sfx.play('door'); await todShift('day', 9);
      chatter(PILOTS[0].ch, "Boss. It's two in the morning and I can count the rocks on that ridge.");
      await after(4); await tell(dutch, "Forty years of sunrises, boss, and that's the first I ever saw somebody switch on. ...She came up in nine seconds, mind. I didn't care for that.");
      await tell(st, 'One formality remains. The Array must hold its focus to within a metre or it is of no use to a town. Marshal, the abandoned depot on the ridge, if you please. Stand clear of it, Commander.');
      look(wreck, 'FOCUS TEST'); nav('w', wreck, 'FOCUS TEST', '#ffd27a'); skyLance(wreck.pos, { own: 1, dmg: 300, r: 30, delay: 4.5, hit: () => { v.test = 1; killEnt(wreck, 2); } }); await until(() => v.test || wreck.dead); unnav('w');
      await after(3); await tell(mira, "The depot's gone. I'm reading molten slag where it stood, and it's still glowing. ...Commander, a mirror built to light a town has no use for a setting like that.");
      await tell(st, 'It has every use for it. A beam that warms a hospital must be narrow enough to spare the street beside it. You hold a steady light, Commander. The Concord pays promptly. I do everything promptly.');
      win('All three beacons were planted and the ground station held. The Daybreak Array opened over the Flats at two in the morning, and the Concord has paid in full. Its focus test left a crater of glass on the ridge where the depot stood.');
    },
    epi: (ok, f) => ok ? [
      [STC.stroud, 'The fee is in your account. I had it sent before you landed. I have more work of this kind, and I prefer to give it to people who have seen the Array open and kept their heads. Kessel Station is next. I will send the particulars.'],
      [STC.wick, "It's Wick. I wanted to thank you properly. I've been building her for nine years. My mother's in Kessel, you see, and she hasn't seen her own garden in winter since I was six."],
      [CREW.intel, 'I rang the Commissioner\'s office and asked what the documentation calls the setting she used on that depot. They told me it\'s "demonstration mode". Then they asked for my name, and I hung up.'],
    ] : [[STC.stroud, 'The Array will open, Commander, with your company or with another. I would prefer yours. You have been briefed already, and I do not care to brief a second company.']],
    prize(D, add) { add('Concord retainer', 25000); },
  }, {
    /* ---------------- II ---------------- */
    act: 1, title: 'The Vigil', kind: 'garrison', biome: 'glacial', mood: 0, tod: 'night', seed: 93023, diff: 3, pay: 165000, salv: 25, site: 'Kessel Station', op: 'MIDWINTER', emp: 'hel', foe: 'ord', who: STC.stroud,
    tease: 'The Concord is hiring again, for Kessel Station: three thousand people, seventy-one days into the dark season. Tonight the Array comes over the pole and gives the town its first morning. It reaches the ground through a single uplink tower, and a column of Ordo Ferrum machines is crossing the ice to pull that tower down. The monks who keep the Vigil hold that no hand should steer the sun. Commissioner Stroud says they are sincere and mistaken, and she is paying to have the tower defended.',
    wire: 'The Concord has more work for the yard, at Kessel Station in the polar dark. The Ordo Ferrum has declared the Daybreak Array an abomination, and its Vigil is marching north across the ice.',
    after: 'Kessel Station has had its first morning in seventy-one days. The Ordo Ferrum reports "a loss on the ice" and has said nothing else.',
    sites: { lz: [0, 540, 40, 'LZ'], town: [0, 60, 96, 'KESSEL STATION'], n: [-80, -540, 50, 'NORTH ICE'], e: [540, -160, 50, 'EAST MORAINE'], w: [-540, -120, 50, 'WEST SHELF'] },
    guests: [STC.stroud],
    brf: [
      { t: "Kessel Station. Three thousand people on the ice, and no daylight since the autumn. The Array crosses the pole tonight, and for as long as it's overhead that town gets a morning. Our contract is to see that it does.", show: [['site', 'lz', 'LZ', '#8dff6a'], ['ally', 'town', 'KESSEL STATION'], ['card', 'THE JOB', ['Hold the Kessel uplink tower', 'Until the Array is overhead', 'Then until the client says stop']]] },
      { by: STC.stroud, t: 'The Array reaches Kessel through a single uplink tower. The Ordo Ferrum has sent the Vigil to pull that tower down. Their position is that any light which can be aimed is a weapon. I have heard the argument in full. It is sincerely held, and if it prevails three thousand people remain in the dark.', show: [['foe', 'n', 'THE VIGIL'], ['foe', 'e', 'THE VIGIL'], ['foe', 'w', 'THE VIGIL'], ['face', STC.abb, ['Brother-Mechanic Ozias Thorne', 'Keeper of the Vigil', 'Has read something he should not have']]] },
      { by: CREW.intel, t: "I have Brother Thorne's file, and he doesn't read as a fanatic. He's a careful old man who checks his figures twice. He's brought a column a long way over bad ice to do this. I'd like to know what he's read that I haven't.", show: [['ring', 'town', 420, 'THEY START HERE'], ['route', ['n', 'town'], '#c9a0ff'], ['route', ['e', 'town'], '#c9a0ff'], ['route', ['w', 'town'], '#c9a0ff']] },
      { by: STC.wick, t: "Wick here, on the wire from the ground station. She clears the pole in about three minutes. Give me that uplink when she does and I'll put a morning on the town, a proper one. All I need from you is the tower still standing when she comes over.", show: [['card', 'THE CLOCK', ['The Array rises in about three minutes', 'Every wave goes for the tower', 'Lose the tower and Kessel stays dark']]] },
      { t: "They'll come off the ice on three sides, and every wave will go for the tower. Stay close to it. One caution. It's full dark out there until the Array opens, and then it's daylight with no warning. Be ready for the glare.", show: [['clear'], ['ally', 'town', 'UPLINK'], ['foe', 'n', 'NORTH'], ['foe', 'e', 'EAST'], ['foe', 'w', 'WEST']] },
    ],
    async run(ms) {
      const S = ms.S, st = STC.stroud, wick = STC.wick, abb = STC.abb, v = ms.v, op = { paint: FAC.ord.paint, name: 'VIGILANT' };
      const U = mkStruct('comm', S.town.x, S.town.z, 0, { name: 'KESSEL UPLINK', hpK: 7 }); U.onKill = () => lose('The Kessel uplink was pulled down. The Array crossed the pole with no way to reach the ground, and Kessel Station is still in the dark.', .1);
      for (let i = 0; i < 4; i++) mkStruct('hab', ...stOff(S.town, i * TAU / 4 + .6, 56), 0, { name: 'KESSEL STATION', hpK: 4, ry: i * 1.4 });
      let rise = 0; stTick(dt => { if (ms.over || rise >= 1) return false; rise = Math.min(1, rise + dt / 165); return true; });
      setObj('u', () => `Keep the uplink standing — ${Math.round(U.hp / U.max * 100)}%`); setObj('r', () => rise < 1 ? `The Array is rising over the pole ${stBar(rise * 100)}` : 'The Array is over Kessel'); nav('u', U, 'UPLINK', '#ffd27a');
      await after(3); await tell(wick, "Kessel, this is Wick. It's seventy-one days since any of you saw your own hands out of doors. Give me three minutes. Commander, keep that tower standing and I'll put a morning on this town.");
      const wave = (k, from, n) => { const W = stFrom(k, S.town, stAng(S.town, S[from]), 430, { ...op, focus: U }); look(W[0], `THE VIGIL — ${n}`); msg(`THE VIGIL — FROM THE ${n}`, 3); sfx.play('alarm'); return W; };
      const W1 = wave(.8, 'n', 'NORTH ICE'); await tell(abb, 'Mercenary. I am Ozias Thorne, and I keep the Vigil. The town may have its morning. I have no quarrel with the town. That tower aims a gun, and I have come to pull it down. Stand aside from it.');
      await until(() => alive(W1) <= 1 || rise > .36); chatter(st, 'Brother Thorne has taken an engineering tolerance for a sin. Hold the tower, Commander.');
      const W2 = wave(.9, 'e', 'EAST MORAINE'); await until(() => alive(W1) + alive(W2) <= 1 || rise > .7);
      chatter(abb, 'Ask her what is in the sealed annex. Ask her why a lamp needs a focus table. I have read that table, child, and I wish that I had not.');
      wave(1, 'w', 'WEST SHELF'); await until(() => rise >= 1);
      msg('THE ARRAY IS OVER KESSEL', 5); await tell(wick, "Uplink's good. Kessel, mind your eyes. Here she comes."); await todShift('day', 10);
      chatter(wick, "Look at them! Every door on the street's open. There's a man down there in the snow in his nightshirt, laughing. THAT'S what she's for."); await after(6);
      /* and then the other thing she is for */
      const an = stAng(S.town, S.n), [kx, kz] = stOff(S.town, an, 520), K = stBig(mkMech(kx, kz, { name: 'VIGIL-KEEPER', legs: 'hvy', torso: 'jug', head: 'skl', armL: 'pls', armR: 'claw', back: 'plt', paint: FAC.ord.paint }, 1, { name: 'VIGIL-KEEPER', hpK: 3, skill: 1.2 }), 1.3), E = stFrom(1.3, S.town, an, 470, { ...op, focus: U });
      K.alert = true; K.focus = U; fieldWho(abb, K); look(K, 'THE VIGIL-KEEPER'); sfx.play('alarm');
      await tell(abb, 'Then I will pull it down with my own hands, in the daylight, where the town can watch. I am sorry for their morning. It was a good morning.');
      setObj('k', () => `The Vigil's last column — ${alive(E) + (K.dead ? 0 : 1)} machines`); nav('k', K, 'VIGIL-KEEPER', '#c9a0ff');
      await until(() => K.dead || stDist(K.pos, S.town) < 300 || alive(E) <= 1 || K.hp < K.max * .6);
      if (!K.dead) {
        K.inv = true; await tell(st, 'That will do. Marshal Thale, narrow the focus. Target the column.'); chatter(wick, "Commissioner, she isn't rated for— there are PEOPLE in those machines—");
        const T = [K, ...E.filter(e => !e.dead)].slice(0, 4); v.n = 0; T.forEach((e, i) => skyLance(e.pos, { own: 0, dmg: 700, r: 30, delay: 2.6 + i * .7, hit: () => v.n++ })); await until(() => v.n >= T.length); await after(1);
        for (const e of E) if (!e.dead) killEnt(e, 2); K.hp = Math.min(K.hp, K.max * .15); Object.assign(K, { pacify: true, ai: 'hold' }); setObj('k', "The Vigil's last column — burned", 1);
        await tell(st, 'A fault in the focus. It is most regrettable. The Concord will of course compensate the Order for its machines.');
        const r = await ask(abb, 'Forty of mine lie on the ice, mercenary, and those who can walk are carrying those who cannot. Now you have seen what the lamp is for. I am in your sights. Will you finish what it began, or may I take them home?', ['Go. Take them home.', 'The contract says the column is destroyed.'], 28, 0);
        stSet('vigil', r + 1); unnav('k');
        if (r === 0) { leave([K]); await tell(abb, 'Then you have kept a vigil on this ice tonight, mercenary, and I did not. The Order will remember that.'); await tell(st, 'Noted, Commander. The contract did not call for mercy and it did not forbid it. I shall not deduct anything for it on this occasion.'); }
        else { K.inv = false; killEnt(K, 0); stPay('Concord completion bonus', 30000); await tell(st, 'Thorough. I value that, Commander. There is a completion bonus.'); chatter(wick, '...'); }
      } else stSet('vigil', 2);
      win('The uplink stood and Kessel Station had its first morning in seventy-one days. The Vigil of Ordo Ferrum came to pull the tower down and was broken on the ice.');
    },
    epi: (ok, f) => ok ? [
      [STC.wick, "She called it a fault in the focus. I wrote the focus, and there's no fault in it. There's a table in there I didn't write, and somebody ran it tonight from the Commissioner's own console. I'm going to find out who. I'll be very polite about it, I promise."],
      f['sun.vigil'] === 1 ? [STC.abb, 'Thorne. The Order keeps accounts, mercenary, and yours holds one entry in the column we seldom use. If a night comes when you have need of the Vigil, light a lamp, and it will be seen.'] : [CREW.intel, "The Ordo Ferrum has struck Brother Thorne from its rolls as lost on the ice. That's from their own bulletin. They haven't asked who fired the last shot, and I don't think they need to."],
      [STC.stroud, 'You are invited to Port Sennet, Commander. All five powers sign the Concord Peace there in a week, and it puts every contract in the sector under one law. Every charter company will stand honour guard. I should like yours at my right hand. You hold a steady light.'],
    ] : [[STC.stroud, 'Kessel is still dark, Commander. The Array crosses the pole again tomorrow night, and I expect your company to be under it.']],
    prize(D, add, f) { if (f['sun.vigil'] === 1) repAdd('ord', 6, 'let the Vigil carry its wounded off the ice at Kessel'); else repAdd('ord', -8, 'finished the Vigil on the ice at Kessel'); },
  }, {
    /* ---------------- III ---------------- */
    act: 1, title: 'The Demonstration', kind: 'garrison', biome: 'urban', mood: 0, tod: 'dusk', seed: 93037, diff: 3, pay: 200000, salv: 15, site: 'Port Sennet', op: 'SIGNATURE', emp: 'hel', foe: 'maw', who: STC.stroud,
    tease: 'The five powers sign the Concord Peace at Port Sennet this evening. It puts every contract in the sector under one law, with the Kaldur Concord to keep it. Every charter company has been asked to stand honour guard, Cobalt, the Carnival and Verdigris among them. At the last signature the Daybreak Array opens over the hall for the cameras. The Red Maw have sworn to wreck the ceremony. Commissioner Stroud wants this company at her right hand, carrying her beacon. She describes the duty as purely ceremonial.',
    wire: 'Five delegations sign one treaty at Port Sennet this evening, and every company in the sector will be there in its best paint. The Commissioner has asked that the yard carry her beacon.',
    after: 'The Concord Hall at Port Sennet has been destroyed, and the governments of all five powers with it. The Concord has assumed their contracts and voided every charter in the sector. Anyone still hiring is paying war rates.',
    sites: { lz: [-540, 500, 40, 'LZ'], hall: [0, 0, 110, 'CONCORD HALL'], post: [-250, 130, 46, 'YOUR POST'], g1: [430, -280, 56, 'BREAKWATER BATTERY'], g2: [-360, -430, 56, 'NORTH QUAY BATTERY'], out: [330, 440, 50, 'EXTRACTION'] },
    guests: [STC.stroud],
    brf: [
      { t: "Tonight is ceremonial duty. The five powers sign a treaty at Port Sennet, and every chartered company in the sector stands honour guard while they do it. We've been given the post of honour. I don't know what we did to earn it, and I don't like that.", show: [['site', 'lz', 'LZ', '#8dff6a'], ['ally', 'hall', 'CONCORD HALL'], ['site', 'post', 'OUR POST', '#ffd27a'], ['card', 'THE JOB', ['Honour guard at the Concord Hall', 'Carry the Commissioner\'s beacon', 'Do not start a fight with the Carnival']]] },
      { by: STC.stroud, t: 'At the final signature the Array will open over the hall. The beacon you carry tells it where the hall stands. It does nothing else. I ask you to carry it, Commander, because I have watched you hold a mark under fire, and I wish tonight to go exactly as I have planned it.', show: [['face', STC.stroud, ['Signs last, for the Concord', 'Wrote the treaty herself', 'Article nine is hers', 'Nobody has read article nine']]] },
      { by: CREW.intel, t: 'The Red Maw have been promising all week to shell the hall. Two nights ago siege guns were seen going onto the breakwater and the north quay, and nobody moved to stop them. I asked the peacekeepers why not. I was told it was in hand.', show: [['foe', 'g1', 'SIEGE GUNS?'], ['foe', 'g2', 'SIEGE GUNS?'], ['ring', 'hall', 200, 'SHELLFIRE REACHES HERE']] },
      { by: CREW.intel, t: "Cobalt Lance, the Carnival and Verdigris all have posts around the hall. Quintero has six cameras on it. And I still can't get that annex open.", show: [['ally', [70, 100], 'COBALT'], ['ally', [-110, -60], 'CARNIVAL'], ['ally', [50, -110], 'VERDIGRIS']] },
      { t: "Stand your post and keep your machine on parade. If those guns open fire, the Commissioner will tell you what she wants done with the beacon. I've marked an extraction point, here, in case the evening goes wrong. I expect we'll need it.", show: [['clear'], ['ally', 'hall', 'THE HALL'], ['site', 'post', 'POST', '#ffd27a'], ['site', 'out', 'EXTRACTION', '#8dff6a']] },
    ],
    async run(ms) {
      const S = ms.S, st = STC.stroud, wick = STC.wick, thale = STC.thale, xo = ms.ops, mira = CREW.intel, v = ms.v, fer = RIV.cob.ch, hal = RIV.ver.ch, mae = RIV.car.ch;
      const hall = mkStruct('hq', S.hall.x, S.hall.z, 0, { name: 'CONCORD HALL', hpK: 9 }); hall.inv = true; for (let i = 0; i < 6; i++) stBeam(gpos(...stOff(S.hall, i * TAU / 6, 70)), 0xffd27a, 160, 1.6);
      const Lc = rivLance('cob', ...stOff(S.hall, .6, 120), 2, { ai: 'hold' }), Lv = rivLance('ver', ...stOff(S.hall, 2.7, 125), 2, { ai: 'hold' }), Lm = rivLance('car', ...stOff(S.hall, 4.6, 120), 2, { ai: 'hold' }); for (const e of [...Lc, ...Lv, ...Lm]) e.pacify = true;
      setObj('a', 'Take your post at the Concord Hall'); nav('p', S.post, 'YOUR POST', '#ffd27a');
      await after(3); chatter(mae, "Darling! You've scrubbed up. I've six cameras on the hall tonight, six! History is being made, and I shall be standing in front of it.");
      await until(() => near(S.post, 60)); setObj('a', null, 1); unnav('p');
      await tell(st, 'Commander. You are punctual. The delegations are seated, five powers at one table for the first time in forty years. At the last signature the Array will open over this hall. Mister Quintero assures me it will photograph well.');
      await after(5);
      const guns = ['g1', 'g2'].map(k => { const g = mkStruct('arty', S[k].x, S[k].z, 1, { name: 'SIEGE GUN', hpK: 3 }); g.inv = true; return g; });
      let fire = true; stTick(dt => { if (ms.over || !fire) return false; if (Math.random() < dt * .5) { const [x, z] = stOff(S.hall, rand(TAU), rand(70, 200)); shell(x, z, 36, 14, 2.4); } return true; });
      sfx.play('alarm'); msg('SHELLFIRE — THE HALL IS UNDER FIRE', 4); await tell(thale, "Siege guns, two batteries, on the breakwater and the north quay. Red Maw. All companies will hold the hall. You will not, mercenary. You carry the Commissioner's beacon.");
      await tell(st, 'Those guns are dug in under forty metres of sea wall, Commander, and nothing you carry will reach them. The Array will. Take my beacon to each battery in turn and hold it there until I have the mark.');
      for (let i = 0; i < 2; i++) {
        const k = 'g' + (i + 1), g = guns[i]; hot1(spawn({ mech: 1, tank: 2, drone: 2, tier: 1 }, S[k].x, S[k].z, 20, 60, 1, { paint: 1, name: 'REAVER' })); nav('g', g, i ? 'NORTH QUAY BATTERY' : 'BREAKWATER BATTERY', '#ff5a3a'); setObj('m', `Mark the ${i ? 'north quay' : 'breakwater'} battery for the Array`);
        await until(() => near(S[k], 180)); if (i) await tell(mira, "Commander, the gun crews. I've had a lens on that battery for a full minute and nobody's moved. They're at their posts and they aren't moving at all. Those guns are being fired by wire from somewhere else.");
        await stHold('h', S[k], 90, 8, 'Hold the beacon on the battery'); v.hit = 0; msg('MARK ACCEPTED — STAND CLEAR', 3); skyLance(g.pos, { own: 0, dmg: 600, r: 30, delay: 3.4, hit: () => { v.hit = 1; g.inv = false; killEnt(g, 2); } }); await until(() => v.hit); setObj('m', null, 1);
        if (!i) chatter(st, 'That is one. You hold a very steady light, Commander.');
      }
      unnav('g'); fire = false;
      /* what the evening was for */
      await after(2); await tell(st, 'Two marks, one on either side of the hall, forty metres apart in range. Thank you, Commander. That is all the calibration I required.');
      chatter(wick, "Commissioner, the focus table's loading a third solution. That's not a battery. That's the HALL—");
      msg('THE DAYBREAK ARRAY IS OPENING', 5); todShift('day', 5); look(hall, 'THE CONCORD HALL'); v.hit = 0;
      skyLance(hall.pos, { own: 1, dmg: 260, r: 62, delay: 5.5, hit: () => { v.hit = 1; hall.inv = false; killEnt(hall, 2); for (let i = 0; i < 7; i++) explode(FD.fx, V3(hall.pos.x + rand(-34, 34), hall.pos.y + rand(4, 18), hall.pos.z + rand(-34, 34)), 2.6); } });
      await until(() => v.hit); P.shake += 1.5; msg('THE CONCORD HALL IS GONE', 6); await after(3.5);
      await tell(st, 'People of the sector. This evening Red Maw guns murdered the delegations of all five powers. I am the surviving signatory. Under article nine the Concord assumes their contracts, their debts and their armies. Every company charter is void until it has been sworn again, and it will be sworn to me.');
      await tell(fer, 'Cobalt Lance recognises the lawful successor authority. ...It is lawful, Commander. I have read article nine twice tonight, and it says what she claims it says. God forgive me.');
      chatter(hal, "Verdigris swears. Put us down for it. What's the going rate for an oath?");
      await tell(mae, 'Six cameras, darling. SIX, and every one of them was rolling. The Carnival is leaving now, very quickly, and the film is going with us.'); leave(Lm);
      const r = await ask(st, "And you, Commander. You aimed it. Both marks are in your beacon log, entered in your own hand. If you swear, that log is a footnote to the inquiry. If you refuse, it is the inquiry's first exhibit.", ['We swear. (It is a lie.)', "You aimed it. We'll tell anyone who asks."], 30, 1); stSet('oath', r + 1);
      if (r === 0) {
        await tell(st, 'Sensible. Report to Marshal Thale at first light.'); stPay('Concord oath money', 60000); setObj('x', 'Walk to the extraction point. Slowly'); nav('x', S.out, 'EXTRACTION', '#8dff6a'); const p0 = P.pos.clone(); await until(() => stDist(P.pos, p0) > 260 || near(S.out, 200));
        await tell(wick, "All stations, all stations, this is Abara at the ground station. It was never only a lamp. She's had the focus table since the first day. The marks were the mercenary's, they didn't know— Commander, she's reading your log, RUN—");
        await tell(st, 'Mister Abara has just cost you your oath, Commander. I had hoped to keep your company. Marshal Thale, proceed.');
      } else await tell(st, "That is a pity. You hold such a steady light. Marshal Thale, the Commander's company is unchartered. Proceed.");
      setObj('x', 'GET OUT — reach the extraction point'); nav('x', S.out, 'EXTRACTION', '#8dff6a'); sfx.play('alarm'); msg('THE ARRAY IS TRACKING YOU — KEEP MOVING', 5);
      chatter(fer, 'Cobalt was ordered to hold the hall, and there is no longer a hall. Cobalt will not fire on you. It is all that I can do for you, Commander, and I am ashamed that it is so little.');
      const B = sunSweep(gpos(...stOff(P.pos, stAng(S.out, P.pos), 150)), () => P.pos, { v: Math.min(9.5, player.stats.speed * RUN * .62), r: 22, dps: 95 });
      let dropT = 5, drops = 0; stTick(dt => { if (ms.over) return false; if ((dropT -= dt) > 0 || drops >= 4) return true; dropT = 15; drops++; const [x, z] = groundSpot(...stOff(P.pos, stAng(P.pos, S.out) + rand(-.7, .7), 190), 0, 30); dropship(x, z, () => hot1(spawn({ mech: 1, drone: 2, tier: 1 }, x, z, 0, 26, 1, { paint: SUN_PAINT, name: 'PEACEKEEPER' })), undefined, 1); return true; });
      await until(() => near(S.out, 60)); B.stop(); await tell(xo, "Dropship's down and the ramp is open. Get aboard, Commander. Don't stop to look at the city.");
      win(r === 0 ? 'Five governments died at Port Sennet under a light the company had ranged. The company swore to the Concord, was exposed within ten minutes, and ran for the dropship with the Array tracking it.' : 'Five governments died at Port Sennet under a light the company had ranged. The company said so on an open channel, lost its charter on the spot, and ran for the dropship with the Array tracking it.');
    },
    epi: (ok, f) => ok ? [
      [CREW.xo, "We're unchartered, Commander. It's on every board in the sector. No power will put its name to a contract with us, and the Concord has assumed every contract the powers held. I've been an officer for twenty-two years. I can't tell you what that makes us now."],
      [CREW.intel, "She needed two marks either side of the hall to range it, from a beacon nobody would think to search. That's why she hired a small company. She told us so: small companies listen. I should have forced that annex open the first week."],
      [CREW.chief, "Here's the other side of it, boss. Whoever's left running a power is hiring, deputies and clerks mostly, and none of 'em can afford to haggle, so it's war rates on everything. The Concord'll drop peacekeepers on any job it gets wind of, mind. Fit her out for more than the contract says."],
      f['sun.oath'] === 1 ? [CREW.xo, "The oath money cleared before she voided the oath. I'm not sending it back. One problem: the League has heard that we swore, and it hasn't heard the rest yet."] : null,
    ] : [[CREW.xo, "You didn't get out of Port Sennet, Commander, and here you are. I won't ask how. We fly it again. Somebody has to come out of that city having seen what happened."]],
    prize(D, add, f) { repAdd('tyr', f['sun.oath'] === 2 ? 8 : -5, f['sun.oath'] === 2 ? 'refused the Concord oath at Port Sennet, on an open channel' : 'swore to the Concord at Port Sennet'); rivRel('car', 6, 'got out of Port Sennet the same evening'); },
  }],
};
