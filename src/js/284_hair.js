/* ============ CREW: HAIR ============ */
/* Four bundles share a mipmapped atlas. Each fibre has its own curl, value and
   end point. The alpha cut leaves gaps at the fringe without sorting layers. */
function hairAtlas() {
  const R = mulberry(7147), N = 512, bytes = new Uint8Array(N * N * 4);
  for (let lane = 0; lane < 4; lane++) {
    for (let i = 0; i < 143; i++) {
      const a = i < 118 ? (i / 118 - .5) * 92 : (R() - .5) * 115;
      const phase = TAU * R(), curl = R() * 6 - 3, drift = R() * 15 - 7.5;
      const tone = clamp(.51 + .21 * Math.sin(a * .29 + lane) + .59 * (R() - .5), .06, .96);
      const start = R() ** 1.25 * .14, end = 1 - .19 * R() ** 1.4 - .19 * (a / 58) ** 2;
      for (let y = 0; y < N; y++) {
        const t = y / (N - 1);
        if (t < start || t > end) continue;
        const x = 64 + a + Math.sin(phase + t * 7) * curl + drift * t * t + 3 * Math.sin(t * 9 + lane + a * .06);
        const w = Math.min(1, (t - start) * 60, (end - t) * 18);
        for (let j = Math.floor(x) - 1; j < x + 1.5; j++) {
          const coverage = clamp(1.25 * w - Math.abs(j - x), 0, 1);
          if (coverage <= 0 || j < 0 || j >= 128) continue;
          const k = (y * N + lane * 128 + j) * 4;
          bytes[k] = lerp(bytes[k], tone * 255, coverage);
          bytes[k + 1] = lerp(bytes[k + 1], 128 + 95 * Math.sin(phase + t * 9), coverage);
          bytes[k + 2] = lerp(bytes[k + 2], 128 + (j - x) * 91, coverage);
          bytes[k + 3] = lerp(bytes[k + 3], 255, coverage);
        }
      }
    }
  }
  const tex = new THREE.DataTexture(bytes, N, N);
  tex.generateMipmaps = true; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.anisotropy = 2; tex.needsUpdate = true;
  return tex;
}

HUM.hair = new THREE.MeshStandardMaterial({
  map: hairAtlas(), vertexColors: true, alphaTest: .31, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .79, envMapIntensity: .19
});
/* A broad ribbon of reflected light follows the direction of growth. Two
   shifted lobes let the warm pigment and cool skylight break up independently. */
HUM.hair.onBeforeCompile = sh => {
  sh.uniforms.stubble = { value: crewSurface };
  const varying = 'varying vec4 vFiber;\n';
  sh.vertexShader = varying + 'attribute vec4 fiber;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    vFiber=vec4(normalMatrix*fiber.xyz,fiber.w);
  `);
  sh.fragmentShader = varying + 'uniform sampler2D stubble;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      vec4 bundle=texture2D(map,vMapUv);
      if (vFiber.w>.5) {
        float grain=texture2D(stubble,vMapUv*vec2(5.,1.6)).b;
        bundle=vec4(.49+.74*(grain-.5),.5,.5,1.);
      }
      float root=smoothstep(.02,.17,vMapUv.y);
      float coverage=bundle.a*mix(root,smoothstep(0.,.115,vMapUv.y+(.5-bundle.r)*.24),vFiber.w);
      diffuseColor.a*=coverage;
      vec3 strand=bundle.rgb/max(.12,bundle.a);
      diffuseColor.rgb*=.41+1.09*strand.r;
    `).replace('#include <opaque_fragment>', `
      vec3 V=normalize(vViewPosition), T=normalize(vFiber.xyz);
      vec3 H=normalize(V+mat3(viewMatrix)*vec3(-.38,.82,.25));
      float tilt=dot(T,H)+.21*(strand.g-.5)+.26*(strand.b-.5);
      float lobe=exp(-42.*tilt*tilt);
      float glint=exp(-72.*(tilt+.22)*(tilt+.22));
      float edge=pow(max(0.,1.-abs(dot(normal,V))),3.);
      vec3 tint=sqrt(max(vec3(0.),diffuseColor.rgb));
      outgoingLight+=(vec3(.041,.049,.064)*lobe+(.16*glint+.11*lobe)*tint+vec3(.032,.059,.081)*edge)
        *(.25+1.23*strand.r)*(.35+.65*max(0.,dot(normal,H)))*(1.-.78*vFiber.w);
      #include <opaque_fragment>
      gl_FragColor.a=smoothstep(.18,.83,coverage);
    `);
};

