/* ============ MUSIC: GENERATIVE SCORE — A THEME AND AMBIENCE ON THE COMMAND DECK, A SMALL RADIO IN THE BAY AND A JUKEBOX IN THE BAR, SEVEN SCORES FOR THE FIELD (PATROL AND COMBAT), A JINGLE FOR A CONTRACT WON ============ */
/* everything is synthesised and composed at run time from a seed; nothing is sampled or quoted */
function makeScore(ac, dest, seed) {
  const R = mulberry(seed), rr = (a, b) => a + R() * (b - a), rp = a => a[(R() * a.length) | 0], hz = m => 440 * 2 ** ((m - 69) / 12), SR = ac.sampleRate;
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const filt = (type, f, q, to, db) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; if (db) b.gain.value = db; if (to) b.connect(to); return b; };
  /* Small banks of partials, shared by every note. Leave space above the melody for the pick,
     bow and percussion. The higher harmonics of a raw saw used to fill that space all the time. */
  const waves = {};
  for (const [k, amps] of Object.entries({
    air: [1, .21, .12, .07, .035], felt: [1, .32, .07, .02, .04, .01, .012],
    reed: [1, .18, .42, .14, .23, .08, .11, .04, .03],
    wire: [1, .6, .25, .08, -.1, -.14, -.12, -.06, .05, .06, .04, .01],
    strings: [1, .55, .33, .32, .17, .1, .07, .1, .08, .05, .045, .02, .02],
    horn: [1, .82, .66, .37, .23, .13, .1, .08, .05, .035, .02],
    bass: [1, .42, .18, .09, .04, .02]
  })) waves[k] = ac.createPeriodicWave(new Float32Array(amps.length + 1), Float32Array.of(0, ...amps));
  const osc = (type, f, t0, t1, to, det) => { const o = ac.createOscillator(); if (waves[type]) o.setPeriodicWave(waves[type]); else o.type = type; o.frequency.value = f; if (det) o.detune.value = det; o.connect(to); o.start(t0); if (t1) o.stop(t1); return o; };
  const shaper = (k, asym = 0) => { const w = ac.createWaveShaper(), c = new Float32Array(1024), o = Math.tanh(k * asym); for (let i = 0; i < 1024; i++) c[i] = Math.tanh(k * (i / 511.5 - 1 + asym)) - o; w.curve = c; w.oversample = '2x'; return w; };
  const nbuf = ac.createBuffer(1, SR * 2, SR); { const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; }
  const noise = (t0, t1, to) => { const s = ac.createBufferSource(); s.buffer = nbuf; s.loop = true; s.connect(to); s.start(t0, R() * 1.5); if (t1) s.stop(t1); return s; };
  const verb = (len, tau, dampK) => { const n = SR * len | 0, b = ac.createBuffer(2, n, SR); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / SR, k = Math.min(.96, dampK * t / len); lp = lp * k + (R() * 2 - 1) * (1 - k); d[i] = lp * Math.exp(-t / tau) * Math.min(1, i / 300); } } const cv = ac.createConvolver(); cv.buffer = b; return cv; };
  const hit = (to, t, v, d) => { const g = gain(0, to); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.002, d * .1)); g.gain.exponentialRampToValueAtTime(.0004, t + d); g.gain.linearRampToValueAtTime(0, t + d + .008); return g; };

  /* ---------- command deck: slow minor pads over a D pedal, glassy notes, a distant pulse ---------- */
  const amb = (() => {
    const out = gain(0, dest), rev = verb(5.5, 1.5, 1.7), dry = gain(.5, out), send = gain(.9, rev); rev.connect(gain(.6, out));
    const padF = filt('lowpass', 900, .7); padF.connect(dry); padF.connect(send);
    const bells = gain(1), dl = ac.createDelay(1.5), fb = gain(.42); dl.delayTime.value = .61; bells.connect(gain(.55, dry)); bells.connect(send); bells.connect(dl); dl.connect(filt('lowpass', 1900, .5, fb)); fb.connect(dl); dl.connect(gain(.5, send)); dl.connect(gain(.3, dry));
    const dr = gain(.07, dry); dr.connect(gain(.35, send)); osc('sine', hz(38), 0, 0, dr); osc('sine', hz(50), 0, 0, gain(.55, dr)); osc('sine', hz(45), 0, 0, gain(.3, dr)); osc('sawtooth', hz(38), 0, 0, filt('lowpass', 170, .7, gain(.4, dr)), 4); osc('sine', .06, 0, 0, gain(.025, dr.gain));
    const CH = { Dm: [50, 57, 60, 64, 65], Bb: [46, 53, 57, 60, 62], Gm: [43, 50, 53, 58, 60], Am: [45, 52, 55, 60, 62], F: [41, 48, 52, 55, 57], C: [48, 52, 55, 57, 62] }, NEXT_ = { Dm: ['Bb', 'Gm', 'F', 'Am'], Bb: ['Gm', 'F', 'Dm', 'C'], Gm: ['Dm', 'Am', 'Bb'], Am: ['Dm', 'F', 'Bb'], F: ['C', 'Dm', 'Bb'], C: ['Dm', 'Am'] }, SC = [62, 65, 67, 69, 72, 74, 76, 77, 79, 81, 84];
    let cur = 'Dm', tc = 0, tb = 0, tp = 0, li = 4;
    const pad = (t, ns, d) => { const g = gain(0, padF), end = t + d + 8; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.066, t + 5); g.gain.setValueAtTime(.066, t + d); g.gain.linearRampToValueAtTime(0, t + d + 7.5); for (const m of ns) { osc('air', hz(m), t, end, g, -8); osc('air', hz(m), t, end, g, 8); } const sh = gain(0, send); sh.gain.setValueAtTime(0, t); sh.gain.linearRampToValueAtTime(.022, t + 6); sh.gain.setValueAtTime(.022, t + d); sh.gain.linearRampToValueAtTime(0, t + d + 6); osc('triangle', hz(rp(ns) + 24), t, end, sh); padF.frequency.setTargetAtTime(rr(620, 1500), t, 5); };
    const bell = (t, m, v) => { const f = hz(m), p = ac.createStereoPanner(); p.pan.value = rr(-.7, .7); p.connect(bells); const g = gain(0, p); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.setTargetAtTime(0, t + .012, rr(.8, 1.4)); osc('sine', f, t, t + 8, g); const g2 = gain(0, p); g2.gain.setValueAtTime(v * .28, t); g2.gain.setTargetAtTime(0, t, .2); osc('sine', f * 2.756, t, t + 1.6, g2); const g3 = gain(0, p); g3.gain.setValueAtTime(v * .2, t); g3.gain.setTargetAtTime(0, t, .5); osc('sine', f * 2, t, t + 3.5, g3); };
    return {
      out, start(t) { tc = t; tb = t + 4; tp = t + 11; },
      shift(d) { tc += d; tb += d; tp += d; }, next: () => Math.min(tc, tb, tp),
      tick(until) {
        while (tc < until) { const d = rr(13, 20); pad(tc, CH[cur], d); tc += d; cur = rp(NEXT_[cur]); }
        while (tb < until) { const pc = CH[cur].map(m => m % 12), ok = SC.map((m, i) => pc.includes(m % 12) || m % 12 === 2 || m % 12 === 9 ? i : -1).filter(i => i >= 0), n = R() < .42 ? 2 + (R() * 3 | 0) : 1; let t = tb; for (let i = 0; i < n; i++) { const near = ok.filter(x => Math.abs(x - li) <= 3 && x !== li); li = rp(near.length ? near : ok); bell(t, SC[li], rr(.085, .14) * (1 - i * .12)); t += rr(.3, .62); } tb = t + rr(2.2, 6.5); }
        while (tp < until) { const g = hit(dry, tp, .2, 3.2); g.connect(send); const o = osc('sine', 62, tp, tp + 3.4, g); o.frequency.setValueAtTime(62, tp); o.frequency.exponentialRampToValueAtTime(39, tp + 1.3); tp += rr(17, 32); }
      },
    };
  })();

  /* ---------- mech bay and bar: a rock band nobody has heard of — through the small set on the control desk, or at full width from the jukebox ---------- */
  const radio = (() => {
    const out = gain(0, dest), pan = ac.createStereoPanner(), dist = gain(1, pan), hall = verb(2.8, .75, 1.2); pan.connect(out); dist.connect(hall); hall.connect(gain(.28, out));
    /* The speaker in the bay has a small cabinet and a midrange lift. The jukebox gets the full band. */
    const set = gain(.5, dist), post = filt('lowpass', 4900, .5, set), pk = filt('peaking', 1100, .9, post, 2.5);
    const mix = gain(1.35, filt('highpass', 180, .7, pk)), juke = gain(0, dist);
    mix.connect(filt('lowshelf', 150, 0, filt('lowpass', 8200, .5, juke), -3));
    /* the band */
    const drums = gain(.95, mix), bassB = gain(.55, mix), gPre = gain(1), gOut = gain(.2, mix), lPre = gain(1), lOut = gain(.2, mix), lDl = ac.createDelay(1), orgB = gain(.05, mix);
    { const s = shaper(3.4), a = filt('lowpass', 3400, .7), b = filt('highpass', 140, .7, gOut); gPre.connect(s); s.connect(a); a.connect(b); }
    { const s = shaper(3.9), a = filt('peaking', 1500, 1.2, null, 2), b = filt('lowpass', 4200, .7, lOut), f = gain(.28); lPre.connect(s); s.connect(a); a.connect(b); lDl.delayTime.value = .31; b.connect(lDl); lDl.connect(f); f.connect(lDl); lDl.connect(gain(.3, lOut)); }
    const kick = (t, v) => { const o = osc('sine', 230, t, t + .3, hit(drums, t, v * 1.1, .24)); o.frequency.setValueAtTime(230, t); o.frequency.exponentialRampToValueAtTime(52, t + .09); noise(t, t + .03, filt('highpass', 1500, .7, hit(drums, t, v * .35, .02))); };
    const snare = (t, v) => { noise(t, t + .22, filt('bandpass', 2000, .7, hit(drums, t, v * .85, .17))); osc('triangle', 205, t, t + .14, hit(drums, t, v * .45, .1)); };
    const hat = (t, v, open) => noise(t, t + (open ? .3 : .06), filt('bandpass', 3800, 1.1, hit(drums, t, v * .32, open ? .26 : .04)));
    const crash = (t, v) => noise(t, t + 1.6, filt('bandpass', 3100, .4, hit(drums, t, v * .5, 1.5)));
    const tom = (t, f, v) => { const o = osc('sine', f, t, t + .3, hit(drums, t, v, .24)); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .6, t + .2); };
    const bass = (t, m, d, v) => { const g = gain(0, bassB), f = filt('lowpass', 1300, 1, g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.setTargetAtTime(v * .7, t + .006, .08); g.gain.setTargetAtTime(0, t + d, .02); f.frequency.setValueAtTime(1500, t); f.frequency.setTargetAtTime(600, t, .09); osc('bass', hz(m), t, t + d + .15, f); osc('wire', hz(m + 12), t, t + d + .15, gain(.23, f)); };
    const gtr = (t, ms, d, v, mute) => { const g = gain(0, gPre), f = filt('lowpass', mute ? 850 : 5200, .7, g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .3, t + .004); if (mute) g.gain.setTargetAtTime(0, t + .01, .045); else { g.gain.setTargetAtTime(v * .22, t + .004, .12); g.gain.setTargetAtTime(0, t + d, .025); } for (const m of ms) for (const det of [-6, 6]) osc('wire', hz(m), t, t + (mute ? .3 : d + .2), f, det); };
    const lead = (t, m, d, v, bend, vib) => {
      const g = gain(0, lPre), f = hz(m), end = t + d + .12, os = [osc('wire', f, t, end, g), osc('reed', f, t, end, gain(.2, g), 4)]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .3, t + .01); g.gain.setTargetAtTime(v * .24, t + .01, .2); g.gain.setTargetAtTime(0, t + d, .03);
      for (const o of os) if (bend) { o.frequency.setValueAtTime(hz(m - 2), t); o.frequency.exponentialRampToValueAtTime(f, t + Math.min(.14, d * .5)); }
      if (vib && d > .3) { const vg = gain(0); vg.gain.setValueAtTime(0, t + .16); vg.gain.linearRampToValueAtTime(f * .012, t + .4); osc('sine', 5.6, t, end, vg); for (const o of os) vg.connect(o.frequency); }
    };
    const organ = (t, ms, d) => { const g = gain(0, orgB), tr = gain(1, g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .03); g.gain.setTargetAtTime(0, t + d, .04); osc('sine', 6.1, t, t + d + .3, gain(.22, tr.gain)); for (const m of ms) { osc('sine', hz(m), t, t + d + .3, tr); osc('sine', hz(m) * 2, t, t + d + .3, gain(.5, tr)); osc('sine', hz(m) * 3, t, t + d + .3, gain(.3, tr)); } };

    /* the songwriter */
    const PA = [[0, 0, 10, 5], [0, 3, 5, 0], [0, 10, 5, 0], [0, 0, 5, 5], [0, 0, 0, 0], [0, 5, 10, 0], [0, 0, 3, 5]], PB = [[5, 0, 5, 7], [8, 10, 0, 0], [5, 10, 0, 0], [0, 7, 10, 5], [3, 10, 5, 0], [5, 5, 0, 7], [8, 3, 10, 0]];
    const GA = ['m.m.X.m.m.m.X.m.', 'X.m.m.X.m.m.X.m.', 'm.m.m.m.X...X.m.', 'X...m.m.X...m.m.', 'X..X..X.m.m.X...'], GB = ['X.......X...X...', 'X...X.x.X...X.x.', 'X.x.X.x.X.x.X.x.', 'X..X..X...X.X...', 'X.....X.X.....x.'];
    const KK = ['x.....x.x.......', 'x.......x.x.....', 'x...x...x...x...', 'x.....x.x.x.....', 'x..x....x.....x.', 'x.x.....x..x....'], RT = [[0, 2, 4, 6, 8, 10, 12, 14], [0, 3, 6, 8, 11, 14], [0, 2, 4, 8, 10, 12], [0, 4, 6, 8, 12, 14], [0, 2, 6, 8, 10, 14]];
    const CELL = [[[0, 2], [2, 2], [4, 6], [12, 2], [14, 2], [16, 10]], [[2, 2], [4, 2], [6, 2], [8, 8], [18, 2], [20, 2], [22, 2], [24, 6]], [[0, 6], [6, 2], [8, 4], [12, 4], [16, 12]], [[0, 2], [2, 2], [4, 2], [6, 2], [8, 2], [10, 2], [12, 4], [16, 8], [26, 2], [28, 4]], [[4, 4], [8, 2], [10, 2], [12, 4], [16, 2], [18, 2], [20, 10]], [[0, 3], [3, 3], [6, 2], [8, 8], [16, 3], [19, 3], [22, 2], [24, 6]]];
    const RUNS = [[[0, 1], [1, 1], [2, 1], [3, 1], [4, 4], [8, 1], [9, 1], [10, 1], [11, 1], [12, 4], [16, 12]], [[0, 2], [2, 1], [3, 1], [4, 2], [6, 2], [8, 6], [16, 2], [18, 1], [19, 1], [20, 2], [22, 2], [24, 8]]], FILL = [[[20, 2], [22, 2], [24, 6]], [[18, 2], [20, 2], [22, 2], [24, 8]], [[24, 2], [26, 2], [28, 4]]];
    const even = p => p.every(e => !((Array.isArray(e) ? e[0] : e) & 1)), evenS = s => [...s].every((c, i) => c === '.' || !(i & 1));
    function newSong(t0) {
      const sw = R() < .3, bpm = sw ? rr(100, 122) : rr(108, 134), key = rp([40, 45, 43, 38, 47, 42, 41]), ok = L => sw ? L.filter(p => typeof p === 'string' ? evenS(p) : even(p)) : L;
      const S = { t0, sd: 15 / bpm, sw, key, bpm, step: 0, ga: rp(ok(GA)), gb: rp(ok(GB)), ka: rp(ok(KK)), kb: rp(ok(KK)), riff: null, sec: [] }, A = rp(PA), B = rp(PB), scale = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24].map(d => key + 24 + d);
      if (R() < .55) { const T = rp(ok(RT)), ped = R() < .5; let d = 0; S.riff = T.map((s, i) => { d = i === 0 ? 0 : ped ? (i & 1 ? rp([3, 5, 7, 10]) : 0) : clamp(d + rp([-5, -2, 3, 5, -3, 2]), -5, 12); if (!ped && ![-5, -2, 0, 3, 5, 7, 10, 12].includes(d)) d = 0; return [s, (T[i + 1] ?? 16) - s, d]; }); }
      const tones = off => { const r = (key + off) % 12, c = scale.map((m, i) => [r, (r + 7) % 12, (r + 4) % 12].includes(m % 12) ? i : -1).filter(i => i >= 0); return c.length ? c : [0, 5, 10]; };
      const walk = c => c.map(() => rp([-2, -1, -1, 1, 1, 1, 2, 0]));
      let bar = 0; for (const [n, len, pr] of [['intro', 4, A], ['A', 8, A], ['B', 8, B], ['A', 8, A], ['solo', 8, R() < .5 ? A : B], ['B', 8, B], ['out', 2, [0, 0]]]) {
        const sec = { n, bar, len, pr, lead: [] }, hi = n === 'solo', cells = ok(hi ? [...CELL, ...RUNS] : CELL); let i = hi ? 6 : 4;
        const put = (ph, c, w) => c.forEach(([s, d], k) => { const off = pr[(ph * 2 + (s >> 4)) % pr.length]; i = clamp(i + w[k], hi ? 3 : 0, hi ? 10 : 8); if (d >= 4 || k === c.length - 1) { const T = tones(off); i = T.reduce((b, x) => Math.abs(x - i) < Math.abs(b - i) ? x : b, T[0]); } sec.lead.push({ s: ph * 32 + s, d, m: scale[i], bend: d >= 3 && R() < .4, vib: d >= 4 }); });
        if (n === 'B' || n === 'solo') { const c1 = rp(cells), w1 = walk(c1), c2 = rp(cells), w2 = walk(c2); for (let ph = 0; ph < 4; ph++) { if (ph === 2) i = clamp(i + 2, 0, 10); ph & 1 ? put(ph, c2, ph === 3 || hi ? walk(c2) : w2) : put(ph, c1, hi && ph ? walk(c1) : w1); } }
        else if (n === 'A') for (const ph of [1, 3]) { const c = rp(FILL); put(ph, c, walk(c)); }
        else if (n === 'out') sec.lead.push({ s: 16, d: 14, m: key + 36, bend: true, vib: true });
        S.sec.push(sec); bar += len;
      }
      S.bars = bar; return S;
    }
    function play(S, n, t) {
      const bar = n >> 4, s = n & 15, sec = S.sec.find(x => bar >= x.bar && bar < x.bar + x.len); if (!sec) return;
      const b = bar - sec.bar, off = sec.pr[b % sec.pr.length], root = S.key + (off >= 8 ? off - 12 : off), nm = sec.n, last = b === sec.len - 1, sd = S.sd, hu = () => (R() - .5) * .009, vv = () => .82 + R() * .3, cho = nm === 'B' || nm === 'solo', full = nm !== 'intro' || b >= 2, end = nm === 'out' && b === 1;
      if (end) { if (s === 0) { kick(t, 1); crash(t, 1); gtr(t, [root, root + 7, root + 12], 13 * sd, 1); bass(t, root - 12, 12 * sd, 1); } }
      else {
        if (full) {
          const fill = last && s >= 8 && nm !== 'out';
          if (fill) { if (!S.sw || !(s & 1)) s < 12 ? snare(t + hu(), .55 + s * .035) : tom(t + hu(), s < 14 ? 190 : 140, .9); if (s === 8) kick(t, 1); }
          else { if ((cho ? S.kb : S.ka)[s] === 'x') kick(t + hu(), vv()); if (s === 4 || s === 12) snare(t + hu(), vv()); }
          if (!(s & 1)) hat(t + hu(), (s & 3 ? .5 : .9) * vv(), cho && s === 14); if (s === 0 && b % 4 === 0) crash(t, b ? .55 : 1);
        } else if (!(s & 3)) hat(t, .7);
        const riffy = S.riff && !cho && !(last && s >= 8);
        if (riffy) { for (const r of S.riff) if (r[0] === s) { gtr(t + hu(), [root + r[2], root + r[2] + 12], r[1] * sd * .88, .85); if (full) bass(t, root - 12 + r[2], r[1] * sd * .85, .9); } }
        else {
          const P = cho ? S.gb : S.ga, c = P[s];
          if (c === 'X') { let d = 1; while (s + d < 16 && P[s + d] === '.') d++; gtr(t + hu(), [root, root + 7, root + 12], d * sd * .95, vv()); } else if (c === 'x') gtr(t + hu(), [root, root + 7, root + 12], sd * 1.3, .8); else if (c === 'm') gtr(t + hu(), [root, root + 7], sd, .8, true);
          if (full && !(s & 1) && (cho ? 'x.....x.x...x.x.' : 'x.x.x.x.x.x.x.x.')[s] === 'x') bass(t, root - 12 + (s === 14 && R() < .5 ? 7 : 0), sd * 1.7, s & 3 ? .75 : 1);
        }
        if (cho && s === 0) organ(t, [root + 12, root + 19, root + 24], 15.5 * sd);
      }
      for (const e of sec.lead) if (e.s === b * 16 + s) lead(t, e.m, e.d * sd * .94, .9, e.bend, e.vib);
    }
    let S = null, tN = 0;
    return {
      out, pan, dist, get song() { return S; }, start(t) { tN = t + .4; },
      /* 0: the set on the control desk · 1: the jukebox in the bar, the same band at full width */
      voice(k, t, tau = .3) { set.gain.setTargetAtTime(.5 * (1 - k), t, tau); juke.gain.setTargetAtTime(.56 * k, t, tau); },
      shift(d) { tN += d; if (S) S.t0 += d; }, next: () => S ? S.t0 + S.step * S.sd : tN,
      beat(now) { return S && now >= S.t0 && S.step < S.bars * 16 ? ((now - S.t0) / (S.sd * 4)) % 1 : -1; },
      /* the level never moves on its own: no dropouts, no fades. The only break is the gap between two songs */
      tick(until) {
        for (let guard = 0; guard < 4000; guard++) {
          if (!S) { if (tN > until) break; S = newSong(tN); }
          const t = S.t0 + S.step * S.sd; if (t > until) break;
          if (S.step >= S.bars * 16) { tN = t + rr(1.6, 2.4); S = null; continue; }
          play(S, S.step, t + (S.sw && (S.step & 3) === 2 ? S.sd * .667 : 0)); S.step++;
        }
      },
    };
  })();
  /* ---------- the instrument kit, shared by the mission scores, the deck theme and the jingle. Every voice takes the bus it plays into ---------- */
  const KIT = (() => {
    const env = (to, t, a, v, d, rel) => { const g = gain(0, to); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setTargetAtTime(0, t + a + d, rel); return g; };
    const kick = (B, t, v, f = 150, lo = 44, d = .28) => { const o = osc('sine', f, t, t + d + .05, hit(B, t, v, d)); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(lo, t + .09); };
    const nz = (B, t, v, d, type, f, q = .7) => noise(t, t + d + .03, filt(type, f, q, hit(B, t, v, d)));
    const drum = (B, t, f, v, d = .26) => { const o = osc('sine', f * 1.3, t, t + d + .05, hit(B, t, v, d)); o.frequency.setValueAtTime(f * 1.3, t); o.frequency.exponentialRampToValueAtTime(f * .78, t + d * .8); };
    const snr = (B, t, v, f = 1900, d = .2) => { nz(B, t, v * .8, d, 'bandpass', f, .6); osc('triangle', 190, t, t + .13, hit(B, t, v * .4, .1)); };
    const note = (B, t, m, d, v, type = 'triangle', cut = 2400, a = .006, rel = .06) => { const f = filt('lowpass', cut, .8, env(B, t, a, v, d, rel)); osc(type, hz(m), t, t + a + d + rel * 6 + .05, f); return f; };
    const pluck = (B, t, m, v, type = 'sawtooth', cut = 3000, dec = .2) => { const f = filt('lowpass', cut, .7, hit(B, t, v, dec * 2.4)); f.frequency.setValueAtTime(cut, t); f.frequency.exponentialRampToValueAtTime(Math.max(180, cut * .16), t + dec); osc(type, hz(m), t, t + dec * 2.5, f); };
    const pad = (B, t, ms, d, v, type = 'sawtooth', cut = 1200, a = 1.2) => { const g = gain(0, B), f = filt('lowpass', cut, .6, g), e = t + d + a + .05; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + d); g.gain.linearRampToValueAtTime(0, t + d + a); const timbre = type === 'sawtooth' ? 'strings' : type; for (const m of ms) { osc(timbre, hz(m), t, e, f, -5); osc(timbre, hz(m), t + .018, e, f, 5); } };
    const bell = (B, t, m, v, dec = 1.1) => { const f = hz(m); osc('sine', f, t, t + dec * 3, hit(B, t, v, dec * 3)); osc('sine', f * 2.76, t, t + dec, hit(B, t, v * .3, dec * .8)); osc('sine', f * 5.4, t, t + .3, hit(B, t, v * .1, .22)); };
    const wood = (B, t, m, v, dec = .22) => { const f = hz(m); osc('sine', f, t, t + dec + .05, hit(B, t, v, dec)); osc('sine', f * 4, t, t + .06, hit(B, t, v * .35, .05)); };
    const clank = (B, t, v, f = 520) => { for (const k of [1, 1.47, 2.09, 2.83, 3.9]) osc('sine', f * k, t, t + .5, hit(B, t, v * .15, .1 + .34 / k)); nz(B, t, v * .5, .07, 'highpass', 3200); };
    const voice = (B, t, m, d, v, type = 'sine', cut = 3200, vib = 5.2) => { const f = filt('lowpass', cut, .7, env(B, t, .05, v, d, .1)), o = osc(type, hz(m), t, t + d + .75, f); if (vib && d > .3) { const vg = gain(0); vg.gain.setValueAtTime(0, t + .14); vg.gain.linearRampToValueAtTime(hz(m) * .007, t + .45); osc('sine', vib, t, t + d + .75, vg); vg.connect(o.frequency); } };
    const swell = (B, t, d, v, f, q = 1) => { const g = gain(0, B), b = filt('bandpass', f, q, g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .55); g.gain.linearRampToValueAtTime(0, t + d); b.frequency.setValueAtTime(f, t); b.frequency.linearRampToValueAtTime(f * 1.6, t + d); noise(t, t + d + .05, b); };
    /* Each desk enters a little apart. A short scoop, then a bloom of upper harmonics on the accent. */
    const brass = (B, t, m, d, v, cut = 1900, a = .035) => {
      const f = filt('lowpass', cut, .45, env(B, t, a, v, Math.max(.02, d - a), .075)), e = t + d + .6;
      f.frequency.setValueAtTime(cut * .32, t); f.frequency.linearRampToValueAtTime(cut, t + a * 1.7); f.frequency.setTargetAtTime(cut * .65, t + a * 1.7, .22);
      for (const det of [-5, 6]) {
        const x = t + (det < 0 ? 0 : .013), o = osc('horn', hz(m), x, e, f);
        o.detune.setValueAtTime(det - 22, x); o.detune.setTargetAtTime(det, x, a * .48);
      }
    };
    /* A soft electric piano. The tine rings briefly above the much longer body of the note. */
    const keys = (B, t, m, v, d = 1.4) => {
      const f = hz(m);
      osc('felt', f, t, t + d * 2, hit(B, t, v, d * 2));
      osc('sine', f * 3.008, t, t + .46, hit(B, t, v * .23, .44));
    };
    /* shaker, a low impact, a cymbal */
    const shk = (B, t, v, d = .07, f = 6200) => { const g = gain(0, B); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .35); g.gain.exponentialRampToValueAtTime(.0008, t + d); noise(t, t + d + .03, filt('bandpass', f, 1.2, g)); };
    const boom = (B, t, v, d = 1.4) => { const o = osc('sine', 78, t, t + d + .1, hit(B, t, v, d)); o.frequency.setValueAtTime(78, t); o.frequency.exponentialRampToValueAtTime(31, t + .5); noise(t, t + .5, filt('lowpass', 240, .7, hit(B, t, v * .8, .4))); };
    const crash = (B, t, v, d = 1.5) => { noise(t, t + d + .05, filt('highpass', 4200, .5, hit(B, t, v, d))); noise(t, t + d * .5 + .05, filt('bandpass', 2700, .6, hit(B, t, v * .5, d * .45))); };
    /* Plucked steel. The pick and pickup positions leave gaps in the spectrum. Stiffness
       sharpens the upper partials slightly and they die away first. Cache one body per minor third.
       Use a damped sine recurrence so there is no trigonometry in the sample loop. */
    const strings = {};
    const string = m => {
      if (strings[m]) return strings[m];
      const f = hz(m), n = Math.floor(SR * 3.8), b = ac.createBuffer(1, n, SR), data = b.getChannelData(0);
      for (let h = 1; h <= 22; h++) {
        const freq = f * h * Math.sqrt(1 + .000065 * h * h);
        if (freq > Math.min(10000, SR * .36)) break;
        const w = 2 * Math.PI * freq / SR, decay = (1.04 + freq / 1750 + h * h * .018) / SR;
        const r = Math.exp(-decay), c = 2 * r * Math.cos(w), end = Math.min(n, Math.ceil(8 / decay));
        let x = 0, y = -.43 * Math.sin(h * .59) * Math.sin(h * .37) * Math.sin(w) / h ** 1.15;
        for (let i = 0; i < end; i++) { const z = c * x - r * r * y; data[i] += z; y = x; x = z; }
      }
      for (let i = 0; i < n; i++) data[i] *= Math.min(1, i / (SR * .004), (n - i) / (SR * .15));
      return strings[m] = b;
    };
    const twang = (B, t, m, v, { d = 2.2, from = 0, sl = .13, cut = 4200, bend = 0 } = {}) => {
      const k = m - m % 3, s = ac.createBufferSource(), g = env(B, t, .003, v, d, .115);
      s.buffer = string(k); s.playbackRate.value = 2 ** ((m - k) / 12);
      s.connect(filt('lowpass', cut, .42, g));
      s.detune.setValueAtTime(from ? from * 100 : 7, t); s.detune.linearRampToValueAtTime(0, t + (from ? sl : .055));
      if (bend) {
        const depth = gain(0, s.detune); depth.gain.setTargetAtTime(bend, t + .32, .18);
        osc('sine', 4.25, t, t + d + .7, depth);
      }
      s.start(t); s.stop(t + d + .7);
    };
    /* one voice carried through a whole phrase, [[midi, steps], ...], sliding from note to note */
    const glide = (B, t, ns, sd, v, type = 'triangle', cut = 2200, port = .05) => {
      const tot = ns.reduce((a, n) => a + n[1], 0) * sd, g = gain(0, B), o = osc(type, hz(ns[0][0]), t, t + tot + 1.2, filt('lowpass', cut, .8, g)), vg = gain(0); let x = t;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .12); g.gain.setTargetAtTime(0, t + tot - .1, .22);
      for (const [m, n] of ns) { if (x === t) o.frequency.setValueAtTime(hz(m), t); else o.frequency.setTargetAtTime(hz(m), x - port, port); x += n * sd; }
      vg.gain.setValueAtTime(0, t + .25); vg.gain.linearRampToValueAtTime(hz(ns[0][0]) * .006, t + .8); osc('sine', 4.7, t, t + tot + 1.2, vg); vg.connect(o.frequency);
    };
    return { env, kick, nz, drum, snr, note, pluck, pad, bell, wood, clank, voice, swell, brass, shk, boom, crash, twang, glide, keys };
  })();
  /* ---------- the field: seven scores, one for each theatre. Each is one song in two arrangements, patrol and combat, and hands over between them on the beat ---------- */
  const field = (() => {
    const { kick, nz, drum, snr, note, pluck, pad, bell, wood, clank, voice, swell, brass, boom, crash, keys, twang, shk } = KIT;
    const out = gain(0, dest), mix = gain(.9, out), rev = verb(3.6, 1.05, 1.5), echo = ac.createDelay(2), efb = gain(.36), eIn = gain(1, echo); rev.connect(gain(.55, out)); echo.connect(filt('lowpass', 2600, .5, efb)); efb.connect(echo); echo.connect(gain(.26, rev));
    /* buses: patrol only (D), combat only (H), what both arrangements share (C) — each dry, and with echo (E) — and X for the hand-over itself */
    const bus = (v, wet, ech) => { const g = gain(v, mix); g.connect(gain(wet, rev)); if (ech) g.connect(eIn); return g; };
    const D = bus(1, .22), DE = bus(1, .4, 1), H = bus(0, .18), HE = bus(0, .34, 1), C = bus(1, .2), CE = bus(1, .36, 1), X = bus(1, .3);
    const GH = gain(1), amp = shaper(3.1, .04);
    GH.connect(amp); amp.connect(filt('lowpass', 2150, .6, gain(.34, H)));
    /* A little separation between the dry instrument and its delayed answer. */
    const pan = ac.createStereoPanner(); pan.pan.value = .43; echo.connect(pan); pan.connect(gain(.38, mix));
    /* scale degree to pitch; and a line: rhythm cells strung along the grid, the pitch a random walk that comes home on long notes */
    const dg = (S, i) => { const n = S.sc.length; return S.key + 12 * Math.floor(i / n) + S.sc[((i % n) + n) % n]; };
    const line = (steps, cells, lo, hi, home, start) => { const L = []; let s = 0, i = start; while (s < steps) { const c = rp(cells); for (const [o, d] of c[1]) { if (s + o >= steps) break; i = clamp(i + rp([-2, -1, -1, 1, 1, 2, 0]), lo, hi); if (d >= 4) i = home.reduce((b, x) => Math.abs(x - i) < Math.abs(b - i) ? x : b, home[0]); L.push([s + o, d, i]); } s += c[0]; } return L; };
    const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));

    /* in every play(): the patrol arrangement is always written out; the combat one only while `hot`. hg trims the combat buses, dk is how much of the patrol stays under them */
    const TR = [
      { /* desert — DUST DEVILS: a maqsum on frame drums, a drone, a plucked lead in the Phrygian dominant. Combat: the same line on a reed over a gallop */
        bpm: 96, spb: 16, sub: 4, g: .94, hg: 1.14, key: 50, sc: [0, 1, 4, 5, 7, 8, 10], echo: 3,
        make(S) { const cells = [[8, [[0, 2], [2, 1], [3, 1], [4, 4]]], [8, [[0, 3], [3, 3], [6, 2]]], [8, [[0, 1], [1, 1], [2, 2], [4, 2], [6, 2]]], [16, [[0, 6], [6, 2], [8, 8]]], [8, [[2, 2], [4, 4]]]], home = [0, 4, 7, 11, 14]; S.a = line(32, cells, 0, 11, home, 7); S.b = line(32, cells, 3, 14, home, 9); S.tk = rp(['..t...t.....t.t.', '..t.t.t.....t...', '..t...t...t.t.t.']); },
        play(S, bar, s, t, hot) {
          const ph = bar % 8, sd = S.sd, L = ph < 4 ? S.a : S.b, at = (bar & 1) * 16 + s, sing = (ph !== 3 && ph !== 7) || s < 8;
          if (s === 0 && !(bar & 1)) pad(C, t, [S.key - 24, S.key - 12, S.key - 5], sd * 30, .05, 'strings', 420, 1.6);
          if (s === 0 || s === 10) drum(D, t, 84, s ? .15 : .25, .4);
          if (S.tk[s] === 't') shk(D, t + .016, .072, .11, 3800);
          if (s === 0 || s === 6) twang(D, t, S.key - 12 + (s ? 7 : 0), .63, { d: sd * 8, cut: 1300 });
          if (sing) for (const [pos, len, deg] of L) if (pos === at && (len >= 3 || !(s & 3))) {
            twang(DE, t + .018, dg(S, deg), .76, { d: (len + 2) * sd, from: len > 3 ? -1 : 0, bend: 9, cut: 2800 });
          }
          if (hot) {
            nz(H, t, s & 1 ? .05 : s & 3 ? .09 : .14, .035, 'bandpass', 5400); if (S.tk[s] === 't') drum(H, t, 330, .12, .06);
            if (s === 0 || s === 3 || s === 6 || s === 10 || s === 12) note(H, t, S.key - 24 + (s === 10 ? 1 : s === 12 ? 7 : 0), sd * 1.6, .14, 'strings', 620, .005, .04);
            if (s === 0 || s === 6 || s === 10) kick(H, t, .42, 130, 48, .22); if (s === 4 || s === 12) snr(H, t, .32, 1600, .19); if (s >= 14) drum(H, t, 250, .18, .08);
            if (s === 0 && !(bar & 1)) pad(H, t, [S.key, S.key + 7, S.key + 12], sd * 6, .06, 'strings', 1100, .05); if (s === 8 && (ph === 3 || ph === 7)) for (const m of [1, 8, 13]) brass(H, t, S.key + m, sd * 6, .05, 1500);
            if (sing) for (const e of L) if (e[0] === at) { const m = dg(S, e[2]) + 12, d = e[1] * sd; voice(HE, t, m, d * .86, .115, 'reed', 2100, 5.8); note(GH, t, m - 12, d * .8, .05, 'reed', 1500, .008, .05); }
          }
        },
      },
      { /* urban — NEON RAIN: electric piano over a half-time beat. Combat: four on the floor, the arpeggio doubled, stabs, and a lead over the top */
        bpm: 118, spb: 16, sub: 4, g: 1, hg: .98, key: 45, sc: [0, 2, 3, 5, 7, 8, 10], echo: 3,
        make(S) { S.pr = rp([[0, 5, 2, 6], [0, 3, 5, 4], [0, 5, 3, 4], [0, 2, 5, 6]]); S.ap = rp([[0, 2, 4, 7, 4, 2], [0, 4, 7, 4, 9, 7, 4, 2], [7, 4, 2, 0, 2, 4], [0, 2, 4, 2, 7, 4, 9, 4]]); const cells = [[8, [[0, 4], [4, 2], [6, 2]]], [8, [[0, 2], [2, 2], [4, 4]]], [16, [[0, 6], [6, 6], [12, 4]]], [8, [[0, 3], [3, 3], [6, 2]]], [16, [[0, 8], [10, 2], [12, 4]]]]; S.mel = S.pr.map(r => line(32, cells, 4, 13, [r + 7, r + 9, r + 11, r + 14].map(x => x > 13 ? x - 7 : x), r + 7)); },
        play(S, bar, s, t, hot) {
          const ci = (bar >> 1) % 4, r = S.pr[ci], sd = S.sd, root = dg(S, r) - 12, ch = [dg(S, r), dg(S, r + 2), dg(S, r + 4)], ap = dg(S, r + S.ap[(bar * 16 + s) % S.ap.length]) + 12;
          if (s === 0 && !(bar & 1)) pad(C, t, ch.map(m => m + 12), sd * 30, .027, 'air', 1500, .9);
          if (!s || s === 11) note(D, t, root, sd * (s ? 4 : 9), .13, 'bass', 440, .035, .13);
          if (!s) kick(D, t, .25, 96, 46, .32);
          if (s === 8) snr(D, t + .022, .14, 1450, .25);
          if (s === 2 || s === 6 || s === 14) keys(DE, t + .023, ap, .093, .98);
          if (s === 3 || s === 12 && bar & 1) ch.forEach((m, i) => keys(D, t + i * .021, m + 12, .073, 1.31));
          if (hot) {
            if (s === 0 || s === 8) kick(H, t, .5, 150, 46, .26);
            if (s === 4 || s === 12) snr(H, t, .28, 1700, .22);
            if (!(s & 1)) note(H, t, root, sd * 1.5, .17, 'bass', 780, .004, .04);
            if (s === 4 || s === 12) { kick(H, t, .5, 150, 46, .24); nz(H, t, .13, .1, 'bandpass', 1300, 1); nz(H, t + .014, .1, .09, 'bandpass', 1500, 1); } if (s & 1) nz(H, t, .05, .025, 'bandpass', 6400); if ((s & 3) === 2) nz(H, t, .09, .14, 'bandpass', 5600);
            if (s & 1) note(H, t, root + 12, sd * .8, .1, 'strings', 1100, .004, .03); pluck(HE, t, ap + (s & 1 ? 0 : 12), .05, 'strings', 2900, .08);
            if (s === 0 || s === 3 || s === 6 || s === 11) for (const m of ch) pluck(H, t, m + 12, .05, 'strings', 2500, .13);
            for (const e of S.mel[ci]) if (e[0] === (bar & 1) * 16 + s) voice(HE, t, dg(S, e[2]) + 12, e[1] * sd * .9, .09, 'strings', 2600, 5.5);
          }
        },
      },
      { /* forest — TIMBERLINE: six-eight; a harp figure, a wooden flute, drums a long way off. Combat: the drums arrive, and horns take the flute's tune */
        bpm: 84, spb: 12, sub: 6, g: 1, hg: .81, key: 52, sc: [0, 2, 3, 5, 7, 9, 10], echo: 4,
        make(S) { S.pr = rp([[0, 3, 0, 6], [0, 2, 6, 3], [0, 6, 3, 0], [0, 4, 3, 6]]); S.hp = rp([[0, 4, 7, 9, 7, 4], [0, 4, 7, 4, 9, 7], [7, 4, 0, 4, 7, 9]]); S.mel = line(96, [[12, [[0, 6], [6, 6]]], [12, [[0, 6], [6, 2], [8, 4]]], [12, [[0, 4], [4, 2], [6, 6]]], [24, [[0, 12], [12, 6], [18, 6]]]], 5, 14, [7, 9, 11, 14], 9); S.wd = rp(['x..x.xx..x.x', 'x.xx..x..x.x', 'x..x.xx.xx..']); },
        play(S, bar, s, t, hot) {
          const r = S.pr[(bar >> 1) % 4], sd = S.sd, ch = [dg(S, r), dg(S, r + 2), dg(S, r + 4)], ph = bar % 16, at = ((ph + 4) % 8) * 12 + s;
          if (s === 0 && !(bar & 1)) pad(D, t, [ch[0] - 12, ch[2] - 12, ch[1]], sd * 22, .05, 'triangle', 1000, 1.4);
          if (!(s & 1)) {
            const m = dg(S, r + S.hp[s >> 1]);
            if (s !== 4 && s !== 10) twang(CE, t, m, s ? .39 : .53, { cut: 1950, d: sd * 7 });
            else if (hot) pluck(HE, t, m, .11, 'wire', 2500, .25);
          }
          if (s === 0) drum(D, t, 70, .25, .52);
          if (s === 6 && bar & 1) drum(D, t, 96, .11, .31);
          if (ph >= 4 && ph < 12) for (const e of S.mel) if (e[0] === at) voice(DE, t, dg(S, e[2]), e[1] * sd * .85, .088, 'air', 2600, 4.6);
          if (hot) {
            if (S.wd[s] === 'x') drum(H, t, s % 6 ? (s & 1 ? 150 : 118) : 88, s % 6 ? .22 : .34, .2); if (s === 0 || s === 6) kick(H, t, .45, 120, 42, .3); if (s === 3 || s === 9) snr(H, t, .21, 2300, .14);
            if (!(s & 1)) note(H, t, ch[0] - 24, sd * 1.5, .18, 'strings', 520, .005, .04); pluck(H, t, ch[s % 3 === 1 ? 2 : 0] + (s % 3 === 2 ? 12 : 0), .055, 'strings', 1900, .07);
            if (s === 0 && !(bar & 3)) pad(H, t, [ch[0], ch[2], ch[0] + 12], sd * 44, .035, 'strings', 1300, .3);
            for (const e of S.mel) if (e[0] === at) { const m = dg(S, e[2]), d = e[1] * sd * .85; brass(HE, t, m, d, .085, 1700); brass(H, t, m - 12, d, .05, 1100); }
          }
        },
      },
      { /* jungle — CANOPY: marimba in threes over a bar in four, log drums, something calling in the trees. Combat: the marimba keeps going while congas, a kick and low horns close in */
        bpm: 108, spb: 16, sub: 4, g: 1, hg: 1.28, key: 43, sc: [0, 3, 5, 7, 10], echo: 3,
        make(S) { S.m1 = many(5, i => i ? rp([5, 6, 7, 8, 9, 7, 5]) : 5); S.m2 = many(4, () => rp([10, 11, 12, 13, 14])); S.lg = rp(['h..l..h...l.h...', 'h..h..l.l...h.l.', 'l..h....l.h...h.']); S.cg = rp(['x.xx.x.xx.x.xx.x', 'xx.x.xx.x.xx.x.x']); S.bs = rp([[0, 0, 3, 2], [0, 2, 0, 4], [0, 0, 4, 3]]); },
        play(S, bar, s, t, hot) {
          const n = bar * 16 + s, sd = S.sd, b = S.bs[(bar >> 1) % 4];
          if (n % 3 === 0) wood(CE, t, dg(S, S.m1[(n / 3) % 5]) + 12, .13, .2);
          if ((s === 2 || s === 5 || s === 10 || s === 13) && (bar & 2 || hot)) wood(hot ? H : D, t, dg(S, S.m2[(bar + (s > 8 ? 2 : 0) + (s & 1)) % 4]), .08, .16);
          const g = S.lg[s]; if (g !== '.') drum(D, t + .018, g === 'h' ? 240 : 170, .13, .15);
          if ((s & 3) === 2) shk(D, t, .076, .13, 4900);
          if (s === 6 || s === 14) keys(DE, t + .027, dg(S, S.m1[(bar + (s >> 2)) % 5]), .09, 1.4);
          if (s === 0) note(D, t, dg(S, b) - 12, sd * 7, .17, 'sine', 500, .01, .12); if (s === 10) note(D, t, dg(S, b), sd * 3, .1, 'sine', 500, .01, .1);
          if (s === 0 && !(bar & 3)) pad(D, t, [S.key + 12, S.key + 19, S.key + 22], sd * 56, .02, 'triangle', 900, 2);
          if (R() < .012) { const f = rr(2200, 3400), o = osc('sine', f, t, t + .22, hit(DE, t, .03, .2)); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rr(1.15, 1.5), t + .09); o.frequency.exponentialRampToValueAtTime(f * .9, t + .2); }
          if (hot) {
            if (S.cg[s] === 'x') drum(H, t, [200, 262, 320][(n * 7) % 3], (s & 3) === 0 ? .28 : .18, .11); if (s === 0 || s === 6 || s === 12) kick(H, t, .45, 140, 46, .24); if (s === 4 || s === 12) snr(H, t, .27, 2200, .16); nz(H, t, s & 1 ? .03 : .05, .03, 'bandpass', 6200);
            if (s === 3 || s === 6 || s === 11) for (const m of [0, 2, 4]) pluck(H, t, dg(S, b + m + 5), .05, 'strings', 2300, .1);
            if (!(s & 1)) note(H, t, dg(S, b) - 12, sd * 1.2, .17, 'strings', 560, .004, .03); if ((s & 3) === 2) clank(H, t, .08, 820);
            if (s === 0 || s === 6 || s === 12) brass(HE, t, dg(S, S.m1[(bar + (s >> 2)) % 5]), sd * (s === 12 ? 3 : 5), .075, 1500); if (n % 3 === 0) wood(HE, t, dg(S, S.m1[(n / 3) % 5]) + 24, .09, .14);
          }
        },
      },
      { /* glacial — WHITEOUT: almost nothing; open fifths, glass a long way apart, wind, a slow heart. Combat: a pulse under the ice, the glass turned to an alarm, low strings */
        bpm: 66, spb: 16, sub: 4, g: 1.08, hg: .73, key: 49, sc: [0, 2, 3, 7, 8], echo: 6, bd: [0, 4, 8, 12],
        make(S) { S.pr = rp([[0, 3, 4, 0], [0, 4, 2, 3], [0, 2, 4, 3]]); S.bl = many(12, () => [(R() * 64) | 0, 10 + (R() * 8 | 0)]); S.os = rp([[0, 3, 5, 3], [0, 3, 0, 4], [5, 3, 0, 3]]); },
        play(S, bar, s, t, hot) {
          const sd = S.sd, c = S.pr[(bar >> 2) % 4], root = dg(S, c), n = (bar % 4) * 16 + s;
          if (s === 0 && !(bar & 3)) { pad(C, t, [root - 12, root - 5, root + 2], sd * 60, .05, 'strings', 640, 3); pad(DE, t, [root + 24, root + 31], sd * 58, .012, 'sine', 4000, 4); }
          if (s === 0 && !(bar & 1)) swell(D, t, sd * 30, .015, rr(380, 900), 1.4);
          if (s === 0 || s === 6 || s === 12 && bar & 1) keys(DE, t, dg(S, c + 5 + S.os[(s >> 2) & 3]), .12, 2.7);
          for (const e of S.bl) if (e[0] === n) bell(CE, t, dg(S, e[1]), .07, 1.5);
          if (s === 0) kick(D, t, .34, 90, 38, .5); if (s === 3) kick(D, t, .2, 80, 38, .4);
          if (hot) {
            if (!(s & 1)) note(H, t, root - 12, sd * 1.4, .24, 'strings', s & 3 ? 380 : 540, .005, .05); nz(H, t, (s & 3) === 0 ? .09 : .035, .025, 'bandpass', 5800);
            pluck(H, t, dg(S, c + 5 + S.os[s & 3]), .045, 'strings', 1700, .08); if (!(s & 3)) snr(H, t, s & 4 ? .26 : .12, 1770, .28); if (s === 0 || s === 6 || s === 10) kick(H, t, .5, 110, 40, .34);
            if (s === 0 && !(bar & 1)) pad(H, t, [root + 12, root + 15, root + 19], sd * 28, .035, 'strings', 1100, .4);
            if (!(s & 3)) bell(HE, t, dg(S, c + 10 + S.os[(s >> 2) & 3]), .07, .6); if (s === 0) brass(HE, t, dg(S, c + (bar & 1 ? 7 : 8)), sd * 13, .09, 1300, .5);
          }
        },
      },
      { /* volcanic — FORGE: a low steel guitar over a banked fire. Combat: the riff hits the amplifier, hammer blows and a lead in fifths */
        bpm: 88, spb: 16, sub: 4, g: .8, hg: .84, key: 36, sc: [0, 1, 3, 5, 7, 8, 10], echo: 3,
        make(S) { S.rf = rp(['x..x..x.x...x.x.', 'x.x...x..x..x.x.', 'x..x.x....x.x..x', 'x...x.x..x.x..x.']); S.rd = many(16, i => i ? rp([0, 0, 0, 1, 3, 0, 6, 4]) : 0); S.ld = many(8, i => i ? rp([0, 1, 3, 4, 6, 7]) : 7); S.cl = rp([[4, 12], [12], [6, 12], [4, 14]]); },
        play(S, bar, s, t, hot) {
          /* The second guitar answers in the gaps, and follows the bass up into the turnaround. */
          const sd = S.sd, ph = bar % 8, root = S.key + [0, 0, 3, 3, 0, 0, 1, 1][ph];
          if (ph & 1 && (s === 2 || s === 7 || s === 10)) {
            const m = root + (s === 2 ? 31 : s === 7 ? 27 : 24);
            twang(DE, t, m, .41, { d: sd * 5, from: s === 2 ? -3 : 0, cut: 2400, bend: 15 });
            if (hot) brass(HE, t, m - 12, sd * 3.2, .059, 1200);
          }
          if (!s) {
            note(D, t, root, sd * 12, .17, 'bass', 400, .06, .26);
            kick(D, t, .32, 120, 42, .42);
            pad(D, t, [root + 12, root + 19, root + 27], sd * 15, .036, 'wire', 800, .9);
          }
          if (s === 8) drum(D, t, 124, .16, .32);
          if (s === 12 && bar % 4 === 3) swell(C, t, sd * 4, .035, 1800, .6);
          if (S.rf[s] === 'x') {
            const m = root + S.sc[S.rd[s] % 7];
            if (!s || !(ph & 1) && (s % 4 || s === 12)) twang(DE, t + .012, m + 12, .62, { d: sd * 4, from: s === 12 ? -2 : 0, cut: 1800 });
            if (hot) {
              let d = 1; while (s + d < 16 && S.rf[s + d] === '.') d++;
              note(GH, t, m, d * sd * .8, .48, 'wire', 1000, .004, .04); note(GH, t, m + 12, d * sd * .6, .16, 'reed', 1300, .004, .04);
            }
          }
          if (hot) {
            if (!s) kick(H, t, .64, 170, 38, .42);
            if (S.cl.includes(s)) clank(H, t, .14, s === 12 ? 430 : 610);
            if (s === 4 || s === 12) snr(H, t, .42, 1500, .24); if (s === 6 || s === 10 || s === 14 || (s === 15 && bar & 1)) kick(H, t, .55, 160, 40, .2);
            if (!(s & 1) || bar & 1) nz(H, t, s & 3 ? .05 : .09, .03, 'bandpass', 5200, 3); if ((s & 3) === 2) clank(H, t, .08, 900);
            if (!(s & 1) && (!(ph & 1) || s >= 8)) { const m = root + 24 + S.sc[S.ld[((s >> 1) + (ph & 1) * 3) % 8] % 7]; note(GH, t, m, sd * (s % 8 === 6 ? 2 : 1.2), .24, 'reed', 1500, .004, .04); note(GH, t, m + 7, sd * 1.2, .12, 'reed', 1500, .004, .04); }
            if (bar % 4 === 3 && s >= 12) drum(H, t, 150 - (s - 12) * 16, .34, .2);
          }
        },
      },
      { /* lunar — HARD VACUUM: five-four and very little air; a sonar ping, a sub, a sequencer with half its notes missing. Combat: the sequencer fills its gaps, drums in three-plus-two, strings doubling the sub */
        bpm: 100, spb: 20, sub: 4, g: .85, key: 40, sc: [0, 2, 3, 6, 7, 10], echo: 5, bd: [0, 6, 12, 16],
        make(S) { S.sq = many(20, i => i ? (R() < .5 ? -1 : rp([6, 7, 8, 9, 10, 12, 8])) : 6); S.bs = rp([[0, 4], [0, 5], [0, 2]]); },
        play(S, bar, s, t, hot) {
          const sd = S.sd, alt = (bar >> 1) & 1, q = S.sq[s];
          if (s === 0 && !(bar & 1)) { bell(CE, t, S.key + 48, .06, 1.6); pad(D, t, [S.key + 24, S.key + 31, S.key + 34 - alt * 2], sd * 34, .022, 'triangle', 2400, 2.5); }
          if (s === 0) note(C, t, S.key, sd * 11, .16, 'sine', 300, .02, .2); if (s === 12) note(C, t, dg(S, S.bs[alt]), sd * 7, .13, 'sine', 300, .02, .2);
          if (q >= 0 && !(s & 1)) keys(DE, t, dg(S, q) + 12, .07, 1.25);
          if (s === 6 || s === 16) voice(DE, t, dg(S, S.bs[alt] + 10), sd * 3, .046, 'air', 1300, 3.5);
          if (hot) {
            pluck(HE, t, dg(S, q >= 0 ? q : s & 1 ? 0 : 3), q >= 0 ? .09 : .045, 'reed', 2600, .09);
            if (s === 0 || s === 6 || s === 12 || s === 16) kick(H, t, .55, 140, 44, .24); if (s === 8 || s === 18) snr(H, t, .32, 1900, .2); if (s & 1) nz(H, t, .045, .02, 'bandpass', 6400);
            if (!(s & 1)) note(H, t, (s >= 12 ? dg(S, S.bs[alt]) : S.key) + (s % 4 === 2 ? 12 : 0), sd * 1.2, .18, 'strings', 700, .004, .03);
            if (s === 0 || s === 3 || s === 12 || s === 15) for (const m of [0, 3, 4]) pluck(HE, t, dg(S, 6 + m), .055, 'strings', 2800, .14);
            if (s === 0 || s === 12) voice(HE, t, dg(S, 12 + (s ? S.bs[alt] : 0)), sd * (s ? 7 : 11), .09, 'strings', 2000, 5);
          }
        },
      },
    ];
    /* st: 0 patrol · 1 building up to the hand-over at step sw · 2 combat · 3 one bar of winding down */
    let S = null, st = 0, sw = 0, hv = 0, since = 0;
    const lvl = (v, t, th, td = th) => { const tr = S ? S.tr : TR[0], hg = v * (tr.hg || 1), dv = 1 - v * (1 - (tr.dk || 0)); for (const b of [H, HE]) b.gain.setTargetAtTime(hg, t, th); for (const b of [D, DE]) b.gain.setTargetAtTime(dv, t, td); };
    const snap = v => { for (const b of [H, HE, D, DE]) b.gain.cancelScheduledValues(0); lvl(v, 0, .01); };
    /* the way in: a roll that tightens and a rush of air, then everything lands at once. The way out: one last hit, and the room it leaves */
    const rise = (t, n) => { const sd = S.sd; swell(X, t, n * sd, .075, 1350, .7); for (let i = 0; i < n; i++) { const k = (i + 1) / n; drum(X, t + i * sd, 105 + 75 * k, .06 + .22 * k * k, .14); if (k > .45) nz(X, t + (i + .5) * sd, .1 * k, .04, 'bandpass', 2300, .8); } };
    const land = t => { boom(X, t, .19); crash(X, t, .076, 1.6); };
    const fall = t => { drum(X, t, 72, .16, .9); crash(X, t, .038, 2.4); };
    return {
      out, n: TR.length, mix: { D, DE, H, HE, C, CE, X }, get song() { return S; }, get state() { return st; },
      use(i, t) { const tr = TR[((i % TR.length) + TR.length) % TR.length]; S = { tr, i, t0: t, step: 0, sd: 60 / tr.bpm / tr.sub, spb: tr.spb, key: tr.key, sc: tr.sc, bpm: tr.bpm }; tr.make(S); echo.delayTime.value = Math.min(1.9, S.sd * tr.echo); mix.gain.value = .9 * tr.g; X.gain.value = 1 / tr.g; st = 0; hv = 0; snap(0); },
      start(t) { if (S) { S.t0 = t; S.step = 0; } }, shift(d) { if (S) S.t0 += d; }, next: () => S ? S.t0 + S.step * S.sd : 1e9,
      /* how hot the fight is, 0..1: the score crosses over above a half and comes back below a third */
      heat(v) { hv = v; },
      /* test hook: drop straight into one arrangement with no hand-over */
      force(on) { st = on ? 2 : 0; hv = on ? 1 : 0; since = -1e6; snap(on ? 1 : 0); },
      tick(until) {
        if (!S) return;
        for (let g = 0; g < 4000; g++) {
          const t = S.t0 + S.step * S.sd; if (t > until) break; const s = S.step % S.spb, bar = (S.step / S.spb) | 0, tr = S.tr;
          if ((st === 0 || st === 3) && hv > .5) { const B = tr.bd || [0, S.spb / 2], lead = Math.ceil(.43 / S.sd); let n = 1; while (n < lead || !B.includes((s + n) % S.spb)) n++; st = 1; sw = S.step + n; rise(t, n); }
          if (st === 1 && S.step === sw) { st = 2; since = S.step; land(t); lvl(1, t - .04, .018, S.sd * 1.35); }
          else if (st === 3 && s === 0) st = 0;
          else if (st === 2 && s === 0 && hv < .3 && S.step - since >= S.spb * 2) { st = 3; fall(t); lvl(0, t, S.sd * S.spb * .26, S.sd * 1.6); }
          tr.play(S, bar, s, t, st >= 2); S.step++;
        }
      },
    };
  })();
  /* ---------- command deck: NIGHT WATCH plays first — slide guitar, brushed drums and slow synths in D minor — then the ambience above takes its turn, and round again ---------- */
  const deck = (() => {
    const { nz, drum, note, pad, shk, boom, twang, glide, keys } = KIT;
    const out = gain(0, dest); amb.out.disconnect(); amb.out.connect(out); amb.out.gain.value = 0;
    const nw = gain(.9, out), rev = verb(4.6, 1.35, 1.6), dly = ac.createDelay(2), dfb = gain(.38), dIn = gain(1, dly); const pan = p => { const n = ac.createStereoPanner(); n.pan.value = p; n.connect(nw); return n; };
    rev.connect(gain(.6, nw)); dly.connect(filt('lowpass', 2300, .5, dfb)); dfb.connect(dly); dly.connect(gain(.45, pan(.45))); dly.connect(gain(.35, rev));
    /* a bus: reverb send, echo send, place in the stereo field */
    const bus = (wet, ech, p) => { const g = gain(1, p ? pan(p) : nw); g.connect(gain(wet, rev)); if (ech) g.connect(gain(ech, dIn)); return g; };
    const DR = bus(.22), HT = bus(.25, 0, .3), TL = bus(.3, 0, -.4), TR = bus(.3, 0, .4), BS = bus(.04), PD = bus(.5), PL = bus(.4, .45, -.2), LD = bus(.5, .4, .15), AR = bus(.3, .5, -.5), AR2 = bus(.3, .5, .5);
    const BPM = 78, SD = 60 / BPM / 4, BAR = SD * 16, AMB = 150; dly.delayTime.value = SD * 3;
    /* Drop D. Keep the open A and high E ringing through changes of bass.
       First statement, two verses, a long answer on the steel, reprise and a breakdown. */
    const FORM = 'ddbcddga' + 'dbcfbgda' + 'dbcfbgda' + 'gbfdgbca' + 'gbfdgbca' + 'dbcfbgda' + 'ddbcdddd', BARS = FORM.length;
    const CH = { d: [38, [50, 57, 64, 65]], b: [34, [50, 53, 57, 62]], c: [36, [48, 55, 62, 64]],
      f: [41, [48, 57, 60, 64]], g: [31, [50, 55, 58, 65]], a: [33, [48, 55, 57, 64]] };
    /* Each line is one bar of [sixteenth, note, length, optional slide in semitones]. */
    const PICK = [
      [[6, 57, 3], [9, 60, 2], [11, 62, 8, -2]],
      [[7, 69, 4, -2], [12, 65, 2], [14, 62, 5]],
      [[4, 53, 2], [6, 57, 3], [11, 62, 4, -1]],
      [[2, 60, 3], [6, 55, 7, 2]],
      [[0, 50, 5], [6, 57, 3], [9, 60, 2], [11, 62, 7, -2]],
      [[5, 65, 5, -2], [11, 64, 3], [14, 60, 3]],
      [[3, 57, 2], [5, 55, 5, 2], [12, 53, 2], [14, 50, 5]],
      [[6, 52, 4], [11, 57, 5, -3]]
    ];
    const STEEL = [
      [[69, 6], [70, 6], [74, 12], [69, 4], [65, 10], [64, 4], [62, 14]],
      [[67, 10], [65, 6], [62, 12], [65, 4], [64, 10], [60, 6], [57, 10]],
      [[74, 8], [77, 8], [74, 6], [70, 6], [69, 12], [72, 6], [69, 12]],
      [[65, 12], [67, 8], [70, 8], [69, 4], [67, 10], [64, 6], [57, 12]]
    ];
    let t0 = 0, step = 0, part = 0, lap = false, aEnd = 0, picking;
    const begin = t => { t0 = t; step = 0; picking = rp([[0, 1, 2, 1], [0, 2, 1, 3], [1, 0, 2, 1]]); };
    const play = (bar, s, t) => {
      const [root, ch] = CH[FORM[bar]], line = bar % 8, bridge = bar >= 24 && bar < 40, last = bar === BARS - 1;
      const beat = bar >= 4 && bar < 52, full = bar >= 8 && bar < 48, open = bridge || (bar >= 40 && bar < 48);
      /* The right hand hangs behind the clock. The echo stays exactly three sixteenths away. */
      const x = t + rr(0, .012) + (s & 1 ? .024 : 0), touch = rr(.89, 1.08);
      if (!s) {
        pad(PD, t, ch, last ? BAR * 1.6 : BAR, open ? .034 : .027, 'air', open ? 1400 : 900, 1.3);
        if (open) pad(PD, t, [ch[1] + 12, ch[3] + 12], BAR, .012, 'sine', 2200, 1.5);
        note(BS, t, root, SD * (beat ? 9 : 13), .101, 'bass', 340, .06, .32);
        twang(AR, x, root + 12, .65, { cut: 1450, d: 2.1 });
        if (!bar || last) boom(DR, t, .19, 2.4);
      }
      if (last) { if (!s) [50, 57, 62, 65, 69].forEach((m, i) => twang(PL, t + i * .055, m, .38)); return; }
      if (s === 3 || s === 10 && bar & 1) twang(AR2, x, ch[1], .38 * touch, { cut: 1800, d: 1.4 });
      if (beat && s === 10) note(BS, x, root + (line % 2 ? 7 : 12), SD * 4, .07, 'felt', 440, .035, .14);
      if (bridge) {
        if (!(line & 3) && !s) glide(LD, t, STEEL[(bar - 24) >> 2], SD, .094, 'wire', 1750, .09);
        if (s === 6 || s === 12) twang(PL, x, ch[s === 6 ? 1 : 3], .51, { cut: 2300 });
      } else if (bar < 52) {
        for (const [pos, m, len, from] of PICK[line]) if (pos === s) {
          twang(PL, x, m, .88 * touch, { d: len * SD, from, sl: .18, cut: full ? 3600 : 2600, bend: len >= 4 ? 13 : 0 });
          if (open && len >= 4) twang(LD, x + .031, m + 12, .32, { d: len * SD, bend: 9, cut: 2700 });
        }
      } else if (s === 6) twang(PL, x, [65, 64, 62][bar - 52], .68, { bend: 12, cut: 2400, from: -2 });
      if (bar >= 16 && full && (s === 2 || s === 6 || s === 11 || s === 14)) {
        const i = picking[(s >> 2) & 3]; keys(i & 1 ? AR : AR2, x, ch[i] + 12, .041 * touch, .54);
      }
      if (!beat) return;
      if (!s || s === 10 || s === 6 && full) drum(DR, x, 72, (!s ? .36 : .21) * touch, .42);
      if (s === 8) { drum(TL, x, 182, .14, .17); nz(HT, x + .012, .19, .22, 'bandpass', 1580, .8); }
      if ((s & 3) === 2 || open && !(s & 1)) shk(HT, x, touch * (s & 3 ? .095 : .042), .115, 4800);
      if (full && (s === 3 || s === 12 || s === 15 && line & 1)) drum(s === 3 ? TL : TR, x, s === 12 ? 112 : 157, .11 * touch, .18);
      if (line === 7 && s >= 12) drum(s & 1 ? TR : TL, x, 138 - (s - 12) * 21, .09 + (s - 12) * .04, .4);
    };
    return {
      out, bpm: BPM, bars: BARS, mix: { DR, HT, TL, TR, BS, PD, PL, LD, AR, AR2 }, get part() { return part; }, get bar() { return (step / 16) | 0; },
      /* p: 0 from the top of NIGHT WATCH, 1 straight to the ambience */
      start(t, p = 0) { const G = amb.out.gain; G.cancelScheduledValues(0); G.setTargetAtTime(0, 0, .25); lap = false; if (p) { part = 1; amb.start(t); aEnd = t + AMB; G.setTargetAtTime(1, t, 2.2); } else { part = 0; begin(t); } },
      shift(d) { if (part || lap) { amb.shift(d); aEnd += d; } if (!part) t0 += d; },
      next: () => part ? Math.min(amb.next(), aEnd) : t0 + step * SD,
      tick(until) {
        for (let g = 0; g < 4000; g++) {
          if (part) { amb.tick(Math.min(until, aEnd)); if (until < aEnd) break; amb.out.gain.setTargetAtTime(0, aEnd, 2); part = 0; begin(aEnd + 4.5); continue; }
          const t = t0 + step * SD; if (t > until) break;
          /* the ambience comes up under the final bar */
          if (step === (BARS - 1) * 16) { lap = true; amb.start(t + .5); aEnd = t + .5 + AMB; amb.out.gain.setTargetAtTime(1, t + .5, 2.2); }
          if (step >= BARS * 16) { part = 1; lap = false; continue; }
          play((step / 16) | 0, step & 15, t); step++;
        }
        if (lap) amb.tick(Math.min(until, aEnd));
      },
    };
  })();

  /* ---------- the jingle for a contract won: brass over drums, six seconds, landing on D for the deck theme to pick up from ---------- */
  const sting = (() => {
    const { kick, snr, brass, bell, boom, crash, clank } = KIT;
    const out = gain(.72, dest), rev = verb(2.6, .9, 1.4), B = gain(1, out), SD = 60 / 126 / 4; rev.connect(gain(.5, out)); B.connect(gain(.3, rev));
    /* in sixteenths from the pick-up: the tune [step, pitch, length], the chords under it, kettledrums [step, Hz, level], snare [step, level] */
    const MEL = [[2, 57, 1], [3, 62, 1], [4, 66, 3], [7, 69, 1], [8, 74, 6], [14, 71, 2], [16, 74, 2], [18, 76, 2], [20, 79, 4], [24, 76, 2], [26, 79, 2], [28, 81, 4], [32, 83, 2], [34, 85, 2], [36, 86, 14]];
    const CHD = [[4, [50, 57, 62], 15], [20, [43, 55, 59, 62], 7.5], [28, [45, 57, 61, 64], 7.5], [36, [38, 50, 57, 62, 66, 69], 14]];
    const TMP = [[4, 73.4, .3], [12, 73.4, .17], [16, 110, .18], [20, 98, .3], [26, 98, .15], [28, 110, .3], [36, 73.4, .32], [44, 73.4, .32]];
    const SNR = [[8, .2], [12, .14], [16, .2], [24, .2], [36, .26], [44, .26]];
    return {
      out, play(k, t) {
        const at = s => t + s * SD;
        for (const [s, m, d] of MEL) { brass(B, at(s), m, d * SD * .92, .15, 2500); if (d >= 3) brass(B, at(s), m - 12, d * SD * .92, .08, 1600); }
        for (const [s, ms, d] of CHD) for (const m of ms) brass(B, at(s), m, d * SD * .95, .06, 1500, .05);
        for (const [s, f, v] of TMP) kick(B, at(s), v, f * 1.5, f, .6);
        for (const [s, v] of SNR) snr(B, at(s), v, 1900, .18);
        /* rolls: into the first bar, into the last chord, and the kettledrum under it */
        for (let i = 0; i < 8; i++) snr(B, at(i * .5), .05 + i * .028, 2100, .07); for (let i = 0; i < 12; i++) { snr(B, at(30 + i * .5), .05 + i * .02, 2100, .07); if (!(i & 1)) kick(B, at(30 + i * .5), .12 + i * .02, 165, 110, .3); }
        for (let i = 1; i < 8; i++) kick(B, at(36 + i), .26 - i * .025, 110, 73.4, .3);
        for (const s of [4, 20, 28, 36, 44]) kick(B, at(s), .24, 150, 46, .26);
        crash(B, at(4), .1, 1.2); crash(B, at(36), .15, 2.2); crash(B, at(44), .09, 1.8); boom(B, at(36), .2, 1.6); boom(B, at(44), .16, 2); clank(B, at(4), .1, 620); clank(B, at(36), .14, 520); clank(B, at(44), .1, 430);
        for (const [s, m] of [[36, 86], [38, 90], [40, 93], [44, 98]]) bell(B, at(s), m, .04, 1);
        for (const m of [38, 50, 62]) brass(B, at(44), m, 5 * SD, .08, 1700, .02);
        return 50 * SD + .8;
      },
    };
  })();
  /* ---------- FIRST LIGHT. A one-bar muster, a four-bar call and reply, a second rank
     joining the march, a quieter string passage, then the whole company in D major. ---------- */
  const brief = (() => {
    const { kick, snr, brass, pad, note, boom, crash, drum, swell } = KIT;
    const out = gain(0, dest), dry = gain(.91, out), rev = verb(3.6, 1.1, 1.5); rev.connect(gain(.52, out));
    const bus = (wet, p) => { const g = gain(1), pan = ac.createStereoPanner(); pan.pan.value = p; pan.connect(dry); g.connect(pan); g.connect(gain(wet, rev)); return g; };
    const SN = bus(.36, -.27), TI = bus(.38, .17), ST = bus(.44, -.41), HN = bus(.57, -.1), TP = bus(.5, .31), LO = bus(.37, .26);
    const BPM = 112, SD = 60 / BPM / 4, BAR = SD * 16;
    const FORM = 'd' + 'dgba' + 'dbfc' + 'gbda' + 'DGAD' + 'bbad', LOOP = FORM.length - 1;
    const CH = { d: [38, 50, 57, 62, 65], b: [34, 46, 53, 58, 62], f: [41, 48, 53, 57, 60], c: [36, 48, 52, 55, 60],
      g: [31, 46, 50, 55, 58], a: [33, 45, 52, 57, 61], D: [38, 50, 54, 57, 62], G: [31, 47, 50, 55, 62], A: [33, 49, 52, 57, 64] };
    /* Horn calls in [sixteenth, pitch, length]. Leave the tail of each phrase for the field drums. */
    const TUNE = [
      [[8, 50, 3], [12, 57, 2], [14, 60, 2]],
      [[0, 65, 7], [7, 64, 1], [8, 62, 3], [12, 57, 4]], [[0, 58, 6], [6, 62, 2], [8, 67, 6]],
      [[0, 65, 3], [4, 62, 3], [8, 58, 2], [10, 60, 2], [12, 62, 3]], [[0, 64, 9], [12, 57, 2], [14, 61, 2]],
      [[0, 65, 7], [7, 64, 1], [8, 62, 4], [12, 69, 3]], [[0, 70, 7], [8, 69, 3], [12, 65, 3]],
      [[0, 72, 6], [6, 69, 2], [8, 65, 3], [12, 60, 4]], [[0, 67, 11]],
      [[4, 62, 6], [10, 58, 6]], [[0, 53, 7], [8, 58, 4], [12, 62, 4]],
      [[0, 57, 10], [10, 53, 5]], [[0, 52, 7], [8, 57, 4], [12, 61, 3]],
      [[0, 66, 7], [7, 64, 1], [8, 62, 3], [12, 69, 4]], [[0, 71, 6], [6, 69, 2], [8, 67, 6]],
      [[0, 64, 3], [4, 69, 3], [8, 73, 7]], [[0, 74, 12]],
      [[4, 70, 7], [12, 65, 3]], [[0, 62, 11]], [[0, 64, 7], [8, 61, 6]], [[0, 62, 8], [12, 57, 2], [14, 60, 2]]
    ];
    const SNARE = [.17, 0, .065, .055, .125, 0, .076, 0, .16, 0, 0, .052, .125, 0, .084, .058];
    let t0 = 0, step = 0;
    const play = (bar, s, t) => {
      const [root, ...ch] = CH[FORM[bar]], quiet = bar >= 9 && bar <= 11 || bar > 16, tutti = bar >= 13 && bar <= 16;
      const x = t + rr(0, .008), strength = quiet ? .59 : tutti ? 1.12 : 1;
      if (!s) {
        pad(ST, t, ch, BAR, quiet ? .026 : .021, 'strings', tutti ? 2200 : 1380, .28);
        note(LO, t, root, BAR * .88, .065, 'bass', 460, .045, .19);
        kick(TI, x, .32 * strength, hz(root) * 1.25, hz(root), .82);
        if (!bar || bar === 1 || bar === 13 || bar === 16) { boom(TI, t, .18, 1.6); crash(TI, x, .055, 1.9); }
        if (bar === 12) swell(ST, t, BAR, .043, 1700, .7);
      }
      if (!quiet && !(s & 1)) {
        const m = ch[[0, 1, 2, 1, 0, 2, 1, 2][s >> 1]];
        note(LO, x, m, SD * .91, s % 4 ? .044 : .07, 'strings', 1450, .026, .046);
      }
      if (s === 8 && !quiet) { drum(TI, x, hz(root) * 1.5, .19, .42); brass(LO, x, ch[1], SD * 4, .047, 850); }
      const roll = (bar % 4 === 0 || bar === 15) && s >= 12;
      if (roll) for (let i = 0; i < 2; i++) snr(SN, x + i * SD / 2, (.055 + (s - 12) * .022) * (i ? .84 : 1), 2450, .092);
      else if (SNARE[s] && bar !== 16) {
        const v = SNARE[s] * strength * rr(.9, 1.07);
        if (s % 8 === 0) snr(SN, x, v * .48, 1800, .09);
        snr(SN, x + .017, v, 2450, s % 4 ? .1 : .16);
      }
      for (const [pos, m, len] of TUNE[bar]) if (s === pos) {
        const d = SD * len * .92;
        brass(HN, t, m, d, .107 * strength, tutti ? 2400 : 1660, .042);
        brass(LO, x, m - 12, d, .057, 1050, .067);
        if (bar >= 5 && bar < 9 || tutti) brass(TP, x, m + 12, d * .95, tutti ? .043 : .029, 3200);
        if (quiet) note(ST, x, m + 12, d * .88, .05, 'strings', 2300, .12, .14);
      }
    };
    return {
      out, mix: { SN, TI, ST, HN, TP, LO }, bpm: BPM,
      start(t) { t0 = t; step = 0; }, shift(d) { t0 += d; }, next: () => t0 + step * SD,
      tick(until) { for (let g = 0; g < 4000; g++) { const t = t0 + step * SD; if (t > until) break; play((step / 16) | 0, step & 15, t); step++; if (step >= FORM.length * 16) { step = 16; t0 += LOOP * BAR; } } },
    };
  })();
  /* ---------- the opening: THE GROUND SHAKES — one cue, eleven seconds, cut to the picture in src/js/447_intro.js at 120 beats a minute. Four beats of a machine walking, a drum under
     every footfall; eleven of battle in D minor over sixteenths in the low strings, horns climbing B flat, C and on; then nothing for a breath, and the name comes down on beats 15 and 16
     with everything in the room. It lands on D, as the win jingle does ---------- */
  const intro = (() => {
    const { kick, drum, snr, brass, pad, pluck, boom, crash, clank, swell, bell, note } = KIT;
    const out = gain(0, dest), rev = verb(3.4, 1.15, 1.5), dry = gain(1.05, out); rev.connect(gain(.6, out));
    const bus = (wet, lv = 1) => { const g = gain(lv, dry); g.connect(gain(wet, rev)); return g; }, DR = bus(.2, .8), LO = bus(.08, .5), BR = bus(.5, 1.5), ST = bus(.28, 1.4), FX = bus(.6), B = .5, SD = B / 4;
    /* the chord on each beat from 4 to 14: [bass, the notes over it] */
    const Dm = [38, [50, 57, 62, 65]], Bb = [34, [46, 53, 58, 62]], C = [36, [48, 55, 60, 64]], CH = [Dm, Dm, Dm, Dm, Bb, Bb, C, C, Bb, C, C];
    /* the horn line: [beat, pitch, beats] */
    const TUNE = [[4, 62, 1.5], [5.5, 65, .5], [6, 69, 2], [8, 70, 1.5], [9.5, 69, .5], [10, 67, 1], [11, 72, 1], [12, 74, 1], [13, 76, 1], [14, 77, .5], [14.5, 79, .42]];
    /* the big drums, in sixteenths of a two-beat figure: [step, level, Hz] */
    const TAIKO = [[0, 1, 78], [3, .5, 104], [4, .7, 92], [6, .6, 104], [7, .45, 118]];
    return {
      out,
      play(t) {
        const at = b => t + b * B; out.gain.cancelScheduledValues(0); out.gain.setValueAtTime(.76, Math.max(0, t - .06));
        /* 0-4: the walk. A low D that is felt more than heard, a pad opening, a drum where each foot comes down, air rushing up into the first cut */
        note(LO, at(0), 26, 7.3, .13, 'sine', 200, .6, .12); note(LO, at(0), 38, 7.3, .05, 'sawtooth', 230, 1.2, .12); pad(ST, at(0), [50, 57, 62], 1.6, .028, 'sawtooth', 620, 1.5);
        boom(DR, at(0), .16, 1.8); for (const b of [1, 2, 3]) { boom(DR, at(b), .24 + b * .03, 1.2); kick(DR, at(b), .46 + b * .04, 118, 36, .42); clank(FX, at(b), .025 + b * .008, 300); }
        swell(FX, at(2), 2 * B, .06, 520, .8); brass(BR, at(2.4), 38, 1.5 * B, .05, 1000, .5); brass(BR, at(2.4), 45, 1.5 * B, .04, 1000, .5);
        /* 4-15: the battle */
        for (let b = 4; b < 15; b++) {
          const [root, ch] = CH[b - 4], last = b >= 12, on = b === 4 || b === 8 || b === 12;
          if (on) { boom(DR, at(b), .26, 1.7); crash(DR, at(b), .1, 1.5); clank(FX, at(b), .07, 392); }
          note(LO, at(b), root, B * .92, .14, 'sawtooth', 300, .012, .06); note(LO, at(b), root - 12, B * .92, .12, 'sine', 200, .012, .06);
          if (b === 4 || CH[b - 4] !== CH[b - 5]) { const n = CH.slice(b - 4).findIndex(c => c !== CH[b - 4]), d = (n < 0 ? 15 - b : n) * B; for (const m of ch) brass(BR, at(b), m, d * .96, .038, 1500, .04); pad(ST, at(b), ch, d, .022, 'sawtooth', 1100, .12); }
          for (let s = 0; s < 4; s++) { const m = [root + 12, root + 12, root + 19, root + 12][s]; pluck(ST, at(b) + s * SD, m, s ? .05 : .075, 'sawtooth', 2100, .085); pluck(ST, at(b) + s * SD, m + 12, s ? .022 : .035, 'sawtooth', 2600, .07); }
          if (!(b & 1)) for (const [s, v, f] of TAIKO) { const tt = at(b) + s * SD; drum(DR, tt, f, v * .34, .3); if (!s || s === 4) kick(DR, tt, v * .34, 128, 40, .32); }
          else { snr(DR, at(b), .11, 1700, .16); if (last) for (let s = 0; s < 4; s++) drum(DR, at(b) + s * SD, 92 + s * 9, .16 + s * .04, .22); }
          /* the roll into the name: a snare on every sixteenth, getting nearer */
          if (last) for (let s = 0; s < 4; s++) { const k = ((b - 12) * 4 + s) / 12; if (b < 14 || s < 3) snr(DR, at(b) + s * SD, .03 + k * .15, 2200, .06); }
        }
        boom(DR, at(10.8), .3, 1.5);   /* the ship */
        for (const [b, m, d] of TUNE) { brass(BR, at(b), m, d * B * .93, .12, 2300, .03); brass(BR, at(b), m - 12, d * B * .93, .075, 1500, .04); if (b >= 12) brass(BR, at(b), m + 12, d * B * .93, .03, 2800, .03); }
        swell(FX, at(12), 3 * B - .06, .1, 480, .7);
        /* 15 and 16: STOMPY. MECHS. Then let it ring */
        for (const [b, v, f] of [[15, 1, 392], [16, 1.2, 311]]) {
          boom(DR, at(b), .36 * v, 2.6); kick(DR, at(b) + .004, .4 * v, 150, 33, .75); crash(DR, at(b), .13 * v, 2.6 + (b - 15)); clank(FX, at(b), .13 * v, f); snr(DR, at(b), .16, 1500, .3);
        }
        for (const m of [38, 45, 50, 57, 62]) brass(BR, at(15), m, B * .9, .075, 2000, .012); brass(BR, at(15), 69, B * .9, .09, 2500, .012);
        for (const m of [26, 38, 45, 50, 57, 62, 65]) brass(BR, at(16), m, 2.1, m < 30 ? .05 : .07, 2200, .012); brass(BR, at(16), 74, 2.1, .1, 2700, .012); brass(BR, at(16), 86, 1.6, .02, 3000, .02);
        note(LO, at(16), 26, 3.4, .16, 'sine', 200, .01, .5); pad(ST, at(16), [50, 57, 62, 65, 69], 2.6, .03, 'sawtooth', 1200, .5);
        bell(FX, at(16), 86, .05, 1.6); bell(FX, at(17), 93, .028, 1.5); bell(FX, at(18), 81, .022, 1.5); boom(DR, at(18), .1, 2);
        return 22 * B;
      },
      stop(t, d = .04) { out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(0, t, d / 3 + .008); },
    };
  })();
  return { amb, radio, field, deck, sting, brief, intro };
}
const music = (() => {
  let ac = null, sc = null, mg = null, trk = -1, want = 0, pvK = null, pvT = 0, pvI = 0, pvHot = 0, pvNew = false, pvWas = null, stQ = null, stT = 0, slips = 0, voiceK = -1;
  const lv = { deck: -1, radio: -1, field: -1, brief: -1 }, idle = { deck: 9, radio: 9, field: 9, brief: 9 }, KEYS = ['deck', 'radio', 'field', 'brief'];
  /* which rooms hear which player, and how far ahead each is written. The radio answers to nothing in the game, so it is written well ahead: a slow frame in the bay cannot make it stumble */
  const _r = V3(), _d = V3(), LV = { deck: .95, radio: .6, field: .85, brief: .62 }, ROOM = { deck: ['hq', 'aar'], radio: ['hangar', 'bar'], field: ['field'], brief: ['brief'] }, EN = { deck: 'amb', radio: 'radio', field: 'score', brief: 'score' }, AHEAD = { deck: .68, radio: .9, field: .34, brief: .64 }, vol = () => .85 * CFG.vol * CFG.mus;
  return {
    get dbg() { return sc && { state: ac.state, t: +ac.currentTime.toFixed(2), lv, trk, slips, fight: sc.field.state, deck: [sc.deck.part, sc.deck.bar], sting: +stT.toFixed(1), radioNext: +sc.radio.next().toFixed(2), deckNext: +sc.deck.next().toFixed(2), song: sc.radio.song && { bpm: sc.radio.song.bpm | 0, key: sc.radio.song.key, step: sc.radio.song.step } }; },
    get previewing() { return pvT > 0 ? pvK : null; },
    boot(ctx) { if (sc) return; ac = ctx; const cmp = ac.createDynamicsCompressor(); cmp.threshold.value = -15; cmp.ratio.value = 5; cmp.attack.value = .01; cmp.release.value = .3; cmp.connect(ac.destination); mg = ac.createGain(); mg.gain.value = vol(); mg.connect(cmp); sc = makeScore(ac, mg, (Date.now() & 0xfffff) + 3); sc.deck.start(ac.currentTime + .2); sc.radio.start(ac.currentTime + .2); },
    /* the opening's cue. clock(): where the audio clock stands, -1 while the browser is holding it for a click, -2 if there is no audio at all. intro() starts the cue and says when on
       that clock its first beat falls (-1: it could not), introStop(d) fades it over d seconds */
    clock() { return !sc ? -2 : ac.state === 'running' ? ac.currentTime : -1; },
    intro() { if (!sc || ac.state !== 'running') return -1; const t = ac.currentTime + .1; sc.intro.play(t); return t; },
    introStop(d = .04) { if (sc) sc.intro.stop(ac.currentTime, d); },
    /* re-read the volume sliders */
    vol() { if (mg) mg.gain.setTargetAtTime(vol(), ac.currentTime, .06); },
    beat() { return sc && lv.radio > 0 && vol() > 0 ? sc.radio.beat(ac.currentTime) : -1; },
    /* which of the seven mission scores plays in the field */
    track(i) { want = i | 0; trk = -1; },
    /* the jingle for a contract won; the deck theme then starts from the top underneath its last chord */
    sting(k = 'win') { if (CFG.jingle) stQ = k; },
    /* settings screen: audition something for a few seconds wherever you are. 'field': mission score i, in its combat arrangement if hot · 'deck': i = 0 NIGHT WATCH, 1 the ambience · 'sting': the jingle */
    preview(k, i = 0, secs = 14, hot = 0) { pvK = k; pvT = k ? secs : 0; pvI = i | 0; pvHot = hot ? 1 : 0; pvNew = !!k; },
    /* called every frame: fade each score with the room, keep a little of it scheduled ahead, and place the radio (or the jukebox) in the stereo field */
    update(dt, room, cam, src, heat = 0) {
      if (!sc || ac.state !== 'running') return; const now = ac.currentTime; if (pvT > 0) pvT -= dt; if (stT > 0) stT -= dt; const pv = pvT > 0 ? pvK : null, wt = pv === 'field' ? pvI : want;
      if (pvWas === 'deck' && pv !== 'deck' && room !== 'hq') idle.deck = 99;   /* a deck preview heard from elsewhere leaves no bookmark */
      pvWas = pv;
      if (pvNew) {
        pvNew = false;
        if (pv === 'deck') sc.deck.start(now + .15, pvI);
        else if (pv === 'brief' && lv.brief > 0) sc.brief.start(now + .15);
        else if (pv === 'sting') sc.sting.play('win', now + .15);
        else if (pv === 'field') trk = -1;
      }
      if (stQ) { stT = sc.sting.play(stQ, now + .25) + .25; sc.deck.start(now + stT - 1.6); stQ = null; }
      if (wt !== trk && (room === 'field' || pv === 'field')) { trk = wt; sc.field.use(trk, now + .1); }
      sc.field.heat(pv ? pvHot : heat);
      for (const k of KEYS) {
        const on = pv ? k === pv : CFG[EN[k]] && ROOM[k].includes(room), w = on ? 1 : 0, P = sc[k];
        if (w !== lv[k]) { if (w && k === 'brief') P.start(now + .32); if (w && k === 'deck' && !pv && idle.deck > 30 && stT <= 0) P.start(now + .4);   /* back on the deck after a while away: NIGHT WATCH from the top */
          lv[k] = w; P.out.gain.setTargetAtTime(w * LV[k], now, w ? .6 : .35); }
        idle[k] = w ? 0 : idle[k] + dt; if (idle[k] > 2.5) continue; const n = P.next(); if (n < now + .02) { P.shift(now + .06 - n); if (w) slips++; } P.tick(now + AHEAD[k]);
      }
      /* the same band in both rooms: through the small set on the control desk in the bay, at full width from the jukebox in the bar. Its level holds steady wherever the camera goes; only its place between the speakers moves */
      const bar = room === 'bar'; if (bar || room === 'hangar') { const v = bar ? 1 : 0; if (v !== voiceK) { sc.radio.voice(v, now, voiceK < 0 ? .01 : .3); voiceK = v; } }
      if ((bar || room === 'hangar') && cam && src) { _d.subVectors(src, cam.position); const d = _d.length(); _r.setFromMatrixColumn(cam.matrixWorld, 0); sc.radio.pan.pan.setTargetAtTime(clamp(_d.dot(_r) / (d || 1) * .35, -.35, .35), now, .4); sc.radio.dist.gain.setTargetAtTime(clamp(1.06 - d / (bar ? 90 : 420), .86, 1), now, .4); }
    },
  };
})();

