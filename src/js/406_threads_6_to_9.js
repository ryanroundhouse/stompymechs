/* ============ STORY THREADS 6 TO 9 — FURROW, OPEN SEASON, SOMETHING BORROWED AND THE NINE-FORTY: THE FOUR THAT COME IN WHEN MARIGOLD OR THE GREATEST SHOW IS CLOSED ============ */
/* None of these four is on a new company's board. Each names the thread that has to be finished first in `after` (260_story.js): MARIGOLD opens FURROW and OPEN SEASON, THE GREATEST SHOW opens
   SOMETHING BORROWED and THE NINE-FORTY. They are two chapters apiece, and each is built round one thing the others do not do: a plough-train that fights beside you, a hunter who cannot be hurt until his
   paperwork is burned, a wedding at which nobody may be killed, and a train that has to be stopped without touching one of its cars */
Object.assign(STC, {
  wren: { name: 'Wren Achterberg', first: 'Wren', last: 'Achterberg', role: 'BRIGHT ACRE CO-OPERATIVE · FIELD BOSS', seed: 9401, col: '#c8e06a' },
  furrow: { name: 'FURROW', first: 'Furrow', last: 'Furrow', role: 'PLOUGH-TRAIN · AUTOPILOT', seed: 9403, col: '#e8c070' },
  prewitt: { name: 'Factor Lucan Prewitt', first: 'Lucan', last: 'Prewitt', role: 'VANCE-OKORO · LAND AND TITLE', seed: 9405, col: '#ffb21a' },
  crowe: { name: 'Ignatius "the Magistrate" Crowe', first: 'Ignatius', last: 'Crowe', role: 'LICENSED RECOVERY AGENT', seed: 9411, col: '#d8c8a0' },
  tench: { name: 'Recovery Clerk Aldous Tench', first: 'Aldous', last: 'Tench', role: 'VANCE-OKORO · ASSET RECOVERY, FORMS', seed: 9413, col: '#ffcf7a' },
  flor: { name: 'Florian Okonjo-Bell', first: 'Florian', last: 'Okonjo-Bell', role: 'WEDDINGS OF DISTINCTION', seed: 9421, col: '#ffd0e8' },
  zofia: { name: 'Capt. Zofia Radek', first: 'Zofia', last: 'Radek', role: 'KARSK 4TH ARMOURED · THE BRIDE', seed: 9423, col: '#ff8a6a' },
  teo: { name: 'Teo Anselm', first: 'Teo', last: 'Anselm', role: 'HELION COMBINE · THE GROOM', seed: 9425, col: '#8fd8ff' },
  bruno: { name: 'Lt. Bruno Vane', first: 'Bruno', last: 'Vane', role: 'KARSK 4TH ARMOURED · NOT INVITED', seed: 9427, col: '#ffb09a' },
  brandl: { name: 'Paymaster-Major Oskar Brandl', first: 'Oskar', last: 'Brandl', role: 'KARSK DIRECTORATE · THE NINE-FORTY', seed: 9431, col: '#ff6a4a' },
});
Object.assign(CAST, {
  9401: { build: 'broad', h: 1.72, habit: 'hips', ...stLook('#7a4a1e', 3, '', '#e0ac69') }, 9403: { bot: true }, 9405: { build: 'lean', h: 1.8, habit: 'back', ...stLook('#1b1b1b', 0, 'glasses', '#f1c9a5') },
  9411: { build: 'heavy', h: 1.9, habit: 'back', ...stLook('#e8e8e8', 0, 'beard', '#8d5524') }, 9413: { build: 'slim', h: 1.66, habit: 'cross', ...stLook('#b8b8b8', 2, 'glasses', '#ffdbac') },
  9421: { build: 'slim', h: 1.74, habit: 'hips', ...stLook('#c9a24a', 0, 'headset', '#8d5524') }, 9423: { build: 'lean', h: 1.78, habit: 'stand', ...stLook('#3b2416', 3, 'scar', '#f1c9a5') },
  9425: { build: 'avg', h: 1.7, habit: 'cross', ...stLook('#1b1b1b', 1, 'glasses', '#c68642') }, 9427: { build: 'broad', h: 1.86, habit: 'hips', ...stLook('#7a1e1e', 0, '', '#ffdbac') },
  9431: { build: 'heavy', h: 1.75, habit: 'back', ...stLook('#b8b8b8', 4, 'beard', '#f1c9a5') },
});
Object.assign(VOX_CAST, {
  wren: { f0: 178, tr: 1.02, rate: 4.6, range: 6, brass: .34, rough: .3, crisp: .95, tilt: 2700, lilt: 1, dip: .3, ph: ['wwbbddhhml.', 'aaooEu', '.....nm'], emo: ['ha', 'hm', 'oh'], emoP: .2 },                    /* Wren Achterberg: outdoors all her life, and talks as if you were across a field */
  furrow: { f0: 88, tr: .84, rate: 3, range: .8, brass: .8, rough: .2, crisp: .5, stac: .8, tilt: 1700, lilt: .1, dip: 0, ph: ['ddbbggmn.', 'ooUUuE', '....mnk'], emo: ['hm'], emoP: .02 },                                   /* FURROW: a tractor that has been taught to report */
  prewitt: { f0: 152, tr: 1, rate: 5.2, range: 3, brass: .16, nas: .4, crisp: 1.35, stac: .3, tilt: 3100, lilt: .5, ph: ['ppttssffln.', 'iieeIa', '....nts'], emo: ['hm', 'ah'], emoP: .08 },                               /* Factor Prewitt: polite, and never once in the wrong */
  crowe: { f0: 82, tr: .83, rate: 3.4, range: 3.4, brass: .5, rough: .5, vib: .01, crisp: .8, stac: .2, tilt: 2000, lilt: .5, dip: .25, ph: ['ggddbbvvrm.', 'oouuaO', '....mnr'], emo: ['hm', 'grunt'], emoP: .1 },           /* the Magistrate: a judge passing sentence, slowly */
  tench: { f0: 196, tr: 1.08, rate: 6.6, range: 2.2, brass: .08, nas: .7, crisp: 1.4, stac: .5, tilt: 3300, lilt: .3, ph: ['ttppkkffsn.', 'iieeIq', '....ntk'], emo: ['eh', 'hm'], emoP: .12 },                             /* Clerk Tench: reads every word on the form, including the form number */
  flor: { f0: 204, tr: 1.08, rate: 7.2, range: 10, brass: .14, breath: .2, crisp: 1.4, tilt: 3500, lilt: 1.7, dip: .4, ph: ['ffllppttbbdR.', 'iiaaeeoy', '.....nl'], emo: ['oh', 'ah', 'ha', 'sigh'], emoP: .4 },           /* Florian: everything is a catastrophe and all of it is in hand */
  zofia: { f0: 190, tr: 1.05, rate: 4.8, range: 4.5, brass: .26, rough: .2, crisp: 1.15, stac: .45, tilt: 2900, lilt: .7, ph: ['ggddrrkkvz.', 'aaoOuE', '....rkx'], emo: ['ha', 'hm'], emoP: .12 },                         /* Capt. Radek: an armoured officer on her day off */
  teo: { f0: 160, tr: 1.02, rate: 5.6, range: 7, brass: .1, breath: .3, crisp: 1.1, tilt: 3000, lilt: 1.2, dip: .3, ph: ['llmmnnvvzj.', 'eeaaioq', '.....lns'], emo: ['ah', 'uh', 'oh', 'eh'], emoP: .35 },                  /* Teo Anselm: apologising in advance */
  bruno: { f0: 118, tr: .92, rate: 4.9, range: 7, brass: .5, rough: .4, crisp: .9, tilt: 2500, lilt: 1.2, dip: .3, ph: ['bbggddrrxh.', 'aaoOuU', '....rkx'], emo: ['ha', 'grunt', 'sigh'], emoP: .3 },                      /* Lt. Vane: has had three drinks and a speech prepared */
  brandl: { f0: 104, tr: .9, rate: 4.4, range: 3, brass: .46, nas: .3, rough: .3, crisp: 1, stac: .5, tilt: 2300, lilt: .4, ph: ['ggddbbttrk.', 'aaoouO', '....rkt'], emo: ['hm', 'grunt'], emoP: .08 },                    /* Paymaster-Major Brandl: twenty years, never a minute late */
});
Object.assign(VOX_WHO, { 9401: 'wren', 9403: 'furrow', 9405: 'prewitt', 9411: 'crowe', 9413: 'tench', 9421: 'flor', 9423: 'zofia', 9425: 'teo', 9427: 'bruno', 9431: 'brandl' });

/* ---- FURROW goes where it is led. H.to() is the place it is making for (nothing, and it stands where it is); H.stop holds it whatever it is doing. With something to fight (and on a side that fights)
   it is a centipede like any other. k is its pace: the stride goes with it ---- */
function fwLead(H, k = 1) {
  const u = H.update;
  H.update = (dt, t) => {
    const tg = H.team === 2 || !H.tgt || H.tgt.dead || (!H.alert && stDist(H.pos, H.tgt.pos) > 420) ? null : H.tgt, p = H.to ? H.to() : null, go = !H.stop && !tg && !!p && stDist(H.pos, p) > 30;
    H.pacify = !!H.stop || (!tg && !go);
    /* with nothing to chase a centipede wanders (170_units.js: its heading plus a slow sine). `det` is the detour drive() adds to wherever it wants to go; set to the bearing less that sine, it goes straight
       there. A detour drive() has set for itself, because it is stuck, is left to run */
    if (go && !(H.detT > 0)) { H.det = angDiff(H.yaw, stAng(H.pos, p)) - Math.sin(t * .5) * .4; H.detT = 1e-4; }
    u(dt * k, t);
  };
  return H;
}
const fwHull = H => `${Math.max(0, Math.round(H.hp / H.max * 100))}%`;