/* Track the head in world space, including weight shifts, footsteps and turns.
   Spring back towards rest under gravity. Four relative shapes bend the free
   ends on the GPU, including in the shadow pass. */
function hairSpring(head, mesh, loose) {
  const pos = V3(), prev = V3(), rotation = new THREE.Quaternion(), last = new THREE.Quaternion();
  const local = V3(), down = V3(), target = new THREE.Vector4(), speed = new THREE.Vector4(0, 0, 0, 0);
  const bend = mesh.morphTargetInfluences, rate = loose ? 15 : 23;
  let ready = false;
  return dt => {
    if (dt <= 0) return;
    head.updateWorldMatrix(true, false);
    pos.setFromMatrixPosition(head.matrixWorld);
    rotation.setFromRotationMatrix(head.matrixWorld).normalize();
    /* Ignore the first pose, scene changes and jumps after a pause. */
    const reset = !ready || dt > .16 || prev.distanceToSquared(pos) > .25;
    if (reset) {
      prev.copy(pos); last.copy(rotation); ready = true;
      speed.set(0, 0, 0, 0); bend.fill(0);
      return;
    }
    local.subVectors(prev, pos).applyQuaternion(_q3.copy(rotation).invert()).multiplyScalar(1 / dt);
    down.set(0, -1, 0).applyQuaternion(_q3);
    _q3.multiply(last);
    const spin = 2 * _q3.y * Math.sign(_q3.w) / dt;
    prev.copy(pos); last.copy(rotation);
    target.set(1.9 * down.x + local.x * .77, local.y * .93, 1.85 * down.z + local.z * .35, .29 * spin);
    const n = Math.ceil(dt * 90), step = dt / n;
    for (let i = 0; i < 4; i++) {
      const force = clamp(target.getComponent(i), -1, 1);
      let v = speed.getComponent(i);
      for (let j = 0; j < n; j++) {
        v += ((force - bend[i]) * rate - 1.07 * v) * rate * step;
        bend[i] += v * step;
      }
      speed.setComponent(i, v);
    }
  };
}

/* Guides are in millimetres, in the same frame as the skull. Build the entire
   cut as one indexed mesh. Fine locks between the broad layers break the edge. */
