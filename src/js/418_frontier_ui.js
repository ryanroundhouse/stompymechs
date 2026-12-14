/* ============ THE FRONTIER: OPERATIONS TABLE AND WORKSHOP ============ */
const frontDesk = { tab: 'tour', world: 0, target: 0, family: 0, pending: '', returnTo: null };
function frontIntel(c) {
  if (c.story) return '';
  const a = frontAdapt(c), bounty = frontBounty(c);
  return (bounty ? `<div class="frontRig">BOUNTY · ${bounty.text} to earn ${itemInfo(bounty.prize).name} on a win.</div>` : '') + (a ? `<div class="frontAlert">COUNTERMEASURES · ${a} −${frontResist()}%<br>Switch weapon families against mobile units.</div>` : '') +
    (c.diff === 5 && !c.front && CO.done >= 10 ? '<div class="frontAlert">EXTRA PATROL · EXPECT INTERCEPTION</div>' : '');
}
function frontLabels(c) {
  const f = CO.front, tier = (c?.front || f.focus) === 'weekly' ? 'WEEKLY' : frontWorld(f.clears).name.toUpperCase();
  for (const id of ['frontDeck', 'frontBay']) {
    const b = $(id); b.classList.toggle('hid', !frontReady());
    b.innerHTML = `<b>◆ FRONTIER</b><span>${tier} · ${f.marks} M ›</span>`;
  }
  if (c && !c.story) {
    const info = frontIntel(c);
    const perks = [f.rig >= 0 && '[Q] ' + FRONT.rigs[f.rig][0], f.drill >= 0 && FRONT.drills[f.drill][0]].filter(Boolean);
    $('ctr').insertAdjacentHTML('beforeend', info + (perks.length ? `<div class="frontRig">${perks.join(' · ').toUpperCase()}</div>` : ''));
  }
}
function frontShow() {
  if (!frontReady() || busy || uiModal() || dlgCur) return;
  const f = CO.front;
  if (f.week !== frontWeek() && !f.weekly.path.length && CO.active?.front !== 'weekly') {
    f.week = frontWeek(); f.weekly = frontRun(frontWeekly(f.week)); f.high = f.weekTime = 0; f.weekWon = false;
  }
  frontDesk.returnTo = document.activeElement; frontDesk.world = f.clears;
  frontDesk.tab = CO.active?.front || f.focus; frontDesk.target = CO.active?.target ?? -1;
  frontDesk.pending = ''; $('frontUI').classList.remove('hid'); frontDraw(); $('frontExit').focus(); sfx.play('ui');
}
function frontClose() {
  $('frontUI').classList.add('hid'); CO.dirty = true; renderHangarContract(); saveCO();
  if (mode === 'hangar') refreshUI();
  frontDesk.returnTo?.focus({ preventScroll: true });
}
/* The strip is also the archive. Scouting another world never switches
   the live contract, re-rolls the field or alters a signed tier. */