STORY.plow = {
  name: 'FURROW', sub: 'A plough the length of a street, and nobody driving', col: '#c8e06a', emp: 'tyr', foe: 'vom', who: STC.wren, forN: 'Bright Acre Co-operative', vsN: 'Vance-Okoro, Land and Title', payer: 'BRIGHT ACRE CO-OP',
  after: ['mar'], wait: 9, flags: ['row', 'furrow'],
  fin: 'Vance-Okoro has withdrawn its claim on the Bright Acre. The co-operative is bringing its harvest in behind a plough-train with a mercenary crest welded to the head.',
  end: 'The co-operative has sent forty kilos of flour and a thank-you note. The note is signed by the plough. Dutch has it framed in the bay.',
  ch: [{
    /* ---------------- I ---------------- */
    title: 'Straight Lines', kind: 'recon', biome: 'forest', mood: 0, tod: 'day', seed: 96011, diff: 2, pay: 110000, salv: 25, site: 'the Bright Acre', op: 'HEADLAND',
    tease: 'The Bright Acre farming co-operative is hiring. Its plough-train, FURROW, is eighty metres long and has worked the same fields for sixty years with nobody aboard. This morning it left the north field on a dead straight line that runs through the middle of the town. FURROW steers by its row markers, and somebody has moved them. The co-op heard what you did for Marigold and wants the same again. It cannot pay as much.',
    wire: 'Bright Acre co-operative, open band: "Our plough-train has left its field and is making for the high street. We need it stopped. Hiring."',
    sites: { lz: [-660, 430, 40, 'LZ'], acre: [-230, 170, 76, 'BRIGHT ACRE'], m1: [70, -60, 40, 'ROW MARKER'], m2: [360, -300, 40, 'ROW MARKER'], m3: [560, 140, 40, 'ROW MARKER'], field: [700, -470, 56, 'NORTH FIELD'] },
    face: 'acre', guests: [STC.wren],
    brf: [
      { t: 'This one is an agricultural contract, and I mean that literally. Miss Achterberg is field boss for the Bright Acre co-operative. She has a runaway machine eighty metres long. Miss Achterberg.', show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'acre', 'BRIGHT ACRE', '#c8e06a'], ['card', 'THE JOB', ['Stop a plough-train before it reaches the town', 'Do not break the plough', 'Client: a farming co-operative']]] },
      { by: STC.wren, t: "That's FURROW. Sixty years she's turned our ground and never once put a blade wrong. She steers off three row markers and ploughs the line between them. Somebody dug up all three in the night and set them down again so her line runs through the middle of town. Through my own front gate.", show: [['unk', 'field', 'FURROW — MOVING'], ['route', ['field', 'acre'], '#ffb21a'], ['face', STC.furrow, ['Plough-train, autopilot', 'Eighty metres, eight segments', 'Does exactly what the markers say']]] },
      { by: CREW.intel, t: "These are the three markers, as they stand now. There's a survey party sitting on each one, in Vance-Okoro colours, so we know who moved them. Knock down a marker and the plough loses its row and halts while it works out where it is. Knock down all three and it stops for good.", show: [['foe', 'm1', 'ROW MARKER'], ['foe', 'm2', 'ROW MARKER'], ['foe', 'm3', 'ROW MARKER'], ['route', ['lz', 'm1', 'm2', 'm3'], '#8dff6a']] },
      { by: STC.wren, t: "And you don't shoot her. I know how she must look through a gunsight, the size of her. She's every bit of machinery the co-op owns, and she's only going where she's been told to go.", show: [['card', 'FURROW', ['About five minutes from the town', 'Halts for a while each time a marker falls', 'Is not the enemy. Do not shoot the plough']]] },
      { by: CREW.chief, t: "Boss, a machine that size with a blade on the front will go through a house and never slow down. She's about five minutes off the town. I wouldn't hang about at the first marker.", shot: 'who' },
      { t: 'All three markers, in whatever order suits you. The plough is not a target, so watch your fire around it. Stop it before it reaches the first houses.', show: [['clear'], ['site', 'acre', 'BRIGHT ACRE', '#c8e06a'], ['foe', 'm1', 'MARKER'], ['foe', 'm2', 'MARKER'], ['foe', 'm3', 'MARKER'], ['route', ['field', 'acre'], '#ffb21a']] },
    ],
    async run(ms) {
      const S = ms.S, wren = STC.wren, fur = STC.furrow, pre = STC.prewitt, xo = ms.ops, vp = { paint: FAC.vom.paint, name: 'V-O SURVEYOR' }, pace = clamp(.4 + player.stats.speed * RUN / 55, .56, .9); let holdT = 0;   /* a slow machine gets a slow plough */
      for (const [x, z, k] of [[-26, 10, 'hab'], [22, -18, 'hab'], [4, 34, 'depot']]) mkStruct(k, S.acre.x + x, S.acre.z + z, 0, { name: k === 'hab' ? 'BRIGHT ACRE' : 'CO-OP STORE', hpK: 3 }).inv = true;
      const H = fwLead(mkCentipede(S.field.x, S.field.z, 2, { n: 8, hpK: 3, name: 'FURROW', yaw: stAng(S.field, S.acre) }), pace); H.to = () => S.acre; fieldWho(fur, H); nav('fw', H, 'FURROW', '#c8e06a');
      H.onKill = (e, by) => lose(by === 0 ? 'FURROW was destroyed in its own field, and the gun camera shows the rounds were ours. The co-operative has lost its only plough and cannot pay.' : 'The bailiffs destroyed FURROW as a hazard. Without its plough the co-operative will default, and Vance-Okoro will have the Bright Acre by harvest.', .05);
      const Mk = ['m1', 'm2', 'm3'].map((k, i) => { const m = mkStruct('comm', S[k].x, S[k].z, 1, { name: 'ROW MARKER', hpK: .8 }); stBeam(S[k], 0xffb21a, 150, 1.2); foes(.45 + i * .12, S[k].x, S[k].z, 18, 60, { ...vp, ai: 'guard' }); spawn({ turret: 1 }, S[k].x, S[k].z, 20, 30, 1); nav(k, m, 'MARKER', '#ffb21a');
        m.onKill = () => { unnav(k); if (ms.over || !alive(Mk)) return; H.stop = true; holdT = ms.t + 24; msg('FURROW HAS LOST THE ROW — RECALCULATING', 3.5); chatter(fur, alive(Mk) === 2 ? 'FURROW. Marker lost. Halting. Recalculating row from two.' : 'FURROW. Marker lost. Halting. Recalculating row from one. Confidence is low.'); }; return m; });
      stTick(() => { if (ms.over || !alive(Mk)) return false; if (H.stop && ms.t > holdT) H.stop = false; return true; });
      const eta = () => Math.max(0, stDist(H.pos, S.acre) - 95) / (5 * pace);
      setObj('m', () => `Knock down the false row markers — ${alive(Mk)} left`); setObj('f', () => `FURROW reaches Bright Acre in ${stClock(eta())}${H.stop ? ' — halted' : ''}`);
      (async () => { await until(() => stDist(H.pos, S.acre) < 95 && alive(Mk) > 0); look(H, 'FURROW'); lose('FURROW ploughed the Bright Acre high street from the gate to the granary, in a perfectly straight line, and has gone on into the next valley.', .1); })();
      await after(3); chatter(wren, "She's out of the north field, running dead straight at four metres a second. You can't miss her, the size she is."); await after(9); chatter(fur, 'FURROW. Row four hundred and seven. Soil is good. Obstruction ahead. One town. Proceeding.');
      await until(() => alive(Mk) < 3); await until(() => alive(Mk) < 2); chatter(wren, "That's two down. She's stopped again, I can see her from the roof. She shuffles on the spot like that when she's working something out."); await until(() => !alive(Mk));
      H.stop = true; H.to = () => null; setObj('m', null, 1); setObj('f', 'FURROW has stopped short of Bright Acre', 1); look(H, 'FURROW');
      await tell(fur, 'FURROW. Row is lost. Holding at the headland. Awaiting markers.'); await tell(wren, `She's stopped. ${Math.round(stDist(H.pos, S.acre) / 10) * 10} metres short of my gate, and she's stopped. I could kiss you, and the plough as well.`);
      /* and the people who moved the markers would like their hazard, please */
      await after(3); await tell(pre, 'Factor Prewitt, Vance-Okoro Land and Title. That machine has left its registered field and endangered a settlement. That makes it a hazard, and a hazard on our survey is mine to render safe. My people are qualified. Please stand clear.');
      setTeam([H, ...H.body], 0); H.stop = false; const V = stFrom(1, H.pos, stAng(S.acre, S.field), 180, { ...vp, name: 'V-O BAILIFF', focus: H }); look(V[0], 'BAILIFFS'); sfx.play('alarm');
      await tell(xo, "That's the whole scheme, Commander. They moved the markers, waited for the plough to do damage, and now they confiscate it. Without the plough the co-op defaults by harvest. Those machines are going for FURROW. Keep them off it.");
      setObj('d', () => `Keep the bailiffs off FURROW — hull ${fwHull(H)} · ${alive(V)} bailiffs`); chatter(fur, 'FURROW. Weeds detected. Large. Engaging weeds.'); await until(() => !alive(V)); setObj('d', null, 1);
      const r = await ask(fur, 'FURROW. Weeds cleared. Row is lost. Request new row.', ['Back to the north field. Carry on.', 'Dig a ditch right round the town. Deep.', 'Plough their survey road. All of it.'], 24, 0); stSet('row', r + 1);
      await tell(wren, r === 0 ? "Back to work, then. Sixty years, and that's the first time she's ever asked anybody what to do. I don't know what I think about that." : r === 1 ? "A ditch, right round the town? ...She's turning. She's starting on it now. Their bailiffs are going to hate that." : "Their road! She's off down their survey road with the blade in. I oughtn't to laugh, and I'm laughing.");
      win('FURROW stopped short of Bright Acre. The Vance-Okoro bailiffs who came to confiscate it went home without it, and the firm has filed a complaint against the plough.');
    },
    epi: (ok, f) => ok ? [
      [STC.wren, f['plow.row'] === 2 ? "There's a ditch right round the Acre now, and you could lose a tank in it. The children have a name for it. It isn't one I'd say to a client." : f['plow.row'] === 3 ? "She ploughed their survey road end to end, and it's the best-drained seedbed in the county. We've sown it with barley." : "She's back in the north field, on row four hundred and eight. You'd never know she'd been anywhere, to look at her."],
      [CREW.intel, 'Prewitt hasn\'t withdrawn the claim. He\'s amended it. The new filing calls the Acre "improperly defended agricultural land". He\'ll be back, and he\'ll bring a machine that doesn\'t stop when somebody moves its markers.'],
      [CREW.chief, "I had a look over her while you were talking, boss. She's sixty years old and I couldn't find a bearing in her that wants changing. Nobody builds a plough like that now, and I've worked on mechs that weren't built as well."],
    ] : [[STC.wren, "We've mended the gate. She's back at the top of the field and pointed at us again, because somebody's set those markers back where they were. Come and stop her properly this time."]],
    prize(D, add) { stGift(D, 'gear.kit', 1); add('Bright Acre co-op, harvest advance', 12000); repAdd('tyr', 4, 'stopped a plough short of the Bright Acre'); },
  }, {
    /* ---------------- II ---------------- */
    title: 'The Back Forty', kind: 'garrison', biome: 'forest', mood: 1, seed: 96023, diff: 3, pay: 170000, salv: 30, site: 'the Bright Acre silos', op: 'STUBBLE',
    tease: 'The Bright Acre co-operative is hiring again. Factor Prewitt is coming back with a writ of possession, a column of bailiffs and a land train of his own, ACQUISITION, built to clear whatever is in front of it. The whole harvest is in three silos, and the co-op has one plough to defend them with. Wren Achterberg says the plough has been asking after you.',
    wire: 'Vance-Okoro Land and Title has served notice on the Bright Acre co-operative to vacate by dawn. The co-operative has refused, and is hiring.',
    sites: { lz: [-620, 380, 40, 'LZ'], silo: [-60, 40, 86, 'THE SILOS'], lane: [400, -250, 46, 'SURVEY ROAD'], gate: [720, -430, 50, 'V-O GATE'] },
    roads: [['gate', 'lane', 'silo']], face: 'silo', guests: [STC.wren],
    brf: [
      { t: "The Bright Acre again. Vance-Okoro has given up on moving markers. They're sending bailiffs up the survey road at dawn, under fog, to seize the silos. The whole harvest is in those three silos, and the co-operative won't survive losing it.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'silo', 'THE SILOS', '#c8e06a'], ['card', 'THE JOB', ['Hold the silos through the morning', 'Three silos. One is enough to pay the bank', 'FURROW fights with us']]] },
      { by: CREW.intel, t: "They'll come out of the Vance-Okoro gate and down their survey road. Bailiffs lead. Behind them comes this, a land train of their own. It's a clearing machine, the same family as the plough but forty years newer, and it was built armed. They call it ACQUISITION.", show: [['foe', 'gate', 'V-O GATE'], ['route', ['gate', 'lane', 'silo'], '#ff5a3a'], ['foe', 'lane', 'ACQUISITION'], ['card', 'ACQUISITION', ['A land train, armed in every segment', 'Kill the head and the rest goes with it', 'It will go for the silos']]] },
      { by: STC.wren, get t() { const r = stFlag('plow.row'); return r === 2 ? "You told her to dig us a ditch and she's dug it. Four metres deep, clear round the silos. Anything that wants my harvest has to climb up out of that first, and it'll be doing it slow, right under your guns." : r === 3 ? "You sent her down their survey road with the blade in, and there's no road left. Their big machine has to come the long way round, over broken ground. It'll be shaken half to bits before it ever reaches you." : "You sent her back to work, so the north field's in and it's sold. That's money in the co-op's hand, and some of it's coming to you."; }, show: [['face', STC.furrow, ['On our side, and armed after a fashion', 'Bites what it can reach', 'Will go where it is told']]] },
      { by: CREW.chief, t: "That's a sixty-year-old plough going up against a clearing train built for the job. I know where the smart money goes, and I wish it went the other way. Keep that thing off FURROW's head segment, boss. Her brain's in there.", shot: 'who' },
      { t: "Orders. Hold the silos, and kill the head of their train. The rest of it goes down with the head. And look after the plough, Commander. Miss Achterberg tells me it's been asking for you.", show: [['clear'], ['site', 'silo', 'THE SILOS', '#c8e06a'], ['foe', 'gate', 'V-O GATE'], ['foe', 'lane', 'ACQUISITION'], ['route', ['gate', 'lane', 'silo'], '#ff5a3a']] },
    ],
    async run(ms) {
      const S = ms.S, wren = STC.wren, fur = STC.furrow, pre = STC.prewitt, xo = ms.ops, vp = { paint: FAC.vom.paint, name: 'V-O BAILIFF' }, row = stFlag('plow.row'), from = stAng(S.silo, S.gate);
      const Si = [0, 1, 2].map(i => { const e = mkStruct('fuel', S.silo.x + (i - 1) * 27, S.silo.z - 8 + (i % 2) * 18, 0, { name: 'GRAIN SILO', hpK: row === 2 ? 6 : 3.5 }); e.blast = 0; return e; }); let lost = 0;
      for (const e of Si) e.onKill = () => { lost++; msg(`SILO LOST — ${3 - lost} LEFT`, 3); if (lost >= 3 && !ms.over) lose('The last silo burned with the harvest in it. The co-operative cannot pay its bank, and Vance-Okoro will take title to the Bright Acre by the end of the month.', .1); };
      const H = fwLead(mkCentipede(S.silo.x - 46, S.silo.z + 44, 0, { n: 8, hpK: 3.4, name: 'FURROW', yaw: from })); H.to = () => S.silo; fieldWho(fur, H);
      H.onKill = () => { if (!ms.over) chatter(wren, "She's down. They've killed FURROW. ...Keep fighting. Don't you stop now."); };
      setObj('m', () => `Hold the silos — ${3 - lost} of 3 standing`); setObj('f', () => H.dead ? 'FURROW is down' : `FURROW — hull ${fwHull(H)}`); nav('s', S.silo, 'THE SILOS', '#c8e06a');
      await until(() => near(S.silo, 150)); look(H, 'FURROW'); await tell(fur, 'FURROW. Company recognised. Good morning. Soil is damp. Weeds are forecast.');
      if (row === 1) stPay('North field, harvested and sold', 30000);
      let W = stFrom(row === 2 ? .8 : 1, S.silo, from, 250, { ...vp, focus: Si[1] }); look(W[0], 'BAILIFFS'); msg('BAILIFFS ON THE SURVEY ROAD', 3); sfx.play('alarm');
      await tell(pre, 'Good morning. Prewitt. I hold a writ of possession for three silos and their contents, and a lawful instruction to clear any machinery obstructing it. That means your machine, and the plough. I am required to ask you to stand aside. I have now asked.');
      await until(() => alive(W) <= 1);
      const r = await ask(wren, "She keeps swinging her head round to the survey road. I've known her forty years, and I'd say she wants to go up it after them. It's your call. You know more about fighting than I do. So does she, by the look of it.", ['Keep her at the silos.', 'Let her go hunting.'], 20, 0);
      let A = null; if (r) { H.to = () => A && !A.dead ? A.pos : S.lane; chatter(fur, 'FURROW. New row accepted. Row runs east. Proceeding.'); } else chatter(fur, 'FURROW. Holding at the silos. Blade is down.');
      /* their land train */
      await after(5); A = mkCentipede(S.lane.x, S.lane.z, 1, { n: 7, hpK: row === 3 ? 1.05 : 1.5, name: 'ACQUISITION', yaw: stAng(S.lane, S.silo) }); A.alert = true; A.focus = Si[1]; for (const e of A.body) e.alert = true; P.shake += .5; sfx.play('alarm'); look(A, 'ACQUISITION');
      await tell(xo, row === 3 ? "Their land train is on the plot, and it's trailing smoke. It had to come the long way, over what the plough left of their road. The head is your target. Every segment behind it carries guns." : 'Their land train is on the plot, coming down the survey road. The head is your target. Every segment behind it carries guns.');
      W = W.concat(stFrom(.8, S.lane, from, 60, { ...vp, focus: Si[0] })); nav('a', A, 'ACQUISITION', '#ff5a3a'); setObj('a', () => `Kill the head of ACQUISITION — ${Math.max(0, Math.round(A.hp / A.max * 100))}%`);
      (async () => { await until(() => !H.dead && !A.dead && stDist(H.pos, A.pos) < 60); look(H, 'FURROW'); chatter(fur, 'FURROW. Obstruction is a plough. Plough is not registered to this field. Engaging.'); })();
      await until(() => A.dead); unnav('a'); setObj('a', null, 1); chatter(wren, "Did you SEE that? Head's off and the whole train's come apart!"); await until(() => alive(W) <= 1);
      stSet('furrow', H.dead ? 1 : 2); setObj('m', null, 1);
      await tell(pre, 'I have been instructed to inform you that Vance-Okoro Land and Title no longer regards the Bright Acre as an economic proposition. The claim is withdrawn. The invoice for one land train will follow. Good day.');
      if (!H.dead) await tell(fur, 'FURROW. Weeds cleared. Row four hundred and nine. Soil is good.');
      win(H.dead ? "The silos stand and the claim is withdrawn. FURROW was destroyed in the fight. She lies across the survey road on top of the wreck of ACQUISITION, after sixty years in the co-operative's fields." : 'The silos stand, the claim is withdrawn, and FURROW has gone back to the north field as if nothing had happened.');
    },
    epi: (ok, f) => ok ? [
      f['plow.furrow'] === 2 ? [STC.wren, "We've welded your crest on her head, beside the maker's plate. She's out ploughing the back forty now. I told her you said goodbye, and she told me the soil was good. She doesn't say anything kinder than that."] : [STC.wren, "We've got the harvest in and we've kept the land. We've her manual, a hundred years old, and every welder in the county. She'll plough again. Slower, I dare say, the pair of us."],
      [STC.prewitt, 'Prewitt. For the file, I have recommended that Land and Title take no further interest in ground your company has defended. That rests on the cost of one land train. It is not a compliment.'],
      [CREW.chief, f['plow.furrow'] === 2 ? "They sent us a coulter off the old girl's spare set, boss, with a note saying I'd know what to do with it. I did. I've put an edge on it, and it's in stores if you want it fitted." : "They sent us one of her blades, boss. I've put an edge on it and racked it. It seemed the right thing to do."],
    ] : [[STC.wren, "We've one silo left and the fog's coming down again. They'll be back at dawn. I hope you will be as well."]],
    prize(D, add, f) { stGift(D, 'arm.sw1', 1); stGift(D, 'gear.sink', 2); add('Bright Acre co-op, share of the harvest', 26000); repAdd('tyr', 6, 'held the Bright Acre silos'); repAdd('vom', -6, 'cost Land and Title a land train'); },
  }],
};

