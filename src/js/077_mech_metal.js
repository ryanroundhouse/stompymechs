/* ============ PRESSED ARMOUR, HARDWARE AND RIGID MESHES ============ */
/* A pressing has clipped corners, two bevels and an independently tapered and swept crown.
   Each facet has its own normals. The two broad faces take a whole wear tile. */
function mechPlate(p, mt, w, h, d, x, y, z, tx = .86, tz = .83, dx = 0, dz = 0, cut = .22) {
  const key = ['press', w, h, d, tx, tz, dx, dz, cut].join(',');
  let geo = geoC[key];
  if (!geo) {
    const pos = [], uv = [], ix = [], bevel = Math.min(w, h, d, w * tx, d * tz) * .105;
    const ring = (t, inset) => {
      const X = w * .5 * lerp(1, tx, t) - inset, D = d * .5 * lerp(1, tz, t) - inset;
      return [[-1 + cut * 2, 1], [1 - cut * 2, 1], [1, 1 - cut * 2], [1, -1 + cut * 2],
        [1 - cut * 2, -1], [-1 + cut * 2, -1], [-1, -1 + cut * 2], [-1, 1 - cut * 2]]
        .map(([a, b]) => [X * a + dx * t, (t - .5) * h, D * b + dz * t]);
    };
    const rings = [ring(0, bevel), ring(bevel / h, 0), ring(1 - bevel / h, 0), ring(1, bevel)];
    for (let k = 0; k < 3; k++) for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, n = pos.length / 3, a = rings[k], b = rings[k + 1];
      pos.push(...a[i], ...a[j], ...b[j], ...b[i]); ix.push(n, n + 1, n + 2, n, n + 2, n + 3);
      const v = k === 1 ? 1 : .05, u = i % 2 ? .25 : 1; uv.push(0, 0, u, 0, u, v, 0, v);
    }
    for (const k of [0, 3]) {
      const n = pos.length / 3;
      for (const pt of rings[k]) { pos.push(...pt); uv.push(.5 + (pt[0] - (k ? dx : 0)) / (k ? w * tx : w), .5 - (pt[2] - (k ? dz : 0)) / (k ? d * tz : d)); }
      for (let j = 1; j < 7; j++) ix.push(n, n + j + (k ? 0 : 1), n + j + (k ? 1 : 0));
    }
    geo = geoC[key] = new THREE.BufferGeometry(); geo.setIndex(ix);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals();
  }
  return fin(p, new THREE.Mesh(geo, mt), x, y, z, 0, 0, 0);
}
const MECH_BRASS = std({ color: 0xc88849, metalness: .7, roughness: .45 });
function mechPipe(p, mt, r, ...points) {
  const k = 'pipe,' + r + ',' + points.join(',');
  const geo = geoC[k] || (geoC[k] = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v => V3(...v))), points.length * 2, r, 6, false));
  return fin(p, new THREE.Mesh(geo, mt), 0, 0, 0, 0, 0, 0);
}
/* A collared bearing looking along +Z */
function mechDisc(p, m, x, y, z, r, yaw = 0, hub = m.acc) {
  /* Lay the rings straight into the parent batch. A walker has a dozen of these. */
  const dx = Math.sin(yaw) * r, dz = Math.cos(yaw) * r;
  const ring = (mt, top, base, depth, offset, n) => cyl(p, mt, r * top, r * base, r * depth, x + dx * offset, y, z + dz * offset, Z, 0, -yaw, n);
  ring(m.blk, 1, 1, .32, 0, 12);
  ring(m.joint, .78, .89, .2, .21, 12);
  ring(hub, .51, .57, .12, .36, 8);
  ring(m.blk, .24, .24, .06, .44, 6);
}
function mechGrille(p, m, w, h, x, y, z, n = 5, tilt = 0, yaw = 0) {
  const b = grp(p, x, y, z, tilt, yaw);
  mechPlate(b, m.joint, w * 1.16, h * 1.13, .26, 0, 0, -.06, .96, 1);
  box(b, m.blk, w, h, .14, 0, 0, .018);
  for (let j = 0; j < n; j++) box(b, j ? m.sec : m.acc, w * .94, h * .42 / n, .14, 0, ((j + .5) / n - .5) * h, .117, -.35);
  return b;
}
/* A stamped works number on a black enamel plate. Shared between every copy of the model. */
const mechStamp = new Map();
function mechMark(p, label, w, x, y, z, yaw = 0, tilt = 0) {
  if (!mechStamp.has(label)) {
    const map = ctex(256, 128, g => {
      g.fillStyle = '#191e21'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#f4ecda'; g.font = '900 108px Helvetica, sans-serif'; g.fillText(label, 10, 100, 146);
      g.fillStyle = '#ffac23'; for (const x of [168, 195, 222]) { g.beginPath(); g.moveTo(x, 58); g.lineTo(x + 17, 58); g.lineTo(x + 29, 18); g.lineTo(x + 12, 18); g.fill(); }
      g.fillStyle = '#d8d1bf'; g.font = 'bold 16px Menlo,monospace'; g.fillText('HOLD', 170, 80); g.fillText('CLEAR', 170, 99); g.fillRect(12, 109, 227, 3);
      speckle(g, 256, 128, 1300, .24);
    });
    mechStamp.set(label, std({ map, roughness: .66, metalness: .17 }));
  }
  box(p, mechStamp.get(label), w, w * .5, .04, x, y, z, tilt, yaw);
}

