/* ============ THE FRONTIER: ORBITAL SURVEY ============ */
/* The same projection supplies the nav strip, tactical map and debrief wall.
   Keep the camera fixed over the theatre so the sites don't drift under pins. */
const frontAtlas = new Map();
function frontGlobe(w, size = 512) {
  const key = w.seed + '/' + w.palette + '/' + size;
  if (frontAtlas.has(key)) return frontAtlas.get(key);
  const R = mulberry(w.seed ^ 0x94b15);
  const pins = [0,1,2,3].map(i => [(i & 1 ? 1 : -1) * (.28 + R() * .33), (i < 2 ? -1 : 1) * (.19 + R() * .4)]);
  /* Let command occupy any district without changing the mission order. */
  for (let i=3; i>0; i--) {
    const j = Math.floor(R()*(i+1));
    [pins[i],pins[j]] = [pins[j],pins[i]];
  }
  /* Deep water, shallows, lowlands, exposed rock, and scattered light. */
  const palettes = [
    [[5,34,73],[37,150,173],[57,100,72],[191,164,126],[88,179,255]],
    [[30,26,48],[101,68,77],[150,66,36],[253,188,112],[255,151,85]],
    [[8,36,56],[44,119,152],[101,143,158],[228,242,248],[135,220,255]],
    [[12,36,45],[52,137,126],[126,100,63],[247,205,142],[145,232,232]],
    [[19,16,52],[76,71,151],[112,66,82],[231,160,125],[180,157,255]],
    [[12,28,42],[23,74,95],[56,75,79],[150,176,161],[61,207,227]],
  ];
  const [sea, shelf, low, high, sky] = palettes[w.palette];
  const N = size, g = txCan(N), image = g.createImageData(N,N), d = image.data;
  const land = hfNoise(N, 5, N > 128 ? 7 : 5, w.seed, .63), air = hfNoise(N, 8, N > 128 ? 7 : 4, w.seed + 13, .63);
  const border = new Uint8Array(N*N), relief = new Float32Array(N*N);
  const sample = (h,u,v) => h[(((v * N) | 0) & (N-1)) * N + (((u * N) | 0) & (N-1))];
  /* Large-scale coastlines and small mountain folds. Distort the districts
     separately from the terrain so the border can cross the sea. */
  const tide = .455 + R() * .09, storm = .4 + R() * .23;
  for (let y = 0, i = 0; y < N; y++) {
    const b = (2*y + 1)/N - 1, span = Math.sqrt(1 - b*b), v = .5 + Math.asin(b)/PI;
    for (let x = 0; x < N; x++, i++) {
      const a = (2*x + 1)/N - 1;
      if (Math.abs(a) > span) continue;
      const u = .5 + Math.asin(a/span)/PI, warp = sample(air,u,v)-.5;
      const h = sample(land, u + .16*warp, v + .09*warp);
      let best = 10, region = 0;
      const dx = a + warp * .6, dy = b + (sample(land, v, u)-.5) * .65;
      for (let j = 0; j < 4; j++) {
        const p = pins[j], dist = (dx-p[0])**2 + (dy-p[1])**2;
        if (dist < best) { best = dist; region = j; }
      }
      border[i] = region;
      const p = pins[region], near = (a-p[0])**2 + (b-p[1])**2;
      relief[i] = h - tide + .3 * Math.max(0, 1-near*21)**2 + .08 * b*b;
    }
  }
  /* A low sun, glancing reflections on the day side and warm settlement
     lights after dark. Wind the cloud field round a low pressure system. */
  for (let y = 0, i = 0; y < N; y++) {
    const b = (2*y + 1)/N - 1, span = Math.sqrt(1-b*b), v = .5 + Math.asin(b)/PI;
    for (let x = 0; x < N; x++, i++) {
      const a = (2*x + 1)/N - 1;
      if (Math.abs(a) > span) continue;
      const z = Math.sqrt(Math.max(0, 1-a*a-b*b)), u = .5 + Math.asin(a/span)/PI;
      const sun = -.78*a - .49*b + .38*z, day = smooth(clamp(sun+.25,0,1));
      const rim = (1-z)**3, halo = (.065 + .72*rim + .08*(1-z)) * (.17 + day);
      const h = relief[i], seaK = smooth(clamp(1+h*14,0,1)), coast = Math.abs(h);
      const rough = clamp((relief[i+1] - relief[i-1] + relief[i+N] - relief[i-N]) * 8, -.55, .55) || 0;
      const peaks = clamp(h*4.8 + .09,0,1), glint = 78 * Math.max(0, -.47*a - .29*b + .83*z)**38;
      const q = u-storm, t = v-.38, spin = 2.7*Math.exp(-63*(q*q+t*t));
      const cu = storm + q*Math.cos(spin)-t*Math.sin(spin), cv = .38 + t*Math.cos(spin)+q*Math.sin(spin);
      const wisps = sample(air,cu + .15*h, cv + .06*Math.sin(10*cu+4*cv) + .12*h);
      const clouds = smooth(clamp((wisps-.51)*5.9,0,1)) * .87;
      const town = h > -.005 && h < .055 && sun < .3 && R() < .10 && sample(air,v,u) > .48 ? R()*(1-day) : 0;

      const ice = smooth(clamp((Math.abs(b) + .33*h - .87)*10,0,1));
      for (let k = 0; k < 3; k++) {
        const ground = h < 0 ? lerp(sea[k],shelf[k],seaK) : lerp(low[k],high[k],peaks);
        const value = lerp(ground, 236, ice) * (.08 + day * (.88 + (h>0 ? rough*.85 : 0))) + (h<0 ? glint : 0);
        const lit = lerp(value, 242 * (.07 + day), clouds) + town * (k===0 ? 360 : k===1 ? 200 : 68);
        d[4*i+k] = lit + sky[k]*halo + rim*day*108;
      }
      d[4*i+3] = 255;
    }
  }
  g.putImageData(image,0,0);
  const globe = { canvas: g.canvas, pins, sky, border };
  if (frontAtlas.size >= 12) frontAtlas.delete(frontAtlas.keys().next().value);
  frontAtlas.set(key,globe);
  return globe;
}
function frontTerritory(cv, world, path, won, target = -1) {
  const g = cv.getContext('2d'), M = frontGlobe(world), N = cv.width;
  const ally = [49,225,153], enemy = [243,60,30], neutral = [176,219,247], gold = [255,190,65];
  g.drawImage(M.canvas,0,0);
  const im = g.getImageData(0,0,N,N), d = im.data;
  for (let i = 0; i < M.border.length; i++) {
    if (!d[4*i+3]) continue;
    const j = M.border[i], held = won || path.includes(j), hostile = j === 3 || path.length === 2;
    const edge = M.border[i-1] !== j || M.border[i-N] !== j || M.border[i+1] !== j || M.border[i+N] !== j;
    const strength = edge ? .83 : held ? .30 : hostile ? .20 : .035;
    const ink = edge && j === target ? gold : held ? ally : hostile ? enemy : neutral;
    for (let k = 0; k < 3; k++) d[4*i+k] = lerp(d[4*i+k],ink[k],strength);
  }
  g.putImageData(im,0,0);
}
function frontMap(p) {
  frontTerritory($('frontChart'), p.world, p.r.path, !p.live && p.world.turn < CO.front.clears, p.live ? frontDesk.target : -1);
  for (const el of $('frontWin').querySelectorAll('[data-orb]')) {
    const w = frontWorld(+el.dataset.orb);
    el.getContext('2d').drawImage(frontGlobe(w,128).canvas,0,0);
  }
  frontSpace(p.world);
}
/* Seed the sky separately so it stays still when a different site is selected. */
function frontSpace(w) {
  const cv = $('ftSpace'), g = cv.getContext('2d'), W = cv.width, H = cv.height, R = mulberry(w.seed);
  g.fillStyle = '#030911'; g.fillRect(0,0,W,H);
  const light = (x,y,r,col) => {
    const grad = g.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,col); grad.addColorStop(1,'transparent'); g.fillStyle = grad; g.fillRect(x-r,y-r,r*2,r*2);
  };
  g.globalCompositeOperation = 'lighter';
  for (let i=0; i<130; i++) {
    const x = R()*W;
    light(x,H*.78 - x*.30 + R()*240-120,R()*165+16,i%3 ? '#3079aa0c' : '#bf846412');
  }
  for (let i=0; i<1600; i++) {
    const x = R()*W, y = R()*H, r = R()**6;
    g.globalAlpha = R()*.8+.1; g.fillStyle = i%5 ? '#b2d9ff' : '#ffe0a8';
    g.fillRect(x,y,1+r,1+r);
    if (r > .91) light(x,y,5+r*4,'#78b8ff59');
  }
  g.globalAlpha = 1;
  light(W*.34,H*.21,202,'#438ec661'); light(W*.34,H*.21,40,'#d0f1ff65');
}
/* The survey plate uses the drop's actual hour, biome and facility. It is a
   distant elevation, not a second map of the playable field. */
