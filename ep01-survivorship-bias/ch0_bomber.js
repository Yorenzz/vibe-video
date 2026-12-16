/* 第 0 章：1943 年轰炸机检伤（0.0–33.0s） + 片名卡（33.0–39.5s） + 规则卡（39.5–45.5s）
 * 共享部件 COL / HOLES / bomberSide / bomberTop / armorPlate / sleeveHandScreen / blueprintDesk 挂到 window.CH 上供后续章节回场复用。
 */
(function () {
'use strict';
const { W, H, clamp, lerp, seg, smooth, ss, E, hash, rng, rgba, mix } = VK;
const K = VKit;
const CH = window.CH = window.CH || {};

const COL = CH.COL = {
  olive: '#62705C', oliveDark: '#3E493B', oliveLight: '#85947D',
  cockpit: '#98B6CE', paper: '#E4DAC2', paperEdge: '#C7BA9C', grid: '#B8AA8B',
  wood: '#422B1E', woodDark: '#2A1A12',
  red: '#E04632', redBright: '#FC593F', gold: '#EEC672',
  steel: '#687482', steelLight: '#97A4B3', steelDark: '#3B444E',
};

const HOLES = CH.HOLES = (() => {
  const r = rng(194309);
  const pts = [];
  for (let i = 0; i < 28; i++) {
    const u = r(), x = lerp(-315, -72, u), span = (x + 335) / 270;
    const y = lerp(lerp(-34, -84, span), lerp(22, 54, span), r());
    if (Math.hypot(x + 138, y + 28) < 50) continue;
    pts.push({ x, y, r: 4.4 + r() * 3.0, delay: r() * 2.5 });
  }
  for (let i = 0; i < 32; i++) {
    const u = r(), x = lerp(72, 315, u), span = (335 - x) / 270;
    const y = lerp(lerp(-34, -84, span), lerp(22, 54, span), r());
    if (Math.hypot(x - 138, y + 28) < 50) continue;
    pts.push({ x, y, r: 4.4 + r() * 3.0, delay: r() * 2.5 });
  }
  for (let i = 0; i < 24; i++) {
    const inTail = i >= 18;
    const x = inTail ? lerp(-108, 108, r()) : lerp(-24, 24, r());
    const y = inTail ? lerp(172, 212, r()) : lerp(-50, 175, r());
    pts.push({ x, y, r: 4.2 + r() * 2.8, delay: r() * 2.5 });
  }
  pts.push({ x: -158, y: 16, r: 3.6, delay: 2.3, eng: true });
  pts.push({ x: 156, y: -44, r: 3.6, delay: 2.4, eng: true });
  pts.sort((a, b) => a.delay - b.delay);
  return pts;
})();

CH.bomberSide = function (fr, x, y, s, o = {}) {
  const rot = o.rot || 0, a = o.a == null ? 1 : o.a, t = o.t || 0, sx = o.flipX ? -s : s;
  fr.g({ at: [x, y], rot, s: [sx, s], a }, () => {
    fr.path('M -28,-12 L 58,-38 L 92,-34 L 20,-4 Z', { fill: '#353F33' });
    fr.path('M -155,8 C -150,-16 -95,-26 -30,-24 L 85,-18 C 122,-16 142,-6 150,8 C 138,24 95,28 20,28 L -95,24 C -132,22 -148,16 -155,8 Z', { fill: COL.olive, color: '#272E25', w: 1.8 });
    fr.path('M -148,10 C -115,23 -45,27 25,27 C 92,27 132,21 146,10 L -148,10 Z', { fill: COL.oliveDark, a: .72 });
    fr.path('M -125,-10 C -60,-23 30,-22 105,-14', { color: '#9CAE92', w: 3, a: .75 });
    fr.path('M 98,-17 L 128,-74 L 154,-74 L 144,-10 Z', { fill: COL.oliveDark, color: '#272E25', w: 1.5 });
    fr.path('M 118,-68 L 146,-68 L 142,-56 L 114,-56 Z', { fill: '#E2A84B', a: .9 });
    fr.path('M -154,7 C -150,-8 -134,-14 -116,-14 L -116,14 C -136,14 -149,12 -154,7 Z', { fill: COL.cockpit, a: .88 });
    fr.path('M -98,-20 L -74,-34 L -40,-34 L -28,-20 Z', { fill: COL.cockpit });
    fr.line(-74, -34, -68, -20, { w: 2.5, color: COL.oliveDark });
    fr.line(-54, -34, -50, -20, { w: 2.5, color: COL.oliveDark });
    fr.ellipse(12, -23, 18, 10, { fill: COL.cockpit, a: .9 });
    fr.circle(55, 2, 11, { fill: '#D8DFD4' }); fr.circle(55, 2, 7.5, { fill: '#354D73' }); fr.circle(55, 2, 3.8, { fill: '#E5ECF5' });
    fr.path('M -48,2 L 18,12 L 32,22 L -44,14 Z', { fill: COL.oliveLight });
    fr.rect(-72, -4, 48, 22, { r: 8, fill: '#3B4239', color: '#232822', w: 1.5 });
    const propSpin = Math.sin(t * 42) * .35;
    fr.ellipse(-74, 7, 6, 32, { fill: '#DCE6EE', a: .32 });
    fr.line(-74, 7 - 28 * (1 - Math.abs(propSpin)), -74, 7 + 28 * (1 - Math.abs(propSpin)), { w: 3, color: '#24292E', a: .8 });
    if (o.gear) {
      fr.line(-92, 18, -92, 36, { w: 4, color: '#2B2B2B' }); fr.circle(-92, 38, 8, { fill: '#1D1D1D' });
      fr.line(18, 22, 20, 40, { w: 4.5, color: '#2B2B2B' }); fr.circle(20, 42, 10, { fill: '#1D1D1D' });
    }
    if (o.scars) {
      [[-20, 4], [10, -4], [42, 8], [84, -2]].forEach(([hx, hy]) => fr.circle(hx, hy, 2.8, { fill: COL.red, a: .85 }));
    }
    if (o.fire > 0) {
      const fl = o.fire;
      fr.glow(-66, 6, 82 * fl, COL.redBright, .82);
      fr.ellipse(-52, 6, 30 * fl, 16 * fl, { fill: COL.redBright, a: .95 });
      fr.ellipse(-58, 6, 16 * fl, 9 * fl, { fill: '#FFE27A', a: .98 });
    }
  });
};

CH.bomberTop = function (fr, cx, cy, s, o = {}) {
  const ghost = !!o.ghost, a = o.a == null ? 1 : o.a;
  fr.g({ at: [cx, cy], s, a }, () => {
    if (ghost) {
      const dash = o.solid ? [] : [12, 8], col = o.lineColor || '#5E5044';
      fr.path('M -28,-220 C -28,-258 -16,-276 0,-276 C 16,-276 28,-258 28,-220 L 24,185 L 14,238 L -14,238 L -24,185 Z', { color: col, w: o.w || 3.2, dash });
      fr.path('M -24,-96 L -326,-42 C -340,-38 -342,-4 -326,12 L -22,44 M 24,-96 L 326,-42 C 340,-38 342,-4 326,12 L 22,44', { color: col, w: o.w || 3.2, dash });
      fr.path('M -18,162 L -116,184 C -124,188 -124,214 -114,218 L -14,212 M 18,162 L 116,184 C 124,188 124,214 114,218 L 14,212', { color: col, w: o.w || 3.2, dash });
      fr.rect(-162, -108, 48, 128, { r: 16, color: col, w: o.w || 3.2, dash });
      fr.rect(114, -108, 48, 128, { r: 16, color: col, w: o.w || 3.2, dash });
      return;
    }

    fr.g({ at: [10, 14], a: .18 }, () => {
      fr.path('M -28,-220 C -28,-258 -16,-276 0,-276 C 16,-276 28,-258 28,-220 L 24,185 L 14,238 L -14,238 L -24,185 Z', { fill: '#1A130D' });
      fr.path('M -24,-96 L -335,-36 L -335,18 L -22,42 L 22,42 L 335,18 L 335,-36 L 24,-96 Z', { fill: '#1A130D' });
      fr.path('M -18,162 L -118,186 L -118,220 L -15,212 L 15,212 L 118,220 L 118,186 L 18,162 Z', { fill: '#1A130D' });
    });

    fr.path('M -24,-96 L -326,-42 C -340,-38 -342,-4 -326,12 L -22,44 L 22,44 L 326,12 C 342,-4 340,-38 326,-42 L 24,-96 Z', { fill: COL.olive, color: COL.oliveDark, w: 2.5 });
    fr.line(-320, -34, -26, -88, { w: 2, color: COL.oliveLight, a: .6 });
    fr.line(26, -88, 320, -34, { w: 2, color: COL.oliveLight, a: .6 });
    fr.line(-312, 4, -24, 30, { w: 1.8, color: COL.oliveDark, a: .55 });
    fr.line(24, 30, 312, 4, { w: 1.8, color: COL.oliveDark, a: .55 });
    [[-245, -18], [245, -18]].forEach(([mx, my]) => {
      fr.circle(mx, my, 20, { fill: '#354D73', a: .85 });
      fr.circle(mx, my, 12, { fill: '#E8E4D6', a: .85 });
    });

    fr.path('M -18,162 L -116,184 C -124,188 -124,214 -114,218 L -14,212 L 14,212 L 114,218 C 124,214 124,188 116,184 L 18,162 Z', { fill: COL.olive, color: COL.oliveDark, w: 2 });
    fr.rect(-116, 178, 12, 46, { r: 4, fill: COL.oliveDark });
    fr.rect(104, 178, 12, 46, { r: 4, fill: COL.oliveDark });

    fr.path('M -28,-220 C -28,-258 -16,-276 0,-276 C 16,-276 28,-258 28,-220 L 24,185 L 14,238 L -14,238 L -24,185 Z', { fill: mix(COL.olive, COL.oliveLight, .25), color: COL.oliveDark, w: 2.5 });
    fr.line(0, -180, 0, 224, { w: 2, color: COL.oliveLight, a: .4 });
    [-110, -40, 40, 110, 165].forEach(yy => fr.line(-22, yy, 22, yy, { w: 1.4, color: COL.oliveDark, a: .35 }));
    fr.path('M -20,-240 C -18,-265 -10,-275 0,-275 C 10,-275 18,-265 20,-240 L 20,-215 L -20,-215 Z', { fill: COL.cockpit, a: .85 });
    fr.path('M -21,-192 L -16,-212 L 16,-212 L 21,-192 L 18,-154 L -18,-154 Z', { fill: '#4E6D87', color: COL.oliveDark, w: 2 });
    fr.line(0, -212, 0, -154, { w: 2, color: COL.oliveDark });
    fr.line(-19, -178, 19, -178, { w: 1.8, color: COL.oliveDark });
    fr.circle(0, -68, 15, { fill: '#4E6D87', color: COL.oliveDark, w: 2 });

    [-138, 138].forEach(ex => {
      fr.rect(ex - 24, -108, 48, 128, { r: 16, fill: '#48524A', color: '#272E28', w: 2.5 });
      fr.rect(ex - 20, -102, 40, 26, { r: 10, fill: '#353C36' });
      fr.line(ex - 16, -74, ex + 16, -74, { w: 2, color: '#212622' });
      fr.line(ex - 16, -54, ex + 16, -54, { w: 1.5, color: '#647066', a: .6 });
      fr.line(ex - 44, -110, ex + 44, -110, { w: 5, color: '#25292E' });
      fr.line(ex - 16, -124, ex + 16, -96, { w: 4, color: '#25292E', a: .75 });
      fr.circle(ex, -110, 8, { fill: '#97A4B3', color: '#25292E', w: 2 });
      if (o.ringEngines) {
        fr.ellipse(ex, -42, 44, 82, { color: o.ringColor || '#F5F1E6', w: 2.5, dash: [8, 6], a: o.ringA == null ? .75 : o.ringA });
      }
    });

    if (o.holeReveal > 0) {
      const ha = o.holeDim ? .22 : 1;
      HOLES.forEach(h => {
        const k = ss(o.holeReveal, h.delay, h.delay + .18);
        if (k <= 0) return;
        const sc = E.outBack(k);
        fr.circle(h.x, h.y, h.r * 1.45 * sc, { fill: '#541710', a: .32 * ha });
        fr.circle(h.x, h.y, h.r * sc, { fill: o.holeDim ? '#A65D53' : COL.red, a: ha });
      });
    }
  });
};

CH.armorPlate = function (fr, x, y, w, h, o = {}) {
  const rot = o.rot || 0, s = o.s || 1, a = o.a == null ? 1 : o.a;
  fr.g({ at: [x, y], rot, s, a }, () => {
    fr.rect(-w / 2 + 8, -h / 2 + 12, w, h, { r: 10, fill: '#000000', a: .28 });
    const g = fr.grad(-w / 2, -h / 2, w / 2, h / 2, [[0, COL.steelLight], [.45, COL.steel], [1, COL.steelDark]]);
    fr.rect(-w / 2, -h / 2, w, h, { r: 10, fill: g, color: o.goldEdge ? COL.gold : '#2B323A', w: o.goldEdge ? 4.5 : 2.5, glow: o.goldEdge ? 14 : 0, glowColor: COL.gold });
    fr.rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, { r: 6, color: '#B4C1CF', w: 1.5, a: .35 });
    [[-w / 2 + 15, -h / 2 + 15], [w / 2 - 15, -h / 2 + 15], [-w / 2 + 15, h / 2 - 15], [w / 2 - 15, h / 2 - 15]].forEach(([rx, ry]) => {
      fr.circle(rx, ry, 4.5, { fill: '#2B323A' });
      fr.circle(rx - 1, ry - 1, 3.0, { fill: o.goldEdge ? COL.gold : '#CED8E3' });
    });
    fr.g({ rot: -rot }, () => {
      fr.text('装甲钢板', 0, 0, { font: 'sans', size: 20, color: o.goldEdge ? '#FFF3D1' : '#E2E9F0', track: 2, shadow: .45 });
    });
  });
};

CH.sleeveHandScreen = function (fr, x, y, rot, style, a = 1) {
  if (a <= 0.01) return;
  const isWald = style === 'wald';
  const sleeveCol = isWald ? '#8C949E' : '#4E5B48';
  const cuffCol = isWald ? '#ECE9E1' : '#3B4536';
  fr.layer({ a }, () => {
    fr.g({ at: [x, y], rot }, () => {
      fr.rect(-24, -12, 1180, 72, { r: 28, fill: '#000000', a: .2 });
      fr.rect(-26, -20, 82, 48, { r: 20, fill: '#E3B898', color: '#B8896A', w: 2 });
      fr.rect(-32, -16, 38, 16, { r: 8, fill: '#DAA986' });
      fr.rect(46, -28, 30, 62, { r: 6, fill: cuffCol });
      if (!isWald) {
        fr.rect(53, -28, 8, 62, { fill: COL.gold, a: .9 });
        fr.rect(65, -28, 5, 62, { fill: COL.gold, a: .9 });
      }
      fr.rect(72, -34, 1100, 74, { r: 10, fill: sleeveCol });
    });
  });
};

CH.blueprintDesk = function (fr, a = 1) {
  fr.g({ a }, () => {
    fr.rect(0, 0, W, H, { fill: COL.wood });
    for (let i = 0; i < 14; i++) fr.rect(0, i * 82, W, 3, { fill: COL.woodDark, a: .38 });
    const bx = 175, by = 58, bw = W - 350, bh = 772;
    fr.rect(bx + 12, by + 16, bw, bh, { r: 6, fill: '#1A0F0A', a: .42 });
    fr.rect(bx, by, bw, bh, { r: 4, fill: COL.paper, color: COL.paperEdge, w: 3 });
    for (let x = bx + 60; x < bx + bw; x += 60) fr.line(x, by + 12, x, by + bh - 12, { w: 1, color: COL.grid, a: .38 });
    for (let y = by + 60; y < by + bh; y += 60) fr.line(bx + 12, y, bx + bw - 12, y, { w: 1, color: COL.grid, a: .38 });
    fr.rect(bx + 24, by + 20, bw - 48, bh - 40, { color: '#9E9074', w: 1.5, a: .7 });
    fr.text('RETURNED BOMBER · DAMAGE CHART', bx + 48, by + 48, { font: 'mono', size: 17, color: '#6E624D', align: 'l', track: 3 });
    [[bx + 24, by + 20], [bx + bw - 24, by + 20], [bx + 24, by + bh - 20], [bx + bw - 24, by + bh - 20]].forEach(([px, py]) => {
      fr.circle(px + 2, py + 3, 9, { fill: '#000', a: .25 });
      fr.circle(px, py, 8, { fill: '#B58E4A', color: '#6E5020', w: 1.5 });
    });
  });
};

CH.s1 = function (fr, t) {
  const lt = t, k = E.out3(seg(lt, 0, 4.5));
  fr.rect(0, 0, W, 680, { fill: fr.grad(0, 0, 0, 680, [[0, '#222E40'], [.52, '#4A4E5E'], [1, '#CC8B59']]) });
  fr.g({ at: [lerp(0, -35, k), 0] }, () => {
    fr.path('M -100,660 L 180,535 L 440,585 L 760,505 L 1120,565 L 1460,490 L 1800,560 L 2040,520 L 2040,680 L -100,680 Z', { fill: '#353C4B' });
    fr.ellipse(460, 210, 220, 28, { fill: '#7D6A73', a: .32 });
    fr.ellipse(1340, 170, 260, 32, { fill: '#9E796D', a: .28 });
  });
  fr.g({ at: [lerp(0, -70, k), 0] }, () => {
    fr.rect(-100, 640, W + 240, 440, { fill: '#2B3138' });
    fr.rect(-100, 636, W + 240, 8, { fill: '#575E66' });
    fr.path('M 1340,636 L 1340,515 Q 1490,460 1640,515 L 1640,636 Z', { fill: '#21252B' });
    fr.rect(1210, 470, 34, 166, { fill: '#1D2126' });
    fr.rect(1196, 445, 62, 28, { r: 4, fill: '#2D343D' });
    fr.rect(1204, 452, 46, 12, { fill: '#F0B65B', a: .85 });
    for (let i = 0; i < 12; i++) fr.rect(80 + i * 165, 738, 92, 8, { r: 3, fill: '#948B79', a: .55 });
  });
  const land = seg(lt, 0.0, 3.6);
  const bx = lerp(1500, 740, E.out3(land)), by = lerp(290, 626, E.out2(land));
  const pitch = lerp(-0.14, 0.02, E.out2(land)) + Math.sin(lt * 5.2) * .065 * (1 - ss(lt, 2.8, 3.8));
  fr.ellipse(bx + 15, 718, lerp(90, 230, land), 20, { fill: '#0D1014', a: seg(lt, 1.3, 3.4) * .38 });
  for (let i = 0; i < 8; i++) {
    const sk = seg(lt, i * .26, i * .26 + 2.2);
    if (sk > 0 && sk < 1) fr.ellipse(bx + 135 + sk * 220, by - 14 - sk * 42, lerp(16, 42, sk), lerp(10, 26, sk), { fill: '#B6BEC7', a: (1 - sk) * .2 });
  }
  CH.bomberSide(fr, bx, by, lerp(1.25, 1.88, land), { rot: pitch, t: lt, gear: true, scars: true });
  fr.g({ at: [lerp(0, -135, k), 0] }, () => {
    fr.rect(-60, 0, 145, 830, { fill: '#121418', a: .88 });
    fr.rect(W + 30, 0, 160, 830, { fill: '#121418', a: .88 });
  });
  fr.text('1943', 110, 96, { font: 'sansh', size: 46, color: COL.gold, align: 'l', a: ss(lt, .4, .9), shadow: .5 });
  fr.text('二战 · 盟军航空基地', 252, 98, { font: 'sans', size: 30, color: '#D9CFC0', align: 'l', a: ss(lt, .6, 1.1), shadow: .5 });
};

CH.s2 = function (fr, t, t0) {
  const lt = t - t0;
  CH.blueprintDesk(fr);
  const zoom = lerp(1.0, 1.22, E.io3(seg(lt, 3.8, 5.4)));
  const panY = lerp(0, 70, E.io3(seg(lt, 3.8, 5.4)));
  fr.g({ at: [960, 445 + panY], s: zoom }, () => {
    CH.bomberTop(fr, 0, 15, 1.42, { holeReveal: lt * .85, ringEngines: lt > 3.6, ringA: ss(lt, 3.6, 4.3) * .85, ringColor: '#29323D' });
  });
  const labA = ss(lt, 3.8, 4.4);
  if (labA > 0) {
    fr.g({ a: labA }, () => {
      fr.poly([[726, 412], [535, 335], [426, 335]], { color: '#242A33', w: 2.8 });
      fr.circle(726, 412, 5.5, { fill: '#242A33' });
      fr.rect(236, 282, 190, 108, { r: 8, fill: '#242A33' });
      fr.text('发动机', 331, 313, { font: 'sans', size: 24, color: '#D7DEE6' });
      fr.text('1.11', 331, 357, { font: 'latinm', size: 46, color: '#FFFFFF' });
      fr.text('每平方英尺弹孔数', 331, 258, { font: 'sansm', size: 21, color: '#5A4E3B' });

      fr.poly([[1215, 458], [1370, 335], [1485, 335]], { color: COL.red, w: 2.8 });
      fr.circle(1215, 458, 5.5, { fill: COL.red });
      fr.rect(1485, 282, 196, 108, { r: 8, fill: '#F7EFE2', color: COL.red, w: 2.5 });
      fr.text('机翼 / 其余', 1583, 313, { font: 'sans', size: 24, color: '#61251D' });
      fr.text('1.80', 1583, 357, { font: 'latinm', size: 46, color: COL.red });

      fr.poly([[994, 650], [1185, 685], [1345, 685]], { color: COL.red, w: 2.8 });
      fr.circle(994, 650, 5.5, { fill: COL.red });
      fr.rect(1345, 636, 176, 98, { r: 8, fill: '#F7EFE2', color: COL.red, w: 2.5 });
      fr.text('机身', 1433, 664, { font: 'sans', size: 24, color: '#61251D' });
      fr.text('1.73', 1433, 704, { font: 'latinm', size: 44, color: COL.red });
    });
  }
};

CH.s3 = function (fr, t, t0) {
  const lt = t - t0;
  CH.blueprintDesk(fr);
  CH.bomberTop(fr, 960, 460, 1.42, { holeReveal: 10 });
  const boxA = ss(lt, .6, 1.4);
  fr.rect(1128, 392, 206, 114, { r: 10, color: COL.redBright, w: 3.5, dash: [12, 8], a: boxA * .9, fill: rgba(COL.redBright, .12 * boxA) });
  const move = E.out3(seg(lt, .4, 3.5));
  const px = lerp(1520, 1232, move), py = lerp(670, 448, move), rot = lerp(.20, -.03, move);
  CH.armorPlate(fr, px, py, 196, 108, { rot, a: ss(lt, .1, .5) });
  CH.sleeveHandScreen(fr, px + 108, py + 48, rot + .58, 'officer', ss(lt, .1, .5));
};

CH.s4 = function (fr, t, t0) {
  const lt = t - t0;
  CH.blueprintDesk(fr);
  const zoom = lerp(1.0, 1.18, E.io3(seg(lt, .3, 3.2)));
  const move = E.io3(seg(lt, .55, 2.55));
  const px = lerp(272, -195, move), py = lerp(-12, -62, move) - Math.sin(move * Math.PI) * 52;
  const pw = lerp(196, 106, move), ph = lerp(108, 160, move), rot = lerp(-.03, 0, move);
  const lock = ss(lt, 2.45, 2.85), plateS = lock > 0 ? lerp(1.08, 1.0, E.outBack(lock)) : lerp(1.0, 1.08, Math.sin(move * Math.PI));

  fr.g({ at: [960, 460], s: zoom }, () => {
    CH.bomberTop(fr, 0, 0, 1.42, { holeReveal: 10, ringEngines: lt > 1.8, ringA: ss(lt, 1.8, 2.5) * .9, ringColor: COL.gold });
    const oldBoxA = 1 - ss(lt, .2, 1.1);
    if (oldBoxA > 0) fr.rect(168, -68, 206, 114, { r: 10, color: COL.redBright, w: 3, dash: [12, 8], a: oldBoxA * .75 });
    if (move > 0.04 && move < 0.96) fr.poly([[272, -12], [40, -95], [-195, -62]], { color: COL.gold, w: 3, dash: [10, 8], a: .85 });
    CH.armorPlate(fr, px, py, pw, ph, { rot, s: plateS, goldEdge: lock > .4 });
  });

  const offDrop = E.in2(seg(lt, 0, .55)) * 220, offA = 1 - ss(lt, .15, .6);
  if (offA > 0) CH.sleeveHandScreen(fr, 960 + (272 + 108 + offDrop) * zoom, 460 + (-12 + 48 + offDrop * .6) * zoom, .55, 'officer', offA);

  const waldReach = lerp(220, 0, E.out3(seg(lt, .25, .75))), waldRetreat = E.in2(seg(lt, 2.8, 3.6)) * 280;
  const waldA = ss(lt, .25, .65) * (1 - ss(lt, 3.0, 3.7));
  if (waldA > 0) {
    CH.sleeveHandScreen(fr, 960 + (px - pw * .42 - 14) * zoom - waldReach - waldRetreat, 460 + (py + ph * .34 + 14) * zoom + (waldReach + waldRetreat) * .38, 2.75, 'wald', waldA);
  }
  const tagA = ss(lt, 2.6, 3.2);
  fr.text('亚伯拉罕·沃尔德', 1685, 115, { font: 'sans', size: 28, color: '#2E251A', align: 'r', a: tagA });
  fr.text('1943 · 哥伦比亚大学 SRG', 1685, 152, { font: 'sansr', size: 22, color: '#6E614E', align: 'r', a: tagA });
};

CH.s5 = function (fr, t, t0) {
  const lt = t - t0, k = seg(lt, 0, 6.2);
  fr.rect(0, 0, W, 650, { fill: fr.grad(0, 0, 0, 650, [[0, '#18212E'], [.6, '#2D3C4E'], [1, '#4C5C6E']]) });
  fr.g({ at: [lerp(0, -45, k), 0] }, () => {
    [[340, 145, 290, 52], [920, 115, 360, 60], [1560, 165, 310, 50]].forEach(([cx, cy, rx, ry]) => fr.ellipse(cx, cy, rx, ry, { fill: '#1C2633', a: .68 }));
  });
  fr.rect(0, 645, W, H - 645, { fill: fr.grad(0, 645, 0, H, [[0, '#27394A'], [.5, '#192633'], [1, '#0F1821']]) });
  fr.line(0, 646, W, 646, { w: 2, color: '#7D92A6', a: .38 });

  const crash = seg(lt, 0.0, 4.3), bx = lerp(420, 1140, E.in2(crash)), by = lerp(190, 652, E.in2(crash)), rot = lerp(0.24, 0.62, crash);
  for (let i = 0; i < 42; i++) {
    const st = i * .10;
    if (lt < st || st > 4.2) continue;
    const age = lt - st;
    if (age > 2.8) continue;
    const sk = clamp(age / 2.8);
    const c0 = clamp(st / 4.3), r0 = lerp(0.24, 0.62, c0);
    const bx0 = lerp(420, 1140, E.in2(c0)), by0 = lerp(190, 652, E.in2(c0));
    const sx0 = bx0 + 76 * Math.cos(r0) - 8 * Math.sin(r0);
    const sy0 = by0 + 76 * Math.sin(r0) + 8 * Math.cos(r0);
    const rad = lerp(24, 72, sk) * (.85 + hash(i * 1.9) * .35);
    fr.ellipse(sx0 + (hash(i * 3.7) - .5) * 32 * sk - age * 36, sy0 + (hash(i * 7.1) - .5) * 24 * sk - age * 22, rad * 1.25, rad * .85, { fill: '#1E2329', a: (1 - sk) * .28 });
  }
  if (lt < 4.45) CH.bomberSide(fr, bx, by, 1.56, { rot, flipX: true, t: lt, fire: 1.05 + Math.sin(lt * 18) * .15, a: 1 - ss(lt, 4.15, 4.45) });
  if (lt >= 4.15) {
    const sp = seg(lt, 4.15, 5.45);
    if (sp < 1) {
      const spA = (1 - sp) * .9;
      for (let i = 0; i < 11; i++) {
        const ang = lerp(-2.45, -0.68, i / 10) + (hash(i * 4.1) - .5) * .16, spd = 85 + hash(i * 9.3) * 95, sz = 10 + hash(i * 2.3) * 14;
        fr.ellipse(1210 + Math.cos(ang) * spd * sp, 654 + Math.sin(ang) * spd * sp + 78 * sp * sp, sz * 1.15, sz * .85, { fill: '#DCE6EE', rot: ang, a: spA });
      }
      fr.ellipse(1210, 656, 48 + sp * 45, 16, { fill: '#EBF2F7', a: spA * .8 });
    }
    const rp = seg(lt, 4.25, 6.2);
    fr.ellipse(1210, 668, lerp(36, 310, E.out2(rp)), lerp(10, 40, E.out2(rp)), { color: '#C5D5E2', w: 3.8, a: (1 - rp) * .85 });
    if (lt > 4.65) {
      const rp2 = seg(lt, 4.65, 6.2);
      fr.ellipse(1210, 668, lerp(24, 210, E.out2(rp2)), lerp(7, 26, E.out2(rp2)), { color: '#C5D5E2', w: 2.8, a: (1 - rp2) * .65 });
    }
  }
  fr.g({ at: [lerp(0, -90, k), 0] }, () => {
    fr.path('M -100,770 Q 320,730 740,770 T 1580,765 T 2120,770 L 2120,840 L -100,840 Z', { fill: '#0C131A', a: .88 });
  });
};

CH.s6 = function (fr, t, t0) {
  const lt = t - t0;
  CH.blueprintDesk(fr);
  const k = E.out3(seg(lt, 0, 2.0)), sc = lerp(1.0, .70, k), lx = lerp(960, 585, k);
  fr.g({ at: [lx, 435], s: sc }, () => {
    CH.bomberTop(fr, 0, 0, 1.42, { holeReveal: 10, holeDim: true });
    CH.armorPlate(fr, -195, -60, 102, 146, { goldEdge: true });
    CH.armorPlate(fr, 195, -60, 102, 146, { goldEdge: true });
  });
  fr.text('活下来的样本（返航）', 585, 735, { font: 'sans', size: 26, color: '#3F4B3B', a: ss(lt, .6, 1.3) });
  const rxA = ss(lt, .7, 1.5);
  if (rxA > 0) {
    fr.line(960, 155, 960, 745, { w: 2, color: '#9E9074', dash: [10, 10], a: rxA * .8 });
    fr.g({ at: [1335, 435], s: .70, a: rxA }, () => {
      CH.bomberTop(fr, 0, 0, 1.42, { ghost: true });
      [[-195, -60], [195, -60]].forEach(([ex, ey]) => {
        fr.glow(ex, ey, 110, COL.redBright, .52);
        fr.circle(ex, ey, 46, { fill: rgba(COL.redBright, .24), color: COL.red, w: 4 });
        fr.line(ex - 22, ey - 22, ex + 22, ey + 22, { w: 6, color: COL.redBright });
        fr.line(ex + 22, ey - 22, ex - 22, ey + 22, { w: 6, color: COL.redBright });
      });
    });
    fr.text('没能回来的样本（盲区）', 1335, 735, { font: 'sans', size: 26, color: COL.red, a: rxA });
  }
  fr.text('数据引自 A. Wald, SRG (1943) · 图形示意', 960, 795, { font: 'sansr', size: 19, color: '#6E614E', a: ss(lt, 1.1, 1.9) });
};

/* ---------- 镜头 7：金字片名卡（33.0–39.5s，无字幕） ---------- */
CH.s7_title = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: '#080708' });
  fr.look.bloom = .38;
  K.titleGilt(fr, lt - .35, {
    la: 'SURVIVORSHIP BIAS · COGNITIVE TRAPS 01',
    zh: '幸存者偏差',
    tag: '你看见的弹孔，只是活下来的那一半',
    cy: 405,
    size: 168,
    track: 22,
    tagDy: 350,
    motif(fr, mlt, a) {
      const ma = ss(mlt, .7, 1.5) * a;
      if (ma <= 0) return;
      fr.g({ at: [W / 2, 605], rot: -Math.PI / 2, s: .44, a: ma }, () => {
        CH.bomberTop(fr, 0, 0, 1.0, { ghost: true, solid: true, lineColor: '#DDBD74', w: 3.5 });
        [[-138, -42], [138, -42]].forEach(([ex, ey]) => {
          fr.circle(ex, ey, 36, { color: COL.redBright, w: 3.5, glow: 12, glowColor: COL.redBright });
        });
      });
    },
  });
};

