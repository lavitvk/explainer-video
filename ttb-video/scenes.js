C.ttb = '#BE123C';
function fitTxt(s, x, y, maxW, o = {}) {
  let fs = o.size || 40; ctx.font = `${o.weight || 600} ${fs}px ${FONT}`;
  while (ctx.measureText(s).width > maxW && fs > 20) { fs -= 1; ctx.font = `${o.weight || 600} ${fs}px ${FONT}`; }
  txt(s, x, y, { ...o, size: fs });
}
function wtxt(s, x, y, maxW, o = {}) {
  ctx.font = `${o.weight || 600} ${o.size || 36}px ${FONT}`;
  const ls = wrap(s, maxW); para(ls, x, y, o); return ls.length;
}
function qTitle(t, Q, n, m) {
  if (t < Q(1) - .3) { partTitle(t, 'Question ' + n, m.topic, m.color, (x, y) => { ctx.beginPath(); ctx.arc(x, y, 70, 0, 7); ctx.fillStyle = m.color; ctx.fill(); txt('Q' + n, x, y + 3, { size: 64, weight: 900, color: '#fff' }); }); return true; }
  return false;
}
function stepBar(active, color) {
  const st = ['Stem', 'Clues', 'Mechanism', 'Answer'];
  st.forEach((s, i) => { const x = 540 + i * 200; rr(x, 50, 180, 44, 22); ctx.fillStyle = i === active ? color : '#E2E8F0'; ctx.fill(); txt(s, x + 90, 73, { size: 22, weight: 800, color: i === active ? '#fff' : C.sub }); });
}
function qStem(n) {
  const m = MQ[n];
  return (t, D, Q) => {
    header('Q' + n + ' · The question', m.color); stepBar(0, m.color);
    if (qTitle(t, Q, n, m)) return;
    freg(1, 90, 130, 1740, 540); freg(2, 90, 690, 1740, 84); freg(3, 90, 790, 1740, 190); freg(4, 90, 790, 1740, 280);
    fadeUp(P(t, Q(1) - .2, .5), () => {
      card(90, 130, 1110, 540, { fill: '#fff', r: 28 }); rr(90, 130, 14, 540, 7); ctx.fillStyle = m.color; ctx.fill();
      txt('Question ' + n, 140, 175, { size: 30, weight: 900, color: m.color, align: 'left' });
      let fs = 48; ctx.font = `600 ${fs}px ${FONT}`; let ls = wrap(m.stem, 1010);
      while (ls.length * fs * 1.4 > 440 && fs > 26) { fs--; ctx.font = `600 ${fs}px ${FONT}`; ls = wrap(m.stem, 1010); }
      para(ls, 140, 230, { size: fs, weight: 600, align: 'left', lh: fs * 1.4, color: C.ink });
      card(1220, 130, 610, 540, { fill: '#fff', r: 28 }); pic(m.img, 1236, 146, 578, 508);
    }, 16);
    fadeUp(P(t, Q(2), .5), () => { card(90, 690, 1740, 84, { fill: m.color, r: 42, blur: 0 }); fitTxt(m.ask, W / 2, 733, 1640, { size: 42, weight: 900, color: '#fff' }); }, 12);
    m.opts.forEach((o, i) => {
      const x = 90 + (i % 2) * 880, y = 795 + Math.floor(i / 2) * 95;
      fadeUp(P(t, Q(3) + i * .5, .4), () => {
        card(x, y, 860, 80, { fill: '#fff', r: 40 });
        ctx.beginPath(); ctx.arc(x + 42, y + 40, 28, 0, 7); ctx.fillStyle = m.color; ctx.fill();
        txt('ABCD'[i], x + 42, y + 42, { size: 30, weight: 900, color: '#fff' });
        fitTxt(o, x + 90, y + 42, 740, { size: 36, weight: 800, align: 'left' });
      }, 10);
    });
    fadeUp(P(t, Q(4), .5), () => { card(360, 990, 1200, 66, { fill: C.warnSoft, r: 33, blur: 0 }); fitTxt('🔍 ' + m.hint_v, W / 2, 1024, 1140, { size: 32, weight: 900, color: C.warn }); }, 10);
  };
}
function qClues(n) {
  const m = MQ[n];
  return (t, D, Q) => {
    header('Q' + n + ' · Focus on the clues', m.color); stepBar(1, m.color);
    fadeUp(P(t, 0, .5), () => txt('Now focus on the clues', W / 2, 160, { size: 58, weight: 900, color: C.navy }));
    const rows = [...m.clues, null], nr = rows.length, rh = Math.min(140, 800 / nr), y0 = 220;
    rows.forEach((r, i) => {
      const li = i + 1, y = y0 + i * rh, h = rh - 18, hist = r === null;
      const a = hist ? 'PAST HISTORY: ' + m.hist[0] : r[0], b = hist ? m.hist[1] : r[1], c = hist ? C.warn : m.color;
      freg(li, 110, y, 1700, h);
      fadeUp(P(t, Q(li), .5), () => {
        card(110, y, 1700, h, { fill: hist ? C.warnSoft : '#fff', r: 22 }); rr(110, y, 14, h, 7); ctx.fillStyle = c; ctx.fill();
        fitTxt(a, 150, y + h / 2, 800, { size: 38, weight: 700, align: 'left', color: hist ? C.warn : C.ink });
        txt('→', 990, y + h / 2, { size: 50, weight: 900, color: c });
        fitTxt(b, 1050, y + h / 2, 730, { size: 40, weight: 900, align: 'left', color: c });
      }, 14);
    });
  };
}
function qMech(n) {
  const m = MQ[n];
  return (t, D, Q) => {
    header('Q' + n + ' · Mechanism', m.color); stepBar(2, m.color);
    freg(0, 90, 120, 1740, 96); freg(1, 90, 240, 1740, 300); freg(2, 760, 560, 1070, 90); freg(3, 760, 668, 1070, 90); freg(4, 90, 780, 1740, 230);
    fadeUp(P(t, 0, .5), () => { card(90, 120, 1740, 96, { fill: m.color, r: 48, blur: 0 }); fitTxt('❓ ' + m.howq, W / 2, 168, 1640, { size: 44, weight: 900, color: '#fff' }); }, 12);
    fadeUp(P(t, Q(1) - .2, .5), () => { card(90, 240, 650, 518, { fill: '#fff', r: 28 }); pic(m.img, 106, 256, 618, 486); }, 12);
    fadeUp(P(t, Q(1), .5), () => {
      card(760, 240, 1070, 300, { fill: '#fff', r: 28 });
      let fs = 38; ctx.font = `700 ${fs}px ${FONT}`; let ls = wrap(m.how, 980);
      while (ls.length * fs * 1.4 > 260 && fs > 26) { fs--; ctx.font = `700 ${fs}px ${FONT}`; ls = wrap(m.how, 980); }
      para(ls, 800, 240 + 150 - (ls.length - 1) * fs * .7, { size: fs, weight: 700, align: 'left', lh: fs * 1.4 });
    }, 12);
    [[2, 'ORGAN', m.organ, 560], [3, 'MECHANISM', m.mech, 668]].forEach(([li, lab, s, y]) => fadeUp(P(t, Q(li), .5), () => {
      card(760, y, 1070, 90, { fill: '#fff', r: 45 }); rr(760, y, 220, 90, 45); ctx.fillStyle = m.color; ctx.fill();
      txt(lab, 870, y + 47, { size: 28, weight: 900, color: '#fff' }); fitTxt(s, 1000, y + 47, 810, { size: 32, weight: 800, align: 'left' });
    }, 10));
    pop(P(t, Q(4), .6), W / 2, 895, () => {
      card(90, 780, 1740, 230, { fill: '#fff', stroke: m.color, lw: 6, r: 32 });
      txt('IT LEADS TO', W / 2, 820, { size: 28, weight: 900, color: C.sub, ls: 4 });
      fitTxt(m.dis, W / 2, 890, 1640, { size: 72, weight: 900, color: m.color });
      fitTxt(m.dis_f, W / 2, 965, 1640, { size: 36, weight: 800, color: C.ink });
    });
  };
}
function xMark(cx, cy, r, color) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = color; ctx.fill(); ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .25; ctx.lineCap = 'round'; const d = r * .4; ctx.beginPath(); ctx.moveTo(cx - d, cy - d); ctx.lineTo(cx + d, cy + d); ctx.moveTo(cx + d, cy - d); ctx.lineTo(cx - d, cy + d); ctx.stroke(); ctx.restore(); }
function qAns(n) {
  const m = MQ[n];
  return (t, D, Q, R) => {
    header('Q' + n + ' · Answer', m.color); stepBar(3, m.color);
    freg(0, 90, 120, 1740, 190); freg(4, 90, 860, 1740, 190);
    pop(P(t, 0, .6), W / 2, 215, () => {
      card(90, 120, 1740, 190, { fill: C.latent, r: 36, blur: 0 });
      check(190, 215, 52, '#fff', 1); ctx.beginPath(); ctx.arc(190, 215, 52, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.save(); ctx.strokeStyle = C.latent; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(165, 217); ctx.lineTo(185, 238); ctx.lineTo(220, 195); ctx.stroke(); ctx.restore();
      txt('CORRECT ANSWER', 280, 165, { size: 28, weight: 900, color: '#D1FAE5', align: 'left', ls: 3 });
      fitTxt('A · ' + m.opts[0], 280, 220, 1500, { size: 60, weight: 900, color: '#fff', align: 'left' });
      fitTxt(m.ans_mean, 280, 278, 1500, { size: 32, weight: 700, color: '#ECFDF5', align: 'left' });
    });
    m.wrong.forEach(([o, why], i) => {
      const li = i + 1, y = 335 + i * 170; freg(li, 90, y, 1740, 150);
      fadeUp(P(t, Q(li), .5), () => {
        card(90, y, 1740, 150, { fill: '#fff', r: 26 }); xMark(170, y + 75, 40, C.bad);
        fitTxt('ABCD'[i + 1] + ' · ' + o, 240, y + 50, 1550, { size: 42, weight: 900, color: C.bad, align: 'left' });
        fitTxt(why, 240, y + 108, 1550, { size: 36, weight: 700, color: C.sub, align: 'left' });
      }, 14);
    });
    pop(P(t, Q(4), .6), W / 2, 955, () => {
      card(90, 860, 1740, 190, { fill: C.warnSoft, stroke: C.warn, lw: 5, r: 32 });
      rr(120, 840, 190, 50, 25); ctx.fillStyle = C.warn; ctx.fill(); txt('💎 PEARL', 215, 866, { size: 26, weight: 900, color: '#fff' });
      let fs = 40; ctx.font = `900 ${fs}px ${FONT}`; let ls = wrap(m.pearl, 1620);
      while (ls.length * fs * 1.3 > 150 && fs > 26) { fs--; ctx.font = `900 ${fs}px ${FONT}`; ls = wrap(m.pearl, 1620); }
      para(ls, W / 2, 960 - (ls.length - 1) * fs * .65, { size: fs, weight: 900, color: C.ink, lh: fs * 1.3 });
    });
  };
}
SC.intro = (t, D, Q) => {
  header('Obstetrics · MCQ walkthrough', C.ttb);
  pop(P(t, .1, .7), W / 2, 330, () => {
    txt('Obstetrics · MCQ series', W / 2, 220, { size: 44, weight: 800, color: C.sub });
    txt('Third Trimester Bleeding', W / 2, 320, { size: 100, weight: 900, color: C.ttb });
    txt('7 questions · step by step', W / 2, 420, { size: 46, weight: 800, color: C.navy });
  });
  freg(1, 160, 560, 1600, 360);
  ['📄 Stem', '🔍 Clues', '⚙ Mechanism', '✓ Answer', '✗ Why others wrong'].forEach((s, i) => {
    const x = 170 + i * 320;
    fadeUp(P(t, Q(1) + i * .6, .5), () => { card(x, 640, 290, 140, { fill: '#fff', r: 26 }); fitTxt(s, x + 145, 712, 260, { size: 36, weight: 900, color: [C.navy, C.warn, '#7C3AED', C.latent, C.bad][i] }); if (i < 4) txt('›', x + 305, 712, { size: 50, weight: 900, color: C.mute }); }, 14);
  });
  const ims = ['previa', 'abruption', 'vasa', 'rupture', 'accreta'];
  fadeUp(P(t, Q(1) + 3.5, .6), () => ims.forEach((k, i) => pic(k, 250 + i * 290, 830, 260, 200)), 14);
};
for (let n = 1; n <= 7; n++) { SC['q' + n] = qStem(n); SC['q' + n + 'c'] = qClues(n); SC['q' + n + 'm'] = qMech(n); SC['q' + n + 'a'] = qAns(n); }
SC.quiz = (t, D, Q) => {
  header('Quick quiz · Third Trimester Bleeding', C.ttb);
  if (t < Q(1) - .2) { fadeUp(P(t, 0, .5), () => { txt('QUICK QUIZ', W / 2, 400, { size: 110, weight: 900, color: C.warn }); txt('Question → pause → think → answer', W / 2, 540, { size: 46, weight: 800, color: C.sub }); }); return; }
  const pairs = []; for (let n = 1; n <= 7; n++) pairs.push([2 * n - 1, 2 * n, MQ[n].quiz[0], MQ[n].quiz[1]]);
  qaCards(t, Q, pairs, C.ttb, { qLabel: 'Question' });
};
SC.end = (t, D) => {
  fadeUp(P(t, 0, .6), () => { txt('Third Trimester Bleeding · Complete', W / 2, 400, { size: 70, weight: 900, color: C.navy }); txt('Previa · Abruption · DIC · Vasa previa · Rupture · Accreta', W / 2, 500, { size: 42, weight: 800, color: C.ttb }); });
  fadeUp(P(t, .8, .6), () => { txt('Next: Preterm Labour', W / 2, 640, { size: 54, weight: 900, color: C.warn }); txt('For education only · Follow current guidelines', W / 2, 760, { size: 32, weight: 600, color: C.mute }); });
};
