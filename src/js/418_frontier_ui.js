/* ============ THE FRONTIER: OPERATIONS TABLE AND WORKSHOP ============ */
const frontDesk = { tab: 'tour', target: 0, family: 0, pending: '', returnTo: null };
function frontIntel(c) {
  if (c.story) return '';
  const a = frontAdapt(c), bounty = frontBounty(c);
  return (bounty ? `<div class="frontRig">BOUNTY · ${bounty.text} to earn ${itemInfo(bounty.prize).name} on a win.</div>` : '') + (a ? `<div class="frontAlert">COUNTERMEASURES · ${a} −${frontResist()}%<br>Switch weapon families against mobile units.</div>` : '') +
    (c.diff === 5 && !c.front && CO.done >= 10 ? '<div class="frontAlert">EXTRA PATROL · EXPECT INTERCEPTION</div>' : '');
}
function frontLabels(c) {
  const f = CO.front, tier = c?.front === 'weekly' ? 'WEEKLY' : 'SECTOR ' + (f.clears + 1);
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
  frontDesk.returnTo = document.activeElement;
  frontDesk.tab = CO.active?.front || f.focus; frontDesk.target = CO.active?.target ?? -1;
  frontDesk.pending = ''; $('frontUI').classList.remove('hid'); frontDraw(); $('frontExit').focus(); sfx.play('ui');
}
function frontClose() {
  $('frontUI').classList.add('hid'); CO.dirty = true; renderHangarContract(); saveCO();
  if (mode === 'hangar') refreshUI();
  frontDesk.returnTo?.focus({ preventScroll: true });
}
/* Deterministic contours on the tactical display. Contour spacing and the three
   approach routes stay put when returning to this operation after a sortie. */