/* ---- OPEN SEASON: the Magistrate. A recovery agent works under a bond, and while the bond is good his machine carries a siege screen nothing the company owns will get through ---- */
function osCrowe(x, z, o = {}) {
  const e = stBig(mkMech(x, z, { ...PRESETS[17], paint: { n: 'BOND', pri: 0x2c2a26, sec: 0x12110f, acc: 0xd8c8a0, glow: 0xffe9a0 } }, 1, { name: 'THE MAGISTRATE', hpK: 2.4, skill: 1.3, ...o }), 1.25);
  e.alert = true; e.inv = true; e.vk = .78; fieldWho(STC.crowe, e); return e;
}
STORY.hunt = {
  name: 'OPEN SEASON', sub: 'There is a recovery order out, and the asset is you', col: '#d8c8a0', emp: 'tyr', foe: 'vom', who: CREW.intel, forN: 'The yard itself', vsN: 'A recovery order', payer: 'ESCROW, RELEASED',
  after: ['mar'], wait: 12, flags: ['who', 'end'],
  fin: 'The recovery order against the company has lapsed. The bond behind it burned with the Corran Exchange vaults that held it. Vance-Okoro Asset Recovery has reclassified the yard as "not economically recoverable".',
  end: "Mira has had the order framed, with LAPSED stamped across it in red. It's hanging in the briefing room, where clients can see it.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'Notice of Recovery', kind: 'recon', biome: 'desert', mood: 0, tod: 'dusk', seed: 96111, diff: 3, pay: 60000, salv: 20, site: 'the Tamarisk wells', op: 'EASY MONEY', solo: true,
    tease: "A survey firm nobody has heard of wants two wellheads scanned on the Tamarisk flats. It is half a day's work, no opposition is expected, and the fee has been paid into escrow in advance. Mira has been over the contract three times and found nothing wrong with it. She says she has never seen one this clean, and she does not trust it.",
    wire: 'New paper for the yard: a wellhead survey at Tamarisk, paid in advance. Mira Sato has put on record that she does not like it.',
    sites: { lz: [-600, -420, 40, 'LZ'], w1: [-180, -120, 40, 'WELLHEAD 1'], w2: [200, 60, 40, 'WELLHEAD 2'], eye: [430, 410, 50, "THE NEEDLE'S EYE"], strip: [-120, 650, 50, 'OLD AIRSTRIP'] },
    face: 'w1',
    brf: [
      { t: "A survey contract. Two wellheads on the Tamarisk flats. Scan both and come home. The client is a firm called Aldous and Partners, incorporated nine days ago. They've already paid the full fee into escrow, and they've specified one machine.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'w1', 'WELLHEAD 1', '#7fe7ff'], ['site', 'w2', 'WELLHEAD 2', '#7fe7ff'], ['card', 'THE JOB', ['Scan two wellheads', 'No opposition expected', 'One machine. The client insists']]] },
      { by: CREW.intel, t: "My report is that I have nothing. No hostile presence, no rival bid, no history on the site. The escrow is real and so are the wells. I've been over it three times. I've never seen a contract this clean, and I can't find what's wrong with it.", show: [['route', ['lz', 'w1', 'w2'], '#8dff6a'], ['unk', [320, 240], 'NOTHING. APPARENTLY']] },
      { by: CREW.intel, t: "So I've planned how you'd get out if the dropship couldn't reach you. There's a cut through the ridge, here. It's too narrow for anything heavy to follow you through at speed. Beyond it is an airstrip that hasn't been used in years.", show: [['site', 'eye', "THE NEEDLE'S EYE", '#ffb21a'], ['site', 'strip', 'OLD AIRSTRIP', '#ffb21a'], ['route', ['w2', 'eye', 'strip'], '#ffb21a']] },
      { by: CREW.chief, t: "One machine, no wingman, and a job that looks too easy. I don't like any of that, boss. I've topped off everything on her that takes topping off. Do an old man a favour and carry a repair kit.", shot: 'who' },
      { t: "It's probably just a survey. Scan the wells. If it turns into something else, you know the way out, and I expect you to take it. Don't stay and fight to make a point.", show: [['clear'], ['site', 'w1', 'WELLHEAD 1', '#7fe7ff'], ['site', 'w2', 'WELLHEAD 2', '#7fe7ff'], ['site', 'eye', "THE NEEDLE'S EYE", '#ffb21a'], ['site', 'strip', 'OLD AIRSTRIP', '#ffb21a']] },
    ],
    async run(ms) {
      const S = ms.S, mira = CREW.intel, xo = ms.ops, cro = STC.crowe, ten = STC.tench, bp = { paint: FAC.vom.paint, name: 'BAILIFF' };
      for (const k of ['w1', 'w2']) mkStruct('gen', S[k].x + 16, S[k].z + 10, 2, { name: 'WELLHEAD' }).inv = true;
      nav('w', S.w1, 'WELLHEAD 1', '#7fe7ff'); await stHold('a', S.w1, 70, 6, 'Scan wellhead 1'); chatter(mira, "First scan is clean. It's a wellhead with water in it. I still don't like this.");
      nav('w', S.w2, 'WELLHEAD 2', '#7fe7ff'); setObj('b', 'Scan wellhead 2'); await until(() => near(S.w2, 90)); unnav('w'); setObj('b', null, 1);
      /* the notice is read out in full */
      await tell(ten, 'Good evening. Tench, Vance-Okoro Asset Recovery, Forms. I am reading from order nine-stroke-four-four-one. Notice under schedule nine: one combat mech, improperly retained following the Marigold matter, is hereby subject to recovery by any licensed agent. This call constitutes service of the notice. Thank you.');
      const [mx, mz] = stOff(S.w2, stAng(S.w2, S.lz), 170); let Mg = null; dropship(mx, mz, () => { Mg = osCrowe(mx, mz); nav('mg', Mg, 'THE MAGISTRATE', '#d8c8a0'); }, undefined, 1); sfx.play('alarm');
      await tell(mira, "That's what was wrong with it. The client is the clerk. The survey was bait to get one machine out here alone. Commander, the agent they've sent is Ignatius Crowe, and our dropship has just been served a grounding order. It can't come for you.");
      await until(() => Mg); look(Mg, 'THE MAGISTRATE');
      await tell(cro, 'Crowe. They call me the Magistrate. I have never cared for the name, because a magistrate can be appealed. I hold a licence and a bond, and I am in no hurry. Step down from the asset and you may walk to the road. I shall wait while you consider.');
      await tell(xo, "Commander, I can't get a reading off his hull. He's carrying a bonded siege screen. While the bond stands, nothing we own will mark him. Don't fight him. Take the cut through the ridge, then make for the airstrip. I'm finding you a lift. RUN.");
      setObj('r', "Do not fight the Magistrate — run for the Needle's Eye"); nav('e', S.eye, "THE NEEDLE'S EYE", '#ffb21a');
      const srv = [0, 1, 2, 3].map(i => { const e = mkDrone(...stOff(S.w2, i * 1.6, 120), 1, 'hunter'); e.name = 'PROCESS SERVER'; e.alert = true; return e; }), G = foes(.7, S.eye.x, S.eye.z, 10, 60, { ...bp, ai: 'guard' });
      (async () => { await after(20); chatter(ten, 'For the record, flight from a recovery is itself recoverable, under schedule eleven. I am obliged to tell you that. I do not often get to read schedule eleven aloud.'); })();
      await until(() => near(S.eye, 110)); look(G[0], 'BAILIFFS IN THE CUT'); await tell(mira, "Bailiffs in the cut. They've covered the way out as well. These ones carry no bond and no screen, so they'll go down like anything else. Go through them.");
      await until(() => alive(G) <= 1 && near(S.eye, 70)); setObj('r', null, 1); unnav('e'); Mg.vk = .5; msg("THE NEEDLE'S EYE — HE HAS TO SQUEEZE THROUGH", 3.5);
      await tell(xo, "He's too wide for the cut, so he's going round the ridge. That buys you about a minute. I have a freight pilot who owes Dutch money. She'll put down on the old airstrip, and she won't wait.");
      nav('s', S.strip, 'OLD AIRSTRIP', '#8dff6a'); await until(() => near(S.strip, 100)); Mg.vk = .78; const lift = stHold('h', S.strip, 90, 34, 'Hold the airstrip until the lift comes in'); stFrom(.6, S.strip, stAng(S.strip, S.eye), 190, bp);
      const r = await ask(cro, 'You run well. I say so without rancour. I will improve the offer. Surrender the machine, and I sign you a receipt and nobody is hunted. I am told your company likes things in writing.', ['Keep the receipt.', 'Who signed the order?'], 16, 0);
      if (r) { stSet('who', 1); await tell(cro, 'A fair question, and the answer is on the public record. Factor Prewitt of Land and Title signed it, and the Asset Recovery board countersigned. The bond is lodged at the Exchange in Corran. I tell you freely, because it will not help you.'); chatter(mira, "Corran. He's just told me where the bond is lodged, and he thinks it doesn't matter. I can work with that."); }
      else chatter(cro, 'As you wish. I have recovered forty-one machines, and thirty-eight of them ran first. Running lengthens the day. It has never changed the result.');
      await lift; unnav('s'); dropship(S.strip.x + 14, S.strip.z, null, undefined, 0); await after(6.5);
      win('The machine left the Tamarisk flats in the hold of an unlisted freighter, with the Magistrate four hundred metres behind it and still walking. The survey fee in escrow was genuine, and has cleared.');
    },
    epi: (ok, f) => ok ? [
      [CREW.intel, f['hunt.who'] ? "I've confirmed it. The bond is at the Recovery Exchange in Corran, lodged across three vaults, exactly as he said. An agent with no bond has no screen and no standing. In law he's a trespasser. He told you because he doesn't believe anybody would walk into an Exchange. I have the floor plan." : "I've been reading recovery law. An agent is only untouchable while his bond stands. A bond is a paper instrument, and it has to be lodged somewhere. I don't have the building yet. I'm working on it."],
      [STC.tench, 'Tench. A courtesy call. The order remains open and may be executed at any hour, on any contract, in any theatre. Schedule fourteen requires me to wish you a pleasant evening. Pleasant evening.'],
      [CREW.xo, "He'll keep coming, Commander. That's what the bond pays him for. Next time I want us to pick the ground."],
    ] : [[CREW.intel, "He has the machine on a low-loader and a receipt with your name on it. The order allows forty-eight hours to contest, and I've filed. That gets you one more run at it. Go and get it back."]],
    prize(D, add) { stGift(D, 'gear.kit', 1); },
  }, {
    /* ---------------- II ---------------- */
    title: 'Counterclaim', kind: 'strike', biome: 'urban', mood: 0, seed: 96127, diff: 4, pay: 150000, salv: 35, site: 'the Corran Exchange', op: 'LAPSE',
    tease: "This one is on the yard's own account. The recovery order stands only as long as the bond behind it, and the bond is lodged in three vaults at the Vance-Okoro Recovery Exchange in Corran, under guard. Burn all three and the order is void. The Magistrate loses his screen with it, and he will be in the city when it happens. Mira has filed the operation as a counterclaim.",
    wire: 'The Magistrate has been seen in Corran, lodging papers at the Recovery Exchange. The yard has answered the recovery order with a counterclaim, to be delivered by mech.',
    sites: { lz: [-560, 440, 40, 'LZ'], v1: [-210, 130, 44, 'BOND VAULT A'], v2: [150, -230, 44, 'BOND VAULT B'], v3: [390, 210, 44, 'BOND VAULT C'], ex: [60, 30, 70, 'THE EXCHANGE'] },
    face: 'v1',
    brf: [
      { t: "Corran. This building is the Recovery Exchange, where Vance-Okoro lodges the bonds that make its recovery agents legal. One of those agents holds an order on this company. We're going to void his bond.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'ex', 'THE EXCHANGE', '#d8c8a0'], ['card', 'THE JOB', ['Burn three bond vaults', 'The order lapses with the bond', 'Then settle with the Magistrate']]] },
      { by: CREW.intel, t: "A bond is lodged in three parts, in three separate vaults, so that no single fire can void it. So we burn all three. Each vault has a guard detail and fixed guns. The Exchange floor is staffed by clerks. They're non-combatants, and they aren't targets.", show: [['foe', 'v1', 'BOND VAULT A'], ['foe', 'v2', 'BOND VAULT B'], ['foe', 'v3', 'BOND VAULT C'], ['route', ['lz', 'v1', 'v2', 'v3'], '#8dff6a']] },
      { by: CREW.intel, t: "The agent is Crowe. They call him the Magistrate. While any one vault stands, his screen holds and you can't put a mark on him. He'll come for you as soon as the first vault burns, because that's what the bond pays him to do. Don't stand and trade fire with him. Keep moving and keep burning.", show: [['unk', 'ex', 'THE MAGISTRATE — ON CALL'], ['face', STC.crowe, ['Licensed recovery agent', 'Forty-one machines recovered', 'Untouchable while one vault stands']]] },
      { by: CREW.chief, t: "Once that third vault goes, boss, the screen's gone with it, and he's sixty tonnes of machine like any other. I'd give a week's pay to be on that channel and hear how he talks then.", shot: 'who' },
      { t: "Three vaults, then Crowe. You'll be fighting in city streets. The buildings will stop his fire and they'll stop yours, so use them for cover and watch your lines.", show: [['clear'], ['foe', 'v1', 'VAULT A'], ['foe', 'v2', 'VAULT B'], ['foe', 'v3', 'VAULT C'], ['unk', 'ex', 'THE MAGISTRATE']] },
    ],
    async run(ms) {
      const S = ms.S, mira = CREW.intel, xo = ms.ops, cro = STC.crowe, ten = STC.tench, bp = { paint: FAC.vom.paint, name: 'EXCHANGE GUARD' }; let Mg = null;
      const Vt = ['v1', 'v2', 'v3'].map(k => { const v = mkStruct('depot', S[k].x, S[k].z, 1, { name: 'BOND VAULT', hpK: 1.3 }); foes(.6, S[k].x, S[k].z, 18, 60, { ...bp, ai: 'guard' }); spawn({ turret: 2 }, S[k].x, S[k].z, 22, 34, 1); nav(k, v, 'VAULT', '#ff5a3a'); v.onKill = () => { unnav(k); if (!ms.over) msg(alive(Vt) ? `VAULT BURNED — ${alive(Vt)} LEFT` : 'THE BOND HAS LAPSED', 3.5); }; return v; });
      setObj('m', () => `Burn the bond vaults — ${alive(Vt)} left`); setObj('b', () => `THE MAGISTRATE'S BOND ${stBar(alive(Vt) / 3 * 100)}`); nav('v1', Vt[0], 'VAULT', '#ff5a3a');
      await after(4); chatter(mira, "You're inside the Exchange district. Their alarm has to go up through the clerks' office before anybody with a gun hears it. I make that a few minutes.");
      await until(() => alive(Vt) < 3);
      await tell(ten, 'Tench. I must protest. That vault held nine hundred active instruments, of which yours was one. You are now liable for the other eight hundred and ninety-nine. I am opening a file on each of them.');
      const [mx, mz] = groundSpot(P.pos.x, P.pos.z, 150, 190); dropship(mx, mz, () => { Mg = osCrowe(mx, mz); nav('mg', Mg, 'THE MAGISTRATE', '#d8c8a0'); }, undefined, 1); await until(() => Mg); look(Mg, 'THE MAGISTRATE');
      await tell(cro, 'You have come to my place of business and set fire to it. I confess I had not allowed for that. The bond still holds in two parts, and I am still in no hurry.');
      chatter(xo, "He's on the field, and you still can't mark him. Two vaults to go. Keep the buildings between you and him.");
      await until(() => alive(Vt) < 2); chatter(cro, 'One part left. In thirty years nobody has ever contested an order of mine. I had thought the procedure existed only on paper.');
      await until(() => !alive(Vt)); setObj('m', null, 1); setObj('b', "THE MAGISTRATE'S BOND — lapsed", 1); Mg.inv = false; Mg.vk = 1; look(Mg, 'THE MAGISTRATE — UNBONDED');
      await tell(mira, "That's the third vault. The bond is void, and the order went with it. His screen has dropped, and I'm reading his hull like anybody else's. Commander, he's a trespasser with no bond behind him. Settle with him.");
      setObj('k', () => `Settle with the Magistrate — ${Mg.dead ? 0 : Math.max(0, Math.round(Mg.hp / Mg.max * 100))}%`);
      await until(() => Mg.dead || Mg.hp < Mg.max * .16); let r = 0;
      if (!Mg.dead) {
        Object.assign(Mg, { inv: true, pacify: true, ai: 'hold' }); r = await ask(cro, 'Enough. I have no bond, and the board will not have renewed me by morning. I do not care to die for it. I can sign a discharge. The order is void, costs are awarded to your yard, and I owe you one recovery of your choosing, without fee. Or you may finish this.', ['Finish it.', 'Sign the discharge.'], 22, 1);
        if (r === 0) { Mg.inv = false; killEnt(Mg, 0); chatter(ten, 'Oh. Oh dear. That will want a form of its own.'); } else { leave([Mg]); unnav('mg'); await tell(cro, 'Signed and dated. Yours was the forty-second order I have carried, and the only machine I did not recover. I shall remember that.'); }
      }
      stSet('end', Mg.dead ? 1 : 2); setObj('k', null, 1); if (stFlag('hunt.who')) stPay('Costs against the signatory', 20000); if (!Mg.dead) stPay('Costs, by discharge', 35000);
      win(Mg.dead ? 'The bond burned with the three vaults and the recovery order is void. The Magistrate died in his machine outside his own Exchange.' : 'The bond burned with the three vaults and the recovery order is void. The Magistrate signed a discharge and walked his machine out of Corran, unbonded.');
    },
    epi: (ok, f) => ok ? [
      [STC.tench, 'Tench. I am required to notify you that order nine-stroke-four-four-one has lapsed for want of surety. I have never had to enter the word "lapsed" before. I had to look up how it is spelt, and which box it goes in.'],
      f['hunt.end'] === 2 ? [STC.crowe, 'Crowe. I owe the yard one recovery, without fee, and I pay what I owe. When something of yours is taken and you want it brought home, send word. You have seen how I work.'] : [CREW.intel, 'Vance-Okoro has written Crowe off at book value and asked no questions. Their agents have stopped taking orders with our name on them. None of them will say why on the record.'],
      [CREW.xo, "For the record, Commander. The next time a contract looks too clean, we remember this one. Mira was right about it, and she's asked me to put that in writing. I have."],
    ] : [[CREW.intel, "The bond still stands, and so does he. They're moving the paper out of Corran tonight. We go again before they do."]],
    prize(D, add, f) { stGift(D, 'back.shd', 1); stGift(D, 'gear.core', 1); repAdd('vom', -8, 'burned the Corran bond vaults'); },
  }],
};

