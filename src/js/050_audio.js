/* ============ AUDIO — PROCEDURAL EFFECTS ============ */
/* A single rack for the game and the offline renderer. All layers of a cue use the same
   clock, pitch variation and level, including the little mechanical noises after the hit. */
function makeEffects(ac, dest, random = Math.random) {
  const nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), data = nb.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = random() * 2 - 1;
  const level = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
  const filter = (type, f, q, to) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  /* Unity through the body of a single hit. Round the peaks when several machines land together.
     Keep the sub centred. Only the midrange comes back from the surrounding walls. */
  const knee = ac.createWaveShaper(), curve = new Float32Array(2049);
  for (let i = 0; i < curve.length; i++) {
    const x = (i - 1024) / 256, a = Math.abs(x);
    curve[i] = a < .76 ? x : Math.sign(x) * (.76 + .55 * Math.tanh((a - .76) / .55));
  }
  knee.curve = curve; knee.connect(dest);
  const sum = level(.25, knee), room = filter('lowpass', 2700, .4, sum);
  const dry = filter('highpass', 28, .4, sum), send = ac.createBiquadFilter();
  send.type = 'highpass'; send.frequency.value = 185; dry.connect(send);
  for (const [sec, side, wet] of [[.037, -.72, .21], [.062, .78, .16], [.137, -.33, .096], [.206, .43, .065]]) {
    const dl = ac.createDelay(.25), pan = ac.createStereoPanner();
    dl.delayTime.value = sec; pan.pan.value = side; send.connect(dl); dl.connect(pan); pan.connect(level(wet, room));
  }
  const waves = {};
  for (const [name, partials] of Object.entries({
    coil: [1, .44, .28, .11, .13, .035, .028], motor: [1, .36, .42, .16, .15, .23, .08, .14, .06, .09, .04],
    hull: [1, .34, .1, .06], arc: [1, .08, .4, .06, .17, .03, .1, .01, .04]
  })) waves[name] = ac.createPeriodicWave(new Float32Array(partials.length + 1), Float32Array.of(0, ...partials));
  let start, pitch, stretch, volume, bus;
  /* Keep attacks fast, even in slow motion. Most pitch travel happens before the tail. */
  function layer(node, param, f0, f1, d, v, delay, attack, sweep) {
    const t = start + delay * stretch, life = d * stretch, g = level(0, bus);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * volume, t + attack * stretch);
    /* Let the body ring, then damp it quickly. Scaling both points keeps distant cues in perspective. */
    g.gain.exponentialRampToValueAtTime(v * volume * .095, t + life * .49 + attack * stretch * .51);
    g.gain.exponentialRampToValueAtTime(.00002, t + life); g.gain.linearRampToValueAtTime(0, t + life + .01);
    param.setValueAtTime(f0 * pitch, t); param.exponentialRampToValueAtTime(f1 * pitch, t + life * sweep);
    node.connect(g); return t;
  }
  function tone(type, f0, f1, d, v, delay = 0, attack = .003, sweep = .62) {
    const o = ac.createOscillator(); if (waves[type]) o.setPeriodicWave(waves[type]); else o.type = type;
    const t = layer(o, o.frequency, f0, f1, d, v, delay, attack, sweep);
    o.start(t); o.stop(t + d * stretch + .015);
  }
  function noise(d, v, f0, f1, q = .65, delay = 0, attack = .002, sweep = .6, type = 'bandpass') {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter();
    s.buffer = nb; s.loop = true; f.type = type; f.Q.value = q; s.connect(f);
    const t = layer(f, f.frequency, f0, f1, d, v, delay, attack, sweep);
    s.start(t, random() * 1.8); s.stop(t + d * stretch + .015);
  }
  /* Broad thump, low aftershock, and a plate excited at three inharmonic frequencies. */
  function impact(f, v, d, delay = 0) {
    tone('hull', f * 3.3, f, d, v, delay, .003, .135);
    noise(d * .83, v * 1.9, f * 10, f * 1.7, .48, delay, .004, .25);
    tone('sine', f * 1.27, f * .68, d * 1.4, v * .49, delay + .036, .03, .34);
  }
  function plate(f, v, delay = 0, decay = .46) {
    noise(.105, v * 2.4, 3300, 770, 1, delay, .001);
    for (const k of [1, 1.64, 2.82]) tone('sine', f * k * 1.025, f * k, decay / Math.sqrt(k), v / k, delay, .002, .14);
  }
  function blast(f, v, d) {
    noise(.14, .78 * v, 2350, 440, .56, 0, .001, .29);
    impact(f, v, d, .008);
    noise(d * 1.56, v * 1.22, 790, 105, .41, .032, .045);
    plate(f * 6.5, v * .16, .098, d * .6);
    noise(d * 1.13, v * .56, 1150, 245, .78, .127, .026);
  }
  const servo = up => {
    noise(.77, .19, up ? 660 : 1520, up ? 1960 : 410, .81, 0, .12);
    tone('motor', up ? 82 : 230, up ? 240 : 76, .93, .082, 0, .26);
    plate(266, .076, .54, .24);
  };
  const lib = {
    /* Walking repeats several times a second. Leave more headroom than for a single landing. */
    step() { volume *= .65; lib.slam(); },
    slam() {
      impact(51, .57, .52); plate(231, .135, .012, .39);
      noise(.15, .43, 2310, 440, .53, .018);
      noise(.084, .24, 3560, 1140, 1.12, .117);
      tone('hull', 413, 304, .15, .093, .122);
      noise(.34, .28, 1530, 610, 1, .062, .037);
      tone('motor', 198, 78, .4, .051, .074, .064);
    },
    clang() { plate(328, .26, 0, 1.27); impact(89, .33, .32); plate(555, .11, .082); },
    servo: () => servo(true), servoDn: () => servo(false),
    weld() { noise(.16, .24, 5450, 1820, 1.7); tone('arc', 411, 140, .084, .05); },
    cannon: () => blast(47, .94, .83),
    rotary() {
      /* At 85 ms per shot the drive can ring between hits. Keep the air
         burst shorter than even a boosted shot interval. */
      tone('hull', 265, 74, .124, .61, 0, .002, .12);
      tone('motor', 144, 102, .152, .13, .006, .005, .26);
      tone('motor', 805, 385, .045, .18, 0, .001, .16);
      tone('hull', 1480, 1190, .035, .078, .014, .001, .23);
      noise(.025, .51, 3240, 540, -3, 0, .001, .38, 'lowpass');
    },
    ac() { impact(62, .62, .34); noise(.12, .78, 1670, 360); plate(330, .13, .05, .22); },
    mg() { noise(.084, .52, 2550, 380, .62, 0, .001); tone('hull', 327, 83, .125, .38, .004, .002, .32); noise(.09, .24, 3800, 1350, 1, .034); },
    mortar() { impact(58, .83, .78); noise(.73, .7, 410, 1200, .72, .04, .052); tone('sine', 320, 610, .52, .1, .09, .058); },
    flak() { blast(68, .66, .46); for (let i = 0; i < 3; i++) noise(.21, .45, 2700, 600, .67, .058 * i + .03); },
    missile() { impact(76, .5, .38); noise(1.08, .94, 470, 2450, .48, 0, .115); tone('coil', 126, 640, .91, .16, .032, .107); },
    laser() {
      tone('coil', 1580, 292, .31, .18, 0, .002, .27); tone('sine', 2370, 670, .26, .114, .012, .003, .28);
      tone('arc', 512, 76, .47, .24, .009, .012, .24);
      tone('hull', 265, 69, .34, .41); noise(.29, .38, 3100, 850, 1.25);
    },
    beam() { tone('coil', 397, 322, .23, .14, 0, .038); tone('sine', 814, 665, .22, .065, .006, .03); noise(.26, .2, 1770, 2280, 1.1, 0, .051); },
    plasma() { impact(54, .61, .65); tone('coil', 106, 820, .73, .37, .014, .07); tone('arc', 441, 135, .47, .14); noise(.82, .58, 440, 2100, .8, .026, .073); },
    gauss() {
      tone('arc', 397, 1920, .15, .16, 0, .052); noise(.21, .96, 3600, 540, .53, .055);
      impact(42, 1.01, .91, .058); tone('coil', 1840, 144, .54, .19, .068, .002, .34); plate(597, .1, .14, 1.1);
    },
    zap() { for (let i = 0; i < 3; i++) { const x = .043 * i; noise(.16, .53, 4700, 970, .8, x); tone('arc', 1600 - 270 * i, 127, .16, .14, x); } },
    ion() { tone('coil', 270, 1390, .45, .19, 0, .065); tone('sine', 1800, 255, .61, .22, .063); impact(72, .46, .43, .073); noise(.41, .51, 2650, 630, .95, .048); },
    flame() { noise(.43, .65, 390, 1370, .48, 0, .074); noise(.39, .52, 220, 90, .43, 0, .045); },
    swing: () => noise(.36, .83, 240, 1710, .58, 0, .095),
    punch() { impact(49, .89, .57); plate(278, .29); noise(.35, .53, 910, 130, .54, .052); },
    saw() { tone('motor', 184, 137, .23, .13, 0, .02); noise(.2, .34, 3800, 2100, 1.65); tone('coil', 973, 546, .16, .059, .02); },
    boom() {
      /* A short crack, two falling pressure waves and a rolling tail. Close the low-pass
         quickly so successive explosions can overlap without building up a wash of hiss. */
      noise(.16, .89, 4350, 540, -3, 0, .0015, .25, 'lowpass');
      tone('hull', 148, 51, .78, .82, .005, .004, .13);
      tone('sine', 71, 34, 1.43, .54, .026, .024, .32);
      noise(.78, 1.68, 1340, 145, -3, .009, .022, .39, 'lowpass');
      noise(2.2, 2.85, 310, 78, -3, .057, .09, .56, 'lowpass');
      noise(1.15, 1.32, 690, 115, -3, .105 + random() * .07, .068, .53, 'lowpass');
    },
    hit() { plate(378, .19, 0, .29); impact(82, .4, .28); },
    crunch() { impact(52, .58, .53); noise(.38, .74, 1730, 240); plate(295, .16, .034); plate(452, .086, .121); },
    crack() { noise(.24, .71, 2140, 360); tone('hull', 242, 85, .17, .31); },
    scream() { tone('motor', 520, 1270, .81, .093, 0, .08); tone('arc', 764, 1820, .63, .05, 0, .07); },
    shield() { tone('sine', 910, 654, .32, .14); tone('coil', 1380, 978, .23, .065, .014); noise(.3, .31, 2240, 690, 1.2); },
    jet() { noise(.6, .48, 390, 720, .4, 0, .062); noise(.49, .68, 135, 210, .62, 0, .11); tone('hull', 82, 117, .48, .12, 0, .12); },
    steam: () => noise(1.33, .39, 3400, 1150, .61, 0, .056),
    door() { impact(66, .46, .5); noise(3, .46, 180, 70, .54, 0, .36); tone('motor', 43, 84, 3, .17, .054, .45); plate(193, .19, 1.7); },
    ship() { noise(5, .89, 104, 360, .45, 0, .65); tone('motor', 42, 73, 5, .22, 0, .87); tone('coil', 84, 159, 4.6, .12, .08, .75); },
    slowin() { tone('hull', 190, 34, 1.16, .56, 0, .056); noise(.8, .45, 2600, 160, .8, 0, .08); },
    slowout() { noise(.42, .34, 180, 2400, .8, 0, .11); tone('sine', 58, 170, .41, .29, 0, .064); },
    alarm() { for (let i = 0; i < 5; i++) { tone('arc', 620, 620, .31, .095, i * .5); tone('arc', 470, 470, .31, .095, i * .5 + .25); } },
    ui() { tone('coil', 780, 1220, .074, .059); tone('sine', 1760, 1760, .079, .034, .019); },
    deny() { tone('motor', 220, 140, .22, .11); tone('coil', 146, 98, .18, .08, .099); },
    comm() { tone('coil', 1200, 1200, .085, .067); tone('coil', 1600, 1600, .115, .063, .073); },
    ok() { tone('coil', 660, 660, .17, .114); tone('sine', 990, 990, .31, .095, .086); },
    glass() { tone('sine', 2300, 2280, .43, .066); tone('sine', 3650, 3600, .3, .032, .012); noise(.059, .14, 5200, 3000, 2); },
    gulp() { tone('sine', 190, 85, .14, .16); tone('sine', 170, 80, .15, .16, .2); },
    thud: () => impact(63, .42, .38)
  };
  const gap = { mg: .055, rotary: .03, beam: .1, flame: .13, saw: .1, hit: .04, crunch: .06, shield: .12, cannon: .05, laser: .05, zap: .08, boom: .028, step: .034, slam: .034 }, last = {};
  const close = new Set(['ui', 'comm', 'ok', 'deny', 'alarm', 'glass', 'gulp', 'slowin', 'slowout']);
  return {
    play(n, v = 1, rate = 1, at = ac.currentTime) {
      if (!lib[n] || !(v > 0)) return;
      /* Do not let a distant shot swallow the player's hit in the same frame. */
      const k = v < .6 ? n + 'Far' : n;
      if (gap[n] && at - (last[k] ?? -1) < gap[n]) return;
      last[k] = at; start = at; volume = Math.min(1.8, v);
      pitch = rate * (close.has(n) ? 1 : .952 + random() * .096);
      stretch = rate < 1 ? rate ** -.8 : 1; bus = close.has(n) ? sum : dry;
      lib[n]();
    }
  };
}
const sfx = (() => {
  let ac, master, fx, trimK = 1, hushed = false, pitchK = 1;
  function init() {
    if (ac) { if (ac.state === 'suspended') { const p = ac.resume(); if (p && p.catch) p.catch(() => { }); } return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ac.createGain(); master.gain.value = .45 * CFG.vol * CFG.sfx; master.connect(ac.destination);
    fx = makeEffects(ac, master); music.boot(ac); vox.boot(ac); sndWait(ac);
  }
  return {
    init,
    play(n, v) { if (!fx || hushed) return; if (ac.state === 'suspended') init(); fx.play(n, v, pitchK); },
    vol() { if (master) master.gain.setTargetAtTime(.45 * CFG.vol * CFG.sfx * trimK, ac.currentTime, .05); },
    /* Trim under the opening score and skip events while winding a cut forward. */
    trim(k) { trimK = k; this.vol(); }, hush(b) { hushed = !!b; },
    slow(k) { pitchK = k; }
  };
})();
/* ---- sound from the moment the page opens. The audio is built as the page loads instead of on the first click: where the browser lets a page play unasked (the site has been allowed to, or
   is trusted), the radio is on before anything has been touched. Where it does not, the engine waits suspended, the first click, tap or key anywhere wakes it, and until then a small notice
   says why the bay is quiet ---- */
function sndWait(ac) {
  const el = $('sndHint'), set = () => el.classList.toggle('on', ac.state !== 'running' && CFG.vol > 0); ac.addEventListener('statechange', set);
  setTimeout(set, 1300);   /* even a context that is allowed to run starts out suspended for a moment */
}
for (const k of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'keyup']) addEventListener(k, () => sfx.init(), true);   /* any of these may be the one the browser counts */