function frontSector(p) {
  const w = p.world, f = CO.front, start = w.sector * FRONT_WORLDS;
  const held = Math.min(FRONT_WORLDS,f.clears-start);
  if (w.weekly) {
    const date = new Date((f.week*7-3)*86400000).toISOString().slice(0,10);
    return `<div class="ftRoute ftWeek"><strong>WEEK OF ${date}</strong><span>${f.weekWon ? 'SECURED · REPLAY' : 'INDEPENDENT OPERATION'}</span><span>BEST ${f.high} PTS ${f.weekTime ? ' / ' + stClock(f.weekTime) : ''}</span></div>`;
  }
  const prev = Math.max(0,start-1), next = start+FRONT_WORLDS;
  return `<div class="ftRoute">
    <button data-sector="${prev}" aria-label="Previous sector" ${!start ? 'disabled' : ''}>‹</button>
    <div class="ftSec"><strong>${w.route} sector</strong><small>${String(w.sector+1).padStart(2,'0')} / ${held === FRONT_WORLDS ? 'SECURED' : held + ' OF ' + FRONT_WORLDS + ' HELD'}</small></div>
    ${Array.from({length:FRONT_WORLDS},(_,i) => {
      const n = start+i, world = frontWorld(n), state = n < f.clears ? 'HELD' : n === f.clears ? 'FRONT LINE' : 'OCCUPIED';
      return `<button data-world="${n}" aria-pressed="${n === w.turn}" class="ftWorld ${n < f.clears ? 'won' : n === f.clears ? 'live' : ''}"><canvas width="128" height="128" data-orb="${n}"></canvas>
        <span><strong>${world.name}</strong><small>${state}</small></span></button>`;
    }).join('')}
    <button data-sector="${next}" aria-label="Next sector" ${next > f.clears ? 'disabled' : ''}>›</button>
    </div>`;
}
function frontSurface(p, target) {
  const { world:w, r, live } = p, won = !live && w.turn < CO.front.clears, M = frontGlobe(w);
  const nodes = p.nodes.map((n, i) => {
    const site = FRONT.sites[n.site], done = won || r.path.includes(i), open = live && frontOpen(r, i);
    const [x,y] = M.pins[i], right = x>0, row = y>0 ? 77 : 23;
    const status = done ? 'SECURED' : !live ? BIOMES[n.biome].name : i===3 ? (open ? 'EXPOSED' : 'COMMAND · LOCKED') : open ? BIOMES[n.biome].name : 'REINFORCING';
    const title = site ? site.name : FRONT.aces[p.ace][0];
    const text = !site ? (done ? 'Command taken' : FRONT.aces[p.ace][2]) :
      won && !r.path.length ? BIOMES[n.biome].name : open || done ? frontJob(n).tag : site.asset;
    return `<button class="ftNode${done ? ' held' : open ? '' : ' enemy'}${i===target ? ' sel' : ''}${right ? ' east' : ''}${y>0 ? ' south' : ''}" data-site="${i}" aria-pressed="${i===target}" ${open ? '' : 'disabled'} style="--row:${row}%;--x:${x*50}cqh;--y:${50+y*50}%">
      <span class="ftPin" aria-hidden="true">${done ? '<svg viewBox="0 0 20 20"><path d="M4 10l4 4 8-9"/></svg>' : i===3 ? '<svg viewBox="0 0 20 20"><path d="M4 13l6-5 6 5M4 9l6-5 6 5"/></svg>' : '<i></i>'}</span>
      <span class="ftTag"><small>${status}</small><strong>${title}</strong><span>${text}</span></span></button>`;
  });
  const lines = M.pins.map(([x,y],i) => {
    const side = x>0 ? 1 : -1, edge = y>0 ? 77 : 23;
    const colour = won || r.path.includes(i) ? '#70ffbc' : i === target ? '#ffbf48' : live && frontOpen(r,i) ? '#bceeff' : '#ff7854';
    return `<path stroke="${colour}" d="M${50+x*50} ${50+y*50} L${50+side*41} ${edge}"/>`;
  });
  return `<div class="ftMap"><canvas id="ftSpace" width="1400" height="750"></canvas>
    <div class="ftSurface"><div class="ftDisc" style="--sky:${M.sky.join(' ')}"><canvas id="frontChart" width="512" height="512"></canvas>
    <svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#9ddcff" stroke-width=".19" opacity=".45">
      <circle cx="50" cy="50" r="51.8" stroke-dasharray="14 1 2 1 7 1"/><circle cx="50" cy="50" r="53" stroke-dasharray=".35 2.5"/>
      <ellipse cx="50" cy="50" rx="74" ry="17" transform="rotate(-16 50 50)" opacity=".58"/></g>
      <g fill="none" stroke-width=".37">${lines.join('')}</g></svg></div>${nodes.join('')}</div></div>`;
}
function frontArchive(p, won) {
  const {r,world:w} = p, f = CO.front, a = FRONT.aces[p.ace], now = frontWorld(f.clears);
  const log = r.path.map(j => {
    const n = p.nodes[j], site = FRONT.sites[n.site];
    return site.name + ' (' + frontJob(n).tag + ')';
  });
  const last = FRONT.sites[p.left[0]];
  return `<aside class="ftSide ftReport">
    <h3>${won ? 'Port secured' : 'Occupied'}</h3><small>OP. ${p.op} · ${FAC[p.emp].short} / ${FAC[p.foe].short}</small>
    <p>${won ? w.relief : w.crisis}</p>
    <div class="ftCommander"><canvas width="88" height="88" data-ace="${p.ace}"></canvas><div><strong>${a[0]} · ${won ? 'DEFEATED' : a[2].toUpperCase()}</strong><small>${PRESETS[a[1]].name}</small></div></div>
    ${won ? log.length ? `<p>We took ${log.join(' and then ')}. ${last.name} backed ${a[0]} with ${[2,3,5].includes(p.left[0]) ? 'a ' : ''}${last.asset.toLowerCase()}.</p>
    <div class="ftRow"><b>TIER ${r.tier}</b><span>★ ${r.medals}/9</span><span>${stClock(r.seconds)}</span><span>${Math.max(0,r.score-r.losses*500)} PTS</span></div>
    <p>${r.losses+3} drops · ${r.classes.join(' / ')}</p>` : '<p>Planet secured. No individual flight log on file.</p>' :
    `<p>${a[3]}</p><p>Defeat the commander on ${frontWorld(w.turn-1).name} to open the approach to ${w.name}.</p>`}
    <p>SECTORS SECURED · ${Math.floor(f.clears/FRONT_WORLDS)} &nbsp; WORLDS HELD · ${f.clears}</p>
    <button class="ftGo" data-world="${f.clears}">RETURN TO ${now.name.toUpperCase()}</button>
    </aside>`;
}
function frontOperations(mode, p) {
  const f = CO.front, { r,world:w,live } = p, week = w.weekly, a = FRONT.aces[p.ace], won = !live && w.turn < f.clears;
  if (live && !frontOpen(r, frontDesk.target)) frontDesk.target = [0, 1, 2, 3].find(i => frontOpen(r, i));
  const j = live ? frontDesk.target : -1, held = p.held.map(i => FRONT.sites[i].gain);
  const old = week && f.week !== frontWeek(), locked = r.path.length || CO.active?.front === mode;
  const canEase = !week && r.losses > 0 && CO.active?.front !== mode && p.tier > 1;
  const level = `<div class="ftLevel">${week ? '' : `<button data-step="-1" aria-label="Lower tier" ${(locked && !canEase) || p.tier === 1 ? 'disabled' : ''}>−</button>`} TIER ${p.tier} ${week ? '' : `<button data-step="1" aria-label="Raise tier" ${locked || p.tier >= frontCeiling(f.clears) ? 'disabled' : ''}>+</button>`}</div>`;
  const finale = !week && w.slot === FRONT_WORLDS-1 ? 'the ' + w.route + ' sector' : w.name;
  const instructions = r.path.length < 2 ? `Take ${r.path.length ? 'one more site' : 'two sites'} to expose ${a[0]}. The site you leave sends support.` : `${FRONT.sites[p.left[0]].name} is reinforcing ${a[0]}. Defeat ${a[0]} to secure ${finale}.`;
  const hint = week ? (old ? 'Finish this operation to open the current week.' : 'New world every Monday UTC. First victory earns 6 extra merit.') : canEase ? 'You can lower the tier after a loss and keep your sites.' : !locked ? 'Set the tier before your first drop. Secure all four ports to open the sector.' : 'Captured sites stay yours.';
  const main = `${frontSector(p)}<div class="ftLayout">
    <div class="ftMain">
      <div class="ftHead"><div><h3>${w.name}</h3><small>${won ? FAC[p.emp].short + ' CONTROL' : 'CLIENT ' + FAC[p.emp].short + ' · OCCUPIED BY ' + FAC[p.foe].short} / OP. ${p.op}</small></div>${live ? level : ''}</div>
      ${live ? `<p class="ftSituation">${w.crisis}</p>` : ''}
      ${frontSurface(p,j)}
      ${live ? `<div class="ftRow"><strong>${r.path.length}/2 SITES</strong> <span>★ ${r.medals}/9</span> <span>${Math.max(0,r.score - r.losses * 500)} PTS</span><span>${stClock(r.seconds)}</span></div>
      <p class="ftOrders">${instructions}</p>
      ${held.length ? `<p class="ftGains">HELD · ${held.join(' · ')}</p>` : ''}
      <p class="ftHint">${hint} ${r.losses ? r.losses + ' lost · −' + 500*r.losses + ' pts.' : 'Losses cost 500 points.'}</p>` :
      `<p class="ftSituation">${won ? w.sector < Math.floor(f.clears/FRONT_WORLDS) ? 'Civilian traffic is moving freely through the ' + w.route + ' sector.' : 'The port is open to relief ships. Other worlds in this sector are still under blockade.' : 'Long-range survey · The relief fleet is waiting for the route to open.'}</p>`}
    </div>`;
  if (!live) return main + frontArchive(p,won) + '</div>';
  const n = p.nodes[j], c = frontContract(mode, j), site = FRONT.sites[n.site];
  const active = CO.active?.front === mode && CO.active.target === j;
  return main + `<aside class="ftSide">
      <div class="ftCommander">${!site ? `<canvas width="88" height="88" data-ace="${p.ace}"></canvas>` : ''}
      <div><h3>${c.title}</h3><small>${site ? site.name.toUpperCase() : 'COMMAND'} / ${BIOMES[n.biome].name} · ${TOD[todKey(c.biome,c.mood,c.tod)].name}</small></div></div>
      <div class="ftSurvey"><canvas id="ftLook" width="800" height="200" aria-hidden="true"></canvas></div>
      <p>${c.objective}</p>
      ${site ? `<p class="ftGains">CAPTURE · ${site.gain}</p><p class="ftWarn">BYPASS · ${site.asset} for ${a[0]}</p><p class="ftTip">FIT · ${frontJob(n).hint}</p>` : `<p class="ftGains">${f.ace[p.ace] ? 'REMATCH · Best ' + f.best[p.ace] + ' pts' : 'PRIZE · ' + a[0] + ' livery'} + 4 merit</p>`}
      ${p.laws.map(i => `<div class="ftLaw"><b>${FRONT.laws[i][0]}</b> · ${FRONT.laws[i][1]}</div>`).join('')}
      ${frontIntel(c)}
      <div class="ftRow"><b>${fmt(c.pay)}</b><span>${c.salv}% SALVAGE</span></div>
      <small>OPTIONAL · +1 MERIT PER STAR</small>
      ${[[player.stats.cls === n.role,'Fly ' + n.role.toLowerCase() + ' class'],[!r.classes.includes(player.stats.cls),'New class this operation'],[false,'Finish with 65% armour']].map(([on,l]) => `<div class="ftStar ${on ? 'lit' : ''}">★ ${l}</div>`).join('')}
      <div class="ftRow"><span>${player.stats.cls} · ${player.stats.tons.toFixed(0)} T</span><span>${f.rig >= 0 ? '[Q] ' + FRONT.rigs[f.rig][0] : 'NO RIG'}</span></div>
      ${CO.active && !active ? `<p class="ftWarn">Replaces ${sdEsc(CO.active.site)}${CO.active.front || CO.active.story ? '. Progress saved.' : ' with the usual standing penalty.'}</p>` : ''}
      <button id="frontSign" class="ftGo">${active ? 'RETURN TO BAY' : CO.active && frontDesk.pending !== 'sign' ? 'REPLACE JOB…' : 'SIGN & FIT OUT ▶'}</button>
      ${active ? '<button id="frontStandDown">STAND DOWN · KEEP PROGRESS</button>' : ''}
    </aside></div>`;
}
function frontWorkshop() {
  const f = CO.front;
  return `<div class="ftHead"><div><small>COMPANY RESEARCH</small><h3>Field rigs</h3></div><b>${f.rig < 0 ? 'NO RIG FITTED' : '[Q] ' + FRONT.rigs[f.rig][0].toUpperCase()}</b></div>
    <p>Win in each class to open designs. Earn 1 merit on a contract win or 2 on a Frontier win, plus stars. Fit one rig at a time. Press Q in ordinary contracts and Frontier operations. Story sorties use their own rules.</p>
    <div class="ftRacks">${FRONT.rigs.map(([name, desc, cd], i) => {
      const m = frontMark(i), owned = f.built & (1 << i), ready = m.n >= m.wins, on = f.rig === i;
      return `<div class="ftPart ${on ? 'sel' : ''}"><small>${m.cls} · ${m.n} WINS</small><h4>${name}</h4>
        <p>${desc}</p><small>${cd ? cd + 's RECHARGE' : 'ONCE PER DROP'}</small>
        <button data-rig="${i}" ${owned || ready && f.marks >= m.marks && CO.cb >= m.cost ? '' : 'disabled'}>${owned ? on ? '✓ FITTED · REMOVE' : 'FIT RIG' : !ready ? `WIN ${m.wins - m.n} MORE` : frontDesk.pending === i ? 'CONFIRM RESEARCH' : `${m.marks} M + ${fmt(m.cost)}`}</button></div>`;
    }).join('')}</div>`;
}
/* Badges are per model. Money and merit let a veteran order a missing model
   directly, while the ordinary market and battlefield salvage remain cheaper. */