/* ---- SOMETHING BORROWED: a wedding. The trucks stop when anything hostile is near them or the escort has wandered off, as trucks do; what is new is that the people shooting at them are guests ---- */
const SB_WHITE = { n: 'BRIDAL', pri: 0xf4f0ea, sec: 0xcfc6ba, acc: 0xff8a6a, glow: 0xffe6d8 };
STORY.wed = {
  name: 'SOMETHING BORROWED', sub: 'Two families, one aisle, and both sides armed', col: '#ffd0e8', emp: 'hel', foe: 'kar', who: STC.flor, forN: 'Both families', vsN: 'The guest list', payer: 'THE HAPPY COUPLE',
  after: ['car'], wait: 10, flags: ['blood', 'guest', 'gifts'],
  fin: 'Captain Zofia Radek of the Karsk 4th Armoured has married Teo Anselm of the Helion Combine. The honour guards nearly fired on each other at the rehearsal, and raiders attacked the reception. Neither family was hurt, and the cake was served.',
  end: "We're in the wedding album, Commander. Page nine. You can see the machine behind the marquee, and it's still smoking. Mister Okonjo-Bell has sent a card offering us a discount on any wedding of our own.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'The Rehearsal', kind: 'escort', biome: 'desert', mood: 0, tod: 'dusk', seed: 96211, diff: 2, pay: 120000, salv: 15, site: 'the Anselm chapel', op: 'CONFETTI',
    tease: "A wedding planner, Florian Okonjo-Bell, is hiring security. A Karsk armoured captain is marrying a Helion director's son. The two families have been shooting at each other for three generations and each has brought an armed honour guard, so he wants a company that belongs to neither. He saw you on the Carnival broadcast. The rehearsal is tonight, a procession of three trucks to the chapel. The contract states one rule, in three places: nobody dies at one of his weddings.",
    wire: 'Weddings of Distinction seeks "a neutral party with a large machine and a sense of occasion" for the Radek-Anselm ceremony. Apply to F. Okonjo-Bell. The rehearsal is tonight.',
    sites: { lz: [-640, 380, 40, 'LANDING FIELD'], mid: [-150, 90, 50, 'HALFWAY HOUSE'], aisle: [250, -150, 64, 'THE AISLE'], chapel: [440, -270, 80, 'THE CHAPEL'] },
    roads: [['lz', 'mid', 'aisle', 'chapel']], face: 'mid', guests: [STC.flor],
    brf: [
      { t: "I'm handing over straight away, because I don't trust myself to brief this one in a level voice. Mister Okonjo-Bell is a wedding planner. Mister Okonjo-Bell.", show: [['site', 'lz', 'LANDING FIELD', '#8dff6a'], ['site', 'chapel', 'THE CHAPEL', '#ffd0e8'], ['card', 'THE JOB', ['Escort a wedding procession to the chapel', 'Client: both families', 'Rule one: nobody dies. Not anybody']]] },
      { by: STC.flor, t: 'Weddings of DISTINCTION, thank you. You have three vehicles. The cake, the band and the gifts. They go from the landing field to the chapel at walking pace, because the cake is six tiers high and its truck has no suspension. If I lose the cake I have no wedding. I will hold you responsible for that, personally, for the rest of my life or yours.', show: [['route', ['lz', 'mid', 'aisle', 'chapel'], '#ffd0e8'], ['card', 'THE PROCESSION', ['THE CAKE — six tiers. Irreplaceable', 'THE BAND — replaceable, with regret', 'THE GIFTS — insured']]] },
      { by: STC.flor, t: 'The bride is a tank officer. The groom is in procurement. Each family has an honour guard on the aisle, here, facing the other, and both are armed, because neither would agree to come without. You do not fire on them, whatever they do. They are GUESTS.', show: [['ally', 'aisle', 'HONOUR GUARDS — BOTH'], ['face', STC.zofia, ['The bride. Karsk 4th Armoured', 'Has her own machine, in white', 'Chose the cake knife herself']], ['ring', 'aisle', 120, 'DO NOT SHOOT THE GUESTS']] },
      { by: CREW.intel, t: "There's one thing he's left out. A Lieutenant Vane, of the bride's regiment, asked for her hand last spring and was turned down. He isn't invited. He has four friends and five light machines between them, and going by the regiment's mess bill they've been drinking since yesterday.", show: [['unk', 'mid', 'UNINVITED?'], ['face', STC.bruno, ['Lt. Bruno Vane. Not invited', 'Four friends. Five machines', 'Is a guest of the bride\'s family all the same']]] },
      { by: STC.flor, t: 'If young men turn up to make a scene, you may knock their machines about until they give it up and go home. You may NOT kill them. Their mothers are on my seating plan. I will dock your fee for every one of them, and you will write to the family yourself.', show: [['card', 'RULE ONE', ['Beat them until they leave', 'They quit at about a third of their armour', 'A dead guest is a docked fee and a bad omen']]] },
      { t: "Orders. Get the cake to the chapel. Nobody on the seating plan is to be killed, and that includes anyone who starts shooting. Disable them and drive them off. Those are your rules of engagement, and they're written into the contract in three places.", show: [['clear'], ['route', ['lz', 'mid', 'aisle', 'chapel'], '#ffd0e8'], ['unk', 'mid', 'UNINVITED?'], ['ally', 'aisle', 'HONOUR GUARDS'], ['site', 'chapel', 'THE CHAPEL', '#ffd0e8']] },
    ],
    async run(ms) {
      const S = ms.S, flo = STC.flor, zof = STC.zofia, teo = STC.teo, bru = STC.bruno, xo = ms.ops, v = ms.v, road = stRoad([S.lz, S.mid, S.aisle, S.chapel]), kp = FAC.kar.paint; v.dead = 0;
      const Tk = ['THE CAKE', 'THE BAND', 'THE GIFTS'].map((n, i) => { const t = mkTruck(P.pos.x + 12 + i * 11, P.pos.z - 14, 0, road.slice()); t.name = n; t.hp = t.max = 380; t.speed = 7.6 - i * .3; nav('k' + i, t, n, '#ffd0e8'); return t; }), cake = Tk[0], lead = () => Tk.find(t => !t.dead) || cake;
      cake.onKill = () => lose('The cake truck was destroyed, and all six tiers are spread over forty metres of desert road. There is no cake, and Florian Okonjo-Bell says that means there is no wedding.', .1);
      for (const t of Tk.slice(1)) t.onKill = () => { ms.payK *= .88; chatter(flo, t === Tk[1] ? 'The BAND! That was a string quartet and a man with a triangle! Where am I to find a triangle player by TOMORROW?' : 'The GIFTS! Forty place settings and a samovar! ...They were insured. It is in hand. It is ALL in hand.'); };
      stTick(() => { if (ms.over) return false; const L0 = lead(), jam = !!v.hold || !near(L0.pos, 210) || FD.t0.some(e => e.team === 1 && e.kind !== 'struct' && Tk.some(t => !t.dead && stDist(t.pos, e.pos) < 85)); for (const t of Tk) t.halt = jam; return true; });
      /* the honour guards are there from the start, looking at each other */
      const side = stAng(S.aisle, S.chapel) + PI / 2, G = [1, -1].flatMap(s => [0, 1].map(i => { const [x, z] = stOff(S.aisle, side + (s > 0 ? 0 : PI) + (i - .5) * .35, 66), e = mkMech(x, z, { ...PRESETS[s > 0 ? 9 : 0], paint: s > 0 ? kp : FAC.hel.paint }, 2, { ai: 'hold', name: s > 0 ? 'KARSK HONOUR GUARD' : 'HELION HONOUR GUARD', minor: true, yaw: stAng(V3(x, 0, z), S.aisle), hpK: 2 }); e.pacify = true; e.onKill = () => lose('An honour guard is dead in the aisle, killed by the hired security. Both families hold the company responsible, and the rehearsal is over.', 0); return e; }));
      setObj('m', () => `Bring the procession to the chapel — the cake at ${Math.max(0, Math.round(cake.hp / cake.max * 100))}%`);
      await after(3); chatter(flo, 'Slowly! SLOWLY! Six tiers, on a truck with no springs! Walking pace, or it comes out of your FEE!');
      /* the stag party */
      await until(() => stDist(lead().pos, S.mid) < 80); const [sx, sz] = stOff(S.mid, stAng(S.lz, S.chapel) + 1.5, 200);
      const B = mkMech(sx, sz, { ...PRESETS[10], paint: kp }, 1, { name: 'LT. VANE', hpK: 1.5, skill: 1.1 }), St = [B, ...[6, 7, 8, 6].map((p, i) => mkMech(...groundSpot(sx, sz, 14, 40), { ...PRESETS[p], paint: kp }, 1, { name: 'STAG', minor: true, hpK: 1.2, skill: .9 }))]; fieldWho(bru, B);
      for (const e of St) { e.alert = true; e.focus = Tk[1]; e.onKill = () => { v.dead++; ms.payK *= .88; msg('A GUEST IS DEAD — FEE DOCKED', 3.5); chatter(flo, v.dead === 1 ? 'You KILLED one! That was a GUEST! His mother is at table four! That is coming off your fee, and YOU are writing to her!' : 'ANOTHER! That is another place struck off my seating plan and another deduction from your FEE!'); }; }
      const home = stYield(St, .4, e => { msg(`${e.name} HAS GONE HOME`, 2.5); }); look(B, 'THE STAG PARTY'); sfx.play('alarm');
      await tell(bru, "ZOFIA! It's Bruno! I've come to object! I know the objecting part isn't till tomorrow, but I was passing, and I've brought the lads, and we've had a drink! Who's THAT? Is that the SECURITY? Lads! Get the band! I never liked the band!");
      await tell(flo, "Rule one! RULE ONE! They are guests of the bride's family! Knock their machines about until they give up and go HOME, and they will, they are lieutenants! Do NOT finish them!");
      setObj('s', () => `See off the stag party — ${home()} of 5 gone home${v.dead ? ` · ${v.dead} killed` : ''}`);
      await until(() => B.dead || B.out);
      if (!B.dead) { const r = await ask(bru, "All right. ALL RIGHT. The machine's on fire and I think I am as well. I only wanted to say my piece before she marries a man from PROCUREMENT.", ['Go home, Lieutenant.', "Say it tomorrow at the reception, over cake. You're invited."], 18, 0); if (r) { stSet('guest', 1); await tell(bru, "...Invited? Me? By the SECURITY? ...I'll wear my dress uniform. I'll behave, and I'll bring them a gift. Lads! We're INVITED!"); for (const e of St) if (!e.dead && !e.out) { e.hp = Math.min(e.hp, e.max * .39); } } else chatter(bru, "Home. Right. Tell her — no. Don't tell her I was here. Lads! We're going home."); }
      await until(() => St.every(e => e.dead || e.out)); setObj('s', null, 1); if (!v.dead) stPay('Rule one, observed', 18000);
      /* the aisle */
      await until(() => stDist(lead().pos, S.aisle) < 150); v.hold = true; v.ten = 55; let hit = 0; nav('t', S.aisle, 'STAND BETWEEN THEM', '#ffd0e8'); look(G[0], 'THE HONOUR GUARDS');
      await tell(xo, "The procession has stopped short of the aisle, Commander. The two honour guards have seen each other, and every machine on both sides has a round chambered. The drivers won't go between them. Stand your machine in the middle of the aisle, so both sides are looking at you and not at each other.");
      setObj('t', () => `Stand in the aisle until they stand down — TEMPERS ${stBar(v.ten)}`);
      stTick(dt => { if (ms.over || !v.hold) return false; for (const e of G) if (e.hitP > 0) { e.hitP = 0; hit++; v.ten += 22; msg('YOU SHOT A GUEST', 3); } v.ten = clamp(v.ten + (near(S.aisle, 60) ? -5 : 2.4) * dt, 0, 100); return true; });
      (async () => { await until(() => v.hold && v.ten >= 100); lose("One of the honour guards opened fire in the aisle, and each family says it was the other's. The rehearsal ended there, and the two families now speak only through seconds.", .25); })();
      await until(() => v.ten <= 0); v.hold = false; unnav('t'); setObj('t', null, 1); for (let i = 0; i < 3; i++) if (!Tk[i].dead) nav('k' + i, Tk[i], Tk[i].name, '#ffd0e8');
      await tell(zof, "Fourth Armoured! Safeties ON. That's my wedding you're pointing guns across. The next trooper I see with a round chambered spends tomorrow serving canapes."); await tell(teo, "Helion detail, could you stand down, please? I'm sorry to ask. I keep the accounts for this detail and I'd hate to have to go through them with each of you. ...Thank you. Was that all right? Zofia, was that all right?");
      await until(() => cake.dead || stDist(cake.pos, S.chapel) < 60); stSet('blood', Math.min(9, v.dead + hit)); setObj('m', null, 1); stShow(S.chapel, 8, 70);
      await tell(flo, v.dead ? 'The cake is in. The cake is IN. I shall say nothing about what happened on the road until after the ceremony. After that I intend to raise it every time we speak.' : 'The cake is in. Six tiers, and not a crumb out of place. I have planned two hundred weddings and I have never before said this to the security. Thank you. I shall want you again tomorrow.');
      win(v.dead ? `The procession reached the chapel with the cake intact, and with ${v.dead} guest${v.dead > 1 ? 's' : ''} from the seating plan dead on the road.` : 'The procession reached the chapel with the cake intact and both honour guards on safe. Nobody on the seating plan was killed.');
    },
    epi: (ok, f) => ok ? [
      [STC.flor, f['wed.blood'] ? 'I have redone the seating plan and written to the families, and I have told both sides it was "high spirits". Tomorrow is the reception. You will be there and you will be armed, and you will be CAREFUL.' : 'Not one casualty. I have put you in the brochure. Tomorrow is the reception, with three hundred guests, an open bar and both honour guards in one tent. I shall need you there, armed, from the first toast.'],
      f['wed.guest'] ? [STC.bruno, "Bruno Vane. I've pressed my dress uniform and I've bought them a clock. I wanted to thank you for the invitation, and to say I'm sorry about the band. I'd had a few."] : null,
      [CREW.intel, "One more thing. The gift list has gone round half the sector, and it's worth a great deal. The Red Maw has a copy. I'd expect them at the reception, and they won't be coming as guests."],
    ] : [[STC.flor, 'We are rehearsing AGAIN. I have a second cake. I do not have a third. Do you understand what I am telling you?']],
    prize(D, add, f) { stGift(D, 'gear.cool', 2); if (!f['wed.blood']) { repAdd('kar', 3, 'kept the peace at the Radek-Anselm rehearsal'); repAdd('hel', 3, 'kept the peace at the Radek-Anselm rehearsal'); } },
  }, {
    /* ---------------- II ---------------- */
    title: 'The Reception', kind: 'garrison', biome: 'jungle', mood: 0, tod: 'dusk', seed: 96227, diff: 3, pay: 190000, salv: 30, site: 'the Anselm summer house', op: 'TOP TABLE',
    tease: 'Weddings of Distinction wants the company back for the reception. The couple are married, and tonight there are three hundred guests under a marquee at the Anselm summer house on the river. Half the sector has read the gift list, and so has the Red Maw. Florian Okonjo-Bell has amended rule one for the evening. It now reads: nobody ON THE SEATING PLAN dies.',
    wire: 'The Radek-Anselm reception is tonight. Weddings of Distinction has asked the yard to attend "in the capacity previously discussed, and with the safety catch off".',
    sites: { lz: [-600, 400, 40, 'LZ'], house: [80, -270, 90, 'THE SUMMER HOUSE'], jetty: [-330, -40, 46, 'THE JETTY'], cause: [540, -440, 46, 'THE CAUSEWAY'] },
    face: 'house', guests: [STC.flor],
    brf: [
      { t: "The reception. The ceremony went off as planned. I'm told the groom cried, the bride didn't, and the cake was cut with a thermal blade. Tonight there are three hundred guests under one marquee, and our job is to keep them alive until the speeches are over.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['site', 'house', 'THE SUMMER HOUSE', '#ffd0e8'], ['card', 'THE JOB', ['Hold the marquee through the reception', 'The gift table is what they are coming for', 'Tonight you may shoot to kill']]] },
      { by: CREW.intel, t: "Opposition is the Red Maw. There are two ways in. Up from the jetty on the river, and along the causeway from the east. They've read the gift list and they're coming for the table. They'll go straight through the guests to reach it.", show: [['foe', 'jetty', 'THE JETTY'], ['foe', 'cause', 'THE CAUSEWAY'], ['route', ['jetty', 'house'], '#ff5a3a'], ['route', ['cause', 'house'], '#ff5a3a']] },
      { by: STC.flor, t: 'The guests are in the marquee. If the marquee comes down, then I am ruined, they are dead and you are not paid, and I have listed those in order of importance. The bride insists on fighting in her own machine. I told her it would crease the dress. She told me where I could put the dress.', show: [['ally', 'house', 'THE BRIDE — FLYING'], ['face', STC.zofia, ['Capt. Zofia Anselm-Radek, as of noon', 'In a white duelling frame', 'Not to be got killed at her own wedding']]] },
      { get by() { return stFlag('wed.guest') ? STC.flor : CREW.chief; }, get t() { return stFlag('wed.guest') ? "And I have an addition to table nine. A Lieutenant Vane, who informs me that YOU invited him. I've seated him next to the kitchens. If that young man stands up and makes a speech, Commander, I will have you shot." : "It's jungle on a riverbank, boss. She'll run hot down there and she'll be slow to cool, so mind your heat. And see nothing lands on the catering. I'm told the canapes are very good."; }, shot: 'who' },
      { t: "Hold the marquee, and keep an eye on the bride. Rule one is amended for tonight. Anybody who isn't on the seating plan, you're cleared to kill.", show: [['clear'], ['site', 'house', 'THE SUMMER HOUSE', '#ffd0e8'], ['foe', 'jetty', 'RED MAW'], ['foe', 'cause', 'RED MAW']] },
    ],
    async run(ms) {
      const S = ms.S, flo = STC.flor, zof = STC.zofia, teo = STC.teo, bru = STC.bruno, xo = ms.ops, mp = { paint: FAC.maw.paint, name: 'WEDDING CRASHER' }, guest = stFlag('wed.guest'), cap = mkChar(96241, 'RED MAW · NOT ON THE LIST', FAC.maw.col, 'Capt.');
      const tent = mkStruct('hq', S.house.x, S.house.z, 0, { name: 'THE MARQUEE', hpK: 1.7 }); tent.onKill = () => lose('The marquee came down with the reception inside it. The speeches were not given.', .1);
      const gifts = mkTruck(S.house.x + 34, S.house.z + 20, 0, []); gifts.name = 'THE GIFT TABLE'; gifts.hp = gifts.max = 520; gifts.onKill = () => { if (!ms.over) { ms.payK *= .9; chatter(flo, 'The gifts! Somebody has shot the gifts! Forty place settings! The SAMOVAR!'); } };
      const Z = stKeep(mkMech(S.house.x - 30, S.house.z + 34, { ...PRESETS[10], paint: SB_WHITE }, 0, { ai: 'guard', name: 'THE BRIDE', hpK: 2.4, skill: 1.3, yaw: stAng(S.house, S.jetty) }), zof, "I'm hit and the machine's sitting down. I'm out of this. Hold the marquee for me."); fieldWho(zof, Z);
      setObj('m', () => `Hold the marquee — ${Math.max(0, Math.round(tent.hp / tent.max * 100))}%`); nav('h', tent, 'THE MARQUEE', '#ffd0e8'); for (let i = 0; i < 5; i++) stBeam(gpos(...stOff(S.house, i * TAU / 5, 60)), [0xffd0e8, 0xffe9a0][i % 2], 120, 1.4);
      await until(() => near(S.house, 170)); look(Z, 'THE BRIDE'); await tell(zof, "You're the security. Good. I watched the rehearsal from the chapel roof. You take the river side and I'll take the causeway. If my husband comes out of that tent with a rifle, send him back in. He'll only want to help.");
      let W = stFrom(.9, S.house, stAng(S.house, S.jetty), 250, { ...mp, focus: gifts }); look(W[0], 'WEDDING CRASHERS'); msg('UNINVITED — FROM THE JETTY', 3); sfx.play('alarm');
      await tell(flo, 'They are coming up from the RIVER! Through the HERBACEOUS BORDER! Rule one is suspended for anybody not on the plan! I said SUSPENDED!'); await until(() => alive(W) <= 1);
      chatter(teo, "Hello? Is this on? Sorry. I'd like to say a few words about my wife, who is outside at the moment, shooting at somebody. She's marvellous. To Zofia.");
      W = W.concat(stFrom(1, S.house, stAng(S.house, S.cause), 250, { ...mp, focus: tent })); msg('UNINVITED — FROM THE CAUSEWAY', 3); sfx.play('alarm');
      if (guest) { await after(4); const [gx, gz] = stOff(S.house, stAng(S.house, S.lz), 90), Bv = [10, 6].map((p, i) => mkMech(gx + i * 16, gz, { ...PRESETS[p], paint: FAC.kar.paint }, 0, { ai: 'follow', lead: Z, name: i ? 'STAG' : 'LT. VANE', hpK: 1.6, skill: 1.1 })); fieldWho(bru, Bv[0]); look(Bv[0], 'LT. VANE'); await tell(bru, "Evening! Lieutenant Vane, table nine! I was promised cake and there's a FIGHT on, which is better! Zofia! Congratulations. I mean it. Which ones am I allowed to hit?"); chatter(zof, 'Bruno. ...Anything in red. And Bruno? Thank you for coming.'); }
      await until(() => alive(W) <= 1);
      /* the best man */
      const [bx, bz] = stOff(S.house, stAng(S.house, S.jetty) - .7, 170); let Bm = null, Bg = []; dropship(bx, bz, () => { Bm = stBig(mkMech(bx, bz, { ...PRESETS[16], paint: FAC.maw.paint }, 1, { name: 'THE BEST MAN', hpK: 2.4, skill: 1.3 }), 1.2); Bm.alert = true; Bm.focus = gifts; fieldWho(cap, Bm); Bg = hot1(foes(.7, bx, bz, 6, 34, mp)); nav('b', Bm, 'THE BEST MAN', '#ff5a3a'); }, undefined, 1);
      await until(() => Bm); look(Bm, 'THE BEST MAN'); await tell(cap, "Evening, all! Sorry we're late. Our invitation must have gone astray. We shan't stay long. We'll take the table with the bows on it and be gone before the dancing starts.");
      setObj('b', () => `See off THE BEST MAN — ${Math.max(0, Math.round(Bm.hp / Bm.max * 100))}%`); await until(() => Bm.dead || Bm.hp < Bm.max * .45); let r = 0;
      if (!Bm.dead) {
        r = await ask(cap, "Now, now. This is a wedding, and nobody wants a scene. Hand over the toasters and the samovar and we'll leave by the door, like guests. Otherwise I come through the tent.", ['Not one spoon.', 'Take the toasters. Leave the guests.'], 20, 0);
        if (r) { Bm.inv = true; leave([Bm, ...Bg, ...W]); unnav('b'); ms.payK *= .85; gifts.team = 2; gifts.name = 'THE GIFT TABLE (LIGHTER)'; await tell(flo, 'You GAVE them the TOASTERS? ...They are leaving. They are actually LEAVING, and nobody is dead. The toasters are coming off your fee. I am not certain that is fair, and I am doing it regardless.'); }
        else { await tell(cap, 'Not one spoon! Hear that, lads? All right, then. Through the tent.'); Bm.focus = tent; await until(() => Bm.dead); }
      }
      stSet('gifts', r ? 1 : 2); unnav('b'); setObj('b', null, 1); setObj('m', null, 1); stShow(S.house, 12, 80);
      await tell(zof, r ? "Toasters. You bought them off with toasters. That's how a Helion would have done it, and I married one today. ...It worked. I'll allow it." : "That's the last of them. You fight like Fourth Armoured, and I don't say that to anybody outside the regiment. Come and have a drink. That's an order from the bride.");
      win(r ? 'The Red Maw left the Radek-Anselm reception with eleven toasters and a samovar. Nobody on the seating plan was killed.' : 'The Red Maw came to the Radek-Anselm reception for the gift table and did not get it. Most of the raiders lost their machines in the attempt.');
    },
    epi: (ok, f) => ok ? [
      [STC.zofia, "Zofia Anselm-Radek. I wanted to say this myself and not through Florian. The Fourth Armoured remembers who stood guard at its captain's wedding. So do I."],
      [STC.teo, f['wed.gifts'] === 1 ? "Teo. About the toasters. We were given eleven, and I didn't know what we'd do with them. I think you may have done us a favour. I've put it in the accounts as one." : "Teo. I've written you into the thank-you letters. You're between my aunt and the man who sent the samovar. I hope that's all right."],
      [STC.flor, 'It is over. Nobody on the plan died. The marquee has two holes in it, and I am telling people they are for ventilation. I have a christening in the spring and I shall want you for it. Do not change your number.'],
      [CREW.chief, "They cut the cake with a thermal blade, boss, and afterwards the bride sent the blade round to the yard with a ribbon tied on it. It's a proper piece of kit. I've taken the ribbon off and put it in stores for you."],
    ] : [[STC.flor, 'The speeches have been POSTPONED. I have three hundred guests to feed for another day. We do it again tomorrow night, and this time the tent stays UP.']],
    prize(D, add, f) { stGift(D, 'arm.tb1', 1); add('Both families, by way of thanks', 24000); repAdd('kar', 5, 'the Radek-Anselm reception'); repAdd('hel', 5, 'the Radek-Anselm reception'); },
  }],
};

