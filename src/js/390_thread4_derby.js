/* ============ STORY THREAD 4 — THE IRON DERBY: AN ILLEGAL RACE, A STOLEN MACHINE, AND A CHAMPION WHO HAS NEVER ONCE WON IT FAIRLY ============ */
Object.assign(CAST, { 9161: { build: 'broad', h: 1.62, habit: 'hips', ...stLook('#e8e8e8', 0, 'scar') }, 9163: { build: 'slim', h: 1.88, habit: 'back' }, 9171: stLook('#1b1b1b', 2, 'headset'), 9175: stLook('#e8e8e8', 1, 'beard') });
const DB_BARON = { pri: 0x17171b, sec: 0xe8e0c8, acc: 0xc9a227, glow: 0xffe9a0 };
const ST_MAGPIE = { name: 'MAGPIE', role: 'RACER', legs: 'rap', torso: 'pod', head: 'arr', armL: 'pls', armR: 'las', back: 'jet' };   /* Rook built her. When the Derby is won she flies her again */
const DB_WHO = {
  sable: { name: 'Sable', first: 'Sable', last: 'Sable', role: "IRON DERBY · THE BARON'S SECOND", seed: 9167, col: '#c9c2ae' },
  brute: { name: 'Brute', first: 'Brute', last: 'Brute', role: "IRON DERBY · THE BARON'S OTHER SECOND", seed: 9169, col: '#c9c2ae' },
  kid: { name: 'Kid Okoro', first: 'Kid', last: 'Okoro', role: 'IRON DERBY · CAR 22', seed: 9171, col: '#7fffd4' },
  deuce: { name: 'Deuce Marlowe', first: 'Deuce', last: 'Marlowe', role: 'IRON DERBY · CAR 2', seed: 9173, col: '#c0a0ff' },
  tom: { name: 'Old Tom Pruitt', first: 'Old Tom', last: 'Pruitt', role: 'IRON DERBY · CAR 40', seed: 9175, col: '#b8b8a0' },
};
const DB_CAR = {
  liz: { name: 'TIN LIZZIE', role: 'RACER', legs: 'bip', torso: 'bas', head: 'can', armL: 'claw', armR: 'acn', back: 'snk', paint: { pri: 0xd8742a, sec: 0x4a3a2a, acc: 0xf2e2b0, glow: 0xffb21a } },
  sable: { name: 'SABLE', role: 'RACER', legs: 'rap', torso: 'pod', head: 'vis', armL: 'las', armR: 'las', back: 'jet', paint: DB_BARON },
  brute: { name: 'BRUTE', role: 'RACER', legs: 'hvy', torso: 'jug', head: 'skl', armL: 'claw', armR: 'acn', back: 'plt', paint: DB_BARON },
  kid: { name: 'CAR 22', role: 'RACER', legs: 'rap', torso: 'pod', head: 'can', armL: 'las', armR: 'claw', back: 'jet', paint: { pri: 0x2a9d8f, sec: 0xf4f1de, acc: 0xe76f51, glow: 0x7fffd4 } },
  deuce: { name: 'CAR 2', role: 'RACER', legs: 'bip', torso: 'bas', head: 'vis', armL: 'acn', armR: 'las', back: 'snk', paint: { pri: 0x6a4c93, sec: 0x22223b, acc: 0xf2e9e4, glow: 0xc0a0ff } },
  tom: { name: 'CAR 40', role: 'RACER', legs: 'quad', torso: 'bas', head: 'dom', armL: 'claw', armR: 'claw', back: 'plt', paint: { pri: 0x7a7a62, sec: 0x3a3a30, acc: 0xd0c890, glow: 0xfff0a0 } },
  mag: { ...ST_MAGPIE, paint: DB_BARON },
};
/* a track mine: it blinks, it can be shot, it can be jumped, and it does not care who planted it */
function stMine(p) {
  const g = grp(FD.scene, p.x, heightAt(p.x, p.z), p.z), lamp = glowMat(0xff2a12, 4); cyl(g, M.dark, 1.5, 2, .7, 0, .35, 0, 0, 0, 0, 10); cyl(g, M.hazard, 1.1, 1.1, .2, 0, .8, 0, 0, 0, 0, 10); noShadow(sph(g, lamp, .5, 0, 1.2, 0));
  const e = { kind: 'drone', team: 1, name: 'TRACK MINE', obj: g, pos: g.position, cy: .9, r: 2.8, hp: 12, max: 12, blast: 15, update() { lamp.emissiveIntensity = Math.sin(MS.t * 9) > 0 ? 5 : 1; if (!P.dead && !P.air && stDist(P.pos, e.pos) < 7.5) killEnt(e, 1); } };
  FD.ents.push(e); return e;
}
const stMines = (gate, from, n = 5, back = 46, gap = 9) => { const a = stAng(gate, from), c = stOff(gate, a, back), out = []; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * gap; out.push(stMine({ x: c[0] + Math.cos(a) * o, z: c[1] - Math.sin(a) * o })); } return out; };
/* the grid forms, the lights count down, and they are off */
async function stGridUp(R, n) {
  const at = R.slot(n); nav('grid', at, 'YOUR SLOT', '#ffb21a'); setObj('grid', 'Take your place on the grid'); await until(() => near(at, 15)); unnav('grid'); setObj('grid', null, 1);
  for (const k of ['3', '2', '1']) { msg(k, 1); sfx.play('ui'); await after(1); } R.go();
}
const dbBank = R => { for (const c of R.cars) if (c.e.team === 2 && Array.isArray(c.st)) { const s = R.secs(c); if (s > 0) c.st = c.st.map(v => Math.max(v, s)); } };   /* a pilot who leaves the course for something else gives the field the time: every car in front keeps the lead it gained */
const dbBy = R => { if (!R.on) return ''; const [a, b] = R.by(), s = [a && `▲ ${a.c.e.name} ${Math.round(a.g)} m`, b && `▼ ${b.c.e.name} ${Math.round(-b.g)} m`].filter(Boolean); return s.length ? '<br>' + s.join(' · ') : ''; };
const dbBoard = (R, laps) => (MS.v.R = R, setObj)('r', () => R.fin ? `Finished — ${R.ord(R.fin)}` : `${R.ord(R.place())} of ${R.cars.filter(c => !c.e.dead).length + 1} · lap ${R.lap()}/${laps} · ${R.home() ? 'run to the flag' : 'gate ' + (R.me % R.N + 1)}${dbBy(R)}`);
/* the race, called from the pit wall: that nobody can be dropped, the last lap, the front of the grid going for the line, and the gate where they have nothing left. A line may be a function, or missing */
const dbCall = (R, who, L) => { const go = () => !R.fin && !MS.over, line = i => { const t = typeof L[i] === 'function' ? L[i]() : L[i]; if (t && go()) chatter(who, t); }; (async () => {
  await until(() => !go() || R.me >= 2); line(0); await until(() => !go() || R.me >= R.total - R.N); line(1); await until(() => !go() || R.late() > .3); line(2);
  await until(() => !go() || R.home()); if (go()) { for (let i = commQ.length - 1; i >= 0; i--) if (commQ[i].chat) commQ.splice(i, 1); msg('LAST GATE — SPRINT FOR THE FLAG', 3.5); sfx.play('alarm'); const st = player.stats;
    if (sprintFor(st, FD.coolK * (P.coolK || 1)) * (100 - P.heat) / 100 < R.left(P.pos, R.me) / (st.speed * RUN * 1.45)) chatter(who, "LAST GATE! She won't sprint all of that without shutting down, boss. Go, and let off when she warns you, or you'll be standing still when they come by!"); else line(3); }   /* nothing that was waiting to be said is worth being late with this */
})(); };
const dbBet = (stake, mult, won, what) => { if (!stake) return; if (won) stPay(`Calloway pays out: ${what}`, stake * mult); else stPay(`Calloway keeps your stake: ${what}`, -stake); };
/* a racer stops racing and starts shooting */
const dbHot = (c, focus = PE) => { if (!c || c.e.dead) return; Object.assign(c.e, { team: 1, pacify: false, alert: true, inv: false, focus }); };
STORY.derby = {
  name: 'THE IRON DERBY', sub: 'No rules worth the name, and one of those is for sale', col: '#ffb21a', emp: 'tyr', foe: 'maw', who: PILOTS[0].ch, forN: 'Rook', vsN: 'The grid', payer: 'DERBY APPEARANCE MONEY',
  open: () => CO.done >= 2, wait: 10, flags: ['pot', 'liz', 'pole', 'clean', 'mag'],
  fin: 'The Iron Derby has a new champion, the first in nine years who is not Baron Viktor Drescher. The Baron left the circuit on foot and has made no statement.',
  end: "Drescher has lost the Derby and he has lost MAGPIE, Commander. Rook hasn't left the bay since we got home.",
  ch: [{
    /* ---------------- I ---------------- */
    title: 'The Qualifier', kind: 'recon', biome: 'desert', mood: 0, seed: 94011, diff: 2, pay: 40000, salv: 20, site: 'the Kessrin Flats', op: 'GREEN FLAG',
    tease: 'The Iron Derby is the oldest illegal race in the sector. Mechs run flat out through lit gates for a purse that travels in an armoured wagon. Rook raced it once. She will not say what happened, only that she is barred from the grid and the Commander is not. She has put up the entry fee out of her own pay. The qualifier is on the Kessrin Flats, and the top three go through.',
    wire: 'The Iron Derby has opened its book for the season. Rook has been seen reading the entry list for the fourth time today.',
    sites: { lz: [-170, 560, 36, 'PADDOCK'], g0: [-290, 420, 40, 'START'], g1: [-600, 120, 38, ''], g2: [-430, -300, 38, ''], g3: [20, -500, 38, ''], g4: [500, -230, 38, ''], g5: [470, 260, 38, ''], pot: [-160, -290, 30, 'THE PURSE'] },
    roads: [['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0']], face: 'g0', guests: [BARC.broker],
    brf: [
      { t: "Note for the log that this isn't a contract. It's a race, and an illegal one. Rook asked for the room, and I'd sooner hear what she's planning in here than find out afterwards.", show: [['site', 'lz', 'PADDOCK', '#8dff6a'], ['card', 'THE JOB', ['Enter the Iron Derby qualifier', 'Finish in the top three', 'Try to bring the machine back']]] },
      { by: PILOTS[0].ch, t: "It's the Iron Derby, boss. Six gates, two laps, flat out the whole way. You take every gate in order or the lap doesn't count. That's about all the rules there are, and nobody checks most of them.", show: [['route', ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0'], '#ffb21a'], ['site', 'g0', 'START / FINISH', '#ffb21a'], ['site', 'g1', 'GATE 2', '#ffb21a'], ['site', 'g2', 'GATE 3', '#ffb21a'], ['site', 'g3', 'GATE 4', '#ffb21a'], ['site', 'g4', 'GATE 5', '#ffb21a'], ['site', 'g5', 'GATE 6', '#ffb21a']], shot: 'who' },
      { by: PILOTS[0].ch, t: "Five other cars, and you won't shake any of them. A Derby grid will run past the red line to stay with the pack, whatever you're driving. They've got nothing left after the last gate, so the run to the flag is where you take it. Come into that gate with your heat down. It's a long straight, and a sprint burns through your sinks. Watch Tin Lizzie. She's had thirty years on that grid, and she'll be on your radio for both laps.", show: [['face', STC.liz, ['"Tin Lizzie" Brandt, car 7', 'Thirty seasons. Never won it', 'Will tell you why, at length']], ['card', 'THE GRID', ['Six cars. Top three qualify', 'Nobody gets away before the last gate', 'Reach it cold. Sprint for the flag']]] },
      { by: BARC.broker, t: "Ezra Calloway. I hold the book on the Derby, and the purse. The purse rides in that armoured wagon on the infield, in plain sight of the whole grid and out of reach of all of it. I'll be calling the race on the tannoy. Come and see me about odds, Commander.", show: [['site', 'pot', 'THE PURSE', '#c9a0ff'], ['face', BARC.broker, ['Ezra Calloway, bookmaker', 'Holds the purse and the odds', 'Has never lost money on a Derby']]], shot: 'who' },
      { t: "I can't tell you why one of my pilots is barred from that grid. I've asked her and she won't say. The reigning champion is a Baron Drescher. He doesn't run qualifiers himself. He sends other people to run them for him.", show: [['face', STC.bar, ['Baron Viktor Drescher', 'Champion, nine years running', 'Does not attend qualifiers in person']], ['unk', 'g3', 'WHAT IS ROOK NOT SAYING?']] },
      { by: PILOTS[0].ch, t: "I'll be on your channel the whole way round. I know every stone on that course. Just get us through to the big grid, boss. You do that and I'll tell you the rest of it.", shot: 'who' },
      { t: "Top three goes through. I want that machine back in one piece, Commander. You're a soldier, so don't wreck company property trying to be a racing driver.", show: [['clear'], ['route', ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0'], '#ffb21a'], ['site', 'g0', 'START / FINISH', '#ffb21a'], ['site', 'pot', 'THE PURSE', '#c9a0ff']] },
    ],
    async run(ms) {
      const S = ms.S, rook = PILOTS[0].ch, book = BARC.broker, liz = STC.liz, bar = STC.bar, xo = ms.ops, pts = ['g0', 'g1', 'g2', 'g3', 'g4', 'g5'].map(k => S[k]), N = pts.length, R = stRace(pts, 2); R.total = N * 2 + 1;
      const L = R.add(liz, DB_CAR.liz, .96, 0, { name: 'TIN LIZZIE', st: [1.5, .2, 3.2], sw: 1.3 }), sab = R.add(DB_WHO.sable, DB_CAR.sable, .985, 1, { name: 'SABLE', st: [2.2, 1, 5], sw: 1.3 }), kid = R.add(DB_WHO.kid, DB_CAR.kid, .93, 2, { name: 'KID OKORO', st: [1.5, -.9, -.8], sw: .7, at: [.34, .5] }), deu = R.add(DB_WHO.deuce, DB_CAR.deuce, .9, 3, { name: 'DEUCE', st: [.8, -1.8, -1.6], sw: .6, at: [.1, .3] }), tom = R.add(DB_WHO.tom, DB_CAR.tom, .88, 4, { name: 'OLD TOM', st: [.4, -2.8, -2.5], sw: .5, at: [.04, .2] }); for (const c of R.cars) c.e.inv = true;
      const wagon = mkTruck(S.pot.x, S.pot.z, 0, []); wagon.name = 'THE PURSE'; wagon.hp = wagon.max = 1500; wagon.halt = true; stBeam(S.pot, 0xc9a0ff, 90, 1); const mines = stMines(S.g4, S.g3);
      await after(2); chatter(rook, "Radio check. That's the paddock, boss. The grid's just past the start gate. Hot oil and scorched plate. God, I've missed that smell.");
      await after(5); const b = await ask(book, 'Calloway, on the tannoy. We have a newcomer on the grid, and the book is always glad of a newcomer. Would the Commander care for a wager before the off?', ['¢20,000 on myself to win. Three to one.', '¢10,000 to finish ahead of Sable. Evens.', "I don't gamble."], 20, 2);
      say(book, b === 2 ? 'No wager from the Commander. The book is sorry to hear it. Racers, to the grid!' : 'Taken, and entered in the book. Racers, to the grid!'); dbBoard(R, 2);
      chatter(liz, "New blood! Tin Lizzie, car seven. I'll be talking at you the whole way round, love, so get used to it. And don't follow me into gate three. I take it sideways.");
      await stGridUp(R, 5); chatter(rook, "Clean start. Gate two's a long drag, so get your head down and run. Don't look at Lizzie. She does that to put you off.");
      dbCall(R, rook, ["That's a Derby grid, boss. Every one of them's running over the red line to stay in the pack, and you won't shake them. Don't cook yourself trying. Just be at the last gate with your heat down.", "Last lap! The front of the grid goes early, it always does. Let them, and keep your heat down. Nobody holds that pace past the last gate.",
        "There they go! That's everything they have, and it's gone by the gate. Stay on them!", "LAST GATE! They're cooked, boss. Flat out, straight at the flag, GO!"]);
      /* gate five has been seen to */
      (async () => {
        let hit = null; const lead = () => [tom, deu, kid].some(c => !c.e.dead && c.n === 4 && R.gap(c) > 0); await until(() => (hit = [tom, deu, kid].find(c => c.n === 4 && stDist(c.e.pos, S.g4) < 52)) || (R.me === 4 && near(S.g4, 300) && !lead()));
        if (hit) { const m = mines.find(e => !e.dead); if (m) killEnt(m, 1); look(hit.e, hit.e.name); killEnt(hit.e, 1); await tell(rook, `MINES! That was ${hit.ch.first}! Gate five is seeded! Shoot them, jump them or go round the end of the line, but do NOT run that gate straight!`); }
        else { look(mines.find(e => !e.dead) || S.g4, 'TRACK MINES'); await tell(rook, "Boss, gate five! The ground's been dug up in front of it. That's a mine line. Shoot them, jump them, or go round the end and cut back in!"); }
        chatter(book, 'The stewards wish it known that the stewards did not put those there.'); await until(() => R.me > 4);
        chatter(rook, "That's not a Derby trick, boss. Nobody on that grid's got the money. That was laid for whoever was leading... same as last time."); ms.v.mined = 1;
      })();
      /* lap two: somebody has come for the purse */
      await until(() => R.me >= N + 2 || R.fin || R.out.length >= 3);
      if (!R.fin && R.out.length < 3) {
        const a = stAng(S.pot, S.g3) + 1.9, W = stFrom(.8, S.pot, a, 230, { name: 'RED MAW RAIDER', focus: wagon }); for (const e of W) if (!e.focus) e.focus = wagon; look(W[0], 'RED MAW RAIDERS'); sfx.play('alarm'); let help = false, gone = false;
        wagon.onKill = () => { gone = true; chatter(book, "The pot! The POT! Thirty years of — oh, I'm ruined. I'm actually ruined."); };
        await tell(xo, "Commander, armed vehicles have just come over the dunes onto your infield. Red Maw. They're not there for the racing. They're going for the purse wagon.");
        const r = await ask(book, "They're after the pot! If that wagon burns, nobody on this grid gets paid. Nobody! Racer, I am BEGGING you. Go to the wagon and I'll throw the caution flag. The field holds station until it's safe!", ["Throw the flag. I'm going in.", "Not my pot. I'm racing."], 16, 0);
        L.e.team = 0; L.e.pacify = false; L.e.ai = 'guard'; L.e.home = V3(S.pot.x, 0, S.pot.z + 30); chatter(liz, r ? "Then I'll do it on my own, shall I? Thirty years I've raced for that pot, love. You go and enjoy your gate." : "That's the stuff! Come on, new blood! Last one to the wagon buys the fuel!");
        if (!r) { help = true; R.pace = .08; msg('CAUTION FLAG — THE FIELD HOLDS STATION', 4); nav('pot', wagon, 'THE PURSE', '#c9a0ff'); setObj('p', () => `Drive the raiders off the purse wagon — ${alive(W)} left`); }
        else (async () => { await after(34); if (alive(W) && !wagon.dead && !near(S.pot, 260)) killEnt(wagon, 1); })();
        (async () => {
          await until(() => !alive(W) || R.fin || (r && wagon.dead)); R.pace = 1; unnav('pot'); L.e.team = 2; L.e.pacify = true; L.e.tgt = null; L.e.ai = 'goto'; for (const e of W) if (!e.dead) { e.focus = null; if (wagon.dead) leave([e]); }
          if (help) { setObj('p', null, gone ? 2 : 1); msg('GREEN FLAG — RACING', 3); sfx.play('alarm'); if (!gone) { stSet('pot', 1); chatter(book, 'Green flag! Green flag! The stewards saw who turned round, Commander, and the stewards will remember it.'); chatter(liz, "Not bad for a soldier. Now get out of my way, love. I've a podium to get to."); } }
          else chatter(liz, gone ? "Well, that's the pot gone. I hope that gate was worth it." : "Saved it, and on my own. No, don't thank me, love. You weren't there.");
          ms.v.gone = gone;
        })();
      }
      await until(() => R.fin || R.out.length >= 3); R.pace = 1;
      if (!R.fin) return lose('Three cars took the flag before you did. The qualifier sends three to the big grid, and you were not one of them.', 0);
      stShow(S.g0, 6, 50); await after(1.5); const sabAhead = R.out.includes(sab) && sab.fin < R.tMe;
      await tell(book, `${R.ord(R.fin)}! ${R.fin === 1 ? 'A newcomer takes the qualifier! The book has lost a great deal of money on you, Commander. My congratulations all the same.' : 'The Commander goes through to the big grid. The book is obliged to you for not winning.'}`);
      stPay(`Qualifier purse — ${R.ord(R.fin)}`, [50000, 30000, 18000][R.fin - 1] * (ms.v.gone ? .5 : 1)); if (b === 0) dbBet(20000, 3, R.fin === 1, 'on the win'); if (b === 1) dbBet(10000, 1, !sabAhead, 'ahead of Sable'); if (stGet('pot')) stPay("Bookmaker's thanks", 25000);
      await tell(bar, 'Drescher. I am told a mercenary has qualified for my Derby. That is a novelty. Give my regards to Miss Albrecht, and ask her how MAGPIE is running. Though she would not know. She is not the one who drives her.');
      await tell(rook, "...He races my machine, boss. I built her. He won her off me in the final, nine years back, when the gate in front of me turned out to be mined. Same as gate five today. I don't think that's two different people.");
      win(`You qualified for the Iron Derby in ${R.ord(R.fin).toLowerCase()} place, through a mined gate and a raid on the purse. Rook has finally said why she was barred: she lost her machine to the champion, and not fairly.`);
    },
    epi: (ok, f, D) => ok ? [
      [PILOTS[0].ch, "MAGPIE. Reverse-joint legs, twin jets, and every weld on her is mine. The Derby runs pink slips in the final, boss. Loser's machine goes to the winner. He's kept her nine years as a trophy. I don't want the purse. I want my girl back."],
      f['derby.pot'] ? [BARC.broker, "You turned round for the pot. Nobody on that grid ever has. I've adjusted your odds for the next heat, Commander, and this once the adjustment isn't in my own favour."] : [STC.liz, "You raced on. I'd have done the same at your age, love, and I'd have been wrong then too. See you at the Crucible."],
      [CREW.xo, "You've entered this company in an illegal race against a man who mines the course. I ought to be furious, Commander. But Rook hasn't smiled like that since the day she signed on. Carry on."],
    ] : [[PILOTS[0].ch, "It's all right, boss. There's a last-chance qualifier. There always is, because Calloway makes too much money on them to stop. We go again."]],
    prize(D, add) { stGift(D, 'gear.cool', 1); repAdd('tyr', 2, 'made the Iron Derby grid'); },
  }, {
    /* ---------------- II ---------------- */
    title: 'The Crucible', kind: 'strike', biome: 'volcanic', mood: 0, seed: 94023, diff: 3, pay: 60000, salv: 30, site: 'the Crucible', op: 'RED FLAG',
    tease: "The Derby's semi-final, the Crucible, is run round the rim of a live caldera, and it has one rule fewer than the qualifier: past the second gate, weapons are free. The Baron still does not race. His two seconds, Sable and Brute, do. Neither has ever finished a Crucible, and he does not pay them to. Tin Lizzie is on the grid. A top-four finish goes through to the final.",
    wire: 'Calloway has posted the Crucible grid. He has also posted the casualty odds, which Rook says is traditional.',
    sites: { lz: [-520, 420, 36, 'PADDOCK'], g0: [-400, 290, 40, 'START'], g1: [-580, -130, 38, ''], g2: [-250, -470, 38, ''], g3: [240, -410, 38, ''], g4: [540, -50, 38, ''], g5: [280, 370, 38, ''] },
    roads: [['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0']], face: 'g0',
    brf: [
      { t: "The Crucible is the semi-final. I've read the rules. There were few enough at the qualifier, and this race drops one more.", show: [['site', 'lz', 'PADDOCK', '#8dff6a'], ['card', 'THE JOB', ['Iron Derby semi-final', 'Finish in the top four', 'Weapons free past gate two']]] },
      { by: PILOTS[0].ch, t: "Six gates around the caldera rim, two laps. The first two gates are run clean. Once you're past gate two, weapons are free for everything on the grid. That's you, and that's all of them.", show: [['route', ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0'], '#ff7a3a'], ['site', 'g0', 'START / FINISH', '#ffb21a'], ['site', 'g1', 'GATE 2 · WEAPONS FREE', '#ff5a3a'], ['card', 'THE CRUCIBLE', ['Six gates, two laps', 'Lava either side of the causeway', 'Weapons free past gate two']]], shot: 'who' },
      { by: BARC.broker, t: "Then there are the track guns. Four emplacements, here and here. They engage one car and one only, and that car is drawn by lot on the night. It's the oldest tradition the Derby has. You may rely on the draw being fair, Commander. I conduct it personally.", show: [['foe', 'g2', 'TRACK GUNS'], ['foe', 'g4', 'TRACK GUNS'], ['ring', 'g2', 150, 'ARC OF FIRE'], ['ring', 'g4', 150, 'ARC OF FIRE']], shot: 'who' },
      { by: PILOTS[0].ch, t: "Those two are the Baron's seconds. Sable's fast and she fights dirty. Brute's a heavy, and he drives like one. Neither of them is out there to place, boss. Somebody on that grid's been marked, and their job is to see that car doesn't finish.", show: [['face', DB_WHO.sable, ['Sable. The Baron\'s second', 'Fast. Has never finished a Crucible', 'Is not paid to']], ['unk', 'g3', 'WHO HAVE THEY BEEN SENT FOR?']] },
      { by: STC.liz, t: "It's you they've marked, love. Last year it was me, and I've the weld scars to show for it. You stick close to old Lizzie and we'll get each other round. Thirty years I've been getting in people's way out there, and I'm good at it.", shot: 'who' },
      { t: "The race office rates the volcano as quiet. Dutch has seen the same readings and he doesn't agree. Top four goes through to the final. I want the machine back, Commander, and I want you back in it.", show: [['clear'], ['route', ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0'], '#ff7a3a'], ['site', 'g0', 'START / FINISH', '#ffb21a'], ['foe', 'g2', 'TRACK GUNS'], ['foe', 'g4', 'TRACK GUNS'], ['unk', [0, -40], 'THE MOUNTAIN?']] },
    ],
    guests: [BARC.broker, STC.liz],
    async run(ms) {
      const S = ms.S, rook = PILOTS[0].ch, book = BARC.broker, liz = STC.liz, bar = STC.bar, xo = ms.ops, pts = ['g0', 'g1', 'g2', 'g3', 'g4', 'g5'].map(k => S[k]), N = pts.length, R = stRace(pts, 2, { col: 0xff7a3a }); R.total = N * 2 + 1;
      const L = R.add(liz, DB_CAR.liz, .97, 0, { name: 'TIN LIZZIE', hpK: 2.6, st: [1.2, .5, 2.4], sw: 1 }), sab = R.add(DB_WHO.sable, DB_CAR.sable, 1, 1, { name: 'SABLE', hpK: 2, st: [1.6, .3, -.9], sw: 2, at: [.1, .3], per: 27 }), bru = R.add(DB_WHO.brute, DB_CAR.brute, .95, 2, { name: 'BRUTE', hpK: 2.6, st: [.5, 1.2, -1], sw: 1.6, at: [.05, .25] }), kid = R.add(DB_WHO.kid, DB_CAR.kid, .93, 3, { name: 'KID OKORO', st: [1.4, 1, 4.4], sw: 1 }), deu = R.add(DB_WHO.deuce, DB_CAR.deuce, .9, 4, { name: 'DEUCE', st: [.9, -.6, 2.6], sw: .9 });
      const guns = ['g2', 'g4'].flatMap((k, j) => [-1, 1].map(s => { const [x, z] = stOff(S[k], stAng(S[k], pts[j ? 3 : 1]) + s * 1.3, 52), t = mkTurret(x, z, 1); t.name = 'TRACK GUN'; t.hp = t.max = 130; return t; }));
      await after(2); chatter(rook, "Paddock. You'll feel the ground humming up through her legs, boss. That's the mountain. The race office rates it quiet. I wouldn't put money on that.");
      await after(5); const b = await ask(book, "Calloway! The Crucible book is open. I can offer the Commander five to two on the win, or evens that neither of the Baron's seconds finishes. Which will it be?", ['¢20,000 on myself to win. Five to two.', '¢15,000 that neither second finishes. Evens.', "I don't gamble."], 20, 2);
      look(guns[0], 'TRACK GUNS'); await tell(book, "And now the draw! Tonight the track guns will follow car number... one moment... oh. Oh dear. It's yours, Commander. I did say I conduct the draw personally. I never said nobody had paid me."); dbBoard(R, 2);
      await stGridUp(R, 5); chatter(liz, "Stay on my hip through two, love. After that it's every hull for herself.");
      dbCall(R, rook, [null, "Last lap, and they're all still on you. That's the Derby. Keep your heat down for the flag.", "The front's going for the line early. Let them burn it.", "LAST GATE! There's nothing left in any of them. Flat out, boss, straight at it!"]);
      await until(() => R.me >= 2 || R.fin); msg('GATE TWO — WEAPONS FREE', 3); sfx.play('alarm'); dbHot(sab); dbHot(bru);
      look(sab.e, "THE BARON'S SECONDS"); await tell(rook, "Weapons free! Sable and Brute have both gone hot, boss, and it's you they're after. You're cleared to shoot back. I'd take Sable first.");
      chatter(liz, "Oh good. It's THAT sort of Crucible."); setObj('s', () => `The Baron's seconds — ${alive([sab.e, bru.e])} still running`, 0, true);
      (async () => { await until(() => !alive([sab.e, bru.e])); setObj('s', null, 1); chatter(book, "Both of the Baron's cars are out! The Baron's box has gone very quiet. I believe the Baron has left it."); })();
      /* lap two: the mountain joins in, and Lizzie goes over */
      await until(() => R.me >= N + 3 || R.fin || R.out.length >= 4);
      if (!R.fin && R.out.length < 4) {
        const st = EV.B.storm; weatherShift(st[1], st[2], st[3], 7); P.shake += 1; sfx.play('boom', 1.6); msg('THE MOUNTAIN IS NOT QUIET', 4); const tE = ms.t + 55;
        stTick(dt => { if (ms.over || ms.t > tE) return false; if (Math.random() < dt * .8) { const g = R.next(R.me), a = stAng(P.pos, g), d = rand(50, 170), o = rand(-45, 45); shell(P.pos.x + Math.sin(a) * d + Math.cos(a) * o, P.pos.z + Math.cos(a) * d - Math.sin(a) * o, 34, 13, 2.6); } return true; });
        await tell(xo, "Commander, the caldera has erupted. That's ejecta coming down on the back of the course. Watch the ground for where each piece will land, and get clear of it.");
        if (!L.e.dead && !L.fin) {
          const Le = L.quit(); Object.assign(Le, { team: 0, ai: 'hold', pacify: true, inv: false }); Le.hp = Le.max * .6; Le.obj.rotation.z = .5; FD.emit.push({ p: V3(Le.pos.x, Le.pos.y + 6, Le.pos.z), kind: 'smoke', life: 90 });
          const K = stFrom(.5, Le.pos, stAng(Le.pos, P.pos) + 2.2, 175, { name: "THE BARON'S RECOVERY CREW", paint: DB_BARON }); for (const e of K) e.focus = Le;
          const tL = ms.t + 50; nav('liz', Le, 'LIZZIE — DOWN', '#ff9a3a'); look(Le, 'TIN LIZZIE'); setObj('l', () => `Lizzie is down. Stop for her, or race on — ${secs(tL)}`, 0, true);
          await tell(liz, `I'm over! A rock the size of a bus came down on me, and I'm on my side with a leg gone. The Baron's "recovery crew" is coming over the flow to see that I stay here. Don't you DARE stop, love! You've a place to keep!`);
          await tell(rook, "Boss, she's got less than a minute. If you stop for her, you lose the heat money and you start the final from the back of the grid. If you don't... It's your call. I know what I'd do. It isn't my money, and it isn't my grid slot.");
          (async () => {
            await until(() => !alive(K) || Le.dead || ms.t > tL || R.fin); if (alive(K) && !Le.dead && (R.fin || !near(Le.pos, 230))) killEnt(Le, 1); if (alive(K) && !Le.dead) await until(() => !alive(K) || Le.dead);
            unnav('liz'); if (near(Le.pos, 260)) dbBank(R); if (Le.dead) { stSet('liz', 0); setObj('l', 'Lizzie is down — her machine is gone', 2); chatter(liz, "Ejected. I'm in a ditch with a broken collarbone watching thirty years of machine burn. Go on, then. Go and win your race."); for (const e of K) if (!e.dead) e.focus = PE; }
            else { stSet('liz', 1); setObj('l', 'Lizzie is down — you stopped for her', 1); Le.inv = true; Le.pacify = true; ms.v.saved = 1; await tell(liz, "You stopped. In the Crucible. Nobody stops in the — you daft, soft-hearted — GO! Recovery's got me. Go and finish, I'll not have you last on my account!"); chatter(book, "A racer has stopped for a racer! The book has never taken a bet on that. I don't mind telling you I'm moved."); }
          })();
        }
      }
      await until(() => R.fin || R.out.length >= 4);
      if (!R.fin) return lose('Four cars took the flag before you did. The Crucible sends four to the final, and you were not one of them.', 0);
      stShow(S.g0, 6, 50); await after(1.5); if (stGet('liz') === undefined) stSet('liz', L.e.dead ? 0 : 1); stSet('pole', R.fin <= 2 ? 1 : 0);
      await tell(book, `${R.ord(R.fin)} across the line${ms.v.saved ? ', after stopping on the way to save another racer, which the stewards can find no rule against' : ''}! The Commander goes to the final.`);
      stPay(`Crucible purse — ${R.ord(R.fin)}`, [70000, 40000, 22000, 10000][R.fin - 1]); if (b === 0) dbBet(20000, 2.5, R.fin === 1, 'on the win'); if (b === 1) dbBet(15000, 1, sab.e.dead && bru.e.dead, 'no seconds home');
      await tell(bar, stGet('liz') ? 'You stopped your machine on a race track for a woman who has never finished higher than fourth. I had thought you might be a threat. I shall enjoy the final very much.' : 'You left her where she lay. Good. I had wondered whether you were a racer at all. I shall see you on my grid.');
      win(`You came ${R.ord(R.fin).toLowerCase()} in the Crucible with the track guns on you and the mountain coming down. ${stGet('liz') ? 'Tin Lizzie is alive because you stopped.' : 'Tin Lizzie\'s machine is still burning on the back straight.'}`);
    },
    epi: (ok, f, D) => ok ? [
      f['derby.liz'] ? [STC.liz, "They've bolted a leg on her. It's off a harvester and it doesn't match, but it goes. I'm on that final grid, love, and I'm going to ruin somebody's afternoon out there. It won't be yours."] : [STC.liz, "A collarbone, four ribs, and a machine I'd had since before you could walk. Don't write to me, love. Just beat him. You left me out there to win a race, so go and win it."],
      [PILOTS[0].ch, f['derby.liz'] ? "You stopped. In the Crucible. I've watched that race a dozen times and nobody's ever stopped. ...Don't tell her, but Lizzie taught me to drive. Thank you, boss." : "You did what the Derby says to do. I'm not going to tell you it was wrong. I'm going to go and sit with Lizzie for a bit."],
      [BARC.broker, "The final is run on the moon, on the old Kaldur test circuit, with pink slips down. The Baron drives that one himself. He has to, Commander. Under the rules it's the only way he keeps her."],
    ] : [[PILOTS[0].ch, "The Crucible's a lottery, boss. It always has been. There's a repêchage, and Calloway sells tickets to it. We go again."]],
    prize(D, add, f) { stGift(D, 'gear.sink', 1); if (f['derby.liz']) stGift(D, 'gear.kit', 1); },
  }, {
    /* ---------------- III ---------------- */
    title: 'Pink Slips', kind: 'headhunt', biome: 'lunar', mood: 0, seed: 94037, diff: 4, pay: 90000, salv: 30, site: 'the Kaldur Circuit', op: 'CHEQUERED FLAG',
    tease: "The final of the Iron Derby is run in hard vacuum on the old Kaldur test circuit, where a jump jet carries three times as far as it does at home. No weapons. The stake is pink slips: the loser's machine goes to the winner. Baron Drescher has won it nine years running in MAGPIE, a machine he did not build. The pilot who built her will be on the Commander's channel. Beat him, and Rook flies her home.",
    wire: 'The Iron Derby final is on. Calloway reports the heaviest book in the race\'s history, most of it against you.',
    sites: { lz: [-400, 500, 36, 'PADDOCK'], g0: [-280, 380, 40, 'START'], g1: [-560, 0, 38, ''], g2: [-240, -440, 38, ''], g3: [300, -400, 38, ''], g4: [520, 40, 38, ''], g5: [190, 420, 38, ''] },
    roads: [['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0']], face: 'g0', guests: () => stFlag('derby.liz') ? [BARC.broker, STC.liz] : [BARC.broker],
    brf: [
      { t: "The final. I've given up calling this anything but company business. Half the yard has money riding on you. So do I, and I'm not proud of it.", show: [['site', 'lz', 'PADDOCK', '#8dff6a'], ['card', 'THE JOB', ['Win the Iron Derby', 'Finish ahead of Baron Drescher', 'Pink slips: his machine if you do, yours if you do not']]] },
      { by: PILOTS[0].ch, t: "It's the old Kaldur test circuit. Six gates, two laps, a third of a gee. Up there your jets will carry you clean across a crater, so use them. You still have to come down through the gate, though. Every gate, in order, same as always.", show: [['route', ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0'], '#ffb21a'], ['site', 'g0', 'START / FINISH', '#ffb21a'], ['card', 'KALDUR CIRCUIT', ['Six gates, two laps', 'Hard vacuum, one-third gravity', 'No weapons in a final. Stewards\' rule']]], shot: 'who' },
      { by: PILOTS[0].ch, t: "That's Drescher. And that's MAGPIE. She's faster than anything in our bay, boss. I know, because I built her to be. You won't beat him on straight-line speed. Run every gate clean, stay on him for both laps, and wait. He gets ragged when somebody won't drop off.", show: [['face', STC.bar, ['Baron Viktor Drescher, in MAGPIE', 'Nine finals. Nine wins', 'Three stewards\' enquiries, all withdrawn']], ['unk', 'g2', 'WHERE DOES HE CHEAT?']] },
      { by: BARC.broker, t: "The final is run without weapons, by long custom, and the stewards enforce it. In fairness I should tell you that I am the stewards. I should also tell you that the Baron has given very generously to the stewards' benevolent fund.", shot: 'who' },
      STORY_LIZ_BRF(),
      { t: "The stake is pink slips. Lose, and he takes the machine you're sitting in, and I get to explain that to our insurers. Win, and Rook gets back a machine that was stolen from her. Go and win it.", show: [['clear'], ['route', ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'g0'], '#ffb21a'], ['site', 'g0', 'START / FINISH', '#ffb21a'], ['unk', 'g2', 'WHERE DOES HE CHEAT?']] },
    ],
    async run(ms) {
      const S = ms.S, rook = PILOTS[0].ch, book = BARC.broker, liz = STC.liz, bar = STC.bar, xo = ms.ops, pts = ['g0', 'g1', 'g2', 'g3', 'g4', 'g5'].map(k => S[k]), N = pts.length, R = stRace(pts, 2); R.total = N * 2 + 1; const hasL = !!stFlag('derby.liz'), pole = !!stFlag('derby.pole');
      const B = R.add(bar, DB_CAR.mag, 1.035, pole ? 1 : 0, { name: 'MAGPIE', hpK: 3.4, skill: 1.5, st: [2, 1.4, 3.6], sw: 1 }), sab = R.add(DB_WHO.sable, DB_CAR.sable, 1, 2, { name: 'SABLE', hpK: 2.2, st: [1.3, .3, -.9], sw: 1.8, at: [.1, .3], per: 27 }), L = hasL ? R.add(liz, DB_CAR.liz, .98, 3, { name: 'TIN LIZZIE', hpK: 3, st: [1, .4, .4], sw: .8 }) : null, kid = R.add(DB_WHO.kid, DB_CAR.kid, .94, 4, { name: 'KID OKORO', st: [.6, -1.2, -1], sw: .7 }), deu = R.add(DB_WHO.deuce, DB_CAR.deuce, .9, 5, { name: 'DEUCE', st: [.3, -2.2, -2], sw: .6 }); for (const c of R.cars) c.e.inv = true;
      await after(2); chatter(rook, "There she is. Front row, black and gold. He's painted her like a hearse. ...Sorry. I'm fine. Grid's ahead of you.");
      await after(5); look(B.e, 'MAGPIE'); await tell(bar, "Miss Albrecht's mercenary. I trust she has told you whose machine this is. I keep her in the long gallery, between a Vermeer and a stuffed bear. Once a year I take her out and win this race in her.");
      chatter(rook, "Don't. Don't answer him. Just drive."); const b = await ask(book, "Calloway. The book on the final stands at seven to two against the Commander. That's the shortest price anybody has had against the Baron in nine years. A last wager?", ['¢30,000 on myself. Seven to two.', "I don't gamble."], 20, 1); dbBoard(R, 2);
      if (L) chatter(liz, "Harvester leg and all, love. Leave Sable to me. I've owed her one since last year."); await stGridUp(R, pole ? 0 : 6); chatter(rook, pole ? "Front row, alongside him. Get to gate one first and make him look at your back for once." : "You're at the back of the grid. That's all right, boss. Nobody mines the back. Take them one gate at a time.");
      dbCall(R, rook, ["He has the legs of you, boss. I made sure of that when I built her. Doesn't matter. Stay in his mirrors.", "Last lap. Whatever he does, be on him at the last gate, and cold. She was never built to hold that pace past it.",
        () => ms.v.stall ? "He's coming back at you, and that's everything she has. Hold him off to the gate!" : "He's gone for the line! That's MAGPIE flat out, and I know to the second how long she'll take it.",
        () => ms.v.stall ? "LAST GATE! He's got nothing left to come by with. Straight at the flag, boss, don't look back!" : "LAST GATE! She's cooked. Straight at the flag, everything you have, NOW!"]);
      /* gate two: his second earns her money */
      await until(() => R.me >= 2 || R.fin || B.fin);
      if (L) { L.f = sab.f = .8; L.flat = sab.flat = true; look(sab.e, 'SABLE'); await tell(liz, "Sable's come across to put you in the wall, and she's found me in the way. Go on, love, I've got her! I can do this ALL DAY. I've been doing it for thirty years!"); chatter(DB_WHO.sable, 'Get this antique OFF me—'); }
      else { dbHot(sab); look(sab.e, 'SABLE — WEAPONS HOT'); await tell(rook, "Sable's gone weapons hot. In a FINAL. Boss, if she shoots, you shoot back. There's nobody out there this time to get in her way for you."); chatter(book, 'Weapons, in a final! The stewards are shocked. The stewards will be writing a very stiff letter.'); }
      /* lap two: he does what he always does */
      await until(() => (B.n > N + 1 && B.n % N === 2) || R.me >= N + 2 || R.fin || B.fin);
      if (!R.fin && !B.fin) {
        if (B.n <= N + 2) B.n = N + 3; { const s = clamp(R.secs(B), 3, 7); B.st = [s, s, 3.6]; } look(B.e, 'MAGPIE — OFF THE COURSE'); await tell(rook, "He's cut it! He's gone straight across the crater and missed gate three completely! CALLOWAY!");
        await tell(book, 'The stewards saw nothing irregular. I regret to say the stewards are being paid four thousand credits a minute to look the other way.');
        const M = stMines(S.g4, S.g3, 6, 60, 8); chatter(rook, "Now he's dropping mines out of her cargo bay! MY cargo bay! I put that bay in for spare coolant!");
        await until(() => R.me >= N + 3 || R.fin || B.fin);
        if (!R.fin && !B.fin) {
          const r = await ask(rook, "Boss. I built that machine. There's a phrase on her service channel that puts her reactor to sleep for ten seconds. He's never found it, and I've never used it. Tell me to, and I'll say it.", ['Say it, Rook.', "No. I'll take him on the track."], 18, 1);
          if (r === 0) { stSet('clean', 0); ms.v.stall = 1; B.flat = true; B.f = .02; (async () => { await after(10); B.f = 1.035; B.flat = false; B.st = [-1, -1, -1]; if (B.e.mech.mats.glow) B.e.mech.mats.glow.emissiveIntensity = 3; })(); look(B.e, 'MAGPIE'); await tell(rook, 'Service channel... "Mind the step, Maggie."'); B.flat && B.e.mech.mats.glow && (B.e.mech.mats.glow.emissiveIntensity = 0); await tell(bar, "What — the board has gone dark — what have you DONE to her? Sable! SABLE!"); chatter(rook, 'Hello, old girl. Miss me?'); }
          else { stSet('clean', 1); B.st = [3.2, 3.2, 3.6]; await tell(rook, "...Good. I'd have hated you a bit for it. Then listen. She always ran hot in the right knee, and he drives her hard on it. He can't hold a tight line through the last three gates. You can. Go INSIDE him."); chatter(liz, hasL ? "That's the way, love! Clean! Make him lose it properly!" : "Clean, is it? Well. Maybe you're a racer after all."); }
        }
      }
      await until(() => R.fin || B.fin);
      if (!R.fin || (B.fin && B.fin < R.tMe)) return lose('MAGPIE took the flag ahead of you. That is ten years running for the Baron. By the rules of the final, the machine you drove is his. Varga has bought it back, at a price she will not discuss.', 0);
      /* and then he does the other thing he always does */
      stShow(S.g0, 9, 60); await after(1.5); await tell(book, "THE COMMANDER TAKES THE IRON DERBY! Nine years! NINE YEARS! The book is ruined, I'm ruined, and I've never been so happy in my life! Baron, the slip, if you please!");
      stPay('Iron Derby purse', 160000); if (b === 0) dbBet(30000, 3.5, true, 'on the win'); const Be = B.quit(), Al = [L, kid, deu].filter(c => c && !c.e.dead).map(c => c.quit()), Ss = sab.e.dead ? [] : [sab.quit()];
      look(Be, 'MAGPIE — WEAPONS HOT'); await tell(bar, 'A Drescher does not hand his property to hired help. Sable. Gallery. Kill the mercenary. And somebody bring me the bookmaker.');
      Object.assign(Be, { team: 1, ai: 'hunt', pacify: false, inv: false, alert: true, focus: PE }); Be.hp = Be.max; for (const e of Ss) Object.assign(e, { team: 1, ai: 'hunt', pacify: false, inv: false, alert: true }); const Dn = [0, 1, 2].map(i => { const d = mkDrone(...stOff(S.g0, i * 2.1, 120), 1); d.name = 'GALLERY GUN'; d.hp = d.max = 70; return d; });
      for (const e of Al) Object.assign(e, { team: 0, ai: 'follow', lead: PE, pacify: false, inv: false }); msg('THE WHOLE GRID HAS TURNED ROUND', 4); sfx.play('alarm');
      chatter(hasL ? liz : DB_WHO.kid, hasL ? "Thirty years I've waited for him to give me an excuse! Grid! With me! Get him!" : "He's shooting at the winner? He can't shoot at the WINNER! Everybody, get him!");
      await tell(rook, "NOT THE REACTOR! Boss, that's MY machine he's sitting in! Take her down to a third and she'll trip her own safeties and shut down. I wired them myself. Don't kill her. Please.");
      setObj('b', () => `Stop the Baron without killing MAGPIE — hull ${Math.max(0, Math.round((Be.hp / Be.max - .34) / .66 * 100))}%`); nav('b', Be, 'THE BARON', '#ff5a3a');
      await until(() => Be.dead || Be.hp < Be.max * .34); unnav('b');
      if (Be.dead) { stSet('mag', 0); setObj('b', 'MAGPIE is destroyed', 2); await tell(rook, "...You killed her. No. No, it's all right. It's all right. She isn't his any more. She isn't hanging in his gallery. ...Give me a minute, boss."); }
      else { stSet('mag', 1); Object.assign(Be, { team: 2, ai: 'hold', pacify: true, inv: true, focus: null }); setObj('b', null, 1); await tell(bar, "The canopy has — she has locked me out! She has locked ME out! I own this machine! I have the PAPERS—"); await tell(rook, "Safeties tripped, canopy's popped, and he's sitting on the regolith in a silk scarf. Boss, I'm coming down there to fetch her. ...Hello, Maggie. I'm so sorry I'm late."); }
      for (const e of FD.ents.filter(e => e.team === 1)) if (!e.dead) killEnt(e, 4);
      await after(2); win(Be.dead ? 'You won the Iron Derby. The Baron opened fire on the finish straight and the whole grid turned on him. MAGPIE did not survive it.' : `You won the Iron Derby${stGet('clean') ? ', clean,' : ''} and when the Baron opened fire on the finish straight the whole grid turned on him. Rook has walked out on to the moon to fetch her machine.`);
    },
    epi: (ok, f, D) => ok ? [
      f['derby.mag'] ? [PILOTS[0].ch, "She's in bay three. He'd never once changed her coolant, can you believe that? Nine years. I've been up two nights and I'm not tired. Next time you want a wing, boss, you're getting the pair of us."] : [PILOTS[0].ch, "I've got her head. Calloway had it brought down for me. I'm going to hang it in the mess where I can see it. It's enough. It's honestly enough."],
      f['derby.clean'] ? [STC.bar, 'You beat me in a straight race. I have had the film looked at by four experts and they all say the same thing. I find that I do not know what to do with it.'] : [STC.bar, 'You cheated. In MY race. Nobody has dared to in nine years. I respect that, mercenary, and I shall not forget it.'],
      f['derby.liz'] ? [STC.liz, "Fourth! Me! On a harvester leg! I'm retiring, love, I'll never top it. ...Same time next year?"] : [BARC.broker, "The book lost everything it had on the Baron, and I've had to sell the wagon. I don't regret a credit of it. Do come and race again next season, Commander. I'll need the business."],
    ] : [[PILOTS[0].ch, "He'll run it again next season. He always does, because he likes to be seen winning. So we go again, boss. I've waited nine years. I can wait one more race."]],
    prize(D, add, f) { stGift(D, 'back.jet', 1); stGift(D, 'legs.rap', 1); repAdd('tyr', 5, 'won the Iron Derby'); },
  }],
};
/* the final's briefing has a guest only if she lived to be one */
function STORY_LIZ_BRF() { return { by: STC.liz, get t() { return stFlag('derby.liz') ? "I'm on the grid, love, harvester leg and all. I'll keep his second off your back. You stay on the Baron and make him race it straight. Nobody's made him do that in nine years." : "I'm watching from a hospital bed, love, and my nurse has her money on him. So you beat that man for me. That's all I'm asking. You beat him."; }, shot: 'who' }; }

