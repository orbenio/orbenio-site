// Ciltli kitabı tuvale çizer: sert kapak, sırt, sayfa bloğu, bükülen yaprak. Ölçüler mm.
(function (G) {
const L = 420, H = 297, D = 1650;
const BT = 4, OX = 8, OY = 1.5, T = 38, BL = L + OX, LX = .42, LZ = .907;       // LX, LZ: ışık soldan ve yukarıdan
const lerp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, sm = t => (t = cl(t), t * t * (3 - 2 * t));
const BS = Array.from({length: 41}, (_, i) => i / 40);
const CLOTH = '#7e341e', CLOTH2 = '#5d2414';

function kur(M) {                                  // M: yaprak sayısı (iki kapak dahil), durumlar 0..M
  const cam = {s: 1, ox: 0, oy: 0, yaw: 0, tilt: 0, cx: 0, cy: H / 2, cz: 0}; let tex_ = {}, ca = 1, sa = 0, cy_ = 1, sy_ = 0;
  const view = o => { Object.assign(cam, o); ca = Math.cos(cam.tilt); sa = Math.sin(cam.tilt); cy_ = Math.cos(cam.yaw); sy_ = Math.sin(cam.yaw); };
  const pr = (x, y, z) => { const X = x - cam.cx, Y = y - cam.cy, Z = z - cam.cz, u = X * cy_ + Y * sy_, v = Y * cy_ - X * sy_, k = cam.s * D / (D - Z * ca - v * sa); return [cam.ox + u * k, cam.oy + (v * ca - Z * sa) * k]; };
  const inv = (px, py, z) => { const a = (px - cam.ox) / cam.s, b = (py - cam.oy) / cam.s, Z = z - cam.cz, v = (b * (D - Z * ca) + D * Z * sa) / (D * ca + b * sa), u = a * (D - Z * ca - v * sa) / D; return [cam.cx + u * cy_ - v * sy_, cam.cy + v * cy_ + u * sy_]; };
  const hl = v => T * cl((v - 1) / (M - 2)), hr = v => T - hl(v);
  const poly = (c, P) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
  const quad = (c, a, b, d, e, f) => { poly(c, [pr(...a), pr(...b), pr(...d), pr(...e)]); c.fillStyle = f; c.fill(); };
  const zs = BT + T * .16;                         // sırttaki sayfa dibi
  // duran sayfanın yüzeyi: dipte cilt oluğu, sonra hafif tümsek
  const rest = (h, open) => s => { const d = s * L; return lerp(BT + h, zs + (BT + h - zs) * (1 - Math.exp(-d / 10)) + 2.6 * Math.exp(-(((d - 46) / 34) ** 2)), open); };
  const S = (() => { const a = []; for (let i = 0; i <= 52; i++) { const u = i / 52; a.push(u * .55 + u * u * .45); } return a; })();

  const turn = (a, b) => (b[0][0] - a[0][0] + b[1][0] - a[1][0]) * (a[1][1] - a[0][1] + b[1][1] - b[0][1]) - (b[0][1] - a[0][1] + b[1][1] - a[1][1]) * (a[1][0] - a[0][0] + b[1][0] - b[0][0]);

  function curve(z, sg) { return S.map(s => [sg * s * L, z(s)]); }
  function leaf(t, zr, zl) {                       // t: 0 sağda, 1 solda
    const tip = Math.PI * sm(t / .80), root = Math.PI * sm((t - .16) / .84), P = [[0, 0]]; let x = 0, z = 0;
    for (let i = 1; i < S.length; i++) { const m = (S[i] + S[i - 1]) / 2, f = lerp(root, tip, Math.pow(m, .85)), d = (S[i] - S[i - 1]) * L; x += Math.cos(f) * d; z += Math.sin(f) * d; P.push([x, z]); }
    return P.map((p, i) => [p[0], p[1] + lerp(zr(S[i]), zl(S[i]), sm(t))]);
  }
  function stiff(t, z0) { const a = Math.PI * t; return BS.map(s => [Math.cos(a) * s * BL, z0 + Math.sin(a) * s * BL]); }

  // doku: {im, x0, w} görselin bir sayfalık parçası. front: s ile artar; arka: s ile azalır
  function skin(c, top, bot, front, back, o = {}) {
    const y0 = o.y0 ?? 0, y1 = o.y1 ?? H, N = top.length - 1, ss = o.S || S, X = i => [pr(top[i][0], y0, top[i][1]), pr(bot[i][0], y1, bot[i][1])], q = top.map((_, i) => X(i));
    const runs = []; let r = null;
    for (let i = 0; i < N; i++) {
      const f = turn(q[i], q[i + 1]) >= 0; if (!r || r.f !== f) runs.push(r = {f, a: i, b: i + 1}); else r.b = i + 1;
    }
    if (o.order !== 'tip') runs.reverse();
    for (const R of (o.order === 'tip' ? runs : runs.reverse())) {
      const tx = R.f ? front : back;
      const edge = []; for (let i = R.a; i <= R.b; i++) edge.push(q[i][0]); for (let i = R.b; i >= R.a; i--) edge.push(q[i][1]);
      poly(c, edge); c.fillStyle = tx.fill || '#f4eee2'; c.fill(); c.strokeStyle = tx.fill || '#f4eee2'; c.lineWidth = .6; c.stroke();
      if (tx.im) { c.save(); poly(c, edge); c.clip(); }
      if (tx.im) for (let i = R.a; i < R.b; i++) {
        const u0 = R.f ? ss[i] : 1 - ss[i + 1], u1 = R.f ? ss[i + 1] : 1 - ss[i], a = R.f ? q[i] : q[i + 1], b = R.f ? q[i + 1] : q[i];
        const ix = tx.x0 + u0 * tx.w, iw = (u1 - u0) * tx.w, ih = tx.h || tx.im.height, iy = tx.y0 || 0;
        const ex = (b[0][0] - a[0][0] + b[1][0] - a[1][0]) / 2, ey = (b[0][1] - a[0][1] + b[1][1] - a[1][1]) / 2, dx = (a[1][0] - a[0][0] + b[1][0] - b[0][0]) / 2, dy = (a[1][1] - a[0][1] + b[1][1] - b[0][1]) / 2;
        const el = Math.hypot(ex, ey); if (Math.abs(ex * dy - ey * dx) / (Math.hypot(dx, dy) || 1) < 1) continue;
        const cx = (a[0][0] + a[1][0] + b[0][0] + b[1][0]) / 4 - ex / 2 - dx / 2, cy = (a[0][1] + a[1][1] + b[0][1] + b[1][1]) / 4 - ey / 2 - dy / 2, last = R.f ? i === R.b - 1 : i === R.a;
        const er = Math.hypot(b[1][0] - a[1][0] - b[0][0] + a[0][0], b[1][1] - a[1][1] - b[0][1] + a[0][1]);
        const add = last ? 0 : Math.min(iw * (1.3 + er * 1.6) / el, tx.x0 + tx.w - ix - iw);      // komşu dilimin altına taşır, aralık görünmez
        c.save(); c.transform(ex / iw, ey / iw, dx / ih, dy / ih, cx, cy); c.drawImage(tx.im, ix, iy, iw + add, ih, 0, 0, iw + add, ih); c.restore();
      }
      if (tx.im) c.restore();
      // ışık: yüzeyin eğimine göre koyulaşma ve parlama
      const mp = i => [(q[i][0][0] + q[i][1][0]) / 2, (q[i][0][1] + q[i][1][1]) / 2], pa = mp(R.a), pb = mp(R.b), wx = q[R.a][1][0] - q[R.a][0][0], wy = q[R.a][1][1] - q[R.a][0][1], wl = Math.hypot(wx, wy) || 1, nx = wy / wl, ny = -wx / wl, dl = (pb[0] - pa[0]) * nx + (pb[1] - pa[1]) * ny;
      if (Math.abs(dl) > .5) {
        const g = c.createLinearGradient(pa[0], pa[1], pa[0] + nx * dl, pa[1] + ny * dl); let p = 0;
        for (let i = R.a; i <= R.b; i++) {
          const a = Math.max(R.a, i - 1), b = Math.min(R.b, i + 1), dx = (top[b][0] - top[a][0] + bot[b][0] - bot[a][0]), dz = (top[b][1] - top[a][1] + bot[b][1] - bot[a][1]), n = Math.hypot(dx, dz) || 1, sg = R.f ? 1 : -1;
          let lum = (-dz * -LX + dx * LZ) / n * sg / LZ;               // ışık -x yönünden
          let k = lum < 1 ? (1 - Math.max(0, lum)) * .40 : -(lum - 1) * .9; k += (o.dip ?? .34) * Math.exp(-ss[i] * L / 11) + (o.koyu || 0);
          { const m = mp(i); p = Math.max(p, cl(((m[0] - pa[0]) * nx + (m[1] - pa[1]) * ny) / dl)); } g.addColorStop(p, k >= 0 ? `rgba(24,20,17,${cl(k, 0, .8).toFixed(3)})` : `rgba(255,253,248,${cl(-k, 0, .4).toFixed(3)})`);
        }
        poly(c, edge); c.fillStyle = g; c.fill();
      }
      if (tex_.doku && !o.bez) { c.save(); c.globalCompositeOperation = 'multiply'; poly(c, edge); c.fillStyle = tex_.doku; c.fill(); c.restore(); }
    }
    return q;
  }
  function blur(c, P, b, col, dx = 0, dy = 0) { const F = 6000, m = c.getTransform ? c.getTransform().a || 1 : 1; c.save(); c.shadowColor = col; c.shadowBlur = b * m; c.shadowOffsetX = (F + dx) * m; c.shadowOffsetY = dy * m; poly(c, P.map(p => [p[0] - F, p[1]])); c.fillStyle = '#000'; c.fill(); c.restore(); }

  const fanOf = (h, open) => h * .50 * open + .5;
  function board(c, sg, h, open) {                   // masadaki kapak tahtası (içi yukarı bakar)
const x = sg * lerp(BL, L + fanOf(h, 1) + 7, open), o = lerp(OY, -.6, open); quad(c, [0, H + o, 0], [x, H + o, 0], [x, H + o, BT], [0, H + o, BT], CLOTH2); quad(c, [0, -o, BT], [x, -o, BT], [x, H + o, BT], [0, H + o, BT], CLOTH);
  }
  function stack(c, sg, h, z, tex, open) {          // sayfa bloğu + en üstteki sayfa
    const P = curve(z, sg), fan = fanOf(h, open), N = P.length - 1, n = Math.max(2, Math.round(h * .8));
    if (h > .25) {
      const e0 = pr(sg * L, 0, z(1)), e1 = pr(sg * L, H, z(1)), b0 = pr(sg * (L + fan), 0, BT), b1 = pr(sg * (L + fan), H, BT);
      poly(c, [e0, e1, b1, b0]); const g = c.createLinearGradient(e0[0], 0, b0[0], 0); g.addColorStop(0, '#d6d3cd'); g.addColorStop(1, '#9d9992'); c.fillStyle = g; c.fill();
      const F = []; for (let i = 0; i <= N; i++) F.push(pr(P[i][0], H, P[i][1])); poly(c, [...F, b1, pr(0, H, BT)]); c.fillStyle = '#dedbd4'; c.fill();
      c.lineWidth = Math.max(.35, cam.s * .28);
      for (let j = 1; j < n; j++) {
        const f = j / n; c.strokeStyle = `rgba(60,54,48,${j % 3 ? .16 : .34})`; c.beginPath(); const a = pr(sg * lerp(L, L + fan, f), 0, lerp(z(1), BT, f)); c.moveTo(a[0], a[1]);
        for (let i = N; i >= 0; i -= 2) { const p = pr(P[i][0] + sg * fan * f * S[i], H, lerp(P[i][1], BT, f)); c.lineTo(p[0], p[1]); } c.stroke();
      }
    }
    skin(c, P, P, sg > 0 ? tex : null, sg < 0 ? tex : null, {dip: .34 * open, order: 'tip'});
  }
  function cover(c, t, z0, out, inn, back) {        // sert kapak: t 0 sağda kapalı, 1 solda
    const P = stiff(t, z0), a = Math.PI * t, nx = -Math.sin(a) * BT, nz = Math.cos(a) * BT, Q = P.map(p => [p[0] + nx, p[1] + nz]), o = {S: BS, y0: -OY, y1: H + OY, dip: 0, order: 'tip'};
    // P alt yüz (kapalıyken bloğa bakan), Q üst yüz
    const N = P.length - 1, up = turn([pr(Q[0][0], 0, Q[0][1]), pr(Q[0][0], H, Q[0][1])], [pr(Q[N][0], 0, Q[N][1]), pr(Q[N][0], H, Q[N][1])]) >= 0;
    const near = [pr(P[0][0], H + OY, P[0][1]), pr(P[N][0], H + OY, P[N][1]), pr(Q[N][0], H + OY, Q[N][1]), pr(Q[0][0], H + OY, Q[0][1])];
    const tip = [pr(P[N][0], -OY, P[N][1]), pr(P[N][0], H + OY, P[N][1]), pr(Q[N][0], H + OY, Q[N][1]), pr(Q[N][0], -OY, Q[N][1])];
    const face = (R, tx) => skin(c, R, R, tx, tx, o);
    poly(c, tip); c.fillStyle = '#b9ab92'; c.fill();
    if (up) { if (back) face(Q, {fill: CLOTH}); else face(Q, out); } else { if (back) face(P, out); else face(P, {fill: CLOTH}); }
    const inside = up ? back : !back;
    if (inside) { const R = (up ? Q : P).map((p, i) => [p[0] * L / BL, lerp(up ? Q[0][1] : P[0][1], p[1], L / BL)]); skin(c, R, R, inn, inn, {S: o.S, dip: .3, order: 'tip'}); }
    else {                                          // bez sırt kapağın üstüne döner
      const R = up ? Q : P, w = 14 / BL, X = f => [lerp(R[0][0], R[N][0], f), lerp(R[0][1], R[N][1], f)], e = X(w), p0 = pr(R[0][0], -OY, R[0][1]), p1 = pr(e[0], -OY, e[1]), p2 = pr(e[0], H + OY, e[1]), p3 = pr(R[0][0], H + OY, R[0][1]);
      poly(c, [p0, p1, p2, p3]); if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > .5) { const g = c.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); g.addColorStop(0, '#5f2614'); g.addColorStop(.22, '#96452b'); g.addColorStop(.5, '#7e341e'); g.addColorStop(.62, '#4c1c0e'); g.addColorStop(.74, '#88391f'); g.addColorStop(1, '#7c321c'); c.fillStyle = g; } else c.fillStyle = CLOTH; c.fill();
      c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.strokeStyle = 'rgba(40,16,6,.35)'; c.lineWidth = Math.max(.6, cam.s * .7); c.stroke();
    }
    poly(c, near); c.fillStyle = '#c4b69d'; c.fill();
  }
  function spine(c, sg, o, im) {                    // kapalı kitabın sırtı: sg yönünde dışta, üstünde yazı
    const n = 12, Z = T + 2 * BT, P = Array.from({length: n + 1}, (_, i) => [sg * 5 * Math.sin(i / n * Math.PI), lerp(Z, 0, i / n)]);
    c.save(); c.globalAlpha *= cl(o);
    for (const yazi of im ? [0, 1] : [0]) for (let i = n - 1; i >= 0; i--) {
      const a = (i + .5) / n, k = sg < 0 ? 1.12 - a * .42 : .86 - a * .34, q = [pr(P[i][0], -OY, P[i][1]), pr(P[i + 1][0], -OY, P[i + 1][1]), pr(P[i + 1][0], H + OY, P[i + 1][1]), pr(P[i][0], H + OY, P[i][1])];
      if (!yazi) { poly(c, q); c.fillStyle = c.strokeStyle = `rgb(${126 * k | 0},${52 * k | 0},${30 * k | 0})`; c.fill(); c.lineWidth = .8; c.stroke(); } else {                                     // yazı y boyunca, tepesi kapağa bakar
        const ih = im.height / n, f = sg > 0, sy = f ? im.height - (i + 1) * ih : i * ih, A0 = f ? q[2] : q[0], B0 = f ? q[1] : q[3], C0 = f ? q[3] : q[1], ex = B0[0] - A0[0], ey = B0[1] - A0[1], dx = C0[0] - A0[0], dy = C0[1] - A0[1];
        c.save(); c.transform(ex / im.width, ey / im.width, dx / ih, dy / ih, A0[0], A0[1]); c.drawImage(im, 0, sy, im.width, ih, 0, 0, im.width, ih); c.restore();
      }
    }
    poly(c, P.map(p => pr(p[0], H + OY, p[1]))); c.fillStyle = '#4a1c0e'; c.fill(); c.restore();
  }

  // sc: {v, to, t, tw, n} v durumundan to durumuna, t ilerleme; tw köşe farkı; n araya giren boş yaprak
  function draw(c, sc, tex, part) {                // part: 'alt' duran kısım, 'ust' dönen yaprak, boş: hepsi
    tex_ = tex; const {v, t = 0, tw = 0} = sc, to = sc.to ?? v, moving = to !== v, e = sm(t), e2 = v === 0 || to === M ? e : moving ? .5 : 0;
    const a = lerp(hl(v), hl(to), e2), b = lerp(hr(v), hr(to), e2), op = v === 0 ? (moving ? sm(t / .9) : 0) : to === M ? 1 - (moving ? sm((t - .1) / .9) : 1) : 1;
    const o = v === M ? 0 : op, front = v === 0, back = to === M || v === M;
    const zr = rest(b, o), zl = rest(a, o), lb = !front, rb = !(v === M);
    const sirt = () => (!lb || back) && spine(c, back ? 1 : -1, front ? 1 - sm(t * 1.5) : moving ? sm((t - .35) / .6) : 1, tex.sirt && tex.sirt());
    if (part !== 'ust') {
    // masadaki gölge
    const u = cam.s, sh = (x0, x1, al, acik) => {
      const F = (a, b, y0, y1) => [pr(a, y0, 0), pr(b, y0, 0), pr(b, y1, 0), pr(a, y1, 0)], K = (P, b, a, dy, dx = 0) => blur(c, P, b * u, `rgba(22,20,18,${(a * al).toFixed(3)})`, dx * u, dy * u);
      K(F(x0, x1, 6, H), 95, .20, 16); 
      if (acik) for (const [a, b] of [[x0, Math.min(-16, x1)], [Math.max(16, x0), x1]]) if (b > a) { K(F(a + 5, b - 5, 30, H - 4), 42, .50, 26); K(F(a + 2, b - 2, 10, H), 12, .34, 5); }
      if (!acik) { K(F(x0, x1, 0, H), 46, .46, 20, -10); K(F(x0, x1, 0, H), 12, .46, 5, -2); } };
    if (front && moving) { const k = sm(t); const w = Math.max(20, -Math.cos(Math.PI * t) * BL); if (k < 1) sh(0, BL, 1 - k); if (k > 0) { sh(0, BL, k, true); if (t > .5) sh(-w, 0, k * cl((t - .5) * 4), true); } }
    else if (back && moving) { const k = sm(t); const w = Math.max(20, Math.cos(Math.PI * t) * BL); if (k > 0) sh(-BL, 0, k); if (k < 1) { sh(-BL, 0, 1 - k, true); if (t < .5) sh(0, w, (1 - k) * cl((.5 - t) * 4), true); } }
    else front ? sh(0, BL, 1) : v === M ? sh(-BL, 0, 1) : sh(-BL, BL, 1, true);
    if (lb) board(c, -1, a, o); if (rb && !(back && moving) && v !== M) board(c, 1, b, o);
    if (o > 0) { const w = 13, y = -.6; quad(c, [-w, -y, BT * .4], [w, -y, BT * .4], [w, H + y, BT * .4], [-w, H + y, BT * .4], CLOTH2); }
    if (lb) stack(c, -1, a, zl, tex.left(v), v === M ? 0 : o);
    if (rb && !(back)) stack(c, 1, b, zr, tex.right(to), o);
    if (v === M || (front && !moving)) { front ? (stack(c, 1, b, zr, tex.right(1), 0), sirt(), cover(c, 0, BT + T, tex.out(0), tex.left(1), false)) : (sirt(), cover(c, 1, 2 * BT + T, tex.out(1), tex.right(M - 1), true)); return; }
    }
    if (!moving || part === 'alt') return;
    if (front || back) sirt();
    if (front) { cover(c, t, lerp(BT + T, BT, e), tex.out(0), tex.left(1), false); return; }
    if (back) { cover(c, t, lerp(0, BT * 2 + T, e), tex.out(1), tex.right(M - 1), true); return; }
    // yapraklar
    const n = 1 + (sc.n || 0), V = Array.from({length: n}, (_, i) => { const q = cl(t * (1 + .16 * (n - 1)) - i * .16); return {i, q, T: leaf(cl(q - tw), zr, zl), B: leaf(cl(q + tw), zr, zl)}; });
    const lo = V.filter(l => l.q < .5).sort((p, q) => q.i - p.i), hi = V.filter(l => l.q >= .5).sort((p, q) => p.i - q.i);
    for (const l of [...lo, ...hi]) if (l.q > 0 || l.i === 0 || true) {
      // yaprağın altındaki sayfalara düşen gölge
      const N = l.T.length - 1, side = l.q < .5 ? 1 : -1, tipx = (l.T[N][0] + l.B[N][0]) / 2, tipz = Math.max(0, (l.T[N][1] + l.B[N][1]) / 2 - BT), mx = Math.max(...l.B.map(p => p[0])), hh = cl(tipz / 130);
      if (l.q > .002 && l.q < .998) {
        const z = BT + (side > 0 ? b : a), xs = l.B.map(p => p[0] + (p[1] - z) * .42), x0 = cl(Math.min(0, ...xs), -L, L), x1 = cl(Math.max(0, ...xs, mx + 6), -L, L), K = (p, q, al) => { if (Math.abs(q - p) < 1) return; const A0 = pr(p, 0, z), B0 = pr(q, 0, z), g = c.createLinearGradient(A0[0], 0, B0[0], 0); g.addColorStop(0, `rgba(20,17,14,${al})`); g.addColorStop(.55, `rgba(20,17,14,${al * .55})`); g.addColorStop(1, 'rgba(20,17,14,0)'); poly(c, [A0, B0, pr(q, H, z), pr(p, H, z)]); c.fillStyle = g; c.fill(); };
        K(0, Math.min(L, Math.max(x1, 0) + 26 + tipz * .25), .42 * (1 - .55 * hh)); if (tipx < 0 || x0 < 0) K(0, Math.max(-L, Math.min(x0, tipx) - 14 - tipz * .12), .34 * (1 - .4 * hh));
      }
      skin(c, l.T, l.B, l.i === 0 ? tex.right(v) : {}, l.i === n - 1 ? tex.left(to) : {}, {dip: .30, order: l.q < .5 ? '' : 'tip'});
      const E0 = pr(l.T[N][0], 0, l.T[N][1]), E1 = pr(l.B[N][0], H, l.B[N][1]); c.beginPath(); c.moveTo(...E0); c.lineTo(...E1); c.strokeStyle = 'rgba(255,250,238,.75)'; c.lineWidth = Math.max(.7, cam.s * .8); c.stroke(); c.strokeStyle = 'rgba(70,48,26,.35)'; c.lineWidth = .5; c.stroke();
    }
  }
  // sayfadaki noktanın ekrandaki yeri (duran kitapta)
  const at = (v, sg, u, w) => { const x = sg > 0 ? u * L : (u - 1) * L; return pr(x, w * H, rest(sg > 0 ? hr(v) : hl(v), 1)(Math.abs(x) / L)); };
  // yaprağın ucu istenen x'e gelsin diye gereken ilerleme (parmak takibi)
  const flat = () => 0, tipAt = (t, rigid) => rigid ? Math.cos(Math.PI * t) : leaf(t, flat, flat)[S.length - 1][0] / L;
  const tFor = (x, rigid) => { let a = 0, b = 1; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; tipAt(m, rigid) > x ? a = m : b = m; } return (a + b) / 2; };
  // bakış: kapalı kitap masada çapraz durur, açılınca tam tepeden görünür
  function look3(sc, W, Ht, one, sa, sb) {
    const to = sc.to ?? sc.v, u = one ? Math.min(W * .94 / 436, Ht * .84 / 300) : Math.min(W * .84 / 868, Ht * .74 / 300), k = one ? .60 : .86;
    const f = (q, sd) => q === 0 ? {yaw: .60, tilt: .92, cx: L / 2, cz: T / 2, s: u * k * 1.42} : q === M ? {yaw: -.60, tilt: .92, cx: -L / 2, cz: T / 2, s: u * k * 1.42} : {yaw: 0, tilt: 0, cx: one ? (sd ? L / 2 : -L / 2) : 0, cz: 0, s: u};
    const a = f(sc.v, sa), b = f(to, sb), t = sc.t || 0, e = sc.v === 0 || to === M ? sm((t - .08) / .80) : sm(t), o = {ox: W / 2, oy: Ht / 2, cy: H / 2}; for (const n in a) o[n] = lerp(a[n], b[n], e); view(o);
  }
  return {look3, cam, view, pr, inv, draw, at, tFor, L, H, BL, M, T: T + 2 * BT};
}
G.Cilt = {kur};
})(typeof window === 'undefined' ? globalThis : window);
