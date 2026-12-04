C.sci = '#0369A1'; C.sciSoft = '#E0F2FE'; C.air = '#38BDF8'; C.alt = '#7C3AED';
function bigPanel(t, Q, list, x, y, w, h, color) {
  let cur = null, k0 = 0; list.forEach(([li, img]) => { if (t >= Q(li) - .2 && ART[img]) { cur = img; k0 = Q(li) - .2; } });
  list.forEach(([li, img]) => freg(li, x, y, w, h));
  if (!cur) return;
  const k = eo(P(t, k0, .6));
  ctx.save(); ctx.globalAlpha *= k; card(x, y, w, h, { fill: '#fff', stroke: color, lw: 5, r: 28 }); pic(cur, x + 16, y + 16, w - 32, h - 32); ctx.restore();
}
function lungIcon(cx, cy, s = 1) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.fillStyle = '#F472B6'; [-1, 1].forEach(d => { ctx.beginPath(); ctx.ellipse(d * 48, 10, 40, 70, d * .12, 0, 7); ctx.fill(); }); ctx.fillStyle = '#94A3B8'; ctx.fillRect(-7, -80, 14, 60); ctx.restore(); }
function eqRow(t, k, y = 0) {
  const items = [['Glucose', '#CA8A04'], ['+', C.sub], ['O₂', C.air], ['→', C.ink], ['CO₂', '#64748B'], ['+', C.sub], ['H₂O', '#0EA5E9'], ['+', C.sub], ['ENERGY', '#EA580C']];
  rich(items.map(([s, c]) => [s, c === C.sub || c === C.ink ? null : c]), W / 2, y, { size: 56 });
}
const foot = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, u = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy); return pt(a.x + u * dx, a.y + u * dy); };
function rightMark(v, p1, p2, s, color, k = 1) {
  if (k <= 0) return; const u1 = Math.hypot(p1.x - v.x, p1.y - v.y), u2 = Math.hypot(p2.x - v.x, p2.y - v.y);
  const a = pt(v.x + (p1.x - v.x) / u1 * s, v.y + (p1.y - v.y) / u1 * s), b = pt(v.x + (p2.x - v.x) / u2 * s, v.y + (p2.y - v.y) / u2 * s), c = pt(a.x + b.x - v.x, a.y + b.y - v.y);
  ctx.save(); ctx.globalAlpha *= eo(k); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
}
function protractor(v, k, flip = false) { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.beginPath(); ctx.arc(v.x, v.y, 150, Math.PI, 0); ctx.closePath(); ctx.fillStyle = 'rgba(250,204,21,.25)'; ctx.fill(); ctx.strokeStyle = '#CA8A04'; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i <= 18; i++) { const a = Math.PI + i * Math.PI / 18; ctx.beginPath(); ctx.moveTo(v.x + Math.cos(a) * 150, v.y + Math.sin(a) * 150); ctx.lineTo(v.x + Math.cos(a) * (i % 9 ? 136 : 120), v.y + Math.sin(a) * (i % 9 ? 136 : 120)); ctx.lineWidth = 2; ctx.stroke(); } ctx.restore(); }
function lbl(p, s, dx, dy, k, color = C.ink, size = 46) { txt(s, p.x + dx, p.y + dy, { size, weight: 900, color, alpha: clamp(k) }); }
function steps(t, Q, list, color, x = 1400, y0 = 250, h = 96) { list.forEach(([li, s], i) => fadeUp(P(t, Q(li), .4), () => { card(x, y0 + i * (h + 14), 440, h, { fill: '#fff', r: 40 }); txt(s, x + 220, y0 + i * (h + 14) + h / 2, { size: 27, weight: 900, color }); }, 10)); }
function qBar(t, text, color) { fadeUp(P(t, 0, .5), () => { card(120, 120, 1680, 90, { fill: '#fff', r: 45 }); txt(text, W / 2, 166, { size: 38, weight: 900, color }); }, 12); freg(0, 120, 120, 1680, 90); }