/* Weld only siblings that move as one. Keep the pivots, animated meshes, lamps and glass.
   All copies of a part, in any paint, share the same buffers. */
function mechBatch(items, palette) {
  const pos = [], norm = [], uv = [], ids = [], idx = [], v = V3(), nm = new THREE.Matrix3();
  for (const o of items) {
    const geo = o.geometry, a = geo.attributes, start = ids.length, kind = palette.indexOf(o.material);
    o.updateMatrix(); nm.getNormalMatrix(o.matrix);
    for (let i = 0; i < a.position.count; i++) {
      v.fromBufferAttribute(a.position, i).applyMatrix4(o.matrix); pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(a.normal, i).applyNormalMatrix(nm); norm.push(v.x, v.y, v.z);
      uv.push(a.uv.getX(i), a.uv.getY(i)); ids.push(kind);
    }
    const ix = geo.index;
    for (let j = 0; j < (ix ? ix.count : a.position.count); j++) idx.push(start + (ix ? ix.getX(j) : j));
  }
  const geo = new THREE.BufferGeometry(); geo.setIndex(idx);
  for (const [key, data, count] of [['position', pos, 3], ['normal', norm, 3], ['uv', uv, 2], ['finishId', ids, 1]]) geo.setAttribute(key, new THREE.Float32BufferAttribute(data, count));
  return geo;
}
function mechFit(cat, id, m, side) {
  const g = PARTS[cat][id].build(m, side);
  if (cat === 'back') packTrim(g, m, id);
  if (cat === 'arm') armTrim(g, m, id, side);
  return rigWeld(g, m, 'weld/' + cat + '/' + id + '/' + (side || 0));
}
function rigWeld(g, m, key) {
  const palette = [m.pri, m.sec, m.acc, m.joint, m.blk, M.chrome, MECH_BRASS];
  const weld = (parent, k) => {
    const parts = [];
    parent.children.forEach((o, i) => {
      if (o.isGroup) weld(o, k + '/' + i);
      else if (o.isMesh && !o.userData.tick && !o.userData.moving && palette.includes(o.material)) parts.push(o);
    });
    if (!parts.length) return;
    const geo = geoC[k] || (geoC[k] = mechBatch(parts, palette));
    parent.remove(...parts); fin(parent, new THREE.Mesh(geo, m.alloy), 0, 0, 0, 0, 0, 0);
  };
  weld(g, key); return g;
}
/* The original taper and mounting angles, with a folded perimeter. */
function mechPress(p, mt, w, h, d, tx, tz, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = mechPlate(p, mt, w, h, d, x, y, z, tx, tz, 0, 0, .16);
  o.rotation.set(rx, ry, rz); return o;
}