function crewHair(h, mesh, MH, HR) {
  const { cut, part, streak, look: { seed, fw, fh } } = h.profile;
  const bob = cut === 'bob', knot = cut === 'knot', sweep = cut === 'sweep', crest = cut === 'crest';
  const C = h.C.hair, R = mulberry(seed * 83 + 131), vary = n => (2 * R() - 1) * n;
  const pos = [], normals = [], colors = [], uv = [], fibers = [], index = [], shapes = [[], [], [], []];
  const scaled = ([x, y, z]) => V3(x * fw, y * fh, z);
  function lock(points, width, flex, shade = 1, col = C, centre) {
    const curve = new THREE.CatmullRomCurve3(points.map(scaled)), lane = Math.floor(R() * 4), flip = R() < .5;
    const fine = width < 6, n = points.length * 2 + (flex > .3 ? 4 : 1), cols = fine ? 2 : 3;
    const start = pos.length / 3, depth = width * (.16 + .12 * R()), phase = R() * TAU;
    const tone = tintC(col, shade * (.82 + R() * .32)), pivot = centre ? scaled(centre) : V3(0, 158 * fh, -12);
    const strand = V3(), dir = V3(), across = V3(), out = V3(), normal = V3(), point = V3(), prev = V3();
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      curve.getPoint(t, strand); curve.getTangent(t, dir);
      out.subVectors(strand, pivot);
      if (!centre) { out.x *= 1.32; out.y = Math.max(0, out.y); }
      across.crossVectors(out, dir).normalize();
      if (across.dot(prev) < 0) across.negate();
      prev.copy(across); out.crossVectors(dir, across);
      const arc = Math.sin(t * PI), long = bob && width >= 10;
      const w = (.08 + 1.02 * arc ** (long ? .46 : .66)) * (1 - .89 * t ** (long ? 8 : 5));
      const bend = flex * t * t * (.93 + .11 * Math.sin(phase + 5 * t)) * h.he;
      for (let j = 0; j < cols; j++) {
        const u = j / (cols - 1), a = 2 * u - 1;
        point.copy(strand).addScaledVector(across, (a + .085 * Math.sin(phase + 8 * t)) * width * w)
          .addScaledVector(out, depth * w * (fine ? 0 : 1 - a * a));
        const x = point.x * .001, z = point.z * .001;
        point.multiplyScalar(.001).applyMatrix4(MH);
        pos.push(point.x, point.y, point.z);
        normal.copy(out).addScaledVector(across, a * .29).normalize();
        normals.push(normal.x, normal.y, normal.z);
        fibers.push(dir.x, dir.y, dir.z, 0);
        const k = (.37 + .59 * arc + .25 * t) * (1 - .19 * a * a);
        colors.push(tone.r * k, tone.g * k, tone.b * k);
        uv.push((lane + (flip ? 1 - u : u)) * .25, t);
        shapes[0].push(.026 * bend, 0, 0);
        shapes[1].push(0, .012 * bend, 0);
        shapes[2].push(0, 0, .027 * bend);
        shapes[3].push(z * .23 * bend, 0, -x * .23 * bend);
        if (j && i) {
          const k = start + i * cols + j;
          index.push(k - cols - 1, k - 1, k, k - cols - 1, k, k - cols);
        }
      }
    }
  }
  /* Vary the line around the ears and nape. Blend a close shave into the
     temples of the shorter cuts. The dark underlayer follows the cranium. */
  const short = !bob && !sweep && !knot;
  const scalp = (a, y, off) => {
    const p = hPt(hRing(HR, y * fh * .001), PI / 2 - a, off * .001);
    return [p.x * 1000 / fw, y, p.z * 1000];
  };
  const edge = [[0, 183], [.32, 187], [.75, 171], [1.08, 151], [1.27, 112], [1.44, 140], [1.78, 142], [2.04, 106], [2.25, 72], [2.58, 56], [PI, 54]];
  const line = a => linT(edge, Math.abs(a)) + 1.8 * Math.sin(a * 23 + seed) + 1.1 * Math.sin(a * 33);
  const base = tintC(C, .48);
  for (let i = 0; i <= 80; i++) {
    const a = (i / 40 - 1) * PI, y = line(a), fade = short ? smooth(clamp((Math.abs(a) - .62) * 2, 0, 1)) : 0;
    const skin = mixC(h.C.skin, base, .09);
    for (let j = 0; j <= 16; j++) {
      const t = j / 16, height = lerp(y, 246, t), xyz = scalp(a, height, .1 + 3.6 * t);
      xyz[1] += 4 * t ** 5;
      const p = scaled(j === 16 ? [0, 253, -18] : xyz).multiplyScalar(.001).applyMatrix4(MH);
      const n = V3(xyz[0] * 1.4, Math.max(0, height - 152), xyz[2] + 10).normalize();
      const c = skin.clone().lerp(base, .25 + .75 * smooth(clamp((height - y) / (11 + fade * 56), 0, 1)));
      const k = pos.length / 3;
      pos.push(p.x, p.y, p.z); colors.push(c.r, c.g, c.b); normals.push(n.x, n.y, n.z);
      fibers.push(n.x * n.y, n.y * n.y - 1, n.z * n.y, 1);
      uv.push(i / 80, t);
      for (const shape of shapes) shape.push(0, 0, 0);
      if (i && j) index.push(k - 18, k - 1, k, k - 18, k, k - 17);
    }
  }
  /* The nape flows down from the crown or up into a knot. */
  for (let i = -22; i < 22; i++) {
    const a = i * PI / 22 + vary(.025), b = Math.abs(a), y = line(a), side = Math.sign(a);
    if (knot) {
      const p = [scalp(a, y - 9, -2), scalp(a * 1.05, y + 11, 4), scalp(a * 1.08, lerp(y, 234, .51), 9)];
      if (b < 1.35) {
        const u = b / 1.35;
        p.push([side * (8 + 61 * u), 258 - 65 * u * u, -4 + 12 * u],
          [side * (6 + 52 * u), 251 - 47 * u * u, -68]);
      } else {
        p.push(scalp(side * (1.98 + (b - 1.35) * .67), 196 + 11 * Math.cos(b), 11));
      }
      p.push([side * Math.sin(b) * 34, 225 + 20 * Math.cos(b), -114], [0, 233, -115]);
      lock(p, 15 + vary(2), .045);
      if (streak && i * part >= 3 && i * part <= 5) {
        const stripe = p.map(([x, v, z], j) => [x + (j > 0 ? 2.5 * side : 0), v + (j > 1 ? 3 : 0), z + (j === 1 || j === 2 ? 3 : 0)]);
        lock(stripe, Math.abs(i) === 4 ? 6 : 2, .06, 1.15, streak);
      }
      if (b < 1.3) for (let j = 0; j < 2; j++) {
        const d = a + vary(.1);
        lock([scalp(d, line(d) - 4 + vary(4), -1.7), scalp(d, line(d) + 6, 2.5),
          scalp(d + .07, line(d) + 22, 6), p[2], p[3]], .43 + R() * .72, .11, .89);
      }
    } else if (bob && b > 1.08) {
      const turn = a + vary(.06), x = Math.sin(turn), z = Math.cos(turn), length = -27 + vary(17);
      const p = [scalp(a - .12, 237, 2), scalp(a, 204, 12), scalp(turn, 159, 15),
        [x * 93, 99, z * 111 - 12], [x * 97 + part * 4, 48, z * 101 - 16],
        [x * (87 + vary(8)) + part * 7, length, z * 97 - 9]];
      lock(p, 20 + vary(4), .78 + vary(.16), .9);
      lock(p.map(([u, v, w], j) => [u + x * 5, v + (j < 3 ? 3 : vary(16)), w + z * 4]), 5, .95, 1.18);
    } else if (b > .88) {
      const dir = side * .19, end = short ? y + (190 - y) * (.24 + vary(.12)) : y - 5;
      lock([scalp(a - dir, 243, 1), scalp(a - dir * .8, 218, 8),
        scalp(a - dir * .4, lerp(end, 216, .55), 7), scalp(a, end + 7, short ? 2 : 4), scalp(a + dir, end - 22 + vary(9), 0)],
        17 + vary(3), .09, .85);
    }
  }
  if (bob || sweep) {
    /* Arch away from a side part. A few uneven layers fall in front of
       the hairline, while the inner layers tuck in behind the ears. */
    for (let i = -6; i <= 6; i++) {
      const a = PI - i * .12;
      const p = [[i * 2, 242, -14], [i * 5, 254 - Math.abs(i) * 2, -45],
        scalp(a, 224, 16), scalp(a, 180, 18)];
      if (bob) p.push(scalp(a, 113, 16), [i * 11, 49, -121 + i * i * .73], [i * 11, -27 + i * i * .3, -98 + i * i * .56]);
      else p.push(scalp(a, 96 + 9 * Math.sin(i * 4), 11));
      lock(p, 18, bob ? .7 : .23, .94);
    }
    for (const side of [-1, 1]) {
      const wide = side !== part;
      for (let i = 0; i < 16; i++) {
        const u = i / 15, arc = Math.sin(PI * u), fall = (wide ? bob ? 27 : 43 : 8) * (1 - u) ** 3;
        const p = [
          [part * (24 - u * 15) - side * 5 + vary(2), 192 + arc * 52 - 3 * u, 77 - 178 * u],
          [part * (wide ? 11 : 28) - part * u * 14, 209 + arc * 46 - 7 * u - fall * .35, 86 - 185 * u],
          [side * (wide ? 24 : 58), 222 + 44 * arc - 12 * u - fall + vary(2) - (wide ? 0 : 14), 91 - 196 * u - (wide ? 0 : 19 * (1 - u))],
          [side * (67 + 12 * arc - 21 * u ** 2), 190 + 31 * arc - fall + vary(3), 71 - 175 * u],
          [side * (84 + 6 * arc - 39 * u ** 3), 140 + 38 * u + vary(3), 43 - 161 * u]
        ];
        if (bob) {
          const wave = Math.sin(u * 8 + seed) * 5;
          p.push([side * (87 + wave - 19 * u ** 3), 92 + 25 * u, 50 - 155 * u],
            [side * (94 + vary(5) - 20 * u ** 3), 35 + 30 * u, 50 - 160 * u + wave],
            [side * (69 + vary(7) - 13 * u ** 3) + part * 4, -21 + vary(12) - 14 * u, 56 - 151 * u + vary(6)]);
        } else {
          p[4][1] -= wide ? 13 * (1 - u) : 0;
          p.push([side * (73 - 38 * u ** 3), 87 + 44 * u + vary(14), 15 - 131 * u]);
        }
        /* Tuck the short rear locks beneath the fall at the back. */
        for (const v of p) v[2] += u ** 6 * 14;
        const flex = bob ? .89 : .44;
        lock(p, 18 + vary(3), flex, 1.04);
        const fringe = p.map(([x, y, z], j) => [x + (j > 2 ? side * (3 + vary(3)) : 0),
          y + (j < 3 ? 5 : j > 3 ? -8 : 0) + vary(3), z + 4 * Math.cos(PI * u) + vary(3)]);
        lock(fringe, 3.3 + vary(1.3), flex * 1.23, 1.27);
      }
    }
    /* Flyaways and the shorter front layer follow the part across the brow.
       A coloured streak splits into fine threads as it passes the temple. */
    const s = -part, low = (sweep ? 43 : 25) + (seed % 5) * 2;
    for (let i = 0; i < 13; i++) {
      const u = i / 12, fall = low * (1 - u) ** 2, d = 4 * Math.sin(PI * u);
      const p = [
        [-s * (18 + vary(4)), 183 + 18 * u, 81 - u * 13],
        [-s * 6, 193 + 27 * u - fall * .29, 95 - u * 10 + d],
        [s * (27 + vary(5)), 190 + 24 * u - fall * .59, 94 - u * 8 + d + vary(2)],
        [s * (61 + vary(4)), 171 + 24 * u - fall * .86, 75 - u * 6 + vary(3)],
        [s * 77, 142 + 28 * u - fall * .32, 56 - u * 9],
        [s * (78 + vary(4)), 89 + 45 * u, 48 - u * 13]
      ];
      const dyed = streak && (i === 5 || i === 6 || i === 8);
      if (dyed) for (let j = 1; j <= 3; j++) p[j][2] += 6;
      lock(p, i < 2 ? .52 + R() * .42 : dyed ? 2.8 : 7 + R() * 2, .74, 1.06, dyed ? streak : C);
    }
  }
  if (bob) {
    /* Dense inner layer at the jaw, curled inwards at the collar. */
    for (const side of [-1, 1]) for (let j = 0; j < 9; j++) {
      const u = j / 8, z = 42 - u * 130;
      lock([[side * 61, 185, z * .66], [side * 84, 143, z * .8],
        [side * 84, 83, z], [side * 88, 29, z], [side * 69, -16 + vary(13), z + 11]],
        24, .67, .74);
    }
  }
  if (!short) {
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) {
      const a = s * (.83 + vary(.12)), lift = vary(8);
      const p = [scalp(a, 197, -3), scalp(a * 1.04, 183, 7),
        [s * (68 + vary(2)), 159 + lift, 70 + vary(3)], [s * (69 + vary(3)), 117 + lift, 67 + vary(5)],
        [s * (67 + vary(3)), 84 + lift, 69 + vary(5)], [s * 74, (bob ? 24 : 65) + vary(15), 65]];
      lock(p, .5 + .36 * R(), .98, 1.24);
    }
    for (const s of [-1, 1]) for (let j = 0; j < 7; j++) {
      const d = 1.55 * j, length = (bob ? -18 : 59) + vary(16);
      const p = [[s * 47, 189, 57], [s * (64 + d), 164, 70 - d], [s * (66 + d), 131, 68 - d],
        [s * (73 + d), 105, 65 - d], [s * (68 + d + vary(4)), length, 55 - d + vary(5)]];
      lock(p, j < 2 ? .65 : bob ? 5 : 2.9, (bob ? 1 : .77) + vary(.18), 1.06);
    }
  }
  if (short) {
    /* Uneven brush-back. The sides have a lower lift and shorter tips. */
    const flat = cut === 'flat';
    for (let i = -16; i <= 16; i++) {
      const u = i / 16, x = 66 * u, fade = Math.abs(u) ** 1.7, lift = (crest ? 28 : flat ? 9 : 5) + vary(5);
      const rake = part * (crest ? 12 : flat ? 17 : 7) + vary(7);
      const a = Math.asin(x / 73);
      const p = [scalp(a, line(a) - 8, -3),
        [x + rake * .22, 200 - 22 * fade + vary(4), 88 - 40 * fade + vary(3)],
        [x + rake * .73, 224 - 36 * fade + lift * .45, 82 - 38 * fade + vary(5)],
        [x + rake, 247 - 38 * fade + lift, 42 - 23 * fade + vary(7)],
        [x * .89 + rake * .81, 254 + lift * .77 - 43 * fade, -12 + vary(8)],
        [x * .81 + rake * .42, 239 + lift * .4 - 37 * fade, -79 + vary(7)],
        [x * .72, 197 - 23 * fade + vary(17), -110 + 21 * fade]];
      lock(p, 12 + vary(3), crest ? .39 : .22, 1.02);
      lock([scalp(a, line(a) - 4 + vary(3), -2), scalp(a, line(a) + 7, 2.5),
        [x + rake * .39, 216 - 30 * fade, 84 - 46 * fade], p[3]], 3.5 + vary(1.3), .19, .77);
      if (crest || flat) {
        lock(p.map(([x, y, z], j) => [x * .93, y - (j > 1 ? lift * .63 : 0), z - 5]), 13, .13, .86);
      }
      const tip = p.map(([x, y, z], j) => j ? [x + vary(7) + rake * j * .26, y + (j > 1 ? 6 : 0) + vary(6), z + vary(5)] : [x, y, z]);
      if (!flat && R() < .75) tip.splice(crest ? 5 : 4);
      lock(tip, .82 + R() * 1.32, .55, 1.31);
    }
  }
  if (knot) {
    const centre = [0, 234, -101];
    for (let i = 0; i < 21; i++) {
      const a = i * TAU / 21, r = 46 + vary(6), points = [];
      for (let j = 0; j <= 6; j++) {
        const b = j * PI / 6, c = a + .17 * j, w = 13 + r * Math.sin(b) * .8;
        points.push([w * Math.cos(c), 234 + w * Math.sin(c), -101 + 41 * Math.cos(b)]);
      }
      lock(points, 14 + vary(4), .1, .94, C, centre);
    }
  }
  const geo = new THREE.BufferGeometry(), attr = a => new THREE.Float32BufferAttribute(a, 3);
  geo.setAttribute('position', attr(pos)); geo.setAttribute('normal', attr(normals));
  geo.setAttribute('color', attr(colors)); geo.setAttribute('fiber', new THREE.Float32BufferAttribute(fibers, 4));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(index);
  geo.morphTargetsRelative = true; geo.morphAttributes.position = shapes.map(attr);
  const hair = mesh(h.head, geo, HUM.hair);
  h.hairSwing = hairSpring(h.head, hair, bob || sweep);
}