SC.title = (t, D, Q) => {
  header('Revision Notes', C.alt);
  pop(P(t, .1, .7), W / 2, 400, () => { triOutline(pt(W / 2 - 400, 380), pt(W / 2 - 160, 380), pt(W / 2 - 300, 200), C.alt, 1, 8); seg(pt(W / 2 - 300, 200), pt(W / 2 - 300, 380), 1, C.alt, 5, [10, 8]); lungIcon(W / 2 + 300, 300, 1.3); txt('Altitude · Constructions · Gas exchange', W / 2, 520, { size: 70, weight: 900, color: C.navy }); });
  fadeUp(P(t, Q(1), .5), () => { card(560, 640, 800, 110, { fill: C.alt, r: 55, blur: 0 }); txt('Part 1 · Maths', W / 2, 696, { size: 44, weight: 900, color: '#fff' }); });
  freg(1, 560, 640, 800, 110);
};

const TA = pt(540, 250), TB = pt(180, 800), TC = pt(980, 800);
SC.g1 = (t, D, Q) => {
  header('Topic 1 · Altitude of a triangle', C.alt);
  if (t < Q(1) - .3) { partTitle(t, 'Topic 1', 'Triangle ka altitude', C.alt, (x, y) => { triOutline(pt(x - 70, y + 50), pt(x + 70, y + 50), pt(x, y - 60), C.alt, 1, 6); seg(pt(x, y - 60), pt(x, y + 50), 1, C.alt, 4, [8, 6]); }); return; }
  const D1 = foot(TA, TB, TC), E1 = foot(TB, TA, TC), F1 = foot(TC, TA, TB);
  const k0 = P(t, Q(1) - .3, .8), kA = P(t, Q(1) + 2, 1.2), k3 = P(t, Q(3) + 3, 1.2), k4 = P(t, Q(3) + 4.5, 1.2);
  [1, 2, 3].forEach(li => freg(li, 120, 200, 940, 700));
  triFill(TA, TB, TC, C.alt, k0); triOutline(TA, TB, TC, C.ink, k0, 7);
  lbl(TA, 'A', 0, -36, k0); lbl(TB, 'B', -36, 20, k0); lbl(TC, 'C', 36, 20, k0);
  const pulse = t > Q(2) && t < Q(3) ? 3 * Math.abs(Math.sin(t * 4)) : 0;
  seg(TA, D1, kA, '#DC2626', 8 + pulse); rightMark(D1, TC, TA, 34, '#DC2626', kA); lbl(D1, 'D', 0, 50, kA, '#DC2626');
  seg(TB, E1, k3, '#2563EB', 7); rightMark(E1, TC, TB, 30, '#2563EB', k3); lbl(E1, 'E', 34, -10, k3, '#2563EB');
  seg(TC, F1, k4, '#059669', 7); rightMark(F1, TB, TC, 30, '#059669', k4); lbl(F1, 'F', -38, -10, k4, '#059669');
  fadeUp(P(t, Q(1), .5), () => { card(1120, 230, 700, 260, { fill: '#fff', r: 28 }); txt('ALTITUDE', 1470, 290, { size: 46, weight: 900, color: '#DC2626' }); txt('Vertex se saamne wali side par', 1470, 360, { size: 32, weight: 800, color: C.ink }); txt('PERPENDICULAR (90°)', 1470, 420, { size: 38, weight: 900, color: C.alt }); }, 12);
  freg(1, 1120, 230, 700, 260);
  fadeUp(P(t, Q(3), .5), () => { card(1120, 530, 700, 200, { fill: '#fff', r: 28 }); txt('Har triangle mein TEEN', 1470, 590, { size: 40, weight: 900, color: C.ink }); rich([['AD', '#DC2626'], [' · ', null], ['BE', '#2563EB'], [' · ', null], ['CF', '#059669']], 1470, 670, { size: 48 }); }, 12);
  freg(3, 1120, 530, 700, 200);
  neoRemember(t, P(t, Q(4), .5), 'Altitude = vertex se saamne wali side par perpendicular · teen altitudes', C.alt);
};