/* ---------- 镜头 8：机制规则卡（39.5–45.5s） ---------- */
CH.s8_rule = function (fr, t, t0) {
  const lt = t - t0;
  fr.rect(0, 0, W, H, { fill: COL.wood });
  for (let i = 0; i < 14; i++) fr.rect(0, i * 82, W, 3, { fill: COL.woodDark, a: .38 });
  const k = E.out3(seg(lt, 0, .7)), sc = lerp(.92, 1.0, k), cardA = ss(lt, 0, .5);
  fr.g({ at: [W / 2, 435], rot: -0.02, s: sc, a: cardA }, () => {
    fr.rect(-560 + 14, -265 + 18, 1120, 530, { r: 10, fill: '#0F0A07', a: .48 });
    fr.rect(-560, -265, 1120, 530, { r: 8, fill: '#DFD4BA', color: '#B4A482', w: 3 });
    for (let y = -150; y <= 190; y += 68) fr.line(-500, y, 500, y, { w: 1.5, color: '#BFB193', a: .55 });
    fr.text('RULE 01 · 样本筛选谬误', 0, -205, { font: 'mono', size: 22, color: '#7A684D', track: 4 });
    // 顶部对比图例：左机翼红洞 × vs 右发动机安全 ✓
    fr.g({ at: [-180, -108] }, () => {
      fr.rect(-95, -34, 190, 68, { r: 8, fill: '#EFE7D4', color: COL.red, w: 2.5 });
      [[-50, -10], [-25, 12], [-5, -14], [20, 8], [45, -6]].forEach(([dx, dy]) => fr.circle(dx, dy, 5, { fill: COL.red }));
      fr.text('可见弹孔多', 0, 54, { font: 'sansm', size: 22, color: '#7D3226' });
    });
    fr.text('≠', 0, -108, { font: 'sansh', size: 44, color: '#8A7656' });
    fr.g({ at: [180, -108] }, () => {
      fr.rect(-95, -34, 190, 68, { r: 8, fill: '#2B323A', color: COL.gold, w: 2.5 });
      fr.text('无声盲区', 0, 0, { font: 'sans', size: 22, color: COL.gold });
      fr.text('真正致命处', 0, 54, { font: 'sansm', size: 22, color: '#4A5745' });
    });
    // 中央核心法则大字
    const txtA = ss(lt, .45, 1.0);
    fr.text('只统计活下来的，', 0, 38, { font: 'serif', size: 54, color: '#2B2219', track: 4, a: txtA });
    fr.text('结论就会正好反过来', 0, 124, { font: 'serifh', size: 58, color: '#B53826', track: 5, a: ss(lt, .8, 1.3) });
  });
};
})();