/* ---- THE NINE-FORTY: a train is a string of haulers that keep a timetable. They run the line nose to tail at one speed; stop the one in front and the rest stop behind it ---- */
function nfTrain(names, line, o = {}) {
  const T = names.map((n, i) => { const p = line[0], q = line[1], a = stAng(q, p), t = mkTruck(p.x + Math.sin(a) * i * 15, p.z + Math.cos(a) * i * 15, 1, line.slice(1)); t.name = n; t.hp = t.max = (o.hp || [])[i] || 420; t.speed = o.speed || 7; t.alert = true; return t; });
  stTick(() => { if (MS.over) return false; const stop = T.stop || T[0].dead; for (const t of T) t.halt = stop; return !T.every(t => t.dead); }); return T;
}
STORY.nine = {
  name: 'THE NINE-FORTY', sub: 'It has run on time for twenty years. Verdigris has a timetable', col: '#2fd3b0', emp: 'tyr', foe: 'kar', who: RIV.ver.ch, forN: 'Verdigris Salvage', vsN: 'The Karsk pay train', payer: 'VERDIGRIS SALVAGE, YOUR END',
  after: ['car'], wait: 11, flags: ['cut', 'led'],
  fin: 'The Karsk pay train, the Nine-Forty, was stopped on the Cinder grade for the first time in twenty years. The Directorate has not said what was taken, and Verdigris Salvage has made no statement at all.',
  end: "Halloran has sent a bottle and two lists. One is what she thinks we owe her. The other is what she thinks she owes us, and it's the longer of the two. I didn't expect that from her.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'Timetable', kind: 'recon', biome: 'glacial', mood: 0, tod: 'dawn', seed: 96311, diff: 2, pay: 70000, salv: 25, site: 'the Kessler line', op: 'PLATFORM',
    tease: 'Captain Halloran of Verdigris Salvage saw the yard on the Carnival broadcast and has a job for it, off camera. Every week the Karsk Directorate moves its payroll down the Kessler line on an armoured road train, the Nine-Forty. In twenty years it has never run late and never been stopped. Halloran wants its timetable, and she says that is all she wants this week.',
    wire: 'Verdigris Salvage, to the commander, in full: "Saw you on the telly. Got a thing. Bring a machine that can stand still. — J."',
    sites: { lz: [-620, 430, 40, 'LZ'], s1: [-280, 150, 40, 'SIGNAL BOX 1'], s2: [110, -70, 40, 'SIGNAL BOX 2'], s3: [450, -290, 40, 'SIGNAL BOX 3'], yard: [-700, -60, 46, 'KESSLER YARD'], tun: [700, -470, 50, 'THE TUNNEL'] },
    roads: [['yard', 's1', 's2', 's3', 'tun']], face: 's1', guests: [RIV.ver.ch],
    brf: [
      { t: 'The client is Verdigris Salvage. Captain Halloran has come in person. Either the job is very good, or she wants to be in the room when we say yes.', show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['card', 'THE JOB', ['Tap three signal boxes on the Kessler line', 'Come home with a timetable', 'Client: Verdigris Salvage']]] },
      { by: RIV.ver.ch, t: "It's both, love. This is the Kessler line. Every week Karsk runs its payroll down it on a road train they call the Nine-Forty, armoured nose to tail. She's never run late and she's never been stopped. I'm not after the train this week. This week I want her timetable, down to the second.", show: [['route', ['yard', 's1', 's2', 's3', 'tun'], '#ff6a4a'], ['site', 'yard', 'KESSLER YARD', '#ff6a4a'], ['site', 'tun', 'THE TUNNEL', '#ff6a4a']] },
      { by: RIV.ver.ch, t: "Three signal boxes. You park beside each one and let my tap listen in till it's done. You don't shoot the boxes. If a signal box goes dead, Karsk holds the train, and then I've paid you for a timetable that's wrong.", show: [['site', 's1', 'SIGNAL BOX 1', '#2fd3b0'], ['site', 's2', 'SIGNAL BOX 2', '#2fd3b0'], ['site', 's3', 'SIGNAL BOX 3', '#2fd3b0'], ['card', 'THE BOXES', ['Stand close and wait', 'Do not shoot the signal boxes', 'Line patrols come by. Those you may shoot']]] },
      { by: CREW.intel, t: "I'll add something the Captain left out. Before the pay train runs, Karsk sends a pilot engine down the line to prove it clear. It's a single armoured hauler, and it carries the week's signal codes. It's due this morning. If it spots us, it'll run for the tunnel.", show: [['unk', 'yard', 'PILOT ENGINE — DUE'], ['route', ['yard', 'tun'], '#ffb21a']] },
      { by: RIV.ver.ch, t: "She's sharp, your Mira. All right, yes. If that pilot engine shows, I want the codes off it, and they're no good to me once it's in the tunnel. I kept quiet because I didn't fancy paying extra for it. I can see I'm paying extra for it.", shot: 'who' },
      { t: 'Tap all three boxes, quietly. If the pilot engine comes through, stop it short of the tunnel. And Captain Halloran, we settle the split before anyone leaves this room.', show: [['clear'], ['site', 's1', 'BOX 1', '#2fd3b0'], ['site', 's2', 'BOX 2', '#2fd3b0'], ['site', 's3', 'BOX 3', '#2fd3b0'], ['unk', 'yard', 'PILOT ENGINE'], ['site', 'tun', 'THE TUNNEL', '#ff6a4a']] },
    ],
    async run(ms) {
      const S = ms.S, jack = RIV.ver.ch, xo = ms.ops, mira = CREW.intel, kp = { name: 'LINE PATROL' };
      for (const k of ['s1', 's2', 's3']) { const b = mkStruct('comm', S[k].x + 14, S[k].z + 8, 2, { name: 'SIGNAL BOX' }); b.onKill = () => lose('A signal box was destroyed. Every lamp on the Kessler line has gone to red and Karsk is holding the Nine-Forty at the yard, so there is no timetable left to record.', .1); }
      await after(3); chatter(jack, "Morning, love. I'm up on the ridge with a flask and a pair of glasses, and I can see you from here. Take the boxes in order. Don't shoot them.");
      for (const [i, k] of ['s1', 's2', 's3'].entries()) { nav('b', S[k], `SIGNAL BOX ${i + 1}`, '#2fd3b0'); if (i) { const G = spawn({ tank: 2, v: 'dingo' }, S[k].x, S[k].z, 70, 120, 1, kp); if (i === 2) G.push(...foes(.5, S[k].x, S[k].z, 40, 90, kp)); hot1(G); } await stHold('b' + i, S[k], 72, 8, `Tap signal box ${i + 1}`); chatter(jack, ["That's one. Lovely. The tap's reading clean.", "Two. They change the lamps on the quarter hour, same as they have for twenty years. Nobody's ever varied it.", "Three. That's the lot. That's the whole — hang on. Hang on. What's that at the yard?"][i]); }
      unnav('b');
      /* the pilot engine */
      const line = stRoad([S.yard, S.s1, S.s2, S.s3, S.tun], 60), E = mkTruck(S.yard.x, S.yard.z, 1, line); E.name = 'PILOT ENGINE'; E.hp = E.max = 760; E.speed = 9.5; E.alert = true; const Es = spawn({ tank: 2 }, S.yard.x, S.yard.z, 12, 26, 1, { lead: E, name: 'LINE ESCORT' }); look(E, 'PILOT ENGINE'); sfx.play('alarm');
      await tell(mira, "Pilot engine, out of the Kessler yard, on time to the second. I count one armoured hauler and two escorts. Her board has shown her the taps, and she's running for the tunnel.");
      await tell(jack, "She's carrying this week's signal codes. Stop her short of the tunnel and I'll pull the box out of the wreck. Once she's in the tunnel she's no use to either of us. Go on, then! I'm paying you for this as well now!");
      nav('e', E, 'PILOT ENGINE', '#ff5a3a'); setObj('e', () => `Stop the pilot engine before the tunnel — ${Math.round(stDist(E.pos, S.tun) / 10) * 10} m to run`);
      (async () => { await until(() => !E.dead && stDist(E.pos, S.tun) < 60); lose('The pilot engine went into the tunnel with the week\'s codes aboard, and the Kessler line has gone to full alert behind it.', .3); })();
      await until(() => E.dead); const at = E.pos.clone(); setObj('e', null, 1); nav('e', at, 'THE WRECK', '#2fd3b0'); hot1(foes(.6, ...ringPt(at, 150), 0, 30, kp));
      await stHold('p', at, 70, 14, 'Cover the Verdigris picker at the wreck'); unnav('e');
      const r = await ask(jack, "Got it. I've the codes and the timetable both. Next week we stop the Nine-Forty, you and me. Now, the split, before your XO has a word to say about it. Standard Verdigris terms are sixty-forty, and I'm the sixty.", ['Sixty-forty. Agreed.', 'Half, or you stop it by yourself.', 'Forty is fine. I want first refusal on the salvage.'], 22, 0); stSet('cut', r + 1);
      await tell(jack, r === 0 ? "No haggling? You'd starve as a salvor, love. Sixty-forty it is, and I'll not complain." : r === 1 ? "Half. HALF. ...I've a train to stop, and yours is the only company in the sector daft enough to help me do it. Half, then. Don't you tell the other captains." : "First refusal on the salvage. Oh, that's clever, love. It's what I'd have asked for myself. Done, and I'll be watching you from now on.");
      win('Verdigris Salvage has the Kessler timetable and this week\'s signal codes, and the Karsk Directorate believes it has lost a pilot engine to an accident.');
    },
    epi: (ok, f) => ok ? [
      [RIV.ver.ch, f['nine.cut'] === 2 ? "Halloran. Half it is, and I've told my crew it was my idea. Next week, on the Cinder grade, at nine-forty sharp. Bring the same machine and drive it the way you did today." : "Halloran. Next week, on the Cinder grade, at nine-forty sharp. She slows to a walk on the climb, and that's where we take her."],
      [CREW.intel, "I've read the pilot engine's manifest. The Nine-Forty runs four cars, and the third is listed as the pay car. It's the only one with a guard commander of its own, a paymaster-major who's been on that run for twenty years. In all that time he's never lost a coin."],
      [CREW.xo, "I'll say this once, Commander. Verdigris puts a price on everything and never tells you why it wants a thing. If that car holds what she says it holds, I'll be surprised. Fly it anyway."],
    ] : [[RIV.ver.ch, "Well, they'll have changed the timetable now, so that one's no use to me. They've a new pilot engine out tomorrow. Same again, love, and go gently this time."]],
    prize(D, add, f) { stGift(D, 'gear.scrap', 2); rivRel('ver', f['nine.cut'] === 2 ? 2 : 8, f['nine.cut'] === 2 ? 'the Kessler line: drove a hard bargain' : 'the Kessler line'); },
  }, {
    /* ---------------- II ---------------- */
    title: 'The Nine-Forty', kind: 'recovery', biome: 'volcanic', mood: 0, tod: 'day', seed: 96327, diff: 4, pay: 160000, salv: 35, site: 'the Cinder grade', op: 'ALL STATIONS',
    tease: 'Halloran has the timetable and the codes, and the plan is hers. The Nine-Forty climbs the Cinder grade at a walk, four cars nose to tail across a lava field, and after that it is in the Cinder tunnel and gone for another week. Kill the locomotive on the grade and the rest of the train stops behind it. Her pickers cut the pay car open while you keep the escort off them. She has one rule: nobody puts a round into the pay car.',
    wire: 'Verdigris Salvage, to the commander: "Nine-forty sharp. Don\'t be late. It won\'t be. — J."',
    sites: { lz: [-640, 300, 40, 'LZ'], yard: [-720, -420, 46, 'CINDER YARD'], cut: [-330, -250, 46, 'THE CUTTING'], grade: [60, -120, 56, 'THE GRADE'], points: [400, -330, 46, 'THE POINTS'], tun: [700, -520, 54, 'CINDER TUNNEL'] },
    roads: [['yard', 'cut', 'grade', 'points', 'tun']], face: 'grade', guests: [RIV.ver.ch],
    brf: [
      { t: "The Nine-Forty. Captain Halloran has the timetable, the signal codes and a plan of attack. It's her plan, so she'll brief it. Captain.", show: [['site', 'lz', 'LZ · DROPSHIP', '#8dff6a'], ['route', ['yard', 'cut', 'grade', 'points', 'tun'], '#ff6a4a'], ['card', 'THE JOB', ['Stop the pay train on the Cinder grade', 'Hold it while Verdigris opens the pay car', 'Verdigris flies with us']]] },
      { by: RIV.ver.ch, t: "Four cars. Locomotive, escort car, pay car, brake van, and every one's a hauler under armour plate. She pulls out of the yard at nine-forty and she's in the tunnel four minutes after. Once she's in there, she's Karsk's again. So we hit her on the grade, where the climb slows her right down.", show: [['foe', 'yard', 'CINDER YARD'], ['site', 'grade', 'THE GRADE', '#2fd3b0'], ['foe', 'tun', 'CINDER TUNNEL'], ['card', 'THE NINE-FORTY', ['LOCOMOTIVE — kill this and she stops', 'ESCORT CAR — guns. Kill it if you like', 'PAY CAR — do NOT hit it', 'BRAKE VAN — nobody cares']]] },
      { by: RIV.ver.ch, t: "You kill the locomotive and the rest stops behind it. You do not put a single round into the pay car. I'll say that as many times as you need to hear it. What's in that car burns, and if it burns, we've done all this for nothing. Once she's stopped, my pickers go in with cutting torches, and you keep everything off their backs.", show: [['ring', 'grade', 150, 'TAKE HER HERE'], ['unk', 'points', 'IF SHE GETS THIS FAR, HURRY']] },
      { by: CREW.intel, t: "The train runs with outriders, and the pay car has a commander of its own. Paymaster-Major Brandl, in a heavy machine, walking alongside it. He won't withdraw when the train stops. He's guarded that car for twenty years without losing a coin, and I think he's been waiting all that time for somebody to try.", show: [['face', STC.brandl, ['Paymaster-Major, Karsk Directorate', 'Twenty years on the Nine-Forty', 'Has never lost a coin']]] },
      { by: CREW.chief, t: "It's a lava field either side of that line, boss. The train's up on the embankment, so it's no trouble to her. It'll be trouble to you. Do your fighting from the road if you can manage it.", shot: 'who' },
      { t: "Orders. Kill the locomotive, then hold the train while Verdigris cuts into the pay car. And Captain Halloran, once that car is open, I want to be told what's really in it. Before you've sold it.", show: [['clear'], ['route', ['yard', 'cut', 'grade', 'points', 'tun'], '#ff6a4a'], ['site', 'grade', 'THE GRADE', '#2fd3b0'], ['foe', 'tun', 'CINDER TUNNEL']] },
    ],
    async run(ms) {
      const S = ms.S, jack = RIV.ver.ch, xo = ms.ops, mira = CREW.intel, bra = STC.brandl, cut = stFlag('nine.cut'), kp = { name: 'TRAIN GUARD' }, line = stRoad([S.yard, S.cut, S.grade, S.points, S.tun], 60), pc = e => `${Math.max(0, Math.round(e.hp / e.max * 100))}%`;
      const L = rivLance('ver', P.pos.x + 24, P.pos.z + 14, 0, { ai: 'follow', lead: PE, yaw: P.yaw, n: 1 }); stKeep(L[0], jack, "That's me sat down, love. She'll not move again today. Carry on, I'm watching.");
      setObj('w', 'Get to the grade before the Nine-Forty does'); nav('g', S.grade, 'THE GRADE', '#2fd3b0'); await after(3); chatter(jack, "Nine thirty-eight. She'll be standing in the yard with steam up. Twenty years she's never been late. I could almost feel bad about this.");
      await until(() => near(S.grade, 200) || ms.t > 75); setObj('w', null, 1); unnav('g');
      const T = nfTrain(['LOCOMOTIVE', 'ESCORT CAR', 'PAY CAR', 'BRAKE VAN'], [S.yard, ...line], { hp: [900, 520, 640, 380], speed: 6.4 }), loco = T[0], pay = T[2]; pay.team = 2;   /* nobody's target: no wingman will aim at it and no Karsk round will hurt it. Whatever hits the pay car is the player's own */
      const Out = [...spawn({ tank: 2 }, S.yard.x, S.yard.z, 16, 30, 1, { ...kp, lead: loco }), ...spawn({ drone: 3 }, S.yard.x, S.yard.z, 20, 40, 1)];
      const Br = mkMech(S.yard.x + 16, S.yard.z + 10, { ...PRESETS[2], paint: FAC.kar.paint }, 1, { ai: 'follow', lead: pay, name: 'PAYMASTER BRANDL', hpK: 2.2, skill: 1.35 }); fieldWho(bra, Br); look(loco, 'THE NINE-FORTY'); sfx.play('alarm'); msg('NINE-FORTY — SHE IS OUT OF THE YARD', 3.5);
      await tell(jack, "Nine-forty, and there she is, to the second. The locomotive's the one in front. You kill that. You do NOT touch the third car. I'll say it again once you start shooting.");
      nav('p', pay, 'PAY CAR — HOLD FIRE', '#ffb21a'); nav('l', loco, 'LOCOMOTIVE', '#ff5a3a'); setObj('l', () => `Kill the locomotive before the tunnel — ${pc(loco)} · ${Math.round(stDist(loco.pos, S.tun) / 10) * 10} m to run`); setObj('p', () => `Do not hit the PAY CAR — ${pc(pay)}`);
      pay.onKill = () => lose('The pay car burned on the Cinder grade with everything in it. Halloran watched it go from the line and has not spoken on the channel since.', .1);
      (async () => { await until(() => !loco.dead && stDist(loco.pos, S.tun) < 70); lose('The Nine-Forty went into the Cinder tunnel on time, as it has every week for twenty years.', .15); })();
      (async () => { await until(() => pay.hp < pay.max * .7 && !pay.dead); chatter(jack, "That's the PAY CAR you're hitting! The THIRD one! Front one, love, the FRONT one!"); })();
      await until(() => loco.dead); unnav('l'); setObj('l', null, 1); msg('THE NINE-FORTY HAS STOPPED', 4); look(pay, 'THE PAY CAR');
      await tell(bra, 'Brandl, Paymaster-Major. The Nine-Forty is stopped. I have drilled for this morning four hundred times in twenty years, and I had begun to think nobody would come. All guards, close on the pay car. They do not open it.'); Br.ai = 'hunt'; Br.alert = true;
      const W = stFrom(.9, pay.pos, stAng(S.grade, S.tun), 200, { ...kp, focus: PE }); nav('p', pay, 'PAY CAR', '#2fd3b0'); await stHold('h', pay.pos, 80, 36, 'Keep them off the pay car while the pickers cut'); await until(() => Br.dead || Br.hp < Br.max * .3);
      if (!Br.dead) { Br.inv = true; leave([Br]); await tell(bra, 'I am beaten, and I say so for the record, because there must be a record. Twenty years, and you are the first to stop this train. You had better know what it is you have taken.'); }
      /* what is in the pay car */
      setObj('p', null, 1); await tell(jack, "She's open. ...Oh. Oh, you sly old Directorate. Come and look at this. No — you can't, can you. I'll tell you what's in here.");
      await tell(jack, "There's no coin in here, love. It's paper. These are the indenture ledgers for the Kessler pits. Four thousand miners, and what every one of them owes the company store. That's what's gone down this line under guard every week. Whoever holds these books holds those miners.");
      const r = await ask(jack, "I've a buyer for paper like this. Anybody would have. But you stopped the train, so you get a say in it. What's it worth to you?", ['Burn them. Four thousand people wake up owing nothing.', "Sell them back to Karsk. They'll pay the most.", 'Send them to the pits. Let the miners hold their own debts.'], 26, 0); stSet('led', r + 1);
      if (r === 0) await tell(jack, "Burn them. ...That's a hundred and ninety thousand going up in smoke, love. Hand me that torch. No, I'll light it myself. I want to be able to say it was me.");
      else if (r === 1) { stPay('The Kessler ledgers, sold back', 90000); await tell(jack, "Now you're talking like a salvor. Karsk'll pay through the nose and thank us for keeping it quiet. I'll take the money. I'll not pretend I feel clean about it."); }
      else await tell(jack, "Send them to the PITS? So the miners own their own — oh. Oh, I see it. Karsk can't collect on a debt it doesn't hold, and it can't run those pits without collecting. That'll cost them more than any train. I wish I'd thought of it.");
      if (cut === 2) stPay('Your half', 40000); else if (cut === 3) { YARD.loot.push({ kind: 'gift', key: 'legs.trk' }); msg('FIRST REFUSAL — ONE SET OF HAULER TRACKS', 3); }
      win(r === 0 ? 'The Nine-Forty was stopped on the Cinder grade, and the Kessler indenture ledgers were burned beside the line. Four thousand miners owe the company store nothing, and cannot yet be told why.' : r === 1 ? 'The Nine-Forty was stopped on the Cinder grade, and the Karsk Directorate has quietly bought back what was taken from it.' : 'The Nine-Forty was stopped on the Cinder grade. The Kessler indenture ledgers went up the line to the pits in a Verdigris tender, addressed to the miners.');
    },
    epi: (ok, f) => ok ? [
      [RIV.ver.ch, f['nine.led'] === 1 ? "Halloran. My crew think I've gone soft. I've told them it was a business decision, and that's all they're getting out of me. I'd fly with you again, love. I shan't be saying that twice." : f['nine.led'] === 2 ? "Halloran. Karsk paid, love. In full, the same day, and without a word of complaint. I've never trusted money that turned up that quick. Your share's attached. Count it. I did, twice." : "Halloran. The pits have the ledgers. They held a meeting over them, a short one by all accounts, and the company store's under new management. I'm told I'm welcome in Kessler any time. Nobody's ever said that to me about anywhere."],
      [STC.brandl, 'Brandl. I have reported the loss in full, as I am obliged to, and as of this morning I am retired, as I expected to be. Twenty years, and never once late. I find I am not sorry that somebody came at last. I am sorry that it was a salvage company.'],
      [CREW.xo, f['nine.led'] === 2 ? "It was her paper to sell and your decision to make, Commander. The Directorate is pleased with us. I find I don't enjoy that as much as I expected to." : "I said I'd be surprised by what was in that car, and I was. I didn't expect Halloran to surprise me as well."],
    ] : [[RIV.ver.ch, "She ran on time. That's twenty years and a week now. Same grade, same hour, next Thursday, love. And this time you shoot the FRONT one."]],
    prize(D, add, f) { const r = f['nine.led']; stGift(D, 'arm.gau', 1); rivRel('ver', r === 1 ? 4 : r === 2 ? 10 : 14, 'stopped the Nine-Forty'); if (r === 2) repAdd('kar', 5, 'sold the Kessler ledgers back'); else { repAdd('kar', -8, 'the Nine-Forty and the Kessler ledgers'); repAdd('tyr', 6, r === 1 ? 'burned the Kessler ledgers' : 'gave the Kessler pits their ledgers'); } },
  }],
};