const B2 = pt(470, 760), C2 = pt(970, 760), A2 = pt(830, 280), D2 = pt(830, 760), P2 = pt(583, 760), Q2 = pt(1077, 760), R2 = pt(830, 930);
SC.g2 = (t, D, Q) => {
  header('Sawal 1 · Altitude construction', C.alt);
  qBar(t, 'Triangle ABC · BC 5 cm · AB 6 cm · CA 5 cm · A se BC par altitude', C.alt);
  for (let li = 1; li <= 5; li++) freg(li, 300, 220, 1000, 800);
  const k1 = P(t, Q(1), 1.5), kb = P(t, Q(2) + 1, 2), kc = P(t, Q(2) + 4.5, 2), kA = P(t, Q(2) + 9, .5), kj = P(t, Q(2) + 12, 1.2);
  const k3 = P(t, Q(3) + 1.5, 2), kpq = P(t, Q(3) + 5, .5), k4a = P(t, Q(4) + 1, 1.5), k4b = P(t, Q(4) + 3, 1.5), kR = P(t, Q(4) + 8, .5), k5 = P(t, Q(5), 1.5), kD = P(t, Q(5) + 4, .5), kM = P(t, Q(5) + 10, .6);
  if (t > Q(1) - .3) {
    rulerTool(B2.x, B2.y + 26, 500, 100, P(t, Q(1) - .3, .4) * (1 - P(t, Q(2), .5)), 6);
    seg(pt(B2.x - 60, B2.y), pt(Q2.x + 80, Q2.y), P(t, Q(3), .8), '#CBD5E1', 4, [10, 10]);
    seg(B2, C2, k1, C.ink, 7); dot(B2, 10, C.ink, k1); dot(C2, 10, C.ink, k1); lbl(B2, 'B', -40, 14, k1); lbl(C2, 'C', 40, 14, k1);
    txt('5 cm', 720, 810, { size: 32, weight: 900, color: C.ink, alpha: k1 });
    const aB = Math.atan2(A2.y - B2.y, A2.x - B2.x), aC = Math.atan2(A2.y - C2.y, A2.x - C2.x);
    arcPath(B2, 600, aB + .15, aB - .15, kb, C.sA, 5); if (kb > 0 && kb < 1) compassTool(B2, pt(B2.x + 600 * Math.cos(lerp(aB + .15, aB - .15, kb)), B2.y + 600 * Math.sin(lerp(aB + .15, aB - .15, kb))), 420);
    arcPath(C2, 500, aC - .18, aC + .18, kc, C.sB, 5); if (kc > 0 && kc < 1) compassTool(C2, pt(C2.x + 500 * Math.cos(lerp(aC - .18, aC + .18, kc)), C2.y + 500 * Math.sin(lerp(aC - .18, aC + .18, kc))), 380);
    txt('B se 6 cm', 560, 400, { size: 28, weight: 900, color: C.sA, alpha: kb }); txt('C se 5 cm', 1090, 400, { size: 28, weight: 900, color: C.sB, alpha: kc });
    dot(A2, 13, C.warn, kA); lbl(A2, 'A', 0, -40, kA, C.warn);
    seg(B2, A2, kj, C.alt, 7); seg(C2, A2, kj, C.alt, 7); triFill(A2, B2, C2, C.alt, kj);
    const aP = Math.atan2(P2.y - A2.y, P2.x - A2.x), aQ = Math.atan2(Q2.y - A2.y, Q2.x - A2.x);
    arcPath(A2, 540, aQ - .12, aP + .12, k3, '#DB2777', 4); if (k3 > 0 && k3 < 1) compassTool(A2, pt(A2.x + 540 * Math.cos(lerp(aQ - .12, aP + .12, k3)), A2.y + 540 * Math.sin(lerp(aQ - .12, aP + .12, k3))), 400);
    dot(P2, 10, '#DB2777', kpq); dot(Q2, 10, '#DB2777', kpq); lbl(P2, 'P', -10, 44, kpq, '#DB2777', 34); lbl(Q2, 'Q', 14, 44, kpq, '#DB2777', 34);
    const aR1 = Math.atan2(R2.y - P2.y, R2.x - P2.x), aR2 = Math.atan2(R2.y - Q2.y, R2.x - Q2.x);
    arcPath(P2, 300, aR1 - .25, aR1 + .25, k4a, '#0891B2', 4); if (k4a > 0 && k4a < 1) compassTool(P2, pt(P2.x + 300 * Math.cos(lerp(aR1 - .25, aR1 + .25, k4a)), P2.y + 300 * Math.sin(lerp(aR1 - .25, aR1 + .25, k4a))), 260);
    arcPath(Q2, 300, aR2 + .25, aR2 - .25, k4b, '#0891B2', 4); if (k4b > 0 && k4b < 1) compassTool(Q2, pt(Q2.x + 300 * Math.cos(lerp(aR2 + .25, aR2 - .25, k4b)), Q2.y + 300 * Math.sin(lerp(aR2 + .25, aR2 - .25, k4b))), 260);
    dot(R2, 11, '#0891B2', kR); lbl(R2, 'R', 40, 10, kR, '#0891B2', 36);
    seg(A2, R2, k5, '#DC2626', 4, [10, 8]); seg(A2, D2, k5, '#DC2626', 8);
    dot(D2, 11, '#DC2626', kD); lbl(D2, 'D', -30, 46, kD, '#DC2626', 40); rightMark(D2, B2, A2, 34, '#DC2626', kM);
    txt('AD = altitude', 830, 220 + 0, { size: 0.1, color: 'transparent' });
  }
  steps(t, Q, [[1, '1 · BC = 5 cm'], [2, '2 · B se 6, C se 5 → A'], [3, '3 · A se arc → P, Q'], [4, '4 · P, Q se arcs → R'], [5, '5 · A–R jodo → D · AD ⟂ BC']], C.alt);
  neoRemember(t, P(t, Q(6), .5), 'Altitude: vertex se arc → do points → neeche arcs → vertex ko jodo', C.alt);
};