function frontArsenal() {
  const f = CO.front, i = frontDesk.family, [name, desc] = FRONT.drills[i], n = frontStars(i);
  const keys = allItemKeys().filter(k => itemInfo(k).wclass === FRONT.arms[i]);
  const total = FRONT.arms.reduce((sum, _, j) => sum + frontStars(j), 0), possible = allItemKeys().filter(k => itemInfo(k).wclass).length * 3;
  return `<div class="ftHead"><div><small>WEAPON QUALIFICATIONS · ${total} / ${possible} BADGES</small><h3>Arsenal</h3></div>
    <b>${f.drill < 0 ? 'NO TECHNIQUE' : 'ACTIVE · ' + FRONT.drills[f.drill][0].toUpperCase()}</b></div>
    <p>Win an ordinary or Frontier contract to bank badges and +1 merit per new badge. Earn five in a family to learn its technique. Carry one technique across all your machines alongside your rig.</p>
    <div class="ftFamilies">${FRONT.arms.map((a, j) => `<button data-family="${j}" class="${j === i ? 'on' : ''}">${a} · ${frontStars(j)}</button>`).join('')}</div>
    <div class="ftRow"><div><strong>${name.toUpperCase()}</strong> · ${desc}</div><button data-drill="${i}" ${n < 5 ? 'disabled' : ''}>${n < 5 ? n + '/5 BADGES' : f.drill === i ? '✓ ACTIVE · REMOVE' : 'ACTIVATE'}</button></div>
    <p>01 · Deal 100 damage. &nbsp; 02 · Deal 250 on a threat ◆◆◆◆ or higher. &nbsp; 03 · Deal 100 to a Frontier commander.<br>Each goal takes one winning sortie. Special orders go straight to stores for 4 merit and 150% of list price.</p>
    <div class="ftWeapons">${keys.map(k => {
      const it = itemInfo(k), flags = f.badges[k] || 0, cost = it.price * 1.5, fit = YARD.bays.some(b => it.cat === 'arm' ? b.armL === it.id || b.armR === it.id : b.back === it.id);
      return `<div>${iconSvg(k, 32)}<span>${it.name}<small>${fit ? 'FITTED · ' : ''}${invN(k)} STORED</small></span><span class="ftBadges">${[1,2,4].map((v,j) => `<b class="${flags & v ? 'lit' : ''}">0${j+1}</b>`).join('')}</span>
        <button data-order="${k}" ${CO.cb < cost || f.marks < 4 ? 'disabled' : ''}>${frontDesk.pending === k ? 'CONFIRM ORDER' : fmt(cost)}</button></div>`;
    }).join('')}</div>`;
}
function frontBook() {
  const f = CO.front;
  return `<div class="ftHead"><div><small>COMPANY ARCHIVE</small><h3>Ace colours</h3></div><b>${f.ace.filter(Boolean).length}/6 LIVERIES</b></div>
    <p>Beat a commander to claim their colours in the bay. Stars, hull integrity, time and tier raise your score.</p>
    <div class="ftRacks ftBook">${FRONT.aces.map(([name, id, role, text], i) => `<div class="ftPart">
    <div class="ftFlag" style="background-image:url(${mechSwatch(PAINTS[FRONT.paint + i])})"><canvas width="80" height="80" data-ace="${i}"></canvas></div>
    <small>${role.toUpperCase()} · ${PRESETS[id].name}</small><h4>${name}</h4><p>${text}</p>
    <b>${f.ace[i] ? `${f.ace[i]} DOWN · BEST ${f.best[i]}` : 'UNCLAIMED'}</b></div>`).join('')}</div>
    <div class="ftRow"><span>${f.clears} WORLDS · ${Math.floor(f.clears / FRONT_WORLDS)} SECTORS</span><span>${f.weeks} WEEKLY VICTORIES</span><span>WEEKLY BEST · ${f.record}</span></div>`;
}
function frontDraw() {
  const f = CO.front, t = frontDesk.tab, win = $('frontWin');
  const plan = t === 'tour' ? frontPlan(t, frontDesk.world) : t === 'weekly' ? frontPlan(t) : null;
  const focused = win.contains(document.activeElement) ? document.activeElement : null, prev = win.querySelector('section'), scroll = prev?.dataset.page === t ? prev.scrollTop : 0;
  win.innerHTML = `<header><b>◆ FRONTIER</b><span>${fmt(CO.cb)} · ${f.marks} MERIT</span><button id="frontExit" aria-label="Close Frontier">ESC ✕</button></header>
    <nav>${[['tour','CAMPAIGN'],['weekly','WEEKLY'],['rigs','WORKSHOP'],['arms','ARSENAL'],['aces','ACE FILES']].map(([k,l]) => `<button data-tab="${k}" class="${t === k ? 'on' : ''}">${l}</button>`).join('')}</nav>
    <section data-page="${t}">${t === 'rigs' ? frontWorkshop() : t === 'aces' ? frontBook() : t === 'arms' ? frontArsenal() : frontOperations(t, plan)}</section>
    <footer><strong>DAILY ORDER</strong> ${frontDay() <= f.daily ? '✓ COMPLETE' : 'WIN · ' + frontOrder(frontDay()) + ' CLASS · +3 MERIT + ¢35,000'} <span>00:00 UTC</span></footer>`;
  win.querySelector('section').scrollTop = scroll;
  if (plan) frontMap(plan);
  if (plan?.live) frontSurvey(plan.nodes[frontDesk.target]);
  if (focused?.tagName === 'BUTTON') {
    const [attr] = Object.keys(focused.dataset);
    const selector = focused.id ? '#' + focused.id : attr && '[data-' + attr + '="' + CSS.escape(focused.dataset[attr]) + '"]';
    const btn = selector && win.querySelector(selector);
    (btn && !btn.disabled ? btn : win.querySelector('nav .on')).focus({preventScroll:true});
  }
  win.querySelectorAll('[data-ace]').forEach(cv => drawFace(cv, mkChar(813 + +cv.dataset.ace, 'ACE')));
}
function frontClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const f = CO.front, t = frontDesk.tab, d = b.dataset, k = +d.rig, pending = frontDesk.pending;
  frontDesk.pending = ''; sfx.play('ui');
  if (b.id === 'frontExit') return frontClose();
  if (d.tab) {
    frontDesk.world = f.clears; frontDesk.tab = d.tab; frontDesk.target = CO.active?.front === d.tab ? CO.active.target : -1;
    if (d.tab === 'weekly' || d.tab === 'tour') f.focus = d.tab;
  } else if (d.world != null || d.sector != null) { frontDesk.world = +(d.world ?? d.sector); frontDraw(); $('frontWin').querySelector('section').scrollTop = 0; return; }
  else if (d.site) frontDesk.target = +d.site;
  else if (d.step) f.tier = clamp(f.tier + +d.step, 1, frontCeiling(f.clears));
  else if (d.rig) {
    if (!(f.built & (1 << k))) {
      const m = frontMark(k);
      if (pending !== k) { frontDesk.pending = k; return frontDraw(); }
      if (m.n < m.wins || f.marks < m.marks || !spend(m.cost, 'market')) return;
      f.marks -= m.marks; f.built |= 1 << k; sfx.play('ok');
    }
    f.rig = f.rig === k ? -1 : k;
  } else if (d.family) frontDesk.family = +d.family;
  else if (d.drill) {
    if (frontStars(+d.drill) >= 5) f.drill = f.drill === +d.drill ? -1 : +d.drill;
  } else if (d.order) {
    if (pending !== d.order) { frontDesk.pending = d.order; return frontDraw(); }
    if (f.marks < 4 || !spend(itemInfo(d.order).price * 1.5, 'market')) return;
    f.marks -= 4; invAdd(d.order, 1); tal('y.buy'); sfx.play('ok');
  } else if (b.id === 'frontStandDown') { CO.active = null; CO.dirty = true; }
  else if (b.id === 'frontSign') {
    const j = frontDesk.target;
    if (!frontOpen(f[t], j)) return;
    if (CO.active?.front !== t || CO.active.target !== j) {
      if (CO.active && pending !== 'sign') { frontDesk.pending = 'sign'; return frontDraw(); }
      accept(frontContract(t, j)); CO.sel = null;
    }
    frontClose(); if (mode === 'hq') toBay(); else setStatus('FRONTIER — ' + CO.active.title + ' · FIT OUT AND LAUNCH');
    return;
  }
  saveCO(); frontDraw();
}
$('frontDeck').onclick = $('frontBay').onclick = frontShow;
$('frontWin').onclick = frontClick;
addEventListener('keydown', e => {
  if (!$('frontUI').classList.contains('hid') && e.code === 'Escape') { e.stopPropagation(); frontClose(); }
});