function frontSurvey(n) {
  const cv = $('ftLook'), g = cv.getContext('2d'), R = mulberry(n.seed), W = cv.width, H = cv.height;
  const night = n.tod === 'night' || n.biome === 'lunar', fire = n.biome === 'volcanic';
  const horizon = fire ? '#ff6e34' : night ? '#4d7999' : n.tod === 'dusk' ? '#ff9e58' : n.tod === 'dawn' ? '#ffd696' : BIOMES[n.biome].css;
  const grad = g.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,night ? '#051122' : '#24415a'); grad.addColorStop(.62,horizon); grad.addColorStop(1,'#060f21');
  g.fillStyle = grad; g.fillRect(0,0,W,H);
  const rect = (x,y,w,h,c) => { g.fillStyle = c; g.fillRect(x,y,w,h); };
  const disk = (x,y,r,c) => { g.fillStyle = c; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); };
  const line = (x,y,u,v,c,w=1) => { g.strokeStyle=c; g.lineWidth=w; g.beginPath(); g.moveTo(x,y); g.lineTo(u,v); g.stroke(); };
  if (night) for (let j=0;j<230;j++) rect(R()*W,R()*130,1,1,'#f9faffbd');
  const x = R()>.5 ? 140 : 658, y = 60+R()*45;
  const glow = g.createRadialGradient(x,y,1,x,y,165);
  glow.addColorStop(0,'#fff2caaa'); glow.addColorStop(1,'#ffaf3600'); rect(0,0,W,H,glow);
  disk(x,y,night ? 33 : 28, night ? '#ccedffad' : '#fffcd8');
  if (night) disk(x+12,y-6,29,'#2037589e');
  for (let j=0;j<84;j++) rect(R()*W,R()*120,R()*155,1+R()*3,'#f5e3d813');
  const wood = ['forest','jungle'].includes(n.biome), city = n.biome==='urban';
  for (let k=0;k<3;k++) {
    const col = ['#2330455e','#192737a1','#071729ce'][k];
    let h = 0, v = 0;
    for (let i=0;i<W;i++) {
      v = v*.87 + (R()-.5)*1.6 - h*.012; h += v;
      const top = 125 + k*23 + h - Math.abs(i-W*.5)*.116;
      rect(i,top,1,H,col);
      if (wood && R()<.23) line(i,top,i,top-18*R(),col,2);
      if (city && R()<.06) rect(i,top-R()*62,R()*25,90,col);
    }
  }
  const ink = '#0c1722', lamp = fire ? '#fffac8' : '#ffba61';
  const tower = (x,y,w,h,c) => {
    rect(x,y,w,h,c); rect(x+3,y-5,w*.43,5,c);
    rect(x,y,w,2,'#aebbc486');
    for (let j=0;j<w-6;j+=6) for (let k=6;k<h;k+=9)
      if (R()<.33) rect(x+3+j,y+k,3,2,R()>.18 ? lamp : '#7ad7ff');
  };
  for(let j=0;j<48;j++) {
    const x = R()*W, y = 115+R()*57;
    tower(x,y,10+R()*40,182-y,'#192531dd');
  }
  /* Silhouettes of the relay dishes, reactor stacks, defensive walls,
     substations, hangars and command spire against the horizon. */
  if (n.site === 0 || n.site === 5) {
    for (const [x,y,r] of [[260,99,42],[425,76,65],[570,117,34]]) {
      rect(x-8,y,16,165-y,ink);
      g.save(); g.translate(x,y); g.rotate(n.site===0 ? -.43 : .56);
      g.beginPath(); g.arc(0,-r*.45,r,.15*PI,.85*PI); g.fillStyle=ink; g.fill();
      line(-r*.66,0,0,-r*.45,ink,3); line(r*.66,0,0,-r*.45,ink,3);
      disk(0,-r*.45,3,'#ff583d'); g.restore();
    }
  } else if (n.site === 1) {
    for (const x of [296,450]) {
      for (let j=0;j<105;j++) {
        const r=31+.009*(j-38)**2;
        rect(x-r,54+j,r*2,1,ink); rect(x-r+3,54+j,6,1,'#324352');
      }
      rect(x-47,52,94,6,ink); rect(x-38,73,76,3,'#9e4933');
      for(let j=0;j<29;j++) disk(x+j*3+R()*24,53-j*2,9+R()*11,'#e0dadd1f');
    }
  } else {
    for (let j=0;j<5;j++) {
      const x=241+74*j, y=(n.site===-1 ? 26+34*Math.abs(j-2) : n.site===2 ? 76+20*(j%2) : n.site===3 ? 69 : 99);
      if (n.site===3) {
        line(x,159,x+18,y,ink,6); line(x+36,159,x+18,y,ink,6);
        rect(x-7,y+16,50,6,ink);
        if(j<4) line(x+20,y+18,x+92,y+18,ink,2);
      } else {
        tower(x,y,58,163-y,ink);
        if(n.site===4) rect(x+6,y+8,46,43,'#070c13');
        else rect(x-6,y+5,70,8,ink);
      }
      rect(x+17,y-23,3,30,ink); disk(x+18,y-23,2,'#ff6449');
    }
  }
  rect(0,158,W,H,'#0a1520');
  for(let j=0;j<72;j++) {
    const u=R()*W;
    line(u,164+R()*32,u+R()*66,169+R()*32,'#263744');
    rect(u,154,4,2,j%3 ? '#ff963a' : '#b4eaff');
  }
  for(let i=0;i<H;i+=4) rect(0,i,W,1,'#12233742');
}