const R3 = pt(420, 800), Y3 = pt(820, 800), T3 = pt(420 + 700 * Math.cos(-40 * Math.PI / 180), 800 + 700 * Math.sin(-40 * Math.PI / 180)), F3 = pt(420 + 900 * Math.cos(-40 * Math.PI / 180), 800 + 900 * Math.sin(-40 * Math.PI / 180));
SC.g3 = (t, D, Q) => {
  header('Sawal 2 · SAS · Triangle TRY', C.m);
  qBar(t, 'Triangle TRY · RY 4 cm · TR 7 cm · ∠R 40°', C.m);
  freg(1, 120, 120, 1680, 90); for (let li = 2; li <= 5; li++) freg(li, 250, 200, 1100, 760);
  fadeUp(P(t, Q(1), .5), () => { card(1400, 250, 440, 130, { fill: C.m, r: 40, blur: 0 }); txt('SAS', 1620, 300, { size: 50, weight: 900, color: '#fff' }); txt('side · BEECH ka angle · side', 1620, 350, { size: 24, weight: 800, color: '#fff' }); }, 12);
  const k1 = P(t, Q(2), 1.5), kp = P(t, Q(3), .5), k2 = P(t, Q(3) + 1.5, 1.2), kl = P(t, Q(3) + 3, 1.5), k3 = P(t, Q(4) + 1, 2), kT = P(t, Q(4) + 4, .5), k5 = P(t, Q(5), 1.5);
  if (t > Q(2) - .3) {
    rulerTool(R3.x, R3.y + 26, 400, 100, P(t, Q(2) - .3, .4) * (1 - P(t, Q(3), .5)), 5);
    seg(R3, Y3, k1, C.ink, 7); dot(R3, 10, C.ink, k1); dot(Y3, 10, C.ink, k1); lbl(R3, 'R', -40, 14, k1); lbl(Y3, 'Y', 40, 14, k1); txt('4 cm', 620, 850, { size: 32, weight: 900, color: C.ink, alpha: k1 });
    protractor(R3, kp * (1 - P(t, Q(4), .5)));
    angArc(R3, Y3, F3, 90, C.warn, k2); txt('40°', R3.x + 135, R3.y - 40, { size: 34, weight: 900, color: C.warn, alpha: k2 });
    seg(R3, F3, kl, C.sB, 5, [12, 10]);
    const a = -40 * Math.PI / 180; arcPath(R3, 700, a - .1, a + .1, k3, C.sA, 6); if (k3 > 0 && k3 < 1) compassTool(R3, pt(R3.x + 700 * Math.cos(lerp(a - .1, a + .1, k3)), R3.y + 700 * Math.sin(lerp(a - .1, a + .1, k3))), 480);
    txt('R se 7 cm', 700, 520, { size: 30, weight: 900, color: C.sA, alpha: k3 });
    dot(T3, 13, C.warn, kT); lbl(T3, 'T', 30, -30, kT, C.warn);
    seg(Y3, T3, k5, C.m, 7); seg(R3, T3, k5, C.m, 7); triFill(R3, Y3, T3, C.tri, P(t, Q(5) + 1.5, .6));
  }
  steps(t, Q, [[2, '1 · RY = 4 cm'], [3, '2 · R par 40° · line'], [4, '3 · R se 7 cm arc → T'], [5, '4 · T ko Y se jodo']], C.m, 1400, 420);
};

