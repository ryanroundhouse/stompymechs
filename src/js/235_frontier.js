/* ============ THE FRONTIER: COMPANY RECORD, OPERATIONS AND FIELD RIGS ============ */
/* Two independent fronts. A company can put either down between drops, even in the
   middle of a week. The seed owns the geography and cast, the save owns the decisions. */
const FRONT = {
  paint: 12,
  classes: ['LIGHT', 'MEDIUM', 'HEAVY', 'ASSAULT'],
  arms: ['ENERGY', 'BALLISTIC', 'MISSILE', 'MELEE', 'INCENDIARY'],
  /* Each family teaches a technique that can be carried over to a different build. */
  drills: [
    ['Crossfire', 'Alternate weapon families on one target within 2 seconds for +25% damage.'],
    ['Deadeye', 'Hits beyond 165 m deal +22% damage.'],
    ['Scrambler', 'Score a hit while sprinting to take 30% less damage for 4 seconds.'],
    ['Infighter', 'Deal +30% damage inside 55 m.'],
    ['Heat pump', 'Hits above 65 heat return 1 second of rig recharge, once per second.'],
  ],
  laws: [
    ['Ion tide', 'A pulse marks your position every 23 seconds. Get outside its ring.'],
    ['Close quarters', 'Mobile enemies take 40% less damage beyond 135 m.'],
    ['Open circuit', 'Both sides deal 35% more damage.'],
    ['Hot ground', 'Cooling drops by 45% while standing still.'],
    ['Pursuit', 'Flanking patrols at 35 and 80 seconds.'],
    ['Flux', 'Every 15 seconds, change weapon families or give up 35% damage for the next 15.'],
  ],
  sites: [
    { name: 'Skyhook', type: 'recon', tag: 'RELAY RUN', brief: 'Tag the three uplinks in any order, then race back to the ship before the broadcast ends.', asset: 'Fighter cover', gain: '20% more road speed', hint: 'Fast legs and a cool sprint' },
    { name: 'Cold Forge', type: 'strike', tag: 'TWIN REACTORS', brief: 'Crack both reactors within 24 seconds of each other. Soften them first or split the distance and shoot from the ridge.', asset: 'Repair crews', gain: '25% faster cooling', hint: 'Reach or burst damage' },
    { name: 'Redoubt', type: 'garrison', tag: 'HOLD THE LINE', brief: 'Stay in the relay circle for a minute under attack. Leaving pauses the upload. Shooting from outside still works.', asset: 'Fortified gun line', gain: '15% less incoming damage', hint: 'Armour and sustained fire' },
    { name: 'Switchyard', type: 'recovery', tag: 'POWER THEFT', brief: 'Lift two batteries from opposite ends of the grid. Carry them to the receiver one at a time. Each pickup draws pursuit.', asset: 'Shield bank', gain: '20% extra starting shield', hint: 'Mobility under fire' },
    { name: 'Wolf Den', type: 'headhunt', tag: 'HUNTER PAIR', brief: 'Two hunters share a link. Take either down and the survivor accelerates. Divide your fire or risk the chase.', asset: 'A second ace', gain: '15% faster reloads', hint: 'Precision and component hits' },
    { name: 'Glasshouse', type: 'strike', tag: 'SIGNAL BREACH', brief: 'A jammer shields the command post. Hold either outer ring to open a firing window. Breach again if it closes.', asset: 'Jammer screen', gain: 'Enemy adaptation cancelled', hint: 'Long range and a clear firing lane' },
  ],
  aces: [
    ['SAINT', 17, 'Bastion', 'Raises a second shield at half hull.'],
    ['HARRIER', 18, 'Pack leader', 'Calls two flankers as soon as you close.'],
    ['FURNACE', 11, 'Heat bloom', 'Heat surges within 85 m. Keep moving out of reach.'],
    ['BELL', 12, 'Static field', 'Repeated pulses disrupt nearby fire control. Back off on the warning.'],
    ['VANDAL', 19, 'Redline', 'Doubles pace below half hull. Take out the legs early.'],
    ['ORACLE', 13, 'Relay link', 'Repairs until you break the marked relay.'],
  ],
  hail: [
    'Let me guess. You packed enough for one shield.',
    'I brought friends. Try to keep up.',
    'Come closer, Commander. The air is lovely in here.',
    'Hear that? That is the warning. There is only one.',
    'I had the brakes taken out. Never used them.',
    'Someone on that ridge is going to keep putting me back together.',
  ],
  rigs: [
    ['Slipstream', 'Surge forward at +55% speed for 7 seconds. Full jump fuel.', 28],
    ['Ghost wire', 'Stall hostile units within 125 m for 4 seconds.', 40],
    ['Cold start', 'Vent all heat and restart a shut-down reactor.', 38],
    ['Field surgeon', 'Restore broken parts and 12% of your armour.', 75],
    ['Afterburn', 'Halve reload times for 6 seconds. Watch your heat.', 35],
    ['Shock front', 'Stagger and hit nearby hostiles for 120 inside 55 m.', 42],
    ['Anchor', 'Brace for 9 seconds. Take 70% less damage at half speed.', 39],
    ['Reserve lance', 'Call in a friendly Warden once per sortie.', 0],
  ],
};
const frontCount = b => (b & 1) + ((b >> 1) & 1) + ((b >> 2) & 1);
const frontStars = i => Object.keys(CO.front.badges).reduce((n, k) => n + (itemInfo(k).wclass === FRONT.arms[i] ? frontCount(CO.front.badges[k]) : 0), 0);
const frontDay = () => Math.floor(Date.now() / 86400000);
const frontWeek = () => Math.floor((frontDay() + 3) / 7);
const frontRun = seed => ({ seed, edition: 2, path: [], score: 0, losses: 0, seconds: 0, classes: [], medals: 0 });
const frontSeed = n => (Math.imul(CO.seed, 7919) ^ Math.imul(n, 104729)) >>> 0;
const frontWeekly = w => Math.imul(w, 2654435761) >>> 0;
/* A company with an established record can skip the early tiers. */
const frontCeiling = clears => Math.min(12, 1 + clears + Math.min(4, Math.floor(CO.done / 3)));
const frontNum = n => Number.isFinite(n) ? clamp(Math.floor(n), 0, 1e9) : 0;
function frontLoad(s) {
  const z = s?.front || {}, num = frontNum, list = (a, choices) => choices.map((_, i) => num(a?.[i]));
  const restore = (v, seed, complete = false, signed = false) => {
    const r = frontRun(seed);
    if (!Array.isArray(v?.path)) return r;
    r.path = [...new Set(v.path.filter(i => [0, 1, 2].includes(i)))].slice(0, 2);
    r.classes = FRONT.classes.filter(k => Array.isArray(v.classes) && v.classes.includes(k)).slice(0, complete ? 3 : r.path.length);
    for (const k of ['score', 'losses', 'seconds', 'medals']) r[k] = num(v[k]);
    /* The original board used its own site draw. Keep it for committed
       routes and flight logs, including a signed first drop with no wins. */
    if (v.edition !== 2 && (complete || signed || r.path.length || r.losses)) r.edition = 1;
    return r;
  };
  const clears = num(z.clears), week = Math.min(frontWeek(), num(z.week) || frontWeek());
  const f = CO.front = {
    clears, week, tour: restore(z.tour, frontSeed(clears), false, z.signed === 'tour'),
    weekly: restore(z.weekly, frontWeekly(week), false, z.signed === 'weekly' || z.weekWon),
    weekTime: num(z.weekTime), weekWon: !!z.weekWon, marks: num(z.marks), wins: list(z.wins, FRONT.classes), ace: list(z.ace, FRONT.aces), best: list(z.best, FRONT.aces),
    rig: -1, built: num(z.built) & 255, daily: num(z.daily), weeks: num(z.weeks), record: num(z.record), high: num(z.high),
    seen: FRONT.arms.includes(z.seen) ? z.seen : '', repeat: Math.min(2, num(z.repeat)),
    focus: z.focus === 'weekly' ? 'weekly' : 'tour', tier: Math.max(1, Math.min(frontCeiling(clears), num(z.tier) || frontCeiling(clears))),
  };
  /* The map itself needs only the clear count. Keep the last eight sectors'
     flight logs too, without growing the save for the life of the company. */
  f.history = [];
  if (Array.isArray(z.history)) for (const h of z.history.slice(-32)) {
    if (!Number.isInteger(h?.turn) || h.turn < 0 || h.turn >= clears) continue;
    const r = restore(h, frontSeed(h.turn), true);
    if (r.path.length === 2) f.history.push({ ...r, turn: h.turn, tier: clamp(num(h.tier), 1, 12) });
  }
  f.badges = {};
  for (const k of allItemKeys()) if (itemInfo(k).wclass && num(z.badges?.[k])) f.badges[k] = num(z.badges[k]) & 7;
  f.drill = Number.isInteger(z.drill) && FRONT.drills[z.drill] && frontStars(z.drill) >= 5 ? z.drill : -1;
  if (Number.isInteger(z.rig) && FRONT.rigs[z.rig] && f.built & (1 << z.rig)) f.rig = z.rig;
  if (!CO.active && !tutLock() && ['tour', 'weekly'].includes(z.signed) && frontOpen(f[z.signed], z.target)) {
    CO.active = frontContract(z.signed, z.target);
  }
}
function frontSave() {
  const c = CO.active;
  return { ...CO.front, signed: c?.front, target: c?.target };
}
const frontOpen = (r, i) => r.path.length === 2 ? i === 3 : [0, 1, 2].includes(i) && !r.path.includes(i);
const frontReady = () => !tutLock();
const frontRank = mode => mode === 'weekly' ? 4 : CO.front.tier;
const frontOrder = day => FRONT.classes[(day + 1) % 4];
const frontMark = (i, f = CO.front) => ({ cls: FRONT.classes[i >> 1], wins: i % 2 ? 5 : 1, marks: i % 2 ? 10 : 3, cost: i % 2 ? 245000 : 72000, n: f.wins[i >> 1] });
function frontPlan(mode, turn = mode === 'weekly' ? CO.front.week : CO.front.clears) {
  const f = CO.front, world = frontWorld(turn, mode === 'weekly'), live = world.weekly || turn === f.clears;
  const r = live ? f[mode] : f.history.find(h => h.turn === turn) || frontRun(world.seed);
  const R = mulberry(r.seed), roll = a => a[Math.floor(R() * a.length)];
  const draw = a => a.splice(Math.floor(R() * a.length), 1)[0];
  const names = ['SABLE', 'TALON', 'IRON', 'CINDER', 'DRIFT', 'COBALT', 'ONYX', 'ASH', 'WINTER', 'CHROME'];
  const op = roll(names) + ' ' + roll(['REEF', 'CROWN', 'SPEAR', 'VALE', 'GATE', 'STAR', 'FALL', 'DUST', 'TIDE']);
  const foe = roll([...EMPS, 'maw']), emp = roll(EMPS.filter(e => e !== foe)), pool = [...BIOME_KEYS], sites = FRONT.sites.map((_, i) => i), roles = [...FRONT.classes];
  /* All six ace liveries are reachable on the first six worlds. Later circuits reshuffle. */
  const ace = (turn + (mode === 'weekly' ? 3 : Math.abs(CO.seed) % 6) + Math.floor(turn / 6)) % 6;
  const nodes = Array.from({ length: 4 }, (_, i) => ({
    site: i === 3 ? -1 : draw(sites), biome: draw(pool), tod: roll(['day', 'night', 'dawn', 'dusk']), role: draw(roles), seed: Math.floor(R() * 1e6),
  }));
  if (r.edition === 2) frontOrders(mode, turn, nodes);
  const tier = live ? frontRank(mode) : r.tier || 1, options = FRONT.laws.map((_, i) => i);
  const laws = Array.from({ length: tier < 2 ? 0 : tier < 6 ? 1 : tier < 10 ? 2 : 3 }, () => draw(options));
  return { r, world, live, nodes, ace, emp, foe, op, tier, laws, held: r.path.map(i => nodes[i].site), left: nodes.filter((n, i) => i < 3 && !r.path.includes(i)).map(n => n.site) };
}
function frontContract(mode, target) {
  const p = frontPlan(mode), n = p.nodes[target], boss = target === 3, a = FRONT.aces[p.ace], site = FRONT.sites[n.site];
  const job = frontJob(n);
  const type = boss ? 'headhunt' : job.type, diff = clamp(2 + Math.ceil(p.tier / 2) + (boss ? 1 : 0), 3, 5);
  const title = boss ? a[0] + ' · ' + PRESETS[a[1]].name : job.tag, biome = n.biome;
  const brief = boss ? `Bring down ${a[0]}. ${a[3]} Support still active — ${FRONT.sites[p.left[0]].asset.toLowerCase()}.` : job.brief;
  return { front: mode, world: p.world, target, order: n.order, type, diff, title, biome, emp: p.emp, foe: p.foe, op: p.op, seed: n.seed, tod: n.tod, mood: n.seed % 2,
    site: boss ? a[0] : site.name, pay: (boss ? 175000 : 95000) + 15000 * Math.min(p.tier, 12), salv: boss ? 40 : 25,
    objective: brief, brief: [brief, ...p.laws.map(i => FRONT.laws[i].join(' — '))].join(' '), persona: 'clerk', contact: mkChar(p.nodes[3].seed + 1, p.world.name.toUpperCase() + ' PORT AUTHORITY', FAC[p.emp].col), plot: TYPES[type].plots[0], twists: [], intel: [], cap: 0 };
}
/* Countermeasures are learned from damage actually dealt. They apply only to
   hostile mobile units. A different family, a wingman or a stomp gets through. */