function frontMap(p) {
  const cv = $('frontChart'), g = cv.getContext('2d'), R = mulberry(p.r.seed), w = cv.width, h = cv.height;
  g.fillStyle = '#09151b'; g.fillRect(0, 0, w, h);
  for (let k = 0; k < 12; k++) {
    const x = R() * w, y = R() * h, a = R() * 6, b = R() * 7;
    for (let j = 1; j <= 14; j++) {
      g.beginPath();
      for (let i = 0; i <= 90; i++) {
        const t = TAU * i / 90, r = j * 11 * (1 + .17 * Math.cos(t * 3 + a) + .08 * Math.sin(t * 5 + b + j * .09));
        g.lineTo(x + r * Math.cos(t) * 1.35, y + r * Math.sin(t));
      }
      g.strokeStyle = j % 4 ? '#549ab328' : '#7cd1e343'; g.stroke();
    }
  }
  g.strokeStyle = '#7fe7ff15'; g.beginPath();
  for (let i = 0; i < w; i += 45) { g.moveTo(i, 0); g.lineTo(i, h); g.moveTo(0, i); g.lineTo(w, i); }
  g.stroke();
  for (let i = 0; i < 3; i++) {
    g.beginPath(); g.moveTo(w * .26, h * (.18 + i * .32)); g.lineTo(w * .45, h * (.18 + i * .32)); g.lineTo(w * .62, h / 2); g.lineTo(w * .75, h / 2);
    g.strokeStyle = p.r.path.includes(i) ? '#99ff78' : p.r.path.length === 2 ? '#ff6236' : '#ffb21a'; g.lineWidth = 2;
    g.setLineDash(p.r.path.includes(i) ? [] : [7, 6]); g.stroke();
  }
}
function frontOperations(mode) {
  const p = frontPlan(mode), f = CO.front, { r } = p, week = mode === 'weekly', a = FRONT.aces[p.ace];
  if (!frontOpen(r, frontDesk.target)) frontDesk.target = [0, 1, 2, 3].find(i => frontOpen(r, i));
  const j = frontDesk.target, n = p.nodes[j], c = frontContract(mode, j), site = FRONT.sites[n.site];
  const active = CO.active?.front === mode && CO.active.target === j, held = p.held.map(i => FRONT.sites[i].gain);
  const node = (q, i) => {
    const s = FRONT.sites[q.site], done = r.path.includes(i), open = frontOpen(r, i);
    return `<button class="ftNode${j === i ? ' sel' : done ? ' held' : ''}" style="top:${i === 3 ? 50 : 18 + i * 32}%" data-site="${i}" ${open ? '' : 'disabled'}>
      <small>${i === 3 ? 'COMMAND' : '0' + (i + 1)} · ${done ? 'CAPTURED' : open ? BIOMES[q.biome].name : s ? 'REINFORCING' : 'LOCKED'}</small>
      <strong>${s ? s.name : a[0]}</strong><span>${s ? s.asset : a[2]}</span></button>`;
  };
  const old = week && f.week !== frontWeek(), locked = r.path.length || CO.active?.front === mode;
  const canEase = !week && r.losses > 0 && CO.active?.front !== mode;
  return `<div class="ftLayout">
    <div class="ftMain">
      <div class="ftHead"><div><small>${week ? 'WEEKLY · ' + new Date((f.week * 7 - 3) * 86400000).toISOString().slice(0,10) : 'SECTOR ' + String(f.clears + 1).padStart(2,'0')} / ${FAC[p.emp].short} ▸ ${FAC[p.foe].short}</small>
      <h3>${p.op}</h3></div><div class="ftLevel">${week ? '' : `<button data-step="-1" aria-label="Lower tier" ${(locked && !canEase) || p.tier === 1 ? 'disabled' : ''}>−</button>`} TIER ${p.tier} ${week ? '' : `<button data-step="1" aria-label="Raise tier" ${locked || p.tier >= frontCeiling(f.clears) ? 'disabled' : ''}>+</button>`}</div></div>
      <p>${r.path.length < 2 ? 'Capture two sites. Their bonuses carry into the next fights. The third site backs the commander.' : 'Two sites secured. The remaining site is reinforcing the commander. Defeat the ace to finish the operation.'}</p>
      <div class="ftMap"><canvas id="frontChart" width="990" height="540"></canvas>${p.nodes.map(node).join('')}</div>
      <div class="ftRow"><strong>${r.path.length}/2 SITES</strong> <span>★ ${r.medals}/9</span> <span>${Math.max(0,r.score - r.losses * 500)} PTS</span><span>${stClock(r.seconds)}</span></div>
      <p class="ftGains">${held.length ? 'IN PLAY · ' + held.join(' · ') : 'Your progress saves after each drop. A loss costs 500 points. Captured sites stay yours.'}</p>
      <p>${week ? (old ? 'Finish this run to open the current week.' : 'A new operation every Monday UTC. First clear earns 6 extra merit. Replay for a better score.') + ' Best this week · ' + f.high + (f.weekTime ? ' / fastest ' + stClock(f.weekTime) : '') : canEase && p.tier > 1 ? 'You can lower the tier after a loss and keep your sites. The next sector lets you raise it again.' : p.tier === 12 ? 'Maximum threat. New sectors keep opening with different routes and combat conditions.' : 'Each victory opens a new sector. Threat rises to tier 12. Choose your tier before the first drop.'}</p>
    </div>
    <div class="ftSide">
      <small>${site ? site.name.toUpperCase() : 'COMMANDER'} / ${BIOMES[n.biome].name} · ${TOD[todKey(c.biome,c.mood,c.tod)].name}</small>
      <h3>${c.title}</h3><p>${c.objective}</p>
      ${p.laws.map(i => `<div class="ftLaw"><b>${FRONT.laws[i][0]}</b> · ${FRONT.laws[i][1]}</div>`).join('')}
      ${site ? `<p class="ftGains">TAKE · ${site.gain}<br>LEAVE · ${site.asset} in the final fight</p><p>${site.hint}</p>` : `<p class="ftGains">${f.ace[p.ace] ? 'REMATCH · Best ' + f.best[p.ace] + ' pts' : 'PRIZE · ' + a[0] + ' livery'} + 4 merit</p>`}
      ${frontIntel(c)}
      <div class="ftRow"><b>${fmt(c.pay)}</b><span>${c.salv}% SALVAGE</span></div>
      <small>OPTIONAL · +1 MERIT PER STAR</small>
      ${[[player.stats.cls === n.role,'Fly ' + n.role.toLowerCase() + ' class'],[!r.classes.includes(player.stats.cls),'New class this operation'],[false,'Finish with 65% armour']].map(([on,l]) => `<div class="ftStar ${on ? 'lit' : ''}">★ ${l}</div>`).join('')}
      <div class="ftRow"><span>${player.stats.cls} · ${player.stats.tons.toFixed(0)} T</span><span>${f.rig >= 0 ? '[Q] ' + FRONT.rigs[f.rig][0] : 'NO RIG'}</span></div>
      ${CO.active && !active ? `<p class="ftWarn">Replaces ${sdEsc(CO.active.site)}${CO.active.front || CO.active.story ? '. Progress saved.' : ' with the usual standing penalty.'}</p>` : ''}
      <button id="frontSign" class="ftGo">${active ? 'RETURN TO BAY' : CO.active && frontDesk.pending !== 'sign' ? 'REPLACE JOB…' : 'SIGN & FIT OUT ▶'}</button>
      ${active ? '<button id="frontStandDown">STAND DOWN · KEEP PROGRESS</button>' : ''}
    </div></div>`;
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
    <div class="ftRow"><span>${f.clears} SECTORS CLEARED</span><span>${f.weeks} WEEKLY VICTORIES</span><span>WEEKLY BEST · ${f.record}</span></div>`;
}
function frontDraw() {
  const f = CO.front, t = frontDesk.tab, win = $('frontWin');
  const prev = win.querySelector('section'), scroll = prev?.dataset.page === t ? prev.scrollTop : 0;
  win.innerHTML = `<header><b>◆ FRONTIER</b><span>${fmt(CO.cb)} · ${f.marks} MERIT</span><button id="frontExit" aria-label="Close Frontier">ESC ✕</button></header>
    <nav>${[['tour','CAMPAIGN'],['weekly','WEEKLY'],['rigs','WORKSHOP'],['arms','ARSENAL'],['aces','ACE FILES']].map(([k,l]) => `<button data-tab="${k}" class="${t === k ? 'on' : ''}">${l}</button>`).join('')}</nav>
    <section data-page="${t}">${t === 'rigs' ? frontWorkshop() : t === 'aces' ? frontBook() : t === 'arms' ? frontArsenal() : frontOperations(t)}</section>
    <footer><strong>DAILY ORDER</strong> ${frontDay() <= f.daily ? '✓ COMPLETE' : 'WIN · ' + frontOrder(frontDay()) + ' CLASS · +3 MERIT + ¢35,000'} <span>00:00 UTC</span></footer>`;
  win.querySelector('section').scrollTop = scroll;
  if ($('frontChart')) frontMap(frontPlan(t));
  win.querySelectorAll('[data-ace]').forEach(cv => drawFace(cv, mkChar(813 + +cv.dataset.ace, 'ACE')));
}
function frontClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const f = CO.front, t = frontDesk.tab, d = b.dataset, k = +d.rig, pending = frontDesk.pending;
  frontDesk.pending = ''; sfx.play('ui');
  if (b.id === 'frontExit') return frontClose();
  if (d.tab) {
    frontDesk.tab = d.tab; frontDesk.target = CO.active?.front === d.tab ? CO.active.target : -1;
    if (d.tab === 'weekly' || d.tab === 'tour') f.focus = d.tab;
  } else if (d.site) frontDesk.target = +d.site;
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
