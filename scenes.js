// 연구 애니메이션. 그림은 모두 시간 p(0~1)의 함수라서 끊김 없이 반복됩니다.
// 새 그림을 추가하려면 SCENES에 함수를 하나 더 만들고 data.js의 scene에 이름을 적으면 됩니다.
const { SCENES, startScene, startHome } = (() => {
  const N = '#22336b', B = '#4a90c8', G = '#c3c9d3', D = '#5b616c', W = '#e3eff9';
  // 연구 그림의 색. 같은 물질은 어느 그림에서나 같은 색입니다.
  const O = '#e8703a', Y = '#f0ac22', T = '#1f9d94', V = '#7b5cc0', L = '#5f9e4f', R = '#d9483b', S = '#b08a4e';
  const ramp = (a, t) => { const u = cl(t) * (a.length - 1), j = Math.min(a.length - 2, Math.floor(u)); return `rgb(${a[j].map((v, m) => Math.round(mix(v, a[j + 1][m], u - j)))})`; };
  const HEAT = [[222, 236, 248], [92, 170, 214], [120, 196, 140], [246, 208, 84], [226, 84, 52]];
  const TAU = Math.PI * 2, FONT = 'Pretendard, sans-serif';
  const fr = x => x - Math.floor(x), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
  const ez = t => { t = cl(t); return t * t * (3 - 2 * t); }, seg = (p, a, b) => ez((p - a) / (b - a));
  const rr = i => fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);

  const kit = c => ({
    cat: B, an: N, org: ['#a9b1be'], glow: B, // 첫 화면은 파랑 계열, 연구 그림은 startScene에서 바꿈
    line(pts, col = N, w = 2, dash = []) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); pts.forEach(p => c.lineTo(...p)); c.stroke(); c.setLineDash([]); },
    box(x, y, w, h, fill, stroke, lw = 2, r = 0) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } },
    dot(x, y, r, col, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore(); },
    ring(x, y, r, col = N, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = '#fff'; c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); c.restore(); },
    blob(x, y, r, k = 0, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = this.org[Math.floor(k) % this.org.length]; c.beginPath(); for (let i = 0; i <= 30; i++) { const t = i / 30 * TAU, q = r * (1 + .26 * Math.sin(3 * t + k) + .1 * Math.sin(5 * t)); c.lineTo(x + q * Math.cos(t), y + q * Math.sin(t)); } c.fill(); c.restore(); },
    text(s, x, y, col = D, size = 15, align = 'center', weight = 500) { c.fillStyle = col; c.font = `${weight} ${size}px ${FONT}`; c.textAlign = align; c.fillText(tr(s), x, y); },
    ion(x, y, q, a = 1, r = 8) { q > 0 ? this.dot(x, y, r, this.cat, a) : this.ring(x, y, r - .7, this.an, a); c.save(); c.globalAlpha *= a; c.strokeStyle = q > 0 ? '#fff' : this.an; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - r * .45, y); c.lineTo(x + r * .45, y); if (q > 0) { c.moveTo(x, y - r * .45); c.lineTo(x, y + r * .45); } c.stroke(); c.restore(); },
    arrow(x, y, ang, col = N, s = 7) { c.fillStyle = col; c.beginPath(); for (const [d, l] of [[0, s], [2.5, s], [-2.5, s]]) c.lineTo(x + l * Math.cos(ang + d), y + l * Math.sin(ang + d)); c.fill(); },
    curve(f, x, y, w, h, col = B, a = 0, b = 1, lw = 2.5, dash = []) { const P = []; for (let i = 0; i <= 80; i++) { const u = mix(a, b, i / 80); P.push([x + w * u, y + h * (1 - f(u))]); } this.line(P, col, lw, dash); },
    lamp(x, y, on) { if (on > .02) for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.save(); c.globalAlpha *= on; this.line([[x + 21 * Math.cos(a), y + 21 * Math.sin(a)], [x + 28 * Math.cos(a), y + 28 * Math.sin(a)]], this.glow, 2.5); c.restore(); } this.dot(x, y, 15, '#fff'); this.dot(x, y, 15, this.glow, on); this.ringLine(x, y, 15); this.line([[x - 6, y + 5], [x - 3, y - 4], [x, y + 3], [x + 3, y - 4], [x + 6, y + 5]], on > .5 ? '#fff' : N, 1.6); },
    pill(s, x, y, col, a = 1, hollow) { c.save(); c.globalAlpha *= a; c.font = `700 13px ${FONT}`; const w = c.measureText(s).width + 16; this.box(x - w / 2, y - 11, w, 22, hollow ? '#fff' : col, hollow ? col : null, 1.8, 11); this.text(s, x, y + 4.5, hollow ? col : '#fff', 13, 'center', 700); c.restore(); },
    ringLine(x, y, r, col = N, w = 2) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); },
  });
  // 꺾은선 pts를 따라 q(0~1)만큼 간 위치
  const along = (pts, q) => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let d = cl(q) * L.reduce((a, b) => a + b); for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const t = L[i] ? cl(d / L[i]) : 0; return [mix(pts[i][0], pts[i + 1][0], t), mix(pts[i][1], pts[i + 1][1], t)]; } d -= L[i]; } };

  // 각 그림은 가로 480, 세로 280 좌표에 그립니다.
  const SCENES = {
    desalination: { steps: ['Seawater in', 'Sodium stored', 'Organics and salts held back'], draw(k, c, p) {
      const path = [[0, 130], [70, 130], [70, 238], [248, 238], [248, 130], [342, 130]], out = [[342, 130], [480, 130]];
      const metal = 12 + 34 * (p < .92 ? p / .92 : 1 - ez((p - .92) / .08));
      k.line([[0, 130], [70, 130], [70, 238], [248, 238], [248, 130], [480, 130]], W, 18);
      k.box(36, 62, 70, 136, W); k.box(106, 62, 12, 136, G); k.box(118, 62, 74, 136, '#fff');
      k.box(192 - metal, 62, metal, 136, Y); k.box(36, 62, 156, 136, null, N);
      k.box(270, 74, 150, 112, W, N, 2, 20); k.line([[345, 76], [345, 184]], N, 7, [6, 4]);
      for (let i = 0; i < 16; i++) { const q = fr(p * 2 + i / 16), y = 80 + 100 * rr(i); if (q < .3) k.dot(mix(-8, 66, q / .3), 130 + (rr(i) - .5) * 8, 5, O); else if (q < .85) { const t = ez((q - .3) / .5); k.dot(mix(66, 190 - metal, t), mix(130 + (rr(i) - .5) * 8, y, cl(t * 2)), 5, O, 1 - seg(q, .78, .85)); } }
      for (let i = 0; i < 9; i++) { const q = fr(p + i / 9), [x, y] = along(path, q / .82), a = 1 - seg(q, .9, 1), s = x > 262 ? (rr(i + 40) - .5) * 80 * cl((x - 262) / 50) : 0; i % 2 ? k.blob(Math.min(x, 332), y + s, 7, i, a) : k.ring(Math.min(x, 336), y + s, 4.5, T, a); }
      for (let i = 0; i < 5; i++) { const [x, y] = along(out, fr(p * 2 + i / 5)); k.dot(x, y, 3, B, .45); }
      k.text('Seawater battery', 114, 48, N, 16, 'center', 700); k.text('Nanofiltration', 345, 60, N, 16, 'center', 700); k.text('Sodium metal', 155, 216);  k.text('Fresh water', 436, 208);
    } },
    // 왼쪽은 햇빛으로 물을 증발시키는 장치, 오른쪽은 같은 장치의 CFD 격자(열과 흐름). 수치는 계산값이 아닌 개념도
    photothermal: { steps: ['Sunlight heats the surface', 'Water rises and evaporates', 'CFD resolves heat and flow'], at: [0, .3, .6], draw(k, c, p) {
      const out = 1 - seg(p, .93, 1), hot = seg(p, .02, .34) * out, ev = seg(p, .26, .42) * out, sim = seg(p, .52, .74) * out;
      k.box(20, 160, 190, 80, W); k.line([[20, 140], [20, 240], [210, 240], [210, 140]], N, 2); k.box(46, 160, 138, 16, '#fff', G, 1.5); k.box(104, 160, 22, 60, '#f0f1f4', G, 1.5); k.box(46, 148, 138, 12, '#2f3440');
      k.dot(48, 44, 15, Y); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + TAU * p / 8; k.line([[48 + 20 * Math.cos(a), 44 + 20 * Math.sin(a)], [48 + 27 * Math.cos(a), 44 + 27 * Math.sin(a)]], Y, 2.5); }
      for (let i = 0; i < 3; i++) { const x0 = 76 + i * 14, y0 = 62 - i * 9, x1 = 82 + i * 40, q = fr(p * 5 + i / 3); c.save(); c.globalAlpha *= .3 + .7 * out; k.line([[x0, y0], [x1, 142]], '#f6cf7c', 2, [6, 5]); k.dot(mix(x0, x1, q), mix(y0, 142, q), 4, Y, Math.sin(Math.PI * q)); c.restore(); }
      for (let i = 0; i < 9; i++) { const q = fr(p * 3 + i / 9), y = mix(214, 154, cl(q * 1.6)), x = 115 + (rr(i) - .5) * 12 + (rr(i + 5) - .5) * 116 * seg(q, .6, 1); k.dot(x, y, 3.5, B, seg(q, 0, .1) * (1 - seg(q, .92, 1)) * (.35 + .65 * ev)); }
      for (let i = 0; i < 6; i++) { const q = fr(p * 4 + i / 6), x = 60 + i * 22, y = 142 - q * 52; c.save(); c.globalAlpha *= ev * Math.sin(Math.PI * q); k.line(Array.from({ length: 9 }, (_, j) => [x + 3 * Math.sin(j * .9 + q * 6), y - j * 2.2]), B, 2.5); c.restore(); }
      const X = 270, top = 60, n = 10, col = t => ramp(HEAT, t);
      for (let i = 0; i < 19; i++) for (let j = 0; j < 18; j++) { const x = (i + .5) / 19 - .5, y = j * n + 5 - 94, e = Math.max(0, Math.abs(x) - .36), T = y < 0 ? Math.exp(y / 46) * .72 * Math.exp(-e * e * 90) * (1 + .12 * Math.sin(y / 9 + i + TAU * p * 3)) : Math.exp(-y / 15) * Math.exp(-e * e * 160); c.fillStyle = col(.04 + .96 * T * hot); c.fillRect(X + i * n, top + j * n, n - .8, n - .8); }
      k.line([[X + 26, top + 94], [X + 164, top + 94]], '#2f3440', 4); k.box(X - 1, top - 1, 191, 181, null, N);
      c.save(); c.globalAlpha *= sim; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const q = fr(p * 3 + j / 2 + i * .13), x = X + 39 + i * 28, y = top + 84 - 72 * q; c.save(); c.globalAlpha *= Math.sin(Math.PI * q); k.line([[x, y + 12], [x, y]], N, 2.5); k.arrow(x, y - 3, -Math.PI / 2, N, 6); c.restore(); }
      for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const a = TAU * (p * 2 + i / 3), px = X + 95 + d * (50 + 32 * Math.cos(a)), py = top + 144 + 20 * Math.sin(a); k.arrow(px, py, Math.atan2(20 * Math.cos(a), -32 * d * Math.sin(a)), N, 6); } c.restore();
      k.text('Solar evaporator', 115, 264, N, 16, 'center', 700); k.text('CFD model', X + 95, 46, N, 16, 'center', 700);
      for (let i = 0; i < 40; i++) { c.fillStyle = col(i / 39); c.fillRect(X + 45 + i * 2.5, 252, 2.6, 10); } k.text('Cool', X + 38, 262, D, 14, 'right'); k.text('Hot', X + 152, 262, D, 14, 'left');
    } },
    // 여러 설계의 CFD 결과를 AI가 배우고 성능이 가장 좋은 설계를 찾음. 값은 예시
    cfdai: { steps: ['CFD results for many designs', 'AI learns from them', 'The model points to a better design'], at: [0, .34, .62], draw(k, c, p) {
      const out = 1 - seg(p, .95, 1), f = u => .2 + .66 * Math.exp(-((u - .64) ** 2) / .075), us = [.08, .24, .4, .58, .78, .94];
      us.forEach((u, i) => { const x0 = 16 + (i % 2) * 58, y0 = 44 + Math.floor(i / 2) * 62, a = seg(p, .02 + i * .04, .1 + i * .04) * out, hw = .16 + .32 * u; c.save(); c.globalAlpha *= a; for (let r = 0; r < 10; r++) for (let q = 0; q < 10; q++) { const x = (q + .5) / 10 - .5, y = r - 5.5, e = Math.max(0, Math.abs(x) - hw), T1 = Math.exp(-Math.abs(y) / (y < 0 ? 4 : 1.6)) * Math.exp(-e * e * 90) * (.45 + .6 * f(u)); c.fillStyle = ramp(HEAT, T1); c.fillRect(x0 + q * 5, y0 + r * 5, 4.6, 4.6); } k.box(x0 - 1, y0 - 1, 51.6, 51.6, null, N, 1.6); c.restore(); });
      const col = [[178, [94, 130, 166]], [212, [76, 112, 148, 184]], [246, [112, 148]]], th = p > .34 && p < .66;
      for (let i = 0; i < 2; i++) col[i][1].forEach((a, m) => col[i + 1][1].forEach((b, n) => { const on = th && fr(p * 9 + rr(m * 7 + n + i * 31)) > .55; k.line([[col[i][0], a], [col[i + 1][0], b]], on ? V : '#dcd5ec', on ? 2.2 : 1.2); })); col.forEach(([x, ys]) => ys.forEach(y => k.ring(x, y, 7, V)));
      for (let i = 0; i < 9; i++) { const q = cl((p - .34 - i * .022) / .12); if (q > 0 && q < 1) k.dot(mix(128, 172, q), mix(70 + (i % 3) * 62, 94 + (i % 3) * 36, q), 4.5, O, Math.sin(Math.PI * q)); }
      const X = 296, Y0 = 60, w = 160, h = 150; k.line([[X, Y0 - 8], [X, Y0 + h], [X + w, Y0 + h]], G, 2);
      c.save(); c.globalAlpha *= out; us.forEach((u, i) => k.dot(X + w * u, Y0 + h * (1 - f(u)), 5, O, seg(p, .08 + i * .04, .14 + i * .04)));
      const g = seg(p, .6, .78); if (g > 0) k.curve(f, X, Y0, w, h, V, 0, g, 3); const b = seg(p, .78, .84), bx = X + w * .64, by = Y0 + h * (1 - f(.64)); if (b > 0) { c.globalAlpha *= b; k.line([[bx, by], [bx, Y0 + h]], L, 2, [5, 4]); k.dot(bx, by, 8, L); k.ringLine(bx, by, 13 + 3 * Math.sin(TAU * p * 5), L, 2); k.text('Best design', bx, by - 22, L, 15, 'center', 700); } c.restore();
      k.text('CFD results', 70, 256, N, 16, 'center', 700); k.text('AI model', 212, 256, V, 16, 'center', 700); k.text('Design', X + w / 2, 236); c.save(); c.translate(X - 10, Y0 + h / 2); c.rotate(-Math.PI / 2); k.text('Performance', 0, 0); c.restore();
    } },
    electrochemical: { steps: ['Adsorption: ions held on the electrodes', 'Desorption: ions released as brine'], at: [0, .6], draw(k, c, p) {
      const ads = 1 - seg(p, .56, .64) + seg(p, .97, 1), yT = 52, yB = 168;
      k.box(0, 72, 480, 96, W); k.box(80, yT - 18, 310, 26, N); k.box(80, yB + 0, 310, 26, N);
      k.line([[80, yT + 14], [390, yT + 14]], B, 3, [8, 4]); k.line([[80, yB - 6], [390, yB - 6]], B, 3, [8, 4]);
      const sg = ads > .5; k.text(sg ? '–' : '+', 60, yT + 1, N, 24, 'center', 700); k.text(sg ? '+' : '–', 60, yB + 21, N, 24, 'center', 700);
      for (let i = 0; i < 26; i++) { const q = i % 2 ? 1 : -1, t0 = .5 * (i / 26), X = 100 + 270 * rr(i), m = 120 + (rr(i + 9) - .5) * 50, Y = q > 0 ? yT + 24 : yB - 16; const inn = cl((p - t0) / .12), up = seg(p, t0 + .08, t0 + .17), off = seg(p, .62 + .1 * rr(i + 3), .74 + .1 * rr(i + 3)), go = cl((p - .72 - .1 * rr(i + 3)) / .16); if (p < t0) continue; k.ion(mix(mix(-12, X, inn), 495, go), mix(mix(m, Y, up), m, off), q); }
      const f = u => cl(.55 - .45 * seg(u, .04, .16) + .9 * seg(u, .64, .76) - .45 * seg(u, .86, .98));
      k.curve(f, 150, 212, 290, 50, G); k.curve(f, 150, 212, 290, 50, B, 0, p, 3); k.dot(150 + 290 * p, 212 + 50 * (1 - f(p)), 5, N); k.text('Salt at outlet', 134, 242, D, 15, 'right');
    } },
    fouling: { steps: ['Filtration', 'Fouling builds up', 'Cleaning'], at: [0, .3, .7], draw(k, c, p) {
      const flux = u => cl(1 - .7 * (1 - Math.exp(-5 * Math.min(u, .7))) + .7 * seg(u, .72, .9)), F = flux(p);
      k.box(0, 34, 480, 118, W); k.line([[0, 157], [480, 157]], N, 9, [7, 4]);
      for (let i = 0; i < 24; i++) { const q = fr(p * 5 + rr(i)), x = 14 + i * 19.6; if (rr(i + 50) < F) { k.line([[x, 164 + q * 26], [x, 171 + q * 26]], B, 2.5); } }
      for (let i = 0; i < 44; i++) { const t0 = .6 * i / 44, X = 18 + 444 * rr(i), lay = Math.floor(i / 16), t = ez((p - t0) / .14), wash = seg(p, .72 + .1 * rr(i + 7), .86 + .1 * rr(i + 7)); if (p < t0 || wash >= 1) continue; k.blob(mix(X - 90, X, t) + wash * 260, mix(44 + 40 * rr(i + 3), 142 - lay * 14, t) - wash * 60, 9, i, seg(p, t0, t0 + .04) * (1 - wash)); }
      const w = seg(p, .7, .76) * (1 - seg(p, .92, .98)); if (w > 0) { c.globalAlpha = w; for (let j = 0; j < 3; j++) { const x = 90 + j * 130 + 40 * fr(p * 12); k.line([[x, 60 + j * 26], [x + 60, 60 + j * 26]], B, 3); k.arrow(x + 64, 60 + j * 26, 0, B); } c.globalAlpha = 1; }
      k.text('Membrane', 12, 22, N, 16, 'left', 700); k.line([[102, 18], [116, 18], [116, 150]], N, 1);
      k.curve(flux, 150, 212, 290, 50, G); k.curve(flux, 150, 212, 290, 50, B, 0, p, 3); k.dot(150 + 290 * p, 212 + 50 * (1 - F), 5, N); k.text('Water flux', 134, 242, D, 15, 'right');
    } },
    prediction: { draw(k, c, p) {
      const f = u => .5 + .2 * Math.sin(TAU * u) + .12 * Math.sin(2 * TAU * u + 1) + .07 * Math.sin(5 * TAU * u + 2), g = u => .5 + .2 * Math.sin(TAU * u) + .12 * Math.sin(2 * TAU * u + 1) + .045 * Math.sin(5 * TAU * u + 1.7);
      const X = 30, Y = 50, w = 430, h = 180, now = .58, F = u => f(u + p), Q = u => g(u + p);
      c.fillStyle = '#ece6f8'; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = mix(now, 1, i / 40); c.lineTo(X + w * u, Y + h * (1 - Q(u) - .02 - .3 * (u - now))); } for (let i = 40; i >= 0; i--) { const u = mix(now, 1, i / 40); c.lineTo(X + w * u, Y + h * (1 - Q(u) + .02 + .3 * (u - now))); } c.fill();
      k.line([[X, Y - 10], [X, Y + h], [X + w, Y + h]], G, 2); k.curve(Q, X, Y, w, h, V, 0, 1, 3.5);
      for (let i = 0; i < 32; i++) { const u = fr(i / 32 - p); if (u < now) k.dot(X + w * u, Y + h * (1 - F(u)), 4.5, B, cl(u * 14)); }
      const nx = X + w * now; k.line([[nx, Y - 14], [nx, Y + h]], N, 1.5, [5, 5]); k.dot(nx, Y + h * (1 - Q(now)), 7, V); k.ringLine(nx, Y + h * (1 - Q(now)), 11 + 4 * Math.sin(TAU * p * 4), V, 1.5);
      k.text('Measured', X + w * .28, 30, N, 16, 'center', 700); k.text('Predicted by AI', X + w * .8, 30, V, 16, 'center', 700); k.text('Now', nx, Y + h + 22); k.text('Time', X + w, Y + h + 22, D, 15, 'right');
    } },
    optimization: { steps: ['Try operating conditions', 'Compare energy use', 'Settle at the minimum'], at: [0, .35, .7], draw(k, c, p) {
      const cx = 255, cy = 132, P = [[70, 60], [118, 178], [172, 92], [204, 172], [230, 106], [268, 152], [252, 122], [cx, cy]], lv = ([x, y]) => cl(Math.hypot((x - cx) / 200, (y - cy) / 120), 0, 1);
      c.save(); c.beginPath(); c.rect(36, 20, 340, 216); c.clip(); for (let i = 6; i >= 1; i--) { c.beginPath(); c.ellipse(cx, cy, i * 38, i * 25, -.25, 0, TAU); c.fillStyle = ['', '#8fd0a8', '#b9e2b6', '#e3efb8', '#faecb6', '#fbd9ae', '#f6bfa2'][i]; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); } c.restore();
      k.line([[36, 20], [36, 236], [376, 236]], G, 2); const fade = 1 - seg(p, .95, 1), q = cl(p / .74) * (P.length - 1), n = Math.floor(q), t = ez((q - n) * 1.6), cur = n >= P.length - 1 ? P[P.length - 1] : [mix(P[n][0], P[n + 1][0], t), mix(P[n][1], P[n + 1][1], t)];
      c.globalAlpha = fade; k.line([...P.slice(0, n + 1), cur], N, 2, [5, 4]); P.slice(0, n + 1).forEach(a => k.ring(...a, 5)); k.dot(...cur, 9, N); if (p > .74) k.ringLine(...cur, 14 + 5 * Math.sin(TAU * p * 5), N, 2); c.globalAlpha = 1;
      const e = mix(.2, 1, lv(cur)) * fade + (1 - fade) * mix(.2, 1, lv(P[0])); k.box(418, 40, 30, 180, '#f0f1f4'); k.box(418, 40 + 180 * (1 - e), 30, 180 * e, ramp([[95, 180, 130], [246, 200, 84], [226, 98, 60]], (e - .2) / .8)); k.text('Energy use', 433, 244); k.text('Flow rate', 206, 258); c.save(); c.translate(22, 130); c.rotate(-Math.PI / 2); k.text('Voltage', 0, 0); c.restore();
    } },
    automation: { steps: ['State: read the sensors', 'Action: set voltage and flow', 'Reward: less energy, cleaner water'], draw(k, c, p) {
      const s = Math.floor(p * 3), q = fr(p * 3), up = [[110, 78], [110, 40], [370, 40], [370, 78]], lo = [[345, 200], [345, 226], [135, 226], [135, 200]], lo2 = [[395, 200], [395, 252], [85, 252], [85, 200]];
      [[up, 1, 1.57], [lo, 0, -1.57], [lo2, 2, -1.57]].forEach(([a, i, r]) => { const on = s === i, C = [B, V, L][i]; k.line(a, on ? C : G, on ? 3.5 : 2); const e = a[a.length - 1]; k.arrow(e[0], e[1] + (r > 0 ? -4 : 6), r, on ? C : G, 8); if (on) for (let j = 0; j < 3; j++) k.dot(...along(a, cl(q * 1.3 - j * .1)), 6, C, q * 1.3 - j * .1 > 0 ? 1 : 0); });
      k.box(40, 78, 140, 120, '#fff', N, 2, 8); k.box(300, 78, 140, 120, '#fff', N, 2, 8);
      const col = [[62, [100, 122, 144]], [110, [92, 113, 134, 155]], [158, [111, 133]]]; for (let i = 0; i < 2; i++) col[i][1].forEach((a, m) => col[i + 1][1].forEach((b, n) => { const on = s === 1 && q < .4 && rr(m * 7 + n + i * 31) > .5; k.line([[col[i][0], a], [col[i + 1][0], b]], on ? V : '#dfe3ea', on ? 2 : 1); })); col.forEach(([x, ys]) => ys.forEach(y => k.ring(x, y, 5, V)));
      k.box(318, 96, 104, 10, N); k.box(318, 150, 104, 10, N); k.box(318, 106, 104, 44, W); for (let i = 0; i < 9; i++) { const u = fr(p * 3 + i / 9), y = 128 + (i % 2 ? -1 : 1) * 17 * ez(u * 1.4) ; i % 2 ? k.dot(322 + 96 * u * .8, y, 4, O, 1 - seg(u, .8, 1)) : k.ring(322 + 96 * u * .8, y, 3.6, T, 1 - seg(u, .8, 1)); }
      k.text('AI agent', 110, 186, N, 15, 'center', 700); k.text('Treatment system', 370, 186, N, 15, 'center', 700); k.text('Action', 240, 30, s === 1 ? V : D); k.text('State', 240, 213, s === 0 ? B : D); k.text('Reward', 240, 272, s === 2 ? L : D);
    } },
    seawater: { steps: ['Charge: sodium ions become metal', 'Store', 'Discharge: electricity returns'], at: [0, .42, .55], draw(k, c, p) {
      const ch = p < .42, di = p > .55 && p < .97, m = seg(p, .02, .42) - seg(p, .55, .97), mw = 8 + 62 * m, wire = [[110, 86], [110, 36], [270, 36], [270, 86]];
      k.box(50, 86, 120, 130, W); k.box(170, 86, 14, 130, G); k.box(184, 86, 120, 130, '#fff'); k.box(304 - mw, 86, mw, 130, Y); k.box(50, 86, 254, 130, null, N);
      k.line(wire, N, 2.5); if (ch || di) for (let i = 0; i < 6; i++) { const q = fr((ch ? 1 : -1) * p * 5 + i / 6); k.dot(...along(wire, q), 4, V); }
      k.lamp(190, 36, di ? seg(p, .55, .6) * (1 - seg(p, .92, .97)) : 0);
      for (let i = 0; i < 16; i++) { const y = 98 + 106 * rr(i), a = .32 * i / 16, t = ch || !di ? seg(p, a, a + .1) : 1 - seg(p, .55 + a, .65 + a), x0 = 64 + 90 * rr(i + 20); k.dot(mix(x0, 304 - mw, t), y, 5.5, O, t > .9 ? (1 - t) * 10 : 1); }
      for (let i = 0; i < 7; i++) k.ring(64 + 90 * rr(i + 60) + 4 * Math.sin(TAU * p + i), 100 + 104 * rr(i + 70), 5, T);
      k.box(382, 86, 50, 130, '#fff', N, 2.5, 4); k.box(396, 78, 22, 8, N); const e = 4; for (let i = 0; i < e; i++) k.box(389, 184 - i * 30, 36, 24, L + (cl(m * e - i) > .99 ? '' : Math.round(cl(m * e - i) * 255).toString(16).padStart(2, '0')));
      k.text('Seawater', 110, 238); k.text('Sodium metal', 262, 238); k.text('Stored energy', 407, 238);
    } },
    salinity: { steps: ['Water climbs the material', 'Water evaporates', 'Current flows'], draw(k, c, p) {
      const s = Math.floor(p * 3), top = 74, bot = 226; k.box(40, 196, 290, 56, W); k.line(Array.from({ length: 60 }, (_, i) => [40 + i * 290 / 59, 196 + 2.5 * Math.sin(i * .6 + TAU * p * 3)]), B, 2);
      k.box(150, top, 64, bot - top, '#efe9e1', N, 2); for (let i = 0; i < 26; i++) k.dot(158 + 48 * rr(i), top + 10 + (bot - top - 20) * rr(i + 30), 5 + 3 * rr(i + 5), '#cbbda9');
      for (let i = 0; i < 22; i++) { const q = fr(p * 2 + i / 22), x = 160 + 44 * rr(i + 90), y = mix(bot - 6, top + 6, q); k.dot(x + 4 * Math.sin(q * 20 + i), y, 4, B, seg(q, 0, .08)); }
      for (let i = 0; i < 9; i++) { const q = fr(p * 2 + i / 9), x = 158 + 48 * rr(i + 15), y = top - 6 - q * 50, a = Math.sin(Math.PI * q) * (s === 1 ? 1 : .45); c.globalAlpha = a; k.line(Array.from({ length: 9 }, (_, j) => [x + 3 * Math.sin(j * .9 + q * 6), y - j * 2.2]), B, 2.5); c.globalAlpha = 1; }
      const wire = [[214, 92], [390, 92], [390, 182], [214, 182]]; k.line(wire, N, 2.5); for (let i = 0; i < 9; i++) k.dot(...along(wire, fr(p * 3 + i / 9)), 4, V, s === 2 ? 1 : .5); k.lamp(390, 137, s === 2 ? Math.sin(Math.PI * fr(p * 3)) ** .5 : .15);
      k.text('Porous material', 138, 130, D, 15, 'right'); k.text('Water', 66, 230, D);
    } },
    // 전극이 물을 산성과 염기성으로 나누고, 녹아 있던 탄소가 CO₂ 기체와 CaCO₃ 고체로 바뀜
    phswing: { steps: ['Electrodes shift the pH', 'Acid side: CO₂ gas', 'Base side: solid CaCO₃'], at: [0, .32, .62], draw(k, c, p) {
      const Tp = 78, H = 158, out = 1 - seg(p, .95, 1), on = seg(p, .02, .2) * out;
      k.box(70, Tp, 340, H, W); c.save(); c.globalAlpha *= on; k.box(70, Tp, 170, H, '#fbe6e0'); k.box(240, Tp, 170, H, '#e2e6fa'); c.restore();
      k.box(70, 38, 170, 40, '#fff', N); c.save(); c.globalAlpha *= seg(p, .5, .62) * out; k.box(71, 39, 168, 38, '#eae4f7'); c.restore();
      k.box(70, Tp, 340, H, null, N); k.box(70, Tp + 8, 14, H - 16, '#4a4f5c'); k.box(396, Tp + 8, 14, H - 16, '#4a4f5c'); k.line([[240, Tp + 4], [240, Tp + H - 4]], G, 6, [9, 5]);
      k.text('+', 50, 166, R, 26, 'center', 700); k.text('–', 430, 165, B, 26, 'center', 700);
      for (let i = 0; i < 3; i++) { const y = Tp + 30 + i * 44, d = i * .03, go = seg(p, .05 + d, .24 + d), hit = seg(p, .3 + d, .42 + d), a = seg(p, .03 + d, .08 + d), up = seg(p, .47 + d, .6 + d), done = seg(p, .42 + d, .46 + d);
        k.pill('HCO₃⁻', 190, y, T, seg(p, d, .08 + d) * (1 - done), 1); k.pill('H⁺', mix(mix(98, 124, go), 162, hit), y, R, a * (1 - done));
        k.pill('CO₂', mix(178, 106 + i * 49, up), mix(y, 58, up), V, done * out);
        const b = seg(p, .6 + d, .72 + d), sol = seg(p, .72 + d, .76 + d), dn = seg(p, .78 + d, .9 + d);
        k.pill('OH⁻', mix(mix(382, 368, go), 340, b), y, '#4a62c9', a * (1 - sol)); k.pill('HCO₃⁻', mix(280, 292, b), y - 9, T, seg(p, d, .08 + d) * (1 - sol), 1); k.pill('Ca²⁺', mix(280, 300, b), y + 12, O, seg(p, d, .08 + d) * (1 - sol));
        k.pill('CaCO₃', mix(318, 282 + i * 40, dn), mix(y, Tp + H - 14 - (i % 2) * 20, dn), S, sol * out); }
      k.text('CO₂ gas', 155, 27, V, 16, 'center', 700); k.text('Acid side', 155, 260, R, 15, 'center', 700); k.text('Base side', 325, 260, '#4a62c9', 15, 'center', 700);
    } },
    // 강을 따라 채수하고, 지점별 유기물질과 포집 용량을 비교하고, 사이 구간까지 지도로 표시. 강 모양과 값은 실제가 아닌 예시
    carbonmap: { steps: ['Sample along the river', 'Compare organic matter and capture', 'Map the reduction potential'], at: [0, .34, .64], draw(k, c, p) {
      const out = 1 - seg(p, .95, 1), n = 90, f = u => [20 + 440 * u, 150 + 46 * Math.sin(u * 7.2 + .4) + 14 * Math.sin(u * 15)], P = Array.from({ length: n + 1 }, (_, i) => f(i / n));
      const at = [.07, .23, .4, .57, .75, .92], v = [.25, .6, .95, .45, .8, .3], val = u => { if (u <= at[0]) return v[0]; for (let i = 0; i < 5; i++) if (u <= at[i + 1]) return mix(v[i], v[i + 1], ez((u - at[i]) / (at[i + 1] - at[i]))); return v[5]; };
      c.lineCap = c.lineJoin = 'round'; k.line([[176, 268], [205, 236], f(.4)], '#cfe3f4', 12); k.line([[352, 24], [330, 66], f(.7)], '#cfe3f4', 12); k.line(P, '#a9cde9', 26);
      const m = seg(p, .64, .88) * 1.05; c.save(); c.globalAlpha *= out; for (let i = 0; i < n && i / n < m; i++) k.line([P[i], P[i + 1]], ramp(HEAT.slice(1), val(i / n)), 26); c.restore(); c.lineCap = 'butt';
      for (let i = 0; i < 14; i++) { const u = fr(p * 2 + i / 14), [x, y] = f(u); k.dot(x, y + (rr(i) - .5) * 14, 2.6, '#fff', .9 * Math.sin(Math.PI * u)); }
      at.forEach((u, i) => { const [x, y] = f(u), a = seg(p, .02 + i * .045, .08 + i * .045) * out, g = seg(p, .35 + i * .035, .45 + i * .035), h = 50 * v[i] * g; c.save(); c.globalAlpha *= a; k.dot(x, y, 9 * (1.5 - .5 * a), '#fff'); k.dot(x, y, 6 * (1.5 - .5 * a), N);
        const by = y - 24; if (g > 0) { const o = 50 * [.7, .35, .55, .8, .3, .5][i] * g; k.box(x - 16, by - 50, 14, 50, '#fff', G, 1.2); k.box(x - 16, by - o, 14, o, S); k.box(x + 2, by - 50, 14, 50, '#fff', G, 1.2); k.box(x + 2, by - h, 14, h, V); } else { const q = by - 6 - 10 * a; k.box(x - 4, q - 14, 8, 6, N); k.box(x - 8, q - 8, 16, 20, '#fff', N, 1.6, 3); k.box(x - 6.6, q, 13.2, 10.6, '#8fc0e6', null, 1, 2); } c.restore(); });
      k.box(12, 12, 12, 12, S); k.text('Organic matter', 31, 23, D, 14, 'left'); k.box(12, 34, 12, 12, V); k.text('Capture capacity', 31, 45, D, 14, 'left');
      k.text('Low', 334, 264, D, 14, 'right'); for (let i = 0; i < 40; i++) { c.fillStyle = ramp(HEAT.slice(1), i / 39); c.fillRect(342 + i * 2, 254, 2.2, 10); } k.text('High', 430, 264, D, 14, 'left');
    } },
  };

  // 캔버스를 화면에 맞추고, 보일 때만 움직입니다.
  function run(canvas, size, period, draw) {
    const c = canvas.getContext('2d'), k = kit(c), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let S = 1, dw, dh, seen = false, dead = false, t0 = performance.now();
    const paint = now => { const p = still ? .45 : fr((now - t0) / 1000 / period); c.setTransform(S, 0, 0, S, 0, 0); c.clearRect(0, 0, dw, dh); draw(k, c, p, (now - t0) / 1000, dw, dh); };
    const fit = () => { const w = canvas.clientWidth; if (!w) return; [dw, dh] = size(w); const d = Math.min(devicePixelRatio || 1, 2); canvas.style.height = w * dh / dw + 'px'; canvas.width = w * d; canvas.height = w * dh / dw * d; S = canvas.width / dw; paint(performance.now()); };
    const ro = new ResizeObserver(fit); ro.observe(canvas); fit();
    const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; }); io.observe(canvas);
    const loop = now => { if (dead) return; if (seen) paint(now); requestAnimationFrame(loop); };
    if (!still) requestAnimationFrame(loop);
    document.fonts?.ready.then(() => dead || fit());
    return () => { dead = true; ro.disconnect(); io.disconnect(); };
  }
  function startScene(canvas, name, steps) {
    const sc = SCENES[name], li = steps ? [...steps.children] : [], at = sc.at || li.map((_, i) => i / li.length); let on = -1;
    return run(canvas, () => [480, 280], 9, (k, c, p) => { Object.assign(k, { cat: O, an: T, org: [L, '#9a7444'], glow: Y }); sc.draw(k, c, p); const i = at.filter(a => a <= p).length - 1; if (i !== on) { on = i; li.forEach((e, j) => e.classList.toggle('on', j === i)); } });
  }

  // 첫 화면: 물, AI, 에너지, 탄소포집이 하나로 이어진 담수화 시스템. mode()가 강조할 부분을 정합니다.
  function startHome(canvas, mode) {
    const A = [1, 1, 1, 1];
    return run(canvas, w => { const m = w < 740, d = m ? 400 : 1200; return [w * d / Math.min(w - 40, 1160), m ? 690 : 470]; }, 12, (k, c, p, t, dw) => {
      const m = dw < 900, off = (dw - (m ? 400 : 1200)) / 2; c.translate(off, 0);
      const L = m ? { bat: [96, 490], co2: [304, 490], nf: [304, 330], cdi: [96, 330], tank: [96, 170], ai: [200, 44] } : { bat: [330, 250], co2: [515, 250], nf: [700, 250], cdi: [885, 250], tank: [1080, 250], ai: [700, 62] };
      const u = mode(); A.forEach((v, i) => { A[i] = mix(v, u < 0 || u === i ? 1 : .22, .07); });
      const [aw, aa, ae, ac] = A, wave = (x, o) => 5 * Math.sin(x / 34 + TAU * p * 3 + o) + 3 * Math.sin(x / 19 - TAU * p * 2);
      const pipe = m ? [[22, 640], [22, 490], [96, 490], [304, 490], [304, 330], [96, 330], [96, 170]] : [[120, 440], [120, 250], [1080, 250]];
      const stop = m ? [.22, .6, .82] : [.335, .655, .815];
      // 바다
      const sy = m ? 620 : 412, x0 = -off, x1 = dw - off, H = m ? 690 : 470;
      c.globalAlpha = mix(.5, 1, aw); for (const [o, col] of [[0, '#cfe3f4'], [2, '#a9cde9']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x0, H); for (let x = x0; x <= x1 + 5; x += 5) c.lineTo(x, sy + o * 11 + wave(x, o * 2)); c.lineTo(x1 + 5, H); c.fill(); }
      k.text('Seawater', m ? 330 : 56, m ? 672 : 459, N, m ? 15 : 17, 'center', 700);
      // 물길과 입자
      c.globalAlpha = Math.max(aw, ac); k.line(pipe, '#dcebf7', 20); 
      for (let i = 0; i < 64; i++) { const q = fr(p * 2 + i / 64), kind = i % 8 < 4 ? 0 : i % 8 < 7 ? 1 : 2, end = kind === 0 ? (rr(i) < .7 ? stop[0] : stop[2]) : kind === 2 ? stop[1] : (rr(i) < .5 ? stop[1] : stop[2]); if (q > end) continue; const a = 1 - seg(q, end - .025, end), [x, y] = along(pipe, q), o = (rr(i + 7) - .5) * 12; kind === 0 ? k.dot(x + o, y + o, 4.5, B, a) : kind === 1 ? k.ring(x + o, y + o, 4, N, a) : k.blob(x + o * .3, y + o * .3, 7.5, i, a); }
      for (let i = 0; i < 10; i++) { const q = stop[2] + (1 - stop[2]) * fr(p * 4 + i / 10), [x, y] = along(pipe, q); k.dot(x, y, 3, B, .5); }
      c.globalAlpha = 1;
      // 장치
      const lab = (s, [x, y], a) => { c.globalAlpha = 1; c.font = `700 ${m ? 14 : 17}px ${FONT}`; c.textAlign = 'center'; c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineJoin = 'round'; c.strokeText(s, x, y + 74); c.globalAlpha = mix(.45, 1, a); k.text(s, x, y + 74, N, m ? 14 : 17, 'center', 700); c.globalAlpha = 1; };
      { const [x, y] = L.bat, a = Math.max(aw, ae); k.box(x - 56, y - 48, 112, 96, '#fff'); c.globalAlpha = a; k.box(x - 56, y - 48, 112, 96, '#fff', N, 2.5, 4); k.box(x - 36, y - 58, 20, 10, N); k.box(x + 16, y - 58, 20, 10, N); k.box(x - 55, y - 47, 50, 94, W); k.box(x - 5, y - 47, 8, 94, G); const f = .5 - .5 * Math.cos(TAU * p); k.box(x + 9, y + 42 - 84 * (.25 + .7 * f), 40, 84 * (.25 + .7 * f), B); for (let i = 0; i < 6; i++) { const q = fr(p * 6 + i / 6); k.dot(mix(x - 46, x + 20, q), y - 30 + 62 * rr(i + 2), 4.5, B, Math.sin(Math.PI * q)); } c.fillStyle = '#fff'; c.beginPath(); [[33, -14], [21, 5], [28, 5], [25, 20], [38, -1], [31, -1]].forEach(([dx, dy]) => c.lineTo(x + dx, y + dy + 16)); c.fill(); lab(m ? 'Seawater battery' : 'Seawater battery', L.bat, a); }
      { const [x, y] = L.co2, rise = m ? 30 : 52; k.box(x - 56, y - 48, 112, 96, '#fff'); c.globalAlpha = ac; k.box(x - 44, y - 62, 24, 16, '#fff', N, 2.5); k.box(x - 56, y - 48, 112, 96, '#fff', N, 2.5, 4); k.box(x - 42.8, y - 52, 21.6, 10, '#fff'); k.box(x - 54.5, y - 24, 53, 70.5, W); k.line([[x, y - 46], [x, y + 46]], G, 5, [8, 4]); k.box(x - 54, y - 20, 7, 62, N); k.box(x + 47, y - 20, 7, 62, N);
        for (let i = 0; i < 5; i++) { const q = fr(p * 5 + i / 5), py = y - 14 + 54 * rr(i + 4); k.dot(mix(x - 42, x - 8, q), py, 4.5, B, Math.sin(Math.PI * q)); k.ring(mix(x + 42, x + 10, q), py, 4, N, Math.sin(Math.PI * q)); }
        for (let i = 0; i < 6; i++) { const q = fr(p * 4 + i / 6); k.ring(x - 32 + 5 * Math.sin(q * 9 + i), mix(y + 30, y - 62 - rise, q), 3 + 3.5 * q, B, 1 - seg(q, .82, 1)); }
        k.text('CO₂', m ? x - 62 : x - 32, m ? y - 60 : y - 124, N, m ? 14 : 17, 'center', 700); lab('Carbon capture', L.co2, ac); }
      { const [x, y] = L.nf; k.box(x - 57, y - 44, 114, 88, '#fff'); c.globalAlpha = aw; for (let i = -1; i <= 1; i++) { k.box(x - 58, y + i * 32 - 13, 116, 26, '#fff', N, 2.5, 13); k.line([[x - 42, y + i * 32], [x + 42, y + i * 32]], i % 2 ? B : N, 8, [5, 4]); } lab('Nanofiltration', L.nf, aw); }
      { const [x, y] = L.cdi; k.box(x - 57, y - 44, 114, 88, '#fff'); c.globalAlpha = aw; k.box(x - 58, y - 48, 116, 96, '#fff', N, 2.5, 4); for (let i = 0; i < 5; i++) k.box(x - 46, y - 40 + i * 18, 92, 8, i % 2 ? B : N); lab(m ? 'Capacitive deionization' : 'Capacitive deionization', L.cdi, aw); }
      { const [x, y] = L.tank, lv = 26 + 5 * Math.sin(TAU * p); k.box(x - 52, y - 50, 104, 100, '#fff'); c.globalAlpha = aw; k.box(x - 52, y - 50, 104, 100, '#fff'); c.fillStyle = '#cfe3f4'; c.beginPath(); c.moveTo(x - 52, y + 50); for (let i = -52; i <= 52; i += 4) c.lineTo(x + i, y - lv + wave(i, 0) * .4); c.lineTo(x + 52, y + 50); c.fill(); k.line([[x - 52, y - 54], [x - 52, y + 50], [x + 52, y + 50], [x + 52, y - 54]], N, 2.5); lab('Clean water', L.tank, aw); }
      // AI: 센서를 읽고 운전값을 보냄
      { const [x, y] = L.ai, w = m ? 78 : 96;
        const wires = m ? [[[x + 6, y + 34], [x + 6, 428], [128, 428], [128, 430]], [[x - 24, y + 34], [x - 24, 266], [132, 266], [132, 280]], [[x + w, y], [304, y], [304, 284]]]
          : [[[x - w, y], [330, y], [330, 190]], [[x, y + 34], [x, 203]], [[x + w, y], [885, y], [885, 200]]];
        c.globalAlpha = aa;
        wires.forEach((pts, j) => { k.line(pts, u === 1 ? B : '#9fb0cc', 2, [6, 5]); for (let i = 0; i < 2; i++) { const q = fr(p * 5 + i / 2 + j * .2); k.dot(...along(pts, i ? q : 1 - q), 5, i ? N : B); } });
        const f = v => .5 + .28 * Math.sin(TAU * (v + p * 2)) + .14 * Math.sin(2 * TAU * (v + p * 2) + 1);
        k.box(x - w, y - 34, w * 2, 68, '#fff', N, 2.5, 8);
        k.curve(f, x - w + 14, y - 26, w * 2 - 28, 34, N, 0, .62, 2.5); k.curve(f, x - w + 14, y - 26, w * 2 - 28, 34, B, .62, 1, 2.5, [5, 4]);
        k.text('AI model', x, y + 26, N, m ? 14 : 16, 'center', 700); c.globalAlpha = 1; }
      // 에너지: 해수전지에 모은 전기를 공정에 다시 씀
      { c.globalAlpha = ae; const y = m ? 592 : 372, pts = m ? [[96, 572], [96, y], [384, y], [384, 330], [362, 330]] : [[330, 332], [330, y], [885, y], [885, 332]]; k.line(pts, N, 2.5); for (const x of m ? [304] : [515, 700]) k.line([[x, y], [x, m ? 572 : 332]], N, 2.5); for (let i = 0; i < 9; i++) k.dot(...along(pts, fr(p * 3 + i / 9)), 4.5, B); const lp = m ? [200, y] : [422, y]; c.fillStyle = '#fff'; c.fillRect(lp[0] - 17, lp[1] - 4, 34, 8); k.lamp(...lp, .55 + .45 * Math.sin(TAU * p * 2)); if (!m) k.text('Stored electricity', 792, y + 24, N, 15); c.globalAlpha = 1; }
    });
  }
  return { SCENES, startScene, startHome };
})();