const A4 = pt(560, 820), C4 = pt(1060, 820), B4 = pt(560, 320);
SC.g4 = (t, D, Q) => {
  header('Sawal 3 · Right angled triangle', '#EA580C');
  qBar(t, 'Base AC = 5 cm · ∠A = 90° · ∠C = 45° (notebook)', '#EA580C');
  for (let li = 1; li <= 5; li++) freg(li, 300, 220, 1000, 760);
  const k1 = P(t, Q(1), 1.5), kp = P(t, Q(2), .5), k2 = P(t, Q(2) + 1.5, 1.2), kl = P(t, Q(2) + 3, 1.5), kp3 = P(t, Q(3), .5), k3 = P(t, Q(3) + 1.5, 1.2), kl3 = P(t, Q(3) + 3, 1.5), kB = P(t, Q(4), .6), k5 = P(t, Q(5) + 3, .6);
  if (t > Q(1) - .3) {
    rulerTool(A4.x, A4.y + 26, 500, 100, P(t, Q(1) - .3, .4) * (1 - P(t, Q(2), .5)), 6);
    seg(A4, C4, k1, C.ink, 7); dot(A4, 10, C.ink, k1); dot(C4, 10, C.ink, k1); lbl(A4, 'A', -40, 14, k1); lbl(C4, 'C', 40, 14, k1); txt('5 cm', 810, 870, { size: 32, weight: 900, color: C.ink, alpha: k1 });
    protractor(A4, kp * (1 - P(t, Q(3), .5)));
    rightMark(A4, C4, B4, 44, C.warn, k2); txt('90°', A4.x + 80, A4.y - 70, { size: 34, weight: 900, color: C.warn, alpha: k2 });
    seg(A4, pt(560, 220), kl, C.sB, 5, [12, 10]);
    protractor(C4, kp3 * (1 - P(t, Q(4), .5)));
    angArc(C4, A4, B4, 90, '#2563EB', k3); txt('45°', C4.x - 140, C4.y - 40, { size: 34, weight: 900, color: '#2563EB', alpha: k3 });
    seg(C4, pt(460, 220), kl3, C.sB, 5, [12, 10]);
    dot(B4, 13, '#EA580C', kB); lbl(B4, 'B', -40, -20, kB, '#EA580C');
    seg(A4, B4, kB, '#EA580C', 7); seg(C4, B4, kB, '#EA580C', 7); triFill(A4, C4, B4, '#EA580C', kB);
    angArc(B4, A4, C4, 70, '#059669', k5); txt('45°', B4.x + 45, B4.y + 110, { size: 32, weight: 900, color: '#059669', alpha: k5 }); txt('AB = 5 cm', B4.x - 120, 570, { size: 32, weight: 900, color: '#059669', alpha: k5 });
  }
  steps(t, Q, [[1, '1 · AC = 5 cm'], [2, '2 · A par 90°'], [3, '3 · C par 45°'], [4, '4 · milein → B'], [5, '90 + 45 + 45 = 180 · isosceles']], '#EA580C');
  neoRemember(t, P(t, Q(6), .5), 'SAS: side · beech ka angle · side  |  Right △: base · 90° · diya hua angle', '#EA580C');
};