function frontAdapt(c) {
  if (!c || c.story || !CO.front.seen || (!c.front && c.diff < 4)) return '';
  if (c.front && frontPlan(c.front).held.includes(5)) return '';
  return CO.front.seen;
}
const frontResist = () => CO.front.repeat >= 2 ? 45 : 30;
/* A manufacturer's bounty on regular jobs is posted before fitting. Draw the
   offer from the contract seed, so shopping or reloading can't reroll it. */
function frontBounty(c) {
  if (!c || c.front || c.story || CO.done < 3) return null;
  const k = Math.abs(c.seed | 0), family = FRONT.arms[k % FRONT.arms.length];
  const pool = ARM_FAM.filter(a => a[1] > 1);
  const prize = 'arm.' + pool[Math.floor(k / 17) % pool.length][0];
  const reach = k % 4, count = 120 + 20 * c.diff;
  const text = [`Deal ${count} ${family.toLowerCase()} damage`, `Land ${count} damage beyond 140 m`,
    `Land ${count} damage inside 65 m`, `Deal 80 damage each with two families`][reach];
  return { text, prize, met: s => [(s.hits[family] || 0) >= count, s.long >= count, s.close >= count, Object.values(s.hits).filter(v => v >= 80).length >= 2][reach] };
}
function frontSettle(D, add) {
  const { c, ok, fig } = D, f = CO.front, state = MS.v.front, cls = player.stats.cls, ci = FRONT.classes.indexOf(cls);
  if (!state || ci < 0) return;
  const lines = [], p = c.front && frontPlan(c.front), r = p && p.r, boss = c.target === 3;
  if (r) {
    r.seconds += Math.ceil(fig.t);
    D.frontPath = ok && !boss ? [...r.path, c.target] : r.path.slice();
  }
  if (!ok) {
    if (p) {
      r.losses++;
      D.dispatch = `${p.world.name} · ${FAC[p.foe].short} still holds ${boss ? 'planetary command' : c.site}.`;
      D.signal = boss ? 'The port is still closed. We’ll keep the approach lights on for your next run.' : 'We saw your ship pull out. We’re still on this frequency when you’re ready to try again.';
      D.front = D.dispatch + (r.path.length ? ' We still hold ' + p.held.map(i => FRONT.sites[i].name).join(' and ') + '.' : '') + ' We lost 500 points. Regroup in Frontier.';
    }
    return;
  }
  const lead = Object.keys(state.hits).sort((a, b) => state.hits[b] - state.hits[a])[0];
  if (lead) { f.repeat = f.seen === lead ? 2 : 1; f.seen = lead; }
  let marks = c.front ? 2 : 1;
  if (state.bounty?.met(state)) {
    invAdd(state.bounty.prize, 1); marks++; tal('s.bounty');
    lines.push(`Factory bounty delivered to stores — ${itemInfo(state.bounty.prize).name}.`);
  }
  /* Badges are independent, earned with the weapon itself on a winning sortie.
     A particularly good commander fight can qualify for all three at once. */
  for (const [k, dealt] of Object.entries(state.weapons)) {
    const old = f.badges[k] || 0, it = itemInfo(k), i = FRONT.arms.indexOf(it.wclass);
    const earned = (dealt >= 100 ? 1 : 0) | (c.diff >= 4 && dealt >= 250 ? 2 : 0) | (state.duel[k] >= 100 ? 4 : 0);
    if ((earned | old) === old) continue;
    const before = frontStars(i);
    f.badges[k] = old | earned;
    marks += frontCount(earned & ~old);
    lines.push(`${it.name} · ${frontCount(f.badges[k])}/3 badges.`);
    if (before < 5 && frontStars(i) >= 5) lines.push(FRONT.drills[i][0] + ' unlocked in Arsenal.');
  }
  f.wins[ci]++;
  if ([1, 5].includes(f.wins[ci])) lines.push(`${FRONT.rigs[ci * 2 + (f.wins[ci] === 5 ? 1 : 0)][0]} is ready to research in the workshop.`);
  if (state.day > f.daily && cls === frontOrder(state.day)) {
    f.daily = state.day; marks += 3; add('Daily order · ' + cls, 35000, 'bonus'); lines.push('Daily order filled.');
  }
  if (p) {
    const medals = [cls === p.nodes[c.target].role, !r.classes.includes(cls), fig.armor >= .65].filter(Boolean).length;
    if (!r.classes.includes(cls)) r.classes.push(cls);
    D.stars = medals; r.medals += medals; marks += medals;
    r.score += 1000 + 350 * medals + 100 * p.tier + Math.round(500 * fig.armor) + Math.max(0, 240 - Math.ceil(fig.t)) * 3;
    if (!boss) {
      r.path.push(c.target);
      const site = FRONT.sites[p.nodes[c.target].site];
      const ace = FRONT.aces[p.ace][0], last = FRONT.sites[p.left.find(i => i !== p.nodes[c.target].site)];
      D.signal = frontJob(p.nodes[c.target]).signal || FRONT_SIGNALS[p.nodes[c.target].site];
      D.dispatch = `${p.world.name} · ${site.name} secured for ${FAC[p.emp].short}. ${r.path.length === 2 ? last.name + ' is sending support to ' + ace + '.' : 'One more site will expose ' + ace + '.'}`;
      lines.unshift(`${D.dispatch} ${site.gain} for the rest of ${p.op}. ${medals}/3 stars.`);
    } else {
      const score = Math.max(0, r.score - 500 * r.losses), weekly = c.front === 'weekly', first = !f.ace[p.ace];
      const record = score > f.best[p.ace], ace = FRONT.aces[p.ace][0];
      tal('s.ace'); talMax('s.tier', p.tier); if (r.medals === 9) tal('s.sweep');
      f.ace[p.ace]++; f.best[p.ace] = Math.max(score, f.best[p.ace]);
      if (weekly) {
        if (!f.weekWon) { f.weeks++; f.weekWon = true; marks += 6; }
        f.weekTime = Math.min(f.weekTime || Infinity, r.seconds);
        f.high = Math.max(f.high, score); f.record = Math.max(f.record, score);
        f.weekly = { ...frontRun(frontWeekly(f.week)), edition: r.edition };
      } else {
        f.history.push({ ...r, turn: f.clears, tier: p.tier });
        if (f.history.length > 32) f.history.shift();
        f.clears++; f.tier = Math.min(12, p.tier + 1); f.tour = frontRun(frontSeed(f.clears));
      }
      marks += 4;
      const w = p.world, end = !weekly && w.slot === FRONT_WORLDS - 1;
      D.signal = w.relief;
      const bulletin = `${w.name} secured. ${end ? w.route + ' sector open to civilian traffic.' : ''}`.trim();
      D.dispatch = bulletin + ' ' + w.relief;
      lines.unshift(`${bulletin} ${ace} down. Operation time ${stClock(r.seconds)} with ${r.medals}/9 stars. ${score} points${record ? ' — personal best' : ''}. ${first ? ace + ' paint unlocked in the bay. ' : ''}${weekly ? 'Replay to beat your time and score.' : 'Next stop, ' + frontWorld(f.clears).name + '.'}`);
    }
  }
  D.merit = marks; f.marks += marks;
  D.front = `+${marks} merit · ${cls} record ${f.wins[ci]} ${f.wins[ci] === 1 ? 'win' : 'wins'}. ${lines.join(' ')}`;
}