SC.s1 = (t, D, Q) => {
  header('Science · Gas exchange', C.sci);
  if (t < Q(1) - .3) { partTitle(t, 'Part 2 · Science', 'Gas exchange aur respiration', C.sci, (x, y) => lungIcon(x, y, 1)); return; }
  fadeUp(P(t, Q(1) - .3, .5), () => { card(260, 120, 1400, 90, { fill: '#fff', r: 45 }); txt('Taazi hawa → lungs → ALVEOLI bhar jaate', W / 2, 166, { size: 40, weight: 900, color: C.sci }); }, 12);
  freg(1, 260, 120, 1400, 90); for (let li = 2; li <= 4; li++) freg(li, 90, 240, 1740, 640);
  fadeUp(P(t, Q(2) - .2, .5), () => {
    card(90, 240, 1000, 640, { fill: '#fff', stroke: '#DB2777', lw: 5 }); if (ART.alveoli) pic('alveoli', 110, 260, 960, 600);
    card(1130, 240, 700, 640, { fill: '#fff', r: 28 });
    txt('Patli deewar + bareek khoon nalikayein', 1480, 300, { size: 28, weight: 800, color: C.sub });
    txt('CO₂: BLOOD → alveoli', 1480, 420, { size: 40, weight: 900, color: '#64748B', alpha: P(t, Q(3), .5) }); txt('hawa mein bahar', 1480, 475, { size: 30, weight: 800, color: C.sub, alpha: P(t, Q(3), .5) });
    txt('O₂: alveoli → BLOOD', 1480, 600, { size: 40, weight: 900, color: C.air, alpha: P(t, Q(4), .5) }); txt('body ke har hisse tak', 1480, 655, { size: 30, weight: 800, color: C.sub, alpha: P(t, Q(4), .5) });
    const m = P(t, Q(4) + 2, .5); if (m > 0) { const u = (t * .5) % 1; [[C.air, 1], ['#64748B', -1]].forEach(([c, d], i) => { const x = 1300 + (d > 0 ? u : 1 - u) * 360; ctx.save(); ctx.globalAlpha *= m; ctx.beginPath(); ctx.arc(x, 770 + i * 50, 14, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.restore(); }); }
  }, 14);
  neoRemember(t, P(t, Q(5), .5), 'Alveoli: O₂ alveoli → blood · CO₂ blood → alveoli', C.sci);
};

SC.s2 = (t, D, Q) => {
  header('Science · Respiration', '#EA580C');
  fadeUp(P(t, 0, .5), () => { card(260, 120, 1400, 90, { fill: '#fff', r: 45 }); txt('Energy = khana + saans wali OXYGEN', W / 2, 166, { size: 42, weight: 900, color: '#EA580C' }); }, 12);
  freg(0, 260, 120, 1400, 90); freg(1, 120, 240, 1680, 520); freg(2, 120, 240, 1680, 520);
  bigPanel(t, Q, [[1, 'glucose'], [4, 'kids']], 560, 240, 800, 520, '#EA580C');
  freg(3, 120, 800, 1680, 170); freg(4, 560, 240, 800, 520);
  fadeUp(P(t, Q(2), .5), () => { card(120, 800, 1680, 90, { fill: '#FFF7ED', r: 45 }); txt('Oxygen glucose todti → ENERGY · process = RESPIRATION', W / 2, 846, { size: 36, weight: 900, color: '#EA580C' }); }, 10);
  fadeUp(P(t, Q(3), .5), () => { card(120, 905, 1680, 110, { fill: '#fff', stroke: '#EA580C', lw: 4, r: 55 }); eqRow(t, 1, 962); }, 10);
};

function bar(x, y, w, h, frac, color, k) { rr(x, y, w, h, 12); ctx.fillStyle = '#F1F5F9'; ctx.fill(); if (k > 0) { rr(x, y, Math.max(24, w * frac * eo(k)), h, 12); ctx.fillStyle = color; ctx.fill(); } }
SC.s3 = (t, D, Q) => {
  header('Science · Andar vs bahar ki hawa', C.sci);
  fadeUp(P(t, 0, .5), () => txt('Inhaled air vs exhaled air', W / 2, 160, { size: 56, weight: 900, color: C.navy }));
  [[1, 'ANDAR li hawa (inhaled)', [['O₂', '~21%', .21], ['CO₂', '~0.04%', .004]], C.air, 120], [2, 'BAHAR chhodi hawa (exhaled)', [['O₂', '16–17%', .165], ['CO₂', '4–5%', .045]], '#64748B', 1000]].forEach(([li, n, rows, c, x]) => {
    freg(li, x, 230, 800, 480);
    fadeUp(P(t, Q(li), .5), () => {
      card(x, 230, 800, 480, { fill: '#fff', stroke: c, lw: 5 }); txt(n, x + 400, 290, { size: 38, weight: 900, color: c });
      rows.forEach(([g, v, f], j) => { const y = 380 + j * 150; txt(g, x + 80, y + 30, { size: 40, weight: 900, color: C.ink }); bar(x + 150, y, 450, 60, f / .25, j ? '#94A3B8' : C.air, P(t, Q(li) + 1 + j * 1.5, 1)); txt(v, x + 700, y + 30, { size: 40, weight: 900, color: j ? '#475569' : C.sci, alpha: P(t, Q(li) + 1.5 + j * 1.5, .5) }); });
    }, 12);
  });
  freg(3, 120, 740, 1680, 130);
  fadeUp(P(t, Q(3), .5), () => { card(120, 740, 1680, 110, { fill: C.sciSoft, r: 55 }); txt('Saari O₂ use NAHI hoti · thodi si li jaati · CO₂ badh jaati', W / 2, 796, { size: 38, weight: 900, color: C.sci }); }, 10);
  neoRemember(t, P(t, Q(4), .5), 'Andar: O₂ 21% · CO₂ 0.04%  |  Bahar: O₂ 16–17% · CO₂ 4–5%', C.sci);
};

SC.s4 = (t, D, Q) => {
  header('Science · Breathing vs respiration', C.alt);
  fadeUp(P(t, 0, .5), () => txt('Breathing vs Respiration', W / 2, 160, { size: 60, weight: 900, color: C.navy }));
  bigPanel(t, Q, [[0, 'physchem']], 560, 220, 800, 420, C.alt); freg(0, 560, 220, 800, 420);
  [[1, 'BREATHING', 'PHYSICAL process', 'O₂ andar · CO₂ bahar', C.air, 120], [2, 'RESPIRATION', 'CHEMICAL process', 'Body ke andar · khana + O₂ → energy', '#EA580C', 1000]].forEach(([li, a, b, c, col, x]) => {
    freg(li, x, 670, 800, 260);
    fadeUp(P(t, Q(li), .5), () => { card(x, 670, 800, 260, { fill: '#fff', stroke: col, lw: 5 }); txt(a, x + 400, 725, { size: 44, weight: 900, color: col }); txt(b, x + 400, 800, { size: 38, weight: 900, color: C.ink }); txt(c, x + 400, 870, { size: 28, weight: 800, color: C.sub }); }, 12);
  });
  neoRemember(t, P(t, Q(3), .5), 'Breathing = PHYSICAL · Respiration = CHEMICAL · dono zaroori', C.alt);
};

SC.s5 = (t, D, Q) => topicScene(t, Q, { hdr: 'Science · Circulatory system', part: 'Science', title: 'Circulatory system', color: '#DC2626', icon: (x, y) => lungIcon(x, y, 1), skipTitle: true, items: [
  [1, 0, 'Nutrients, oxygen le jaane ka system', 'CIRCULATORY SYSTEM', '#DC2626', null],
  [2, 0, 'Heart · blood · blood vessels', 'Heart blood ko PUMP karta', C.blue, null],
  [3, 0, 'Har hisse tak', 'Nutrients + O₂ pahunche · WASTE le jaaye', C.ok, null],
], bopts: { cols: 1, ch: 170, gap: 190, y0: 190, cw: 1000 }, before: () => bigPanel(t, Q, [[1, 'heart']], 1120, 170, 720, 560, '#DC2626') });

SC.s6 = (t, D, Q) => topicScene(t, Q, { hdr: 'Science and society · Smoking', part: 'Science and society', title: 'Smoking', color: C.bad, icon: (x, y) => lungIcon(x, y, 1), skipTitle: true, items: [
  [1, 0, 'Lungs kharaab', 'LUNG CANCER ka khatra ↑', C.bad, null],
  [2, 0, 'Aur', 'Lagaataar khaansi · baar-baar infections', C.warn, null],
  [3, 0, 'Doosron ka dhuan saans mein', 'PASSIVE SMOKING', '#7C3AED', null],
  [4, 0, 'Khaas khatra', 'Bachche · pregnant mahilayein · buzurg', C.sci, null],
], bopts: { cols: 1, ch: 150, gap: 168, y0: 170, cw: 1000 }, before: () => bigPanel(t, Q, [[1, 'smoke'], [3, 'passive']], 1120, 170, 720, 560, C.bad) });

SC.recap = (t, D, Q) => {
  header('Ek baar dobara', C.navy);
  recapRows(t, Q, 'Ek baar dobara', [
    [0, 'Altitude', 'Vertex → saamne side ⟂ · teen altitudes', C.alt, null],
    [1, 'Construction', 'Arc → P, Q → arcs → R → jodo · SAS', C.m, null],
    [2, 'Gas exchange', 'Alveoli · Glucose + O₂ → CO₂ + H₂O + energy', C.sci, null],
    [3, 'Breathing · smoking', 'Physical vs chemical · passive smoking ✗', C.bad, null],
  ], 250, 170);
};

SC.quiz = (t, D, Q) => {
  header('Quiz · khud se poochho', C.warn);
  if (t < Q(1) - .2) { fadeUp(P(t, 0, .5), () => { txt('QUIZ', W / 2, 400, { size: 110, weight: 900, color: C.warn }); txt('Sawal suno → ruko → khud jawab socho', W / 2, 530, { size: 44, weight: 800, color: C.sub }); }); return; }
  qaCards(t, Q, [[1, 2, 'Altitude kya hai?', 'Vertex → saamne side par ⟂'], [3, 4, 'Triangle mein kitne altitudes?', 'TEEN'], [5, 6, 'Altitude aur side ke beech angle?', '90°'], [7, 8, 'SAS mein angle kahan?', 'Do sides ke BEECH wale point par'], [9, 10, '90° aur 45° → teesra angle?', '45°'], [11, 12, 'Gas exchange kahan?', 'ALVEOLI'], [13, 14, 'Respiration ka word equation?', 'Glucose + O₂ → CO₂ + H₂O + Energy'], [15, 16, 'Andar li hawa mein O₂?', '~21%'], [17, 18, 'Bahar chhodi hawa mein CO₂?', '4–5%'], [19, 20, 'Breathing: physical ya chemical?', 'PHYSICAL (respiration chemical)'], [21, 22, 'Passive smoking?', 'Doosron ka dhuan saans mein']], C.warn);
};

SC.check = (t, D, Q) => {
  header('Notebook ka check', C.bad);
  fadeUp(P(t, 0, .5), () => txt('Notebook ka check', W / 2, 160, { size: 60, weight: 900, color: C.navy }));
  [[1, 'Altitudes: "AB, BE and CF"', 'AB = side · sahi: AD, BE aur CF'], [2, 'Sawal 3: base AC, figure mein A aur B', 'Naam sawal ke hisaab se: A aur C']].forEach(([li, w, r], i) => {
    const y = 250 + i * 240; freg(li, 120, y, 1680, 200);
    fadeUp(P(t, Q(li), .5), () => {
      card(120, y, 1680, 200, { fill: '#fff', r: 24 });
      txt('✗ ' + w, 960, y + 60, { size: 36, weight: 800, color: C.bad });
      txt('✓ ' + r, 960, y + 140, { size: 40, weight: 900, color: C.ok, alpha: P(t, Q(li) + 3, .5) });
    }, 12);
  });
  freg(3, 120, 760, 1680, 120);
  fadeUp(P(t, Q(3), .5), () => { card(120, 760, 1680, 110, { fill: C.okSoft, r: 30 }); txt('Baaki steps sahi ✓ · Shabaash!', W / 2, 816, { size: 40, weight: 900, color: C.ok }); }, 10);
};
SC.end = (t, D) => { fadeUp(P(t, 0, .6), () => { lungIcon(W / 2, 360, 1.4); txt('Revision · Altitude + Gas exchange', W / 2, 600, { size: 68, weight: 900, color: C.navy }); }); fadeUp(P(t, .8, .6), () => txt('Shabaash! Ab khud se ek baar dohraao', W / 2, 700, { size: 36, weight: 700, color: C.mute })); };
